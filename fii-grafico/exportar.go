package main

// Modo exportação: gera os arquivos JSON que o site lê.
//
//	go run . exportar <pasta>
//
// Cria (ou atualiza) na pasta:
//
//	meta.json        quando foi atualizado
//	ativos.json      FIIs e ações com o resumo de preço ÷ dividendo (ranking e busca do site)
//	fiis.json        só os FIIs (formato da primeira versão do site)
//	mensal.json      fechamento, proventos e liquidez de cada mês de cada ativo (backtest)
//	indices.json     CDI, Ibovespa e IFIX mensais (comparação no backtest)
//	f/<TICKER>.json  nome, proventos, barras diárias (todo o histórico) e de 1 hora (2 anos)
//	i/<TICKER>.json  barras de 5 minutos (60 dias) e de 1 minuto (7 dias)
//
// P/D de FII = preço ÷ rendimento do mês. P/D de ação = preço ÷ média mensal dos
// proventos dos últimos 12 meses (ações pagam de forma irregular).
// Se um ativo falhar, o arquivo anterior dele fica como estava.

import (
	"encoding/json"
	"fmt"
	"math"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Resumo de um ativo para a tabela do site.
type Resumo struct {
	Ticker  string  `json:"t"`
	Classe  string  `json:"k,omitempty"` // "" = FII, "a" = ação
	Nome    string  `json:"n"`
	Preco   float64 `json:"p"`             // último fechamento
	Dia     string  `json:"d"`             // data do último fechamento
	Div     float64 `json:"dv,omitempty"`  // rendimento do último mês (ação: média mensal de 12 meses)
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
	lista, err := obterListaTodos()
	if err != nil {
		return err
	}
	nFII := 0
	for _, f := range lista {
		if f.Classe == "" {
			nFII++
		}
	}
	logf("%d ativos na lista da B3 (%d FIIs, %d ações)", len(lista), nFII, len(lista)-nFII)

	// resumos e meses anteriores (ficam para quem falhar desta vez)
	anteriores := map[string]Resumo{}
	mesesAnt := map[string]Mensal{}
	if raw, err := os.ReadFile(filepath.Join(pasta, "mensal.json")); err == nil {
		var velhos []Mensal
		if json.Unmarshal(raw, &velhos) == nil {
			for _, m := range velhos {
				mesesAnt[m.Ticker] = m
			}
		}
	}
	for _, arq := range []string{"fiis.json", "ativos.json"} {
		raw, err := os.ReadFile(filepath.Join(pasta, arq))
		if err != nil {
			continue
		}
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
		meses   = map[string]Mensal{}
		falhas  []string
		wg      sync.WaitGroup
		fila    = make(chan FII)
	)
	for w := 0; w < 5; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for f := range fila {
				r, m, err := exportarFII(pasta, f)
				mu.Lock()
				if err != nil {
					falhas = append(falhas, f.Ticker+": "+err.Error())
					if velho, ok := anteriores[f.Ticker]; ok {
						resumos[f.Ticker] = velho
					}
					if velho, ok := mesesAnt[f.Ticker]; ok {
						meses[f.Ticker] = velho
					}
				} else {
					resumos[f.Ticker] = r
					if len(m.C) > 0 {
						meses[f.Ticker] = m
					}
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
	if err := gravarJSON(filepath.Join(pasta, "ativos.json"), saida); err != nil {
		return err
	}
	var soFIIs []Resumo
	for _, r := range saida {
		if r.Classe == "" {
			soFIIs = append(soFIIs, r)
		}
	}
	if err := gravarJSON(filepath.Join(pasta, "fiis.json"), soFIIs); err != nil {
		return err
	}
	listaM := make([]Mensal, 0, len(meses))
	for _, m := range meses {
		listaM = append(listaM, m)
	}
	sort.Slice(listaM, func(i, j int) bool { return listaM[i].Ticker < listaM[j].Ticker })
	if err := gravarJSON(filepath.Join(pasta, "mensal.json"), listaM); err != nil {
		return err
	}
	if ind, err := baixarIndices(); err != nil {
		logf("índices: %v (fica o arquivo anterior)", err)
	} else if err := gravarJSON(filepath.Join(pasta, "indices.json"), ind); err != nil {
		return err
	}
	feitos, _, _ := statusPrefetch()
	meta := map[string]any{
		"atualizado": time.Now().In(fusoB3).Format("2006-01-02T15:04:05-07:00"),
		"fiis":       len(soFIIs),
		"acoes":      len(saida) - len(soFIIs),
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
	logf("pronto: %d ativos, %d falhas, %s", len(saida), len(falhas), time.Since(inicio).Round(time.Second))
	if len(saida) == 0 {
		return fmt.Errorf("nenhum ativo exportado")
	}
	return nil
}

func exportarFII(pasta string, f FII) (Resumo, Mensal, error) {
	tk := f.Ticker
	d, err := obterDiario(tk)
	if err != nil {
		return Resumo{}, Mensal{}, err
	}
	prov, fonte, err := proventosDe(tk, f.Classe)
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
		"tk": tk, "k": f.Classe, "nome": nome, "fonte": fonte, "avisos": avisos,
		"prov": provC, "d": compactar(d.barras, 86400),
	}
	if h, err := serieIntradiaria(tk, "1h", d); err == nil {
		arq["h"] = compactar(h, 60)
	}
	if err := gravarJSON(filepath.Join(pasta, "f", tk+".json"), arq); err != nil {
		return Resumo{}, Mensal{}, err
	}
	intra := map[string]any{}
	for _, iv := range []string{"5m", "1m"} {
		if b, err := serieIntradiaria(tk, iv, d); err == nil && len(b) > 0 {
			if iv == "1m" { // 1 minuto: só a última semana (o arquivo fica 3x menor)
				corte := b[len(b)-1].T - 7*86400
				k := sort.Search(len(b), func(i int) bool { return b[i].T >= corte })
				b = b[k:]
			}
			intra["m"+strings.TrimSuffix(iv, "m")] = compactar(b, 60)
		}
	}
	if len(intra) > 0 {
		if err := gravarJSON(filepath.Join(pasta, "i", tk+".json"), intra); err != nil {
			return Resumo{}, Mensal{}, err
		}
	}
	r := resumir(tk, nome, f.Classe, d.barras, prov)
	r.Fonte = fonte
	return r, mensalDe(tk, f.Classe, d.barras, prov), nil
}

// resumir calcula o P/D atual e o histórico mensal (preço na data com ÷ rendimento do mês).
func resumir(tk, nome, classe string, barras []Barra, prov []Provento) Resumo {
	if classe == "a" {
		return resumirAcao(tk, nome, barras, prov)
	}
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
		mn, mx := serie[0], serie[0]
		for _, v := range serie {
			mn, mx = math.Min(mn, v), math.Max(mx, v)
		}
		ini := max(0, len(serie)-12)
		r.Media, r.Min, r.Max, r.Meses = r1(mediaPD(serie)), r1(mn), r1(mx), len(serie)
		r.Media12 = r1(mediaPD(serie[ini:]))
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

// mediaPD: média do P/D pelo yield (média harmônica). Meses em que o ativo quase não pagou
// dão P/D enorme; pela média simples eles dominariam o resultado.
func mediaPD(serie []float64) float64 {
	inv := 0.0
	for _, v := range serie {
		inv += 1 / v
	}
	if inv == 0 {
		return 0
	}
	return float64(len(serie)) / inv
}

func ehAmortizacao(p Provento) bool {
	return strings.Contains(strings.ToLower(p.Tipo), "amortiza") || p.Valor <= 0 || len(p.DataCom) < 10
}

func volumeMedio(barras []Barra, n int) float64 {
	vol, k := 0.0, 0
	for i := len(barras) - 1; i >= 0 && k < n; i-- {
		vol += barras[i].V * barras[i].C
		k++
	}
	if k == 0 {
		return 0
	}
	return math.Round(vol / float64(k))
}

// resumirAcao: P/D de ação = preço ÷ (proventos dos últimos 12 meses ÷ 12).
// O histórico usa o fechamento de cada fim de mês com os 12 meses anteriores.
func resumirAcao(tk, nome string, barras []Barra, prov []Provento) Resumo {
	r := Resumo{Ticker: tk, Classe: "a", Nome: nome}
	if len(barras) == 0 {
		return r
	}
	ult := barras[len(barras)-1]
	r.Preco, r.Dia, r.Volume = r3(ult.C), diaDe(ult.T), volumeMedio(barras, 21)
	var pv []Provento
	for _, p := range prov {
		if !ehAmortizacao(p) {
			pv = append(pv, p)
		}
	}
	if len(pv) == 0 {
		return r
	}
	soma12 := func(ate string) float64 { // proventos com data com em (ate − 1 ano, ate]
		t, _ := time.Parse("2006-01-02", ate)
		de := t.AddDate(-1, 0, 0).Format("2006-01-02")
		s := 0.0
		for _, p := range pv {
			if p.DataCom > de && p.DataCom <= ate {
				s += p.Valor
			}
		}
		return s
	}
	hoje := diaDe(ult.T)
	for _, p := range pv {
		if p.DataCom <= hoje {
			r.DataCom = p.DataCom
		}
	}
	s12 := soma12(hoje)
	r.Div = math.Round(s12/12*10000) / 10000
	if ult.C > 0 {
		r.DY12 = math.Round(10000*s12/ult.C) / 100
	}
	if s12 > 0 {
		r.PD = r1(ult.C / (s12 / 12))
	}
	// série mensal: último pregão de cada mês, a partir de 12 meses depois do primeiro provento
	inicio, _ := time.Parse("2006-01-02", pv[0].DataCom)
	inicio = inicio.AddDate(1, 0, 0)
	var serie []float64
	for i, b := range barras {
		dia := time.Unix(b.T, 0).UTC()
		if i+1 < len(barras) && time.Unix(barras[i+1].T, 0).UTC().Month() == dia.Month() {
			continue // não é o último pregão do mês
		}
		if dia.Before(inicio) {
			continue
		}
		if s := soma12(diaDe(b.T)); s > 0 {
			serie = append(serie, b.C/(s/12))
		}
	}
	if len(serie) > 0 {
		mn, mx := serie[0], serie[0]
		for _, v := range serie {
			mn, mx = math.Min(mn, v), math.Max(mx, v)
		}
		ini := max(0, len(serie)-12)
		r.Media, r.Min, r.Max, r.Meses = r1(mediaPD(serie)), r1(mn), r1(mx), len(serie)
		r.Media12 = r1(mediaPD(serie[ini:]))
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

// Mensal: um ponto por mês, para o backtest do site.
//
//	M0 = primeiro mês (ano*12 + mês-1); C = fechamento do último pregão do mês;
//	D = proventos com data com no mês (sem amortizações); V = volume médio diário no mês, em R$ mil.
type Mensal struct {
	Ticker string    `json:"t"`
	Classe string    `json:"k,omitempty"`
	M0     int       `json:"m0"`
	C      []float64 `json:"c"`
	D      []float64 `json:"d"`
	V      []float64 `json:"v"`
}

func indiceMes(t time.Time) int { return t.Year()*12 + int(t.Month()) - 1 }

func mensalDe(tk, classe string, barras []Barra, prov []Provento) Mensal {
	m := Mensal{Ticker: tk, Classe: classe}
	if len(barras) == 0 {
		return m
	}
	m.M0 = indiceMes(time.Unix(barras[0].T, 0).UTC())
	n := indiceMes(time.Unix(barras[len(barras)-1].T, 0).UTC()) - m.M0 + 1
	m.C, m.D, m.V = make([]float64, n), make([]float64, n), make([]float64, n)
	dias := make([]int, n)
	for _, b := range barras {
		k := indiceMes(time.Unix(b.T, 0).UTC()) - m.M0
		m.C[k] = r3(b.C)
		m.V[k] += b.V * b.C
		dias[k]++
	}
	for k := range m.V {
		if dias[k] > 0 {
			m.V[k] = math.Round(m.V[k] / float64(dias[k]) / 1000)
		}
		if m.C[k] == 0 && k > 0 { // mês sem negócio: repete o fechamento anterior
			m.C[k] = m.C[k-1]
		}
	}
	for _, p := range prov {
		if ehAmortizacao(p) {
			continue
		}
		t, err := time.Parse("2006-01-02", p.DataCom)
		if err != nil {
			continue
		}
		if k := indiceMes(t) - m.M0; k >= 0 && k < n {
			m.D[k] += p.Valor
		}
	}
	for k := range m.D {
		m.D[k] = math.Round(m.D[k]*1e6) / 1e6
	}
	return m
}

// baixarIndices: CDI mensal (Banco Central, série 4391), Ibovespa e IFIX (Yahoo, fechamento mensal).
func baixarIndices() (map[string]any, error) {
	out := map[string]any{}
	corpo, status, err := baixar("https://api.bcb.gov.br/dados/serie/bcdata.sgs.4391/dados?formato=json&dataInicial=01/01/2005")
	if err != nil || status != 200 {
		return nil, fmt.Errorf("CDI: HTTP %d %v", status, err)
	}
	var cdi []struct{ Data, Valor string }
	if err := json.Unmarshal(corpo, &cdi); err != nil || len(cdi) == 0 {
		return nil, fmt.Errorf("CDI: resposta inválida")
	}
	t0, _ := time.Parse("02/01/2006", cdi[0].Data)
	vals := []float64{}
	for _, c := range cdi {
		v, _ := strconv.ParseFloat(c.Valor, 64)
		vals = append(vals, v)
	}
	out["cdi"] = map[string]any{"m0": indiceMes(t0), "v": vals}
	for _, ind := range []struct{ nome, simb string }{{"ibov", "%5EBVSP"}, {"ifix", "IFIX.SA"}} {
		corpo, _, err := baixar("https://query1.finance.yahoo.com/v8/finance/chart/" + ind.simb + "?interval=1mo&range=max")
		if err != nil {
			continue
		}
		var r respYahoo
		if json.Unmarshal(corpo, &r) != nil || len(r.Chart.Result) == 0 || len(r.Chart.Result[0].Indicators.Quote) == 0 {
			continue
		}
		res := r.Chart.Result[0]
		q := res.Indicators.Quote[0]
		m0, c := -1, []float64{}
		for i, ts := range res.Timestamp {
			v := val(q.Close, i)
			if v <= 0 {
				continue
			}
			k := indiceMes(time.Unix(ts+res.Meta.GmtOffset, 0).UTC())
			if m0 < 0 {
				m0 = k
			}
			for len(c) < k-m0 {
				c = append(c, c[len(c)-1])
			}
			if len(c) == k-m0 {
				c = append(c, math.Round(v*100)/100)
			} else if k-m0 < len(c) {
				c[k-m0] = math.Round(v*100) / 100
			}
		}
		if m0 >= 0 {
			out[ind.nome] = map[string]any{"m0": m0, "c": c}
		}
	}
	return out, nil
}
