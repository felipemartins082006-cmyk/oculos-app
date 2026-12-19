package main

// Coleta de dados: Yahoo Finance (preços diários e intradiários, desdobramentos),
// Investidor10 (rendimentos) e B3 (cotações oficiais COTAHIST e lista de FIIs).

import (
	"archive/zip"
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

var (
	fusoB3  = time.FixedZone("BRT", -3*3600)
	cliente = &http.Client{Timeout: 40 * time.Second}
)

const userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

func baixar(url string) ([]byte, int, error) {
	var ultimoErr error
	for tent := 0; tent < 3; tent++ {
		req, _ := http.NewRequest("GET", url, nil)
		req.Header.Set("User-Agent", userAgent)
		req.Header.Set("Accept-Language", "pt-BR,pt;q=0.9")
		resp, err := cliente.Do(req)
		if err != nil {
			ultimoErr = err
			time.Sleep(time.Duration(1+2*tent) * time.Second)
			continue
		}
		corpo, err := io.ReadAll(resp.Body)
		resp.Body.Close()
		if err != nil {
			ultimoErr = err
			continue
		}
		// 2xx e 4xx são respostas definitivas; só 5xx e falhas de rede valem nova tentativa
		if resp.StatusCode < 500 {
			return corpo, resp.StatusCode, nil
		}
		ultimoErr = fmt.Errorf("HTTP %d", resp.StatusCode)
		time.Sleep(time.Duration(1+2*tent) * time.Second)
	}
	return nil, 0, ultimoErr
}

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

// Barra de preço. T é o início da barra e Tf o último instante coberto, ambos em
// segundos "no relógio da B3" (horário de Brasília gravado como se fosse UTC),
// para o gráfico mostrar a hora local.
type Barra struct {
	T  int64   `json:"t"`
	Tf int64   `json:"tf"`
	O  float64 `json:"o"`
	H  float64 `json:"h"`
	L  float64 `json:"l"`
	C  float64 `json:"c"`
	V  float64 `json:"v"`
}

type Provento struct {
	DataCom   string  `json:"dataCom"`
	Pagamento string  `json:"pagamento,omitempty"`
	Valor     float64 `json:"valor"`
	Tipo      string  `json:"tipo"`
}

type Split struct {
	Dia   time.Time
	Fator float64 // preços anteriores ao dia são divididos pelo fator
}

type diario struct {
	nome    string
	barras  []Barra // corrigidas pela B3 quando possível
	brutas  map[string]float64
	splits  []Split
	divYah  []Provento
	criado  time.Time
	calibr  int // meses calibrados com a B3
	descart int // pregões descartados por estarem fora de escala
}

// ---------------------------------------------------------------------------
// Yahoo Finance
// ---------------------------------------------------------------------------

type respYahoo struct {
	Chart struct {
		Result []struct {
			Meta struct {
				LongName   string `json:"longName"`
				ShortName  string `json:"shortName"`
				GmtOffset  int64  `json:"gmtoffset"`
				Currency   string `json:"currency"`
				Instrument string `json:"instrumentType"`
			} `json:"meta"`
			Timestamp []int64 `json:"timestamp"`
			Events    struct {
				Dividends map[string]struct {
					Amount float64 `json:"amount"`
					Date   int64   `json:"date"`
				} `json:"dividends"`
				Splits map[string]struct {
					Date        int64   `json:"date"`
					Numerator   float64 `json:"numerator"`
					Denominator float64 `json:"denominator"`
				} `json:"splits"`
			} `json:"events"`
			Indicators struct {
				Quote []struct {
					Open   []*float64 `json:"open"`
					High   []*float64 `json:"high"`
					Low    []*float64 `json:"low"`
					Close  []*float64 `json:"close"`
					Volume []*float64 `json:"volume"`
				} `json:"quote"`
			} `json:"indicators"`
		} `json:"result"`
		Error *struct {
			Code        string `json:"code"`
			Description string `json:"description"`
		} `json:"error"`
	} `json:"chart"`
}

var errNaoEncontrado = errors.New("não encontrado")

func yahooChart(ticker, intervalo string, de, ate int64) (*respYahoo, error) {
	url := fmt.Sprintf("https://query1.finance.yahoo.com/v8/finance/chart/%s.SA?interval=%s&period1=%d&period2=%d&events=div,split&includePrePost=false",
		ticker, intervalo, de, ate)
	corpo, status, err := baixar(url)
	if err != nil {
		return nil, fmt.Errorf("Yahoo Finance fora do ar? (%v)", err)
	}
	var r respYahoo
	if err := json.Unmarshal(corpo, &r); err != nil {
		return nil, fmt.Errorf("resposta inválida do Yahoo (HTTP %d)", status)
	}
	if status == 404 || (len(r.Chart.Result) == 0 && r.Chart.Error != nil && r.Chart.Error.Code == "Not Found") {
		return nil, errNaoEncontrado
	}
	if len(r.Chart.Result) == 0 {
		msg := "sem dados"
		if r.Chart.Error != nil {
			msg = r.Chart.Error.Description
		}
		return nil, errors.New(msg)
	}
	return &r, nil
}

func val(p []*float64, i int) float64 {
	if i < len(p) && p[i] != nil {
		return *p[i]
	}
	return math.NaN()
}

// barrasYahoo converte a resposta em barras no relógio da B3.
func barrasYahoo(r *respYahoo, diaria bool) []Barra {
	res := r.Chart.Result[0]
	if len(res.Indicators.Quote) == 0 {
		return nil
	}
	q := res.Indicators.Quote[0]
	off := res.Meta.GmtOffset
	if off == 0 {
		off = -3 * 3600
	}
	var out []Barra
	for i, ts := range res.Timestamp {
		c := val(q.Close, i)
		if math.IsNaN(c) || c <= 0 {
			continue
		}
		o, h, l := val(q.Open, i), val(q.High, i), val(q.Low, i)
		if math.IsNaN(o) || o <= 0 {
			o = c
		}
		if math.IsNaN(h) || h <= 0 {
			h = math.Max(o, c)
		}
		if math.IsNaN(l) || l <= 0 {
			l = math.Min(o, c)
		}
		v := val(q.Volume, i)
		if math.IsNaN(v) {
			v = 0
		}
		t := ts + off
		if diaria {
			t = t - ((t%86400)+86400)%86400 // meia-noite do dia
		}
		out = append(out, Barra{T: t, Tf: t, O: o, H: math.Max(h, math.Max(o, c)), L: math.Min(l, math.Min(o, c)), C: c, V: v})
	}
	sort.Slice(out, func(i, j int) bool { return out[i].T < out[j].T })
	// remove duplicados (Yahoo às vezes repete o último pregão)
	limpo := out[:0]
	for _, b := range out {
		if len(limpo) > 0 && limpo[len(limpo)-1].T == b.T {
			limpo[len(limpo)-1] = b
			continue
		}
		limpo = append(limpo, b)
	}
	return limpo
}

func diaDe(t int64) string { return time.Unix(t, 0).UTC().Format("2006-01-02") }

// ---------------------------------------------------------------------------
// Série diária corrigida (cache em memória)
// ---------------------------------------------------------------------------

var (
	cacheDiario   = map[string]*diario{}
	cacheDiarioMu sync.Mutex
)

func obterDiario(ticker string) (*diario, error) {
	cacheDiarioMu.Lock()
	d, ok := cacheDiario[ticker]
	cacheDiarioMu.Unlock()
	// recalibra se ficou velho ou se a B3 terminou de baixar mais meses desde então
	if ok && time.Since(d.criado) < 10*time.Minute && !(prefetchTerminouDepois(d.criado)) {
		return d, nil
	}
	r, err := yahooChart(ticker, "1d", 0, time.Now().Unix()+86400)
	if err != nil {
		return nil, err
	}
	res := r.Chart.Result[0]
	d = &diario{criado: time.Now(), brutas: map[string]float64{}}
	d.nome = res.Meta.LongName
	if d.nome == "" {
		d.nome = res.Meta.ShortName
	}
	barras := barrasYahoo(r, true)
	if len(barras) == 0 {
		return nil, errors.New("o Yahoo não tem preços para este ativo")
	}
	barras, d.descart = limparForaDeEscala(barras)
	for _, s := range res.Events.Splits {
		if s.Denominator > 0 && s.Numerator > 0 {
			dia := time.Unix(s.Date+res.Meta.GmtOffset, 0).UTC()
			d.splits = append(d.splits, Split{Dia: time.Date(dia.Year(), dia.Month(), dia.Day(), 0, 0, 0, 0, time.UTC), Fator: s.Numerator / s.Denominator})
		}
	}
	for _, dv := range res.Events.Dividends {
		ex := time.Unix(dv.Date+res.Meta.GmtOffset, 0).UTC()
		exDia := time.Date(ex.Year(), ex.Month(), ex.Day(), 0, 0, 0, 0, time.UTC).Unix()
		// data com = pregão anterior à data ex
		dc := exDia - 86400
		for i := len(barras) - 1; i >= 0; i-- {
			if barras[i].T < exDia {
				dc = barras[i].T
				break
			}
		}
		d.divYah = append(d.divYah, Provento{DataCom: diaDe(dc), Valor: dv.Amount, Tipo: "Rendimento"})
	}
	for _, b := range barras {
		d.brutas[diaDe(b.T)] = b.C
	}
	d.barras, d.calibr = calibrarComB3(ticker, barras, d.splits)
	cacheDiarioMu.Lock()
	cacheDiario[ticker] = d
	cacheDiarioMu.Unlock()
	return d, nil
}

// limparForaDeEscala descarta pregões com preço absurdo (erros de escala do Yahoo).
func limparForaDeEscala(b []Barra) ([]Barra, int) {
	if len(b) < 10 {
		return b, 0
	}
	n := len(b)
	ok := make([]bool, n)
	janela := make([]float64, 0, 21)
	for i := range b {
		janela = janela[:0]
		for j := max(0, i-10); j <= min(n-1, i+10); j++ {
			janela = append(janela, b[j].C)
		}
		sort.Float64s(janela)
		med := janela[len(janela)/2]
		r := b[i].C / med
		ok[i] = r > 0.6 && r < 1.6
	}
	out := make([]Barra, 0, n)
	for i := range b {
		if ok[i] {
			out = append(out, b[i])
		}
	}
	return out, n - len(out)
}

// calibrarComB3 corrige o preço do Yahoo pelo fechamento oficial da B3 no último
// pregão de cada mês. O "close" do Yahoo para FIIs vem levemente ajustado em anos
// anteriores; o fator B3/Yahoo do mês é aplicado a todas as barras do mês.
func calibrarComB3(ticker string, barras []Barra, splits []Split) ([]Barra, int) {
	// último pregão de cada mês na série do Yahoo
	ultimoDoMes := map[string]Barra{}
	var meses []string
	for _, b := range barras {
		m := diaDe(b.T)[:7]
		if _, ok := ultimoDoMes[m]; !ok {
			meses = append(meses, m)
		}
		ultimoDoMes[m] = b
	}
	fator := map[string]float64{}
	for _, m := range meses {
		b := ultimoDoMes[m]
		dia := time.Unix(b.T, 0).UTC()
		oficiais, pronto := b3DiaEmCache(dia)
		if !pronto || oficiais == nil {
			continue
		}
		cot, ok := oficiais[ticker]
		if !ok {
			continue
		}
		p := cot.Fech / fatorSplit(splits, dia)
		f := p / b.C
		if f > 0.8 && f < 1.25 {
			fator[m] = f
		}
	}
	// meses sem amostra: usam o fator do mês seguinte com amostra (o ajuste do Yahoo
	// é retroativo, vale do evento para trás); sem nenhum depois, 1.
	fm := map[string]float64{}
	prox := 1.0
	for i := len(meses) - 1; i >= 0; i-- {
		if f, ok := fator[meses[i]]; ok {
			prox = f
		}
		fm[meses[i]] = prox
	}
	out := make([]Barra, len(barras))
	for i, b := range barras {
		f := fm[diaDe(b.T)[:7]]
		out[i] = Barra{T: b.T, Tf: b.Tf, O: b.O * f, H: b.H * f, L: b.L * f, C: b.C * f, V: b.V}
	}
	return out, len(fator)
}

func fatorSplit(splits []Split, dia time.Time) float64 {
	f := 1.0
	for _, s := range splits {
		if dia.Before(s.Dia) {
			f *= s.Fator
		}
	}
	return f
}

// fatorDoMes devolve o fator de correção aplicado num mês (para barras intradiárias).
func (d *diario) fatorDoMes() map[string]float64 {
	fm := map[string]float64{}
	for _, b := range d.barras {
		bruto := d.brutas[diaDe(b.T)]
		if bruto > 0 {
			fm[diaDe(b.T)[:7]] = b.C / bruto
		}
	}
	return fm
}

// ---------------------------------------------------------------------------
// Séries por intervalo
// ---------------------------------------------------------------------------

type Serie struct {
	Ticker     string     `json:"ticker"`
	Nome       string     `json:"nome"`
	Intervalo  string     `json:"intervalo"`
	Barras     []Barra    `json:"barras"`
	Proventos  []Provento `json:"proventos"`
	Fonte      string     `json:"fonteProventos"`
	Avisos     []string   `json:"avisos"`
	Calibrados int        `json:"mesesCalibrados"`
	Limite     string     `json:"limite,omitempty"`
}

var limites = map[string]string{
	"1m":  "1 minuto: o Yahoo só guarda os últimos ~30 dias",
	"5m":  "5 minutos: o Yahoo só guarda os últimos 60 dias",
	"15m": "15 minutos: o Yahoo só guarda os últimos 60 dias",
	"1h":  "1 hora: o Yahoo só guarda os últimos 2 anos",
}

type cacheIntra struct {
	barras []Barra
	quando time.Time
}

var (
	intraCache   = map[string]cacheIntra{}
	intraCacheMu sync.Mutex
)

func serieIntradiaria(ticker, intervalo string, d *diario) ([]Barra, error) {
	chave := ticker + "|" + intervalo
	intraCacheMu.Lock()
	c, ok := intraCache[chave]
	intraCacheMu.Unlock()
	if ok && time.Since(c.quando) < 2*time.Minute {
		return c.barras, nil
	}
	agora := time.Now().Unix()
	var janelas [][2]int64
	switch intervalo {
	case "1m":
		// 7 dias por pedido, até ~30 dias para trás
		for k := 0; k < 5; k++ {
			ate := agora - int64(k)*7*86400
			janelas = append(janelas, [2]int64{ate - 7*86400 + 60, ate})
		}
	case "5m", "15m":
		janelas = [][2]int64{{agora - 59*86400, agora}}
	case "1h":
		janelas = [][2]int64{{agora - 729*86400, agora}}
	default:
		return nil, fmt.Errorf("intervalo desconhecido: %s", intervalo)
	}
	yInt := intervalo
	if intervalo == "1h" {
		yInt = "60m"
	}
	var todas []Barra
	var algumOK bool
	var ultimoErr error
	for _, j := range janelas {
		r, err := yahooChart(ticker, yInt, j[0], j[1])
		if err != nil {
			ultimoErr = err
			continue // janelas mais antigas que o limite do Yahoo dão erro: tudo bem
		}
		algumOK = true
		todas = append(todas, barrasYahoo(r, false)...)
	}
	if !algumOK {
		if ultimoErr == nil {
			ultimoErr = errors.New("sem dados")
		}
		return nil, ultimoErr
	}
	sort.Slice(todas, func(i, j int) bool { return todas[i].T < todas[j].T })
	passo := map[string]int64{"1m": 60, "5m": 300, "15m": 900, "1h": 3600}[intervalo]
	fm := d.fatorDoMes()
	fechDia := map[string]float64{}
	for _, b := range d.barras {
		fechDia[diaDe(b.T)] = b.C
	}
	var out []Barra
	for _, b := range todas {
		// a barra em andamento do Yahoo não cai no múltiplo do intervalo: alinha
		b.T -= ((b.T % passo) + passo) % passo
		f, ok := fm[diaDe(b.T)[:7]]
		if !ok {
			f = 1
		}
		b.O, b.H, b.L, b.C = b.O*f, b.H*f, b.L*f, b.C*f
		if len(out) > 0 && out[len(out)-1].T == b.T {
			out[len(out)-1] = mesclar(out[len(out)-1], b)
			continue
		}
		// descarta barras fora de escala em relação ao fechamento do dia
		if ref, ok := fechDia[diaDe(b.T)]; ok && ref > 0 {
			r := b.C / ref
			if r < 0.7 || r > 1.4 {
				continue
			}
		}
		b.Tf = b.T + passo - 1
		out = append(out, b)
	}
	intraCacheMu.Lock()
	intraCache[chave] = cacheIntra{barras: out, quando: time.Now()}
	intraCacheMu.Unlock()
	return out, nil
}

func mesclar(a, b Barra) Barra {
	a.H = math.Max(a.H, b.H)
	a.L = math.Min(a.L, b.L)
	a.C = b.C
	a.V += b.V
	return a
}

// agregar junta barras diárias em semanas, meses ou anos.
func agregar(diarias []Barra, intervalo string) []Barra {
	chave := func(t int64) string {
		d := time.Unix(t, 0).UTC()
		switch intervalo {
		case "1wk":
			// semana começando na segunda-feira
			wd := (int(d.Weekday()) + 6) % 7
			return d.AddDate(0, 0, -wd).Format("2006-01-02")
		case "1mo":
			return d.Format("2006-01")
		default:
			return d.Format("2006")
		}
	}
	var out []Barra
	ultima := ""
	for _, b := range diarias {
		k := chave(b.T)
		if k != ultima {
			out = append(out, b)
			ultima = k
			continue
		}
		u := &out[len(out)-1]
		*u = mesclar(*u, b)
		u.Tf = b.Tf
	}
	return out
}

func montarSerie(ticker, intervalo string) (*Serie, error) {
	d, err := obterDiario(ticker)
	if err != nil {
		return nil, err
	}
	s := &Serie{Ticker: ticker, Nome: d.nome, Intervalo: intervalo, Calibrados: d.calibr}
	if d.descart > 0 {
		s.Avisos = append(s.Avisos, fmt.Sprintf("%d pregões com preço fora de escala no Yahoo foram descartados.", d.descart))
	}
	switch intervalo {
	case "1d":
		s.Barras = d.barras
	case "1wk", "1mo", "1y":
		s.Barras = agregar(d.barras, intervalo)
	default:
		s.Barras, err = serieIntradiaria(ticker, intervalo, d)
		if err != nil {
			return nil, fmt.Errorf("sem dados de %s para %s: %v", intervalo, ticker, err)
		}
		s.Limite = limites[intervalo]
	}
	s.Proventos, s.Fonte, err = proventos(ticker)
	if err != nil || len(s.Proventos) == 0 {
		if err != nil {
			s.Avisos = append(s.Avisos, "Investidor10 indisponível ("+err.Error()+"); rendimentos do Yahoo Finance.")
		}
		s.Proventos, s.Fonte = d.divYah, "Yahoo Finance"
	}
	if s.Barras == nil {
		s.Barras = []Barra{}
	}
	return s, nil
}

// ---------------------------------------------------------------------------
// Investidor10: histórico de rendimentos
// ---------------------------------------------------------------------------

var (
	reLinha   = regexp.MustCompile(`(?s)<tr[^>]*>(.*?)</tr>`)
	reCelula  = regexp.MustCompile(`(?s)<td[^>]*>(.*?)</td>`)
	reTag     = regexp.MustCompile(`(?s)<[^>]+>`)
	reEspaco  = regexp.MustCompile(`\s+`)
	reValorBR = regexp.MustCompile(`\d[\d.]*,\d+`)
	reDataBR  = regexp.MustCompile(`^\d{2}/\d{2}/\d{4}$`)

	provCache   = map[string]cacheProv{}
	provCacheMu sync.Mutex
)

// validadeProventosDisco: por quanto tempo os rendimentos guardados em disco valem (0 = não usa disco).
var validadeProventosDisco time.Duration

type cacheProv struct {
	lista  []Provento
	quando time.Time
}

func dataBRparaISO(s string) string {
	s = strings.TrimSpace(s)
	if !reDataBR.MatchString(s) {
		return ""
	}
	return s[6:10] + "-" + s[3:5] + "-" + s[0:2]
}

func numeroBR(s string) (float64, error) {
	return strconv.ParseFloat(strings.ReplaceAll(strings.ReplaceAll(s, ".", ""), ",", "."), 64)
}

// proventos: rendimentos de um FII.
func proventos(ticker string) ([]Provento, string, error) { return proventosDe(ticker, "") }

// proventosDe: histórico de proventos no Investidor10 (classe "" = FII, "a" = ação).
func proventosDe(ticker, classe string) ([]Provento, string, error) {
	provCacheMu.Lock()
	c, ok := provCache[ticker]
	provCacheMu.Unlock()
	if ok && time.Since(c.quando) < 30*time.Minute {
		return c.lista, "Investidor10", nil
	}
	// no modo exportação os rendimentos ficam guardados em disco por algumas horas
	// (mudam no máximo uma vez por mês e a página do Investidor10 é pesada)
	arqProv := filepath.Join(pastaCache, "proventos", ticker+".json")
	if validadeProventosDisco > 0 {
		if st, err := os.Stat(arqProv); err == nil && time.Since(st.ModTime()) < validadeProventosDisco {
			var lista []Provento
			if raw, err := os.ReadFile(arqProv); err == nil && json.Unmarshal(raw, &lista) == nil && len(lista) > 0 {
				return lista, "Investidor10", nil
			}
		}
	}
	caminho := "fiis"
	if classe == "a" {
		caminho = "acoes"
	}
	corpo, status, err := baixar("https://investidor10.com.br/" + caminho + "/" + strings.ToLower(ticker) + "/")
	if err != nil {
		return nil, "", err
	}
	if status != 200 {
		return nil, "", fmt.Errorf("HTTP %d", status)
	}
	html := string(corpo)
	i := strings.Index(html, "table-dividends-history")
	if i < 0 {
		return nil, "", errors.New("tabela de rendimentos não encontrada")
	}
	fim := strings.Index(html[i:], "</table>")
	if fim < 0 {
		fim = len(html) - i
	}
	var lista []Provento
	for _, tr := range reLinha.FindAllStringSubmatch(html[i:i+fim], -1) {
		tds := reCelula.FindAllStringSubmatch(tr[1], -1)
		if len(tds) < 4 {
			continue
		}
		cel := make([]string, len(tds))
		for k, td := range tds {
			cel[k] = strings.TrimSpace(reEspaco.ReplaceAllString(reTag.ReplaceAllString(td[1], " "), " "))
		}
		dc := dataBRparaISO(cel[1])
		v := reValorBR.FindString(cel[3])
		if dc == "" || v == "" {
			continue
		}
		valor, err := numeroBR(v)
		if err != nil {
			continue
		}
		lista = append(lista, Provento{DataCom: dc, Pagamento: dataBRparaISO(cel[2]), Valor: valor, Tipo: cel[0]})
	}
	sort.Slice(lista, func(a, b int) bool { return lista[a].DataCom < lista[b].DataCom })
	provCacheMu.Lock()
	provCache[ticker] = cacheProv{lista: lista, quando: time.Now()}
	provCacheMu.Unlock()
	if validadeProventosDisco > 0 && len(lista) > 0 {
		if raw, err := json.Marshal(lista); err == nil {
			os.WriteFile(arqProv, raw, 0o644)
		}
	}
	return lista, "Investidor10", nil
}

// ---------------------------------------------------------------------------
// B3: arquivos oficiais de cotação diária (COTAHIST), com cache em disco
// ---------------------------------------------------------------------------

type CotB3 struct {
	Fech   float64 `json:"f"`
	Nome   string  `json:"n"`
	Classe string  `json:"k,omitempty"` // "" = FII, "a" = ação (ON, PN ou unit)
}

var (
	pastaCache string
	b3Mem      = map[string]map[string]CotB3{} // dia -> ticker -> cotação (nil = sem pregão)
	b3MemOK    = map[string]bool{}
	b3Mu       sync.Mutex
	b3Baixando = map[string]*sync.WaitGroup{}
)

// dirB3: pasta do cache diário da B3 (v2 = FIIs e ações; a primeira versão só tinha FIIs)
const dirB3 = "b3v2"

var reAcao = regexp.MustCompile(`^[A-Z]{4}(3|4|5|6|7|8|11)$`)

func iniciarCache() {
	base, err := os.UserCacheDir()
	if err != nil || base == "" {
		base = os.TempDir()
	}
	pastaCache = filepath.Join(base, "FIIGrafico")
	if p := os.Getenv("FIIGRAFICO_CACHE"); p != "" {
		pastaCache = p
	}
	os.MkdirAll(filepath.Join(pastaCache, dirB3), 0o755)
	os.MkdirAll(filepath.Join(pastaCache, "proventos"), 0o755)
}

// b3DiaEmCache devolve o dia se já estiver em memória/disco, sem baixar.
func b3DiaEmCache(dia time.Time) (map[string]CotB3, bool) {
	k := dia.Format("2006-01-02")
	b3Mu.Lock()
	defer b3Mu.Unlock()
	if b3MemOK[k] {
		return b3Mem[k], true
	}
	if dados, ok := lerB3Disco(k); ok {
		b3Mem[k], b3MemOK[k] = dados, true
		return dados, true
	}
	return nil, false
}

func lerB3Disco(k string) (map[string]CotB3, bool) {
	raw, err := os.ReadFile(filepath.Join(pastaCache, dirB3, k+".json"))
	if err != nil {
		return nil, false
	}
	var dados map[string]CotB3
	if json.Unmarshal(raw, &dados) != nil {
		return nil, false
	}
	return dados, true
}

// b3Dia baixa (ou lê do cache) as cotações de FIIs de um pregão. nil = não houve pregão.
func b3Dia(dia time.Time) (map[string]CotB3, error) {
	if d, ok := b3DiaEmCache(dia); ok {
		return d, nil
	}
	k := dia.Format("2006-01-02")
	b3Mu.Lock()
	if wg, ok := b3Baixando[k]; ok {
		b3Mu.Unlock()
		wg.Wait()
		if d, ok := b3DiaEmCache(dia); ok {
			return d, nil
		}
		return nil, errors.New("falha ao baixar")
	}
	wg := &sync.WaitGroup{}
	wg.Add(1)
	b3Baixando[k] = wg
	b3Mu.Unlock()
	defer func() {
		b3Mu.Lock()
		delete(b3Baixando, k)
		b3Mu.Unlock()
		wg.Done()
	}()

	url := "https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_D" + dia.Format("02012006") + ".ZIP"
	corpo, status, err := baixar(url)
	if err != nil {
		return nil, err
	}
	var dados map[string]CotB3
	if status == 200 {
		dados, err = lerCotahist(corpo)
		if err != nil {
			return nil, err
		}
	} else if status != 404 {
		return nil, fmt.Errorf("HTTP %d", status)
	}
	hoje := time.Now().In(fusoB3)
	hojeUTC := time.Date(hoje.Year(), hoje.Month(), hoje.Day(), 0, 0, 0, 0, time.UTC)
	// um 404 de hoje ou de dias muito recentes pode ser só o arquivo que ainda não saiu
	if dados != nil || dia.Before(hojeUTC.AddDate(0, 0, -4)) {
		raw, _ := json.Marshal(dados)
		os.WriteFile(filepath.Join(pastaCache, dirB3, k+".json"), raw, 0o644)
		b3Mu.Lock()
		b3Mem[k], b3MemOK[k] = dados, true
		b3Mu.Unlock()
	}
	return dados, nil
}

func lerCotahist(zipado []byte) (map[string]CotB3, error) {
	zr, err := zip.NewReader(bytes.NewReader(zipado), int64(len(zipado)))
	if err != nil || len(zr.File) == 0 {
		return nil, errors.New("arquivo da B3 inválido")
	}
	f, err := zr.File[0].Open()
	if err != nil {
		return nil, err
	}
	defer f.Close()
	raw, err := io.ReadAll(f)
	if err != nil {
		return nil, err
	}
	dados := map[string]CotB3{}
	for _, linha := range strings.Split(string(raw), "\n") {
		linha = strings.TrimRight(linha, "\r")
		// registro 01; CODBDI 12 = fundos imobiliários, 02 = ações do lote padrão (ON, PN, units)
		if len(linha) < 217 || !strings.HasPrefix(linha, "01") {
			continue
		}
		classe := ""
		switch linha[10:12] {
		case "12":
		case "02":
			classe = "a"
		default:
			continue
		}
		tk := strings.TrimSpace(linha[12:24])
		if classe == "a" && !reAcao.MatchString(tk) {
			continue
		}
		fech, err1 := strconv.ParseInt(strings.TrimSpace(linha[108:121]), 10, 64)
		fator, err2 := strconv.ParseInt(strings.TrimSpace(linha[210:217]), 10, 64)
		if err1 != nil {
			continue
		}
		if err2 != nil || fator <= 0 {
			fator = 1
		}
		nome := latin1(linha[27:39])
		dados[tk] = CotB3{Fech: float64(fech) / 100 / float64(fator), Nome: strings.TrimSpace(nome), Classe: classe}
	}
	return dados, nil
}

func latin1(s string) string {
	r := make([]rune, len(s))
	for i := 0; i < len(s); i++ {
		r[i] = rune(s[i])
	}
	return string(r)
}

// ---------------------------------------------------------------------------
// Pré-carga: último pregão de cada mês desde 2010 (fica em cache para sempre)
// ---------------------------------------------------------------------------

var (
	preMu       sync.Mutex
	preTotal    int
	preFeitos   int
	preFim      time.Time
	preIniciado bool
)

func prefetchTerminouDepois(t time.Time) bool {
	preMu.Lock()
	defer preMu.Unlock()
	return !preFim.IsZero() && preFim.After(t)
}

func statusPrefetch() (int, int, bool) {
	preMu.Lock()
	defer preMu.Unlock()
	return preFeitos, preTotal, !preFim.IsZero()
}

func iniciarPrefetch() {
	preMu.Lock()
	if preIniciado {
		preMu.Unlock()
		return
	}
	preIniciado = true
	preMu.Unlock()

	hoje := time.Now().In(fusoB3)
	var meses []time.Time // último dia de cada mês, do mais recente para o mais antigo
	for m := time.Date(hoje.Year(), hoje.Month(), 1, 0, 0, 0, 0, time.UTC); m.Year() >= 2010; m = m.AddDate(0, -1, 0) {
		ultimo := m.AddDate(0, 1, -1)
		hojeUTC := time.Date(hoje.Year(), hoje.Month(), hoje.Day(), 0, 0, 0, 0, time.UTC)
		if ultimo.After(hojeUTC) {
			ultimo = hojeUTC
		}
		meses = append(meses, ultimo)
	}
	preMu.Lock()
	preTotal = len(meses)
	preMu.Unlock()

	fila := make(chan time.Time)
	var wg sync.WaitGroup
	for w := 0; w < 6; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for dia := range fila {
				// recua até achar um pregão (fim de semana, feriado)
				for k := 0; k < 8; k++ {
					d := dia.AddDate(0, 0, -k)
					if d.Weekday() == time.Saturday || d.Weekday() == time.Sunday {
						continue
					}
					dados, err := b3Dia(d)
					if err == nil && dados != nil {
						break
					}
				}
				preMu.Lock()
				preFeitos++
				preMu.Unlock()
			}
		}()
	}
	for _, m := range meses {
		fila <- m
	}
	close(fila)
	wg.Wait()
	preMu.Lock()
	preFim = time.Now()
	preMu.Unlock()
	logf("pré-carga da B3 concluída: %d meses", len(meses))
}

