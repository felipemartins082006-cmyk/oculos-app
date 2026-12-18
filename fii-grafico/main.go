// FII Gráfico: pesquisa um fundo imobiliário e mostra o gráfico de
// preço ÷ dividendo do mês, de 1 minuto a 1 ano.
//
// É um servidor local (só responde ao próprio computador) com a interface
// embutida; ao abrir, mostra a janela no Edge/Chrome em modo aplicativo.
package main

import (
	"embed"
	"encoding/json"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"runtime"
	"strings"
	"sync"
	"time"
)

//go:embed web
var arquivosWeb embed.FS

const portaPadrao = 47810

var (
	reTicker = regexp.MustCompile(`^[A-Z]{4}\d{2}B?$`)
	logger   *log.Logger

	pingMu     sync.Mutex
	ultimoPing time.Time
	fechouEm   time.Time
)

func logf(format string, args ...any) {
	if logger != nil {
		logger.Printf(format, args...)
	}
}

func main() {
	iniciarCache()
	arqLog := filepath.Join(pastaCache, "fii-grafico.log")
	if st, err := os.Stat(arqLog); err == nil && st.Size() > 1<<20 {
		os.Remove(arqLog)
	}
	if f, err := os.OpenFile(arqLog, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644); err == nil {
		logger = log.New(f, "", log.LstdFlags)
	} else {
		logger = log.New(os.Stderr, "", log.LstdFlags)
	}
	if len(os.Args) > 2 && os.Args[1] == "exportar" {
		// gera os arquivos de dados do site (usado pelo GitHub Actions)
		logger = log.New(os.Stderr, "", log.LstdFlags)
		if err := exportar(os.Args[2]); err != nil {
			logger.Fatalf("exportação falhou: %v", err)
		}
		return
	}
	semJanela := len(os.Args) > 1 && os.Args[1] == "--sem-janela"

	// Se já estiver aberto, só mostra a janela de novo.
	urlExistente := fmt.Sprintf("http://127.0.0.1:%d/", portaPadrao)
	if jaAberto(urlExistente) {
		abrirJanela(urlExistente)
		return
	}
	ln, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", portaPadrao))
	if err != nil {
		ln, err = net.Listen("tcp", "127.0.0.1:0")
		if err != nil {
			logf("não consegui abrir a porta: %v", err)
			os.Exit(1)
		}
	}
	url := fmt.Sprintf("http://%s/", ln.Addr().String())
	logf("FII Gráfico em %s (cache em %s)", url, pastaCache)
	fmt.Println("FII Gráfico aberto em", url)

	go iniciarPrefetch()
	go func() { obterListaFIIs() }()

	mux := http.NewServeMux()
	web, _ := fs.Sub(arquivosWeb, "web")
	mux.Handle("/", http.FileServer(http.FS(web)))
	mux.HandleFunc("/api/ping", func(w http.ResponseWriter, r *http.Request) {
		pingMu.Lock()
		ultimoPing = time.Now()
		fechouEm = time.Time{}
		pingMu.Unlock()
		w.Write([]byte("fii-grafico"))
	})
	mux.HandleFunc("/api/fechar", func(w http.ResponseWriter, r *http.Request) {
		pingMu.Lock()
		fechouEm = time.Now()
		pingMu.Unlock()
	})
	mux.HandleFunc("/api/fiis", apiFIIs)
	mux.HandleFunc("/api/serie", apiSerie)
	mux.HandleFunc("/api/status", apiStatus)

	if !semJanela {
		go func() {
			time.Sleep(300 * time.Millisecond)
			abrirJanela(url)
		}()
		go vigiarJanela()
	}
	srv := &http.Server{Handler: mux, ReadHeaderTimeout: 10 * time.Second}
	if err := srv.Serve(ln); err != nil {
		logf("servidor parou: %v", err)
	}
}

// vigiarJanela encerra o programa quando a janela é fechada (a página para de
// mandar sinal de vida ou avisa que fechou).
func vigiarJanela() {
	inicio := time.Now()
	for range time.Tick(2 * time.Second) {
		pingMu.Lock()
		ping, fechou := ultimoPing, fechouEm
		pingMu.Unlock()
		switch {
		case !fechou.IsZero() && time.Since(fechou) > 6*time.Second:
			logf("janela fechada; encerrando")
			os.Exit(0)
		case ping.IsZero() && time.Since(inicio) > 10*time.Minute:
			logf("a janela nunca abriu; encerrando")
			os.Exit(0)
		// abas em segundo plano só mandam sinal 1x por minuto: folga grande
		case !ping.IsZero() && time.Since(ping) > 3*time.Minute:
			logf("sem sinal da janela; encerrando")
			os.Exit(0)
		}
	}
}

