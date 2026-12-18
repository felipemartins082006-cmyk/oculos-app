package main

// Modo exportação: gera os arquivos JSON que o site lê.
//
//	go run . exportar <pasta>
//
// Cria (ou atualiza) na pasta:
//
//	meta.json        quando foi atualizado
//	fiis.json        lista de FIIs com o resumo de preço ÷ dividendo (tabela do site)
//	f/<TICKER>.json  nome, rendimentos, barras diárias (todo o histórico) e de 1 hora (2 anos)
//	i/<TICKER>.json  barras de 5 minutos (60 dias) e de 1 minuto (~30 dias)
//
// Se um fundo falhar, o arquivo anterior dele fica como estava.

import (
	"encoding/json"
	"fmt"
	"math"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

// Resumo de um FII para a tabela do site.
type Resumo struct {
	Ticker  string  `json:"t"`
	Nome    string  `json:"n"`
	Preco   float64 `json:"p"`             // último fechamento
	Dia     string  `json:"d"`             // data do último fechamento
	Div     float64 `json:"dv,omitempty"`  // rendimento do último mês
	DataCom string  `json:"dc,omitempty"`  // data com do último rendimento
	PD      float64 `json:"pd,omitempty"`  // preço ÷ dividendo atual
	Media   float64 `json:"md,omitempty"`  // média histórica do P/D mensal
	Media12 float64 `json:"m12,omitempty"` // média dos últimos 12 meses
	Min     float64 `json:"mn,omitempty"`
	Max     float64 `json:"mx,omitempty"`
	Pct     float64 `json:"pc"`            // % dos meses com P/D menor que o atual
	Meses   int     `json:"nm"`            // meses com rendimento no histórico
	DY12    float64 `json:"dy,omitempty"`  // rendimentos dos últimos 12 meses ÷ preço, em %
	Volume  float64 `json:"vol,omitempty"` // volume financeiro médio diário (R$, 21 pregões)
	Fonte   string  `json:"fo,omitempty"`
}

func r3(x float64) float64 { return math.Round(x*1000) / 1000 }
func r1(x float64) float64 { return math.Round(x*10) / 10 }

// barras compactas: [tempo, abertura, máxima, mínima, fechamento, volume]
// tempo em dias (diárias) ou minutos (intradiárias) desde 1970, no relógio da B3.
func compactar(b []Barra, unidade int64) [][]float64 {
	out := make([][]float64, len(b))
	for i, x := range b {
		out[i] = []float64{float64(x.T / unidade), r3(x.O), r3(x.H), r3(x.L), r3(x.C), math.Round(x.V)}
	}
	return out
}

func gravarJSON(caminho string, v any) error {
	raw, err := json.Marshal(v)
	if err != nil {
		return err
	}
	tmp := caminho + ".tmp"
	if err := os.WriteFile(tmp, raw, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, caminho)
}

func exportar(pasta string) error {
	inicio := time.Now()
	validadeProventosDisco = 20 * time.Hour
	for _, sub := range []string{"f", "i"} {
		if err := os.MkdirAll(filepath.Join(pasta, sub), 0o755); err != nil {
			return err
		}
	}
	logf("baixando cotações oficiais da B3 (fim de cada mês)...")
	iniciarPrefetch()
	lista, err := obterListaFIIs()
	if err != nil {
		return err
	}
	logf("%d FIIs na lista da B3", len(lista))

	// resumos anteriores (ficam para quem falhar desta vez)
	anteriores := map[string]Resumo{}
	if raw, err := os.ReadFile(filepath.Join(pasta, "fiis.json")); err == nil {
		var velhos []Resumo
		if json.Unmarshal(raw, &velhos) == nil {
			for _, r := range velhos {
				anteriores[r.Ticker] = r
			}
		}
	}

	var (
		mu      sync.Mutex
		resumos = map[string]Resumo{}
		falhas  []string
		wg      sync.WaitGroup
		fila    = make(chan FII)
	)
	for w := 0; w < 4; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for f := range fila {
				r, err := exportarFII(pasta, f)
				mu.Lock()
				if err != nil {
					falhas = append(falhas, f.Ticker+": "+err.Error())
					if velho, ok := anteriores[f.Ticker]; ok {
						resumos[f.Ticker] = velho
					}
				} else {
					resumos[f.Ticker] = r
				}
				mu.Unlock()
			}
		}()
	}
	for _, f := range lista {
		fila <- f
	}
	close(fila)
	wg.Wait()

	saida := make([]Resumo, 0, len(resumos))
	for _, r := range resumos {
		saida = append(saida, r)
	}
	sort.Slice(saida, func(i, j int) bool { return saida[i].Ticker < saida[j].Ticker })
	if err := gravarJSON(filepath.Join(pasta, "fiis.json"), saida); err != nil {
		return err
	}
	feitos, _, _ := statusPrefetch()
	meta := map[string]any{
		"atualizado": time.Now().In(fusoB3).Format("2006-01-02T15:04:05-07:00"),
		"fiis":       len(saida),
		"falhas":     len(falhas),
		"mesesB3":    feitos,
		"segundos":   int(time.Since(inicio).Seconds()),
	}
	if err := gravarJSON(filepath.Join(pasta, "meta.json"), meta); err != nil {
		return err
	}
	sort.Strings(falhas)
	for _, f := range falhas {
		logf("falhou %s", f)
	}
	logf("pronto: %d FIIs, %d falhas, %s", len(saida), len(falhas), time.Since(inicio).Round(time.Second))
	if len(saida) == 0 {
		return fmt.Errorf("nenhum FII exportado")
	}
	return nil
}