// ---------------------------------------------------------------------------
// Lista de FIIs (do último pregão disponível na B3)
// ---------------------------------------------------------------------------

type FII struct {
	Ticker string `json:"ticker"`
	Nome   string `json:"nome"`
	Classe string `json:"classe,omitempty"` // "" = FII, "a" = ação
}

var (
	listaAtivos   []FII
	listaAtivosMu sync.Mutex
)

// obterListaFIIs: só os fundos imobiliários.
func obterListaFIIs() ([]FII, error) { return obterLista("") }

// obterListaAcoes: ações do lote padrão (ON, PN e units).
func obterListaAcoes() ([]FII, error) { return obterLista("a") }

func obterLista(classe string) ([]FII, error) {
	todos, err := obterListaTodos()
	if err != nil {
		return nil, err
	}
	var out []FII
	for _, f := range todos {
		if f.Classe == classe {
			out = append(out, f)
		}
	}
	return out, nil
}

func obterListaTodos() ([]FII, error) {
	listaAtivosMu.Lock()
	defer listaAtivosMu.Unlock()
	if len(listaAtivos) > 0 {
		return listaAtivos, nil
	}
	hoje := time.Now().In(fusoB3)
	dia := time.Date(hoje.Year(), hoje.Month(), hoje.Day(), 0, 0, 0, 0, time.UTC)
	vistos := map[string]FII{}
	achados := 0
	// junta os últimos pregões, para pegar também fundos que não negociaram num dia
	for k := 0; k < 25 && achados < 5; k++ {
		d := dia.AddDate(0, 0, -k)
		if d.Weekday() == time.Saturday || d.Weekday() == time.Sunday {
			continue
		}
		dados, err := b3Dia(d)
		if err != nil || dados == nil {
			continue
		}
		achados++
		for tk, c := range dados {
			if _, ok := vistos[tk]; !ok {
				vistos[tk] = FII{Ticker: tk, Nome: c.Nome, Classe: c.Classe}
			}
		}
	}
	if len(vistos) == 0 {
		return nil, errors.New("não foi possível baixar a lista de ativos da B3")
	}
	lista := make([]FII, 0, len(vistos))
	for _, f := range vistos {
		lista = append(lista, f)
	}
	sort.Slice(lista, func(i, j int) bool { return lista[i].Ticker < lista[j].Ticker })
	listaAtivos = lista
	return lista, nil
}