func jaAberto(url string) bool {
	c := http.Client{Timeout: 800 * time.Millisecond}
	r, err := c.Get(url + "api/ping")
	if err != nil {
		return false
	}
	defer r.Body.Close()
	b := make([]byte, 32)
	n, _ := r.Body.Read(b)
	return strings.HasPrefix(string(b[:n]), "fii-grafico")
}

// abrirJanela abre a interface numa janela própria (Edge/Chrome em modo app);
// se não achar, usa o navegador padrão.
func abrirJanela(url string) {
	perfil := filepath.Join(pastaCache, "janela")
	args := []string{"--app=" + url, "--window-size=1400,900", "--user-data-dir=" + perfil, "--no-first-run", "--no-default-browser-check"}
	var candidatos []string
	switch runtime.GOOS {
	case "windows":
		for _, base := range []string{os.Getenv("ProgramFiles(x86)"), os.Getenv("ProgramFiles"), os.Getenv("LocalAppData")} {
			if base == "" {
				continue
			}
			candidatos = append(candidatos,
				filepath.Join(base, `Microsoft\Edge\Application\msedge.exe`),
				filepath.Join(base, `Google\Chrome\Application\chrome.exe`))
		}
	case "darwin":
		candidatos = []string{
			"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
			"/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
		}
	default:
		for _, n := range []string{"google-chrome", "chromium", "chromium-browser", "microsoft-edge"} {
			if p, err := exec.LookPath(n); err == nil {
				candidatos = append(candidatos, p)
			}
		}
	}
	for _, c := range candidatos {
		if _, err := os.Stat(c); err == nil {
			if err := exec.Command(c, args...).Start(); err == nil {
				logf("janela aberta com %s", c)
				return
			}
		}
	}
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	case "darwin":
		cmd = exec.Command("open", url)
	default:
		cmd = exec.Command("xdg-open", url)
	}
	if err := cmd.Start(); err != nil {
		logf("não consegui abrir o navegador: %v", err)
	}
}

// ---------------------------------------------------------------------------
// API
// ---------------------------------------------------------------------------

func responderJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func apiFIIs(w http.ResponseWriter, r *http.Request) {
	lista, err := obterListaFIIs()
	if err != nil {
		responderJSON(w, 502, map[string]string{"erro": err.Error()})
		return
	}
	responderJSON(w, 200, lista)
}

var intervalosValidos = map[string]bool{"1m": true, "5m": true, "15m": true, "1h": true, "1d": true, "1wk": true, "1mo": true, "1y": true}

func apiSerie(w http.ResponseWriter, r *http.Request) {
	ticker := strings.ToUpper(strings.TrimSpace(r.URL.Query().Get("ticker")))
	ticker = strings.TrimSuffix(ticker, ".SA")
	intervalo := r.URL.Query().Get("intervalo")
	if !reTicker.MatchString(ticker) {
		responderJSON(w, 400, map[string]string{"erro": "Ticker inválido. Use o código do FII, por exemplo MXRF11."})
		return
	}
	if !intervalosValidos[intervalo] {
		responderJSON(w, 400, map[string]string{"erro": "Intervalo inválido."})
		return
	}
	if !ehFII(ticker) {
		responderJSON(w, 400, map[string]string{"erro": ticker + " não é um fundo imobiliário listado na B3. Este programa funciona só com FIIs."})
		return
	}
	s, err := montarSerie(ticker, intervalo)
	if err != nil {
		msg := err.Error()
		if err == errNaoEncontrado {
			msg = ticker + " não foi encontrado. Confira o código do fundo."
		}
		logf("erro em %s %s: %v", ticker, intervalo, err)
		responderJSON(w, 502, map[string]string{"erro": msg})
		return
	}
	responderJSON(w, 200, s)
}

// ehFII confere se o código é de um FII: pela lista da B3 (fundos imobiliários
// negociados nos últimos pregões) ou, se não estiver nela, pela página do fundo
// no Investidor10 (ações e units, como TAEE11, não têm página de FII).
func ehFII(ticker string) bool {
	if lista, err := obterListaFIIs(); err == nil {
		for _, f := range lista {
			if f.Ticker == ticker {
				return true
			}
		}
	}
	_, _, err := proventos(ticker)
	return err == nil
}

func apiStatus(w http.ResponseWriter, r *http.Request) {
	feitos, total, pronto := statusPrefetch()
	responderJSON(w, 200, map[string]any{"b3Feitos": feitos, "b3Total": total, "b3Pronto": pronto})
}