func exportarFII(pasta string, f FII) (Resumo, error) {
	tk := f.Ticker
	d, err := obterDiario(tk)
	if err != nil {
		return Resumo{}, err
	}
	prov, fonte, err := proventos(tk)
	var avisos []string
	if err != nil || len(prov) == 0 {
		prov, fonte = d.divYah, "Yahoo Finance"
	}
	if d.descart > 0 {
		avisos = append(avisos, fmt.Sprintf("%d pregões com preço fora de escala no Yahoo foram descartados.", d.descart))
	}
	nome := d.nome
	if nome == "" {
		nome = f.Nome
	}

	provC := make([][]any, len(prov))
	for i, p := range prov {
		provC[i] = []any{p.DataCom, p.Valor, p.Tipo}
	}
	arq := map[string]any{
		"tk": tk, "nome": nome, "fonte": fonte, "avisos": avisos,
		"prov": provC, "d": compactar(d.barras, 86400),
	}
	if h, err := serieIntradiaria(tk, "1h", d); err == nil {
		arq["h"] = compactar(h, 60)
	}
	if err := gravarJSON(filepath.Join(pasta, "f", tk+".json"), arq); err != nil {
		return Resumo{}, err
	}
	intra := map[string]any{}
	for _, iv := range []string{"5m", "1m"} {
		if b, err := serieIntradiaria(tk, iv, d); err == nil {
			intra["m"+strings.TrimSuffix(iv, "m")] = compactar(b, 60)
		}
	}
	if len(intra) > 0 {
		if err := gravarJSON(filepath.Join(pasta, "i", tk+".json"), intra); err != nil {
			return Resumo{}, err
		}
	}
	r := resumir(tk, nome, d.barras, prov)
	r.Fonte = fonte
	return r, nil
}

// resumir calcula o P/D atual e o histórico mensal (preço na data com ÷ rendimento do mês).
func resumir(tk, nome string, barras []Barra, prov []Provento) Resumo {
	r := Resumo{Ticker: tk, Nome: nome}
	if len(barras) == 0 {
		return r
	}
	ult := barras[len(barras)-1]
	r.Preco, r.Dia = r3(ult.C), diaDe(ult.T)
	// volume financeiro médio dos últimos 21 pregões
	var vol float64
	n := 0
	for i := len(barras) - 1; i >= 0 && n < 21; i-- {
		vol += barras[i].V * barras[i].C
		n++
	}
	if n > 0 {
		r.Volume = math.Round(vol / float64(n))
	}

	type mes struct {
		dataCom string
		valor   float64
	}
	porMes := map[string]*mes{}
	for _, p := range prov {
		if strings.Contains(strings.ToLower(p.Tipo), "amortiza") || p.Valor <= 0 || len(p.DataCom) < 10 {
			continue
		}
		k := p.DataCom[:7]
		m := porMes[k]
		if m == nil {
			m = &mes{}
			porMes[k] = m
		}
		m.valor += p.Valor
		if p.DataCom > m.dataCom {
			m.dataCom = p.DataCom
		}
	}
	chaves := make([]string, 0, len(porMes))
	for k := range porMes {
		chaves = append(chaves, k)
	}
	sort.Strings(chaves)
	if len(chaves) == 0 {
		return r
	}

	// preço de fechamento no último pregão até a data com (no máximo 7 dias antes)
	precoAte := func(dataCom string) float64 {
		t, err := time.Parse("2006-01-02", dataCom)
		if err != nil {
			return 0
		}
		alvo := t.Unix()
		i := sort.Search(len(barras), func(i int) bool { return barras[i].T > alvo }) - 1
		if i < 0 || alvo-barras[i].T > 7*86400 {
			return 0
		}
		return barras[i].C
	}
	var serie []float64
	for _, k := range chaves {
		m := porMes[k]
		if p := precoAte(m.dataCom); p > 0 {
			serie = append(serie, p/m.valor)
		}
	}
	ultMes := porMes[chaves[len(chaves)-1]]
	r.Div, r.DataCom = math.Round(ultMes.valor*10000)/10000, ultMes.dataCom

	// rendimentos dos últimos 12 meses (pela data com)
	ultDia := time.Unix(ult.T, 0).UTC()
	limite := ultDia.AddDate(-1, 0, 0).Format("2006-01-02")
	soma12 := 0.0
	for _, k := range chaves {
		if porMes[k].dataCom > limite {
			soma12 += porMes[k].valor
		}
	}
	if ult.C > 0 {
		r.DY12 = math.Round(10000*soma12/ult.C) / 100
	}
	if dc, err := time.Parse("2006-01-02", ultMes.dataCom); err == nil && ultDia.Sub(dc) <= 70*24*time.Hour {
		r.PD = r1(ult.C / ultMes.valor)
	}
	if len(serie) > 0 {
		soma, mn, mx := 0.0, serie[0], serie[0]
		for _, v := range serie {
			soma += v
			mn, mx = math.Min(mn, v), math.Max(mx, v)
		}
		r.Media, r.Min, r.Max, r.Meses = r1(soma/float64(len(serie))), r1(mn), r1(mx), len(serie)
		ini := max(0, len(serie)-12)
		s12 := 0.0
		for _, v := range serie[ini:] {
			s12 += v
		}
		r.Media12 = r1(s12 / float64(len(serie)-ini))
		if r.PD > 0 {
			menores := 0
			for _, v := range serie {
				if v < r.PD {
					menores++
				}
			}
			r.Pct = math.Round(100 * float64(menores) / float64(len(serie)))
		}
	}
	return r
}
