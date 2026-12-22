/* Preço ÷ Dividendo — tela do gráfico de um ativo (P/D, cotação, DY, de 1 minuto a 1 ano). */
"use strict";
PD.grafico = (() => {
  const { LWC, $, CORES, f1, f2, f4, brl, dataBR, horaBR, mesAno, isoParaDia, isoBR, utc, esc, guardar } = PD;

  const INTRADIARIO = new Set(["1m", "5m", "15m", "1h"]);
  const NOME_INTERVALO = { "1m": "1 minuto", "5m": "5 minutos", "15m": "15 minutos", "1h": "1 hora",
    "1d": "dia", "1wk": "semana", "1mo": "mês", "1y": "ano" };
  const LIMITES = {
    "1m": "1 minuto: só os últimos 7 dias", "5m": "5 minutos: só os últimos 60 dias",
    "15m": "15 minutos: só os últimos 60 dias", "1h": "1 hora: só os últimos 2 anos",
  };
  // perspectivas do gráfico principal (novas visões entram aqui)
  const VISOES = {
    pd: { nome: "Preço ÷ dividendo", casas: 1, sufixo: "" },
    preco: { nome: "Cotação (R$)", casas: 2, sufixo: "" },
    dy: { nome: "DY anualizado (%)", casas: 2, sufixo: "%" },
  };

  const prefs = guardar.ler("pd-grafico", {});
  const estado = {
    ticker: null, classe: "", intervalo: "1d", tipo: prefs.tipo || "linha", visao: prefs.visao || "pd",
    sobrepor: prefs.sobrepor ?? true, painelPreco: prefs.painelPreco ?? true, painelDiv: prefs.painelDiv ?? true,
    referencia: "ultimo", amortizacao: false, log: false,
    serie: null, pontos: [], porTempo: new Map(), mensal: [],
  };
  const gravarPrefs = () => guardar.gravar("pd-grafico", {
    tipo: estado.tipo, visao: estado.visao, sobrepor: estado.sobrepor, painelPreco: estado.painelPreco, painelDiv: estado.painelDiv,
  });

  // ------------------------------------------------------------------ dados
  const expandir = (arr, unidade, passo) => (arr || []).map((b) => {
    const t = b[0] * unidade;
    return { t, tf: t + passo, o: b[1], h: b[2], l: b[3], c: b[4], v: b[5] };
  });
  function agregar(barras, chave, fimFixo) {
    const out = [];
    let ultima = null;
    for (const b of barras) {
      const k = chave(b.t);
      if (k !== ultima) { out.push({ ...b, t: fimFixo ? k : b.t }); ultima = k; continue; }
      const u = out[out.length - 1];
      u.h = Math.max(u.h, b.h); u.l = Math.min(u.l, b.l); u.c = b.c; u.v += b.v; u.tf = b.tf;
    }
    return out;
  }
  const chaveSemana = (t) => { const d = utc(t); return Math.floor(t / 86400) - ((d.getUTCDay() + 6) % 7); };
  const chaveMes = (t) => { const d = utc(t); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
  const chaveAno = (t) => utc(t).getUTCFullYear();

  async function serieDe(tk, intervalo) {
    let f;
    try { f = await PD.baixarJSON(`f/${tk}.json`); }
    catch (e) {
      if (e.naoAchou) throw new Error(`${tk} não está nos dados do site. Confira o código: FIIs e ações (ON, PN e units) negociados na B3.`);
      throw e;
    }
    const proventos = (f.prov || []).map((p) => ({ dataCom: p[0], valor: p[1], tipo: p[2] || "" }));
    const classe = f.k || PD.porTicker.get(tk)?.k || "";
    const base = { ticker: f.tk, classe, nome: f.nome, fonteProventos: f.fonte, avisos: f.avisos || [], proventos, intervalo };
    const diarias = expandir(f.d, 86400, 0);
    let barras;
    switch (intervalo) {
      case "1d": barras = diarias; break;
      case "1wk": barras = agregar(diarias, chaveSemana); break;
      case "1mo": barras = agregar(diarias, chaveMes); break;
      case "1y": barras = agregar(diarias, chaveAno); break;
      case "1h": barras = expandir(f.h, 60, 3599); break;
      default: {
        let i = {};
        try { i = await PD.baixarJSON(`i/${tk}.json`); } catch (e) { if (!e.naoAchou) throw e; }
        if (intervalo === "1m") barras = expandir(i.m1, 60, 59);
        else {
          const m5 = expandir(i.m5, 60, 299);
          barras = intervalo === "5m" ? m5 : agregar(m5, (t) => Math.floor(t / 900) * 900, true).map((b) => ({ ...b, tf: b.t + 899 }));
        }
      }
    }
    if (INTRADIARIO.has(intervalo) && !barras.length) {
      throw new Error(`Sem negócios de ${tk} em barras de ${NOME_INTERVALO[intervalo]} no período disponível. Tente "Dia".`);
    }
    return { ...base, barras, limite: LIMITES[intervalo] || "" };
  }

  // FII: soma por mês de data com. Ação: cada provento separado (vários no mesmo mês, alguns ainda por vir).
  function rendimentosMensais(proventos, comAmortizacao, classe) {
    const porMes = new Map();
    for (const p of proventos) {
      if (!comAmortizacao && /amortiza/i.test(p.tipo)) continue;
      const mes = classe === "a" ? p.dataCom : p.dataCom.slice(0, 7);
      const m = porMes.get(mes) || { mes, dataCom: p.dataCom, valor: 0 };
      m.valor += p.valor;
      if (p.dataCom > m.dataCom) m.dataCom = p.dataCom;
      porMes.set(mes, m);
    }
    return [...porMes.values()].filter((m) => m.valor > 0)
      .sort((a, b) => a.dataCom.localeCompare(b.dataCom))
      .map((m) => ({ ...m, dia: isoParaDia(m.dataCom) }));
  }

  // ------------------------------------------------------------------ gráfico
  let chart = null, sPrincipal, sSobre, sPreco, sDiv, marcadores, linhaMedia;
  let rotulos = [];

  function quandoBarra(b, intervalo) {
    const d = utc(b.t);
    switch (intervalo) {
      case "1y": return String(d.getUTCFullYear());
      case "1mo": return mesAno(b.t);
      case "1wk": return `semana de ${dataBR(b.t)}`;
      case "1d": return dataBR(b.t);
      default: return `${dataBR(b.t)} ${horaBR(b.t)}`;
    }
  }
  function rotuloCruz(t) {
    const i = estado.porTempo.get(t);
    return i == null ? dataBR(t) : quandoBarra(estado.pontos[i], estado.intervalo);
  }

  // monta (ou remonta) o gráfico com os painéis escolhidos
  function montarGrafico() {
    const janela = chart ? janelaAtual() : null;
    if (chart) { chart.remove(); chart = null; }
    chart = LWC.createChart($("grafico"), {
      ...PD.opcoesBase(),
      localization: { locale: "pt-BR", timeFormatter: (t) => rotuloCruz(t) },
    });
    chart.subscribeCrosshairMove(aoMoverCursor);
    chart.timeScale().subscribeVisibleTimeRangeChange(aoMudarJanela);

    const v = estado.visao;
    const fmtV = PD.formato(VISOES[v].casas, VISOES[v].sufixo);
    const verde = { upColor: CORES.sobe, downColor: CORES.desce, borderVisible: false, wickUpColor: CORES.sobe, wickDownColor: CORES.desce };
    const velas = estado.tipo === "candle" && v !== "dy";
    if (velas) sPrincipal = chart.addSeries(LWC.CandlestickSeries, { ...verde, priceFormat: fmtV }, 0);
    else if (v === "pd") {
      sPrincipal = chart.addSeries(LWC.AreaSeries, {
        lineColor: CORES.pd, topColor: CORES.pdArea, bottomColor: "rgba(37,125,224,0.0)", lineWidth: 2,
        priceFormat: fmtV, crosshairMarkerRadius: 4,
      }, 0);
    } else {
      sPrincipal = chart.addSeries(LWC.LineSeries, {
        color: v === "preco" ? CORES.preco : CORES.sobe, lineWidth: 2, priceFormat: fmtV, crosshairMarkerRadius: 4,
      }, 0);
    }
    rotulos = [VISOES[v].nome];

    // cotação (ou P/D) por cima, com a escala à esquerda
    sSobre = null;
    if (estado.sobrepor) {
      const sobreP = v === "preco";
      sSobre = chart.addSeries(LWC.LineSeries, {
        color: sobreP ? CORES.pd : CORES.preco, lineWidth: 1.5, priceScaleId: "left", priceLineVisible: false,
        lastValueVisible: true, crosshairMarkerRadius: 3,
        priceFormat: sobreP ? PD.formato(1) : PD.formato(2),
      }, 0);
      chart.priceScale("left", 0).applyOptions({ visible: true, borderColor: "#e2e4e8" });
      rotulos[0] += sobreP ? "  ·  P/D à esquerda" : "  ·  cotação à esquerda";
    }

    let pane = 1;
    sPreco = null;
    if (estado.painelPreco && v !== "preco") {
      sPreco = chart.addSeries(LWC.CandlestickSeries, { ...verde, priceFormat: PD.formato(2) }, pane++);
      rotulos.push("Cotação (R$)");
    }
    sDiv = null;
    if (estado.painelDiv) {
      sDiv = chart.addSeries(LWC.LineSeries, {
        color: CORES.div, lineWidth: 2, lineType: LWC.LineType.WithSteps, crosshairMarkerRadius: 3,
        priceFormat: PD.formato(4), priceLineVisible: false,
      }, pane++);
      rotulos.push(estado.classe === "a" ? "Provento médio mensal (12 meses, R$)" : "Dividendo usado na divisão (R$)");
    }
    const alvoMarcas = sPreco || (v === "preco" ? sPrincipal : null);
    marcadores = alvoMarcas ? LWC.createSeriesMarkers(alvoMarcas, []) : null;
    linhaMedia = null;
    const panes = chart.panes();
    const pesos = panes.length === 3 ? [0.56, 0.26, 0.18] : panes.length === 2 ? [0.72, 0.28] : [1];
    panes.forEach((p, i) => p.setStretchFactor(pesos[i]));
    $("paineis").innerHTML = rotulos.map((r) => `<span>${esc(r)}</span>`).join("");
    aplicarLog();
    if (estado.serie) {
      desenhar();
      if (janela) aplicarJanela(janela.de, janela.ate, true);
    }
  }

  function aplicarLog() {
    if (!sPrincipal) return;
    const modo = estado.log ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal;
    sPrincipal.priceScale().applyOptions({ mode: modo });
    if (sSobre) sSobre.priceScale().applyOptions({ mode: modo });
  }

  function posicionarRotulos() {
    if (!chart || $("grafico").hidden) return;
    let topo = 0;
    const spans = $("paineis").querySelectorAll("span");
    chart.panes().forEach((p, i) => {
      if (spans[i]) spans[i].style.top = (topo + 6) + "px";
      topo += p.getHeight() + 1;
    });
  }

  function calcularPontos() {
    const s = estado.serie;
    const mensal = rendimentosMensais(s.proventos, estado.amortizacao, s.classe);
    const media12 = estado.referencia === "media12" || s.classe === "a";
    const pontos = [];
    let j = -1;
    for (const b of s.barras) {
      const diaFim = Math.floor(b.tf / 86400);
      while (j + 1 < mensal.length && mensal[j + 1].dia <= diaFim) j++;
      let div = null, ref = null;
      if (j >= 0) {
        ref = mensal[j];
        if (media12) {
          let soma = 0, k = j;
          while (k >= 0 && mensal[k].dia > diaFim - 365) { soma += mensal[k].valor; k--; }
          if (s.classe === "a") {
            // ação: só com 12 meses de histórico de proventos
            div = diaFim - mensal[0].dia >= 330 && soma > 0 ? soma / 12 : null;
          } else {
            const mesesHist = Math.min(12, Math.round((diaFim - mensal[0].dia) / 30.44) + 1);
            div = soma > 0 ? soma / Math.max(1, mesesHist) : null;
          }
        } else {
          div = diaFim - ref.dia <= 70 ? ref.valor : null;
        }
      }
      const p = { ...b, div, ref };
      if (div > 0) {
        p.pdO = b.o / div; p.pdH = b.h / div; p.pdL = b.l / div; p.pdC = b.c / div;
        p.dy = (1200 * div) / b.c; // anualizado
      }
      pontos.push(p);
    }
    estado.pontos = pontos;
    estado.porTempo = new Map(pontos.map((p, i) => [p.t, i]));
    estado.mensal = mensal;
  }

  function desenhar() {
    if (!estado.serie || !chart) return;
    calcularPontos();
    const pts = estado.pontos, v = estado.visao;
    const velas = estado.tipo === "candle" && v !== "dy";
    const vazio = (p) => ({ time: p.t });
    let dados;
    if (v === "pd") {
      dados = pts.map((p) => p.pdC == null ? vazio(p) : velas
        ? { time: p.t, open: p.pdO, high: p.pdH, low: p.pdL, close: p.pdC } : { time: p.t, value: p.pdC });
    } else if (v === "preco") {
      dados = pts.map((p) => velas ? { time: p.t, open: p.o, high: p.h, low: p.l, close: p.c } : { time: p.t, value: p.c });
    } else {
      dados = pts.map((p) => p.dy == null ? vazio(p) : { time: p.t, value: p.dy });
    }
    sPrincipal.setData(dados);
    if (sSobre) {
      sSobre.setData(v === "preco"
        ? pts.map((p) => p.pdC == null ? vazio(p) : { time: p.t, value: p.pdC })
        : pts.map((p) => ({ time: p.t, value: p.c })));
    }
    if (sPreco) sPreco.setData(pts.map((p) => ({ time: p.t, open: p.o, high: p.h, low: p.l, close: p.c })));
    if (sDiv) sDiv.setData(pts.map((p) => p.div != null ? { time: p.t, value: p.div } : vazio(p)));

    if (marcadores) {
      const mk = [], vistos = new Set();
      let i = 0;
      for (const m of estado.mensal) {
        while (i < pts.length && Math.floor(pts[i].tf / 86400) < m.dia) i++;
        if (i >= pts.length) break;
        if (Math.floor(pts[i].t / 86400) > m.dia + 6 && INTRADIARIO.has(estado.intervalo)) continue;
        if (vistos.has(pts[i].t)) continue;
        vistos.add(pts[i].t);
        mk.push({ time: pts[i].t, position: "belowBar", shape: "circle", color: CORES.div, size: 0.6 });
      }
      marcadores.setMarkers(estado.intervalo === "1y" ? [] : mk);
    }
    chart.applyOptions({ timeScale: { timeVisible: INTRADIARIO.has(estado.intervalo), secondsVisible: false } });
    atualizarResumo();
    mostrarLegenda(null);
    requestAnimationFrame(posicionarRotulos);
  }

  // ------------------------------------------------------------------ janela de tempo
  function janelaAtual() {
    const r = chart?.timeScale().getVisibleRange();
    if (!r) return null;
    const pts = estado.pontos;
    return { de: r.from, ate: pts.length && r.to >= pts[pts.length - 1].t ? Infinity : r.to };
  }
  function mostrarPadrao() {
    const pts = estado.pontos;
    if (!pts.length) return;
    const ult = pts[pts.length - 1].t;
    const dias = { "1m": 1, "5m": 5, "15m": 20, "1h": 90, "1d": 3 * 365, "1wk": 6 * 365, "1mo": 1e6, "1y": 1e6 }[estado.intervalo];
    aplicarJanela(ult - dias * 86400, ult, true);
  }
  function aplicarJanela(de, ate, silencioso) {
    const pts = estado.pontos;
    if (!pts.length) return "";
    const ini = pts[0].t, fim = pts[pts.length - 1].t;
    let aviso = "";
    if (de < ini) { if (de < ini - 86400 * 3) aviso = `Não há dados de ${NOME_INTERVALO[estado.intervalo]} antes de ${dataBR(ini)}.`; de = ini; }
    if (ate > fim) ate = fim;
    if (ate <= de) { de = ini; ate = fim; }
    if (pts.filter((p) => p.t >= de && p.t <= ate).length < 3) {
      const k = pts.findIndex((p) => p.t >= de);
      const a = Math.max(0, (k < 0 ? pts.length : k) - 3);
      de = pts[a].t; ate = pts[Math.min(pts.length - 1, a + 6)].t;
    }
    chart.timeScale().setVisibleRange({ from: de, to: ate });
    if (aviso && !silencioso) mensagem(aviso);
    return aviso;
  }
  function aoMudarJanela(r) {
    if (!r || !estado.pontos.length) return;
    const intra = INTRADIARIO.has(estado.intervalo);
    for (const [id, t] of [["de", r.from], ["ate", r.to]]) {
      $(id).type = intra ? "datetime-local" : "date";
      const iso = utc(t).toISOString();
      $(id).value = intra ? iso.slice(0, 16) : iso.slice(0, 10);
    }
    atualizarEstatJanela(r.from, r.to);
  }
  function lerCampo(id, fimDoDia) {
    const v = $(id).value;
    if (!v) return null;
    if (v.length === 10) {
      const t = Date.UTC(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8, 10)) / 1000;
      return fimDoDia ? t + 86399 : t;
    }
    return Date.UTC(+v.slice(0, 4), +v.slice(5, 7) - 1, +v.slice(8, 10), +v.slice(11, 13), +v.slice(14, 16)) / 1000;
  }
  function atalho(r) {
    const pts = estado.pontos;
    if (!pts.length) return;
    const fim = pts[pts.length - 1].t;
    const dias = { "5D": 5, "1M": 31, "3M": 92, "6M": 183, "1A": 365, "5A": 5 * 365 }[r];
    let de;
    if (r === "MAX") de = pts[0].t;
    else if (r === "YTD") de = Date.UTC(utc(fim).getUTCFullYear(), 0, 1) / 1000;
    else if (r === "1D") de = Math.floor(fim / 86400) * 86400;
    else de = fim - dias * 86400;
    aplicarJanela(de, fim + 86399, r === "MAX");
  }

  // ------------------------------------------------------------------ resumo e legenda
  function atualizarResumo() {
    const s = estado.serie;
    $("resumo").hidden = false;
    $("r-ticker").textContent = s.ticker;
    $("r-classe").textContent = PD.nomeClasse(s.classe);
    $("r-classe").className = "selo" + (s.classe === "a" ? " acao" : "");
    $("r-nome").textContent = s.nome || "";
    const pts = estado.pontos;
    let p = pts[pts.length - 1];
    for (let i = pts.length - 1; i >= 0; i--) if (pts[i].pdC != null) { p = pts[i]; break; }
    const ult = pts[pts.length - 1];
    if (!p) return;
    $("r-pd").textContent = p.pdC != null ? f1.format(p.pdC) : "–";
    $("r-pd-s").textContent = p.pdC != null ? `${quandoBarra(p, estado.intervalo)} · meses de provento` : "sem proventos de referência";
    $("r-preco").textContent = brl(ult.c);
    const prim = pts.find((x) => x.t >= (chart?.timeScale().getVisibleRange()?.from ?? 0)) || pts[0];
    const varr = prim && prim.c ? (ult.c / prim.c - 1) * 100 : null;
    $("r-preco-s").textContent = varr != null ? `${PD.pct(varr, 1, true)} no período visível` : "";
    const media12 = estado.referencia === "media12" || s.classe === "a";
    $("r-div-k").textContent = s.classe === "a" ? "Provento médio/mês" : "Dividendo usado";
    $("r-div").textContent = brl(p.div, 4);
    $("r-div-s").textContent = !p.ref ? "sem proventos" : media12 ? "média de 12 meses" : `data com ${isoBR(p.ref.dataCom)}`;
    $("r-dy").textContent = p.dy != null ? f2.format(p.dy) + "% a.a." : "–";
    $("r-dy-s").textContent = p.dy != null ? `${f2.format(p.dy / 12)}% ao mês` : "";
  }

  function atualizarEstatJanela(de, ate) {
    const vis = estado.pontos.filter((p) => p.t >= de && p.t <= ate && p.pdC != null);
    if (linhaMedia && sPrincipal) { try { sPrincipal.removePriceLine(linhaMedia); } catch (_) { /* série refeita */ } linhaMedia = null; }
    const ult = estado.pontos[estado.pontos.length - 1];
    const prim = estado.pontos.find((p) => p.t >= de);
    if (prim && ult) $("r-preco-s").textContent = `${PD.pct((ult.c / prim.c - 1) * 100, 1, true)} no período visível`;
    if (!vis.length) { $("r-media").textContent = "–"; $("r-faixa").textContent = ""; return; }
    let inv = 0, mn = vis[0], mx = vis[0];
    for (const p of vis) { inv += 1 / p.pdC; if (p.pdC < mn.pdC) mn = p; if (p.pdC > mx.pdC) mx = p; }
    const media = vis.length / inv; // média pelo yield (harmônica)
    $("r-media").textContent = "P/D médio " + f1.format(media);
    $("r-faixa").textContent = `mín ${f1.format(mn.pdC)} (${quandoBarra(mn, estado.intervalo)}) · máx ${f1.format(mx.pdC)} (${quandoBarra(mx, estado.intervalo)})`;
    if (estado.visao === "pd") {
      linhaMedia = sPrincipal.createPriceLine({
        price: media, color: CORES.media, lineWidth: 1, lineStyle: LWC.LineStyle.Dashed, axisLabelVisible: true, title: "média",
      });
    }
  }

  function aoMoverCursor(param) {
    if (!param || param.time == null || !param.point) { mostrarLegenda(null); return; }
    const i = estado.porTempo.get(param.time);
    mostrarLegenda(i == null ? null : estado.pontos[i]);
  }

  function mostrarLegenda(p) {
    const el = $("legenda");
    if (!estado.pontos.length) { el.hidden = true; return; }
    p = p || estado.pontos[estado.pontos.length - 1];
    const candle = estado.tipo === "candle" && estado.visao === "pd";
    const pd = p.pdC == null ? "<span class='m'>sem provento de referência</span>"
      : candle ? `A ${f1.format(p.pdO)} · M ${f1.format(p.pdH)} · m ${f1.format(p.pdL)} · F <span class="pd">${f1.format(p.pdC)}</span>`
      : `<span class="pd">${f1.format(p.pdC)}</span>`;
    const media12 = estado.referencia === "media12" || estado.serie.classe === "a";
    const refTxt = p.ref ? (media12 ? " (média de 12 meses)" : ` (data com ${isoBR(p.ref.dataCom)})`) : "";
    el.innerHTML =
      `<div class="quando">${quandoBarra(p, estado.intervalo)}</div>` +
      `<div>Preço ÷ dividendo: ${pd}</div>` +
      `<div>Cotação: <span class="preco">${f2.format(p.c)}</span> <span class="m">A ${f2.format(p.o)} · M ${f2.format(p.h)} · m ${f2.format(p.l)}</span></div>` +
      `<div>Dividendo: ${brl(p.div, 4)}<span class="m">${refTxt}</span>` +
      (p.dy != null ? ` · DY ${f2.format(p.dy)}% a.a.` : "") + `</div>`;
    el.hidden = false;
  }

  function mensagem(txt, erro) { PD.mensagem($("msg"), txt, erro); }

  // ------------------------------------------------------------------ carregar
  let pedidoAtual = 0;
  async function carregar(ticker, opcoes = {}) {
    ticker = ticker.toUpperCase().trim();
    const meu = ++pedidoAtual;
    const janela = opcoes.manterJanela && estado.serie && chart ? janelaAtual() : null;
    $("carregando").hidden = false;
    mensagem("");
    try {
      const s = await serieDe(ticker, estado.intervalo);
      if (meu !== pedidoAtual) return;
      const mudouClasse = s.classe !== estado.classe || !chart;
      estado.ticker = ticker;
      estado.classe = s.classe;
      estado.serie = s;
      ajustarControlesClasse();
      $("vazio").hidden = true;
      $("grafico").hidden = false;
      $("paineis").hidden = false;
      if (mudouClasse) montarGrafico(); else desenhar();
      const avisoJanela = janela ? aplicarJanela(janela.de, janela.ate, true) : (mostrarPadrao(), "");
      guardarRecente(ticker);
      document.title = `${ticker} · Preço ÷ Dividendo`;
      if (location.hash !== "#" + ticker) history.replaceState(null, "", "#" + ticker);
      const avisos = [...s.avisos];
      if (s.limite) avisos.unshift(`Limite de ${s.limite}.`);
      else if (avisoJanela) avisos.unshift(avisoJanela);
      if (!s.proventos.length) avisos.unshift(s.classe === "a" ? "Esta ação não tem proventos registrados." : "Este fundo não tem rendimentos registrados.");
      mensagem(avisos.join(" "));
      atualizarVariacoes();
    } catch (e) {
      if (meu !== pedidoAtual) return;
      mensagem(e.message || String(e), true);
    } finally {
      if (meu === pedidoAtual) $("carregando").hidden = true;
    }
  }

  // faixa abaixo do resumo: variação do preço, do dividendo e do P/D na janela escolhida (mensal.json)
  function atualizarVariacoes() {
    const t = estado.ticker;
    if (!t) return;
    PD.carregarMensal().then((mapa) => {
      if (t !== estado.ticker) return;
      const m = mapa.get(t);
      const v = m ? PD.variacoes(m, PD.janela) : null;
      $("variacoes").hidden = !v;
      if (!v) return;
      const acao = m.k === "a";
      $("v-conteudo").innerHTML = v.dP == null
        ? "Histórico curto demais para este período."
        : `Preço <b>${PD.setaPct(v.dP, 1)}</b> · ${acao ? "Provento médio" : "Dividendo"} <b>${PD.setaPct(v.dD, 1, true)}</b> ·
           P/D <b>${PD.setaPct(v.dPD, 1)}</b> ${v.cen ? "· " + PD.seloCenario(v.cen) : ""}`;
    }).catch(() => { $("variacoes").hidden = true; });
  }

  function ajustarControlesClasse() {
    const acao = estado.classe === "a";
    $("campo-amortizacao").hidden = acao;
    const sel = $("referencia");
    sel.disabled = acao;
    if (acao) sel.value = "media12"; else sel.value = estado.referencia;
    sel.title = acao ? "Ações pagam de forma irregular: o dividendo mensal é a média dos últimos 12 meses" : "";
  }

  function guardarRecente(tk) {
    const r = guardar.ler("fii-recentes", []).filter((x) => x !== tk);
    r.unshift(tk);
    guardar.gravar("fii-recentes", r.slice(0, 8));
  }

  function mostrarAtalhosInicio() {
    const recentes = guardar.ler("fii-recentes", []);
    const pinta = (el, k) => {
      const topo = PD.ativos.filter((f) => f.k === k).sort((a, b) => (b.vol || 0) - (a.vol || 0)).slice(0, 10).map((f) => f.t);
      const rec = recentes.filter((t) => (PD.porTicker.get(t)?.k || "") === k);
      const lista = [...new Set([...rec, ...topo])].slice(0, 12);
      el.innerHTML = lista.map((t) => {
        const f = PD.porTicker.get(t);
        return `<button data-t="${esc(t)}">${esc(t)}${f?.pd ? `<span>P/D ${f1.format(f.pd)}</span>` : ""}</button>`;
      }).join("");
      el.previousElementSibling.hidden = !lista.length;
    };
    pinta($("atalhos-fii"), "");
    pinta($("atalhos-acao"), "a");
  }

  // ------------------------------------------------------------------ controles
  function ativar(grupo, attr, valor) {
    $(grupo).querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b.dataset[attr] === valor));
  }
  function atualizarTextoSobrepor() {
    $("sobrepor-txt").textContent = estado.visao === "preco" ? "P/D por cima" : "cotação por cima";
    $("painel-preco").disabled = estado.visao === "preco";
  }

  function iniciar() {
    ativar("visoes", "p", estado.visao);
    ativar("tipos", "t", estado.tipo);
    $("sobrepor").checked = estado.sobrepor;
    $("painel-preco").checked = estado.painelPreco;
    $("painel-div").checked = estado.painelDiv;
    atualizarTextoSobrepor();

    for (const id of ["atalhos-fii", "atalhos-acao"]) {
      $(id).addEventListener("click", (e) => {
        const b = e.target.closest("button[data-t]");
        if (b) PD.app.abrirAtivo(b.dataset.t);
      });
    }
    $("intervalos").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.dataset.i === estado.intervalo) return;
      estado.intervalo = b.dataset.i;
      ativar("intervalos", "i", estado.intervalo);
      if (estado.ticker) carregar(estado.ticker, { manterJanela: true });
    });
    $("rapidos").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) atalho(b.dataset.r); });
    const remontar = () => { gravarPrefs(); if (chart) montarGrafico(); };
    $("tipos").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.dataset.t === estado.tipo) return;
      estado.tipo = b.dataset.t;
      ativar("tipos", "t", estado.tipo);
      remontar();
    });
    $("visoes").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.dataset.p === estado.visao) return;
      estado.visao = b.dataset.p;
      ativar("visoes", "p", estado.visao);
      atualizarTextoSobrepor();
      remontar();
    });
    $("sobrepor").addEventListener("change", () => { estado.sobrepor = $("sobrepor").checked; remontar(); });
    $("painel-preco").addEventListener("change", () => { estado.painelPreco = $("painel-preco").checked; remontar(); });
    $("painel-div").addEventListener("change", () => { estado.painelDiv = $("painel-div").checked; remontar(); });
    const redesenhar = () => { if (!estado.serie) return; const j = janelaAtual(); desenhar(); if (j) aplicarJanela(j.de, j.ate, true); };
    $("referencia").addEventListener("change", () => { estado.referencia = $("referencia").value; redesenhar(); });
    $("amortizacao").addEventListener("change", () => { estado.amortizacao = $("amortizacao").checked; redesenhar(); });
    $("log").addEventListener("change", () => { estado.log = $("log").checked; aplicarLog(); });
    $("aplicar").addEventListener("click", () => {
      const de = lerCampo("de", false), ate = lerCampo("ate", true);
      if (de == null || ate == null) { mensagem("Preencha as duas datas.", true); return; }
      if (ate <= de) { mensagem("A data final precisa ser depois da inicial.", true); return; }
      mensagem("");
      aplicarJanela(de, ate, false);
    });
    for (const id of ["de", "ate"]) $(id).addEventListener("keydown", (e) => { if (e.key === "Enter") $("aplicar").click(); });
    $("r-comparar").addEventListener("click", () => PD.comparar.adicionar([estado.ticker], true));
    $("r-backtest").addEventListener("click", () => PD.backtest.comAtivo(estado.ticker));
    $("csv").addEventListener("click", baixarCSV);
    $("v-janela").innerHTML = PD.opcoesJanela(PD.janela);
    $("v-janela").addEventListener("change", () => PD.definirJanela(+$("v-janela").value));
    PD.aoMudarJanela((n) => { $("v-janela").value = String(n); atualizarVariacoes(); });
    $("mais-opcoes").addEventListener("click", () => {
      const aberto = $("opcoes-grafico").classList.toggle("aberto");
      $("mais-opcoes").setAttribute("aria-expanded", aberto);
      $("mais-opcoes").textContent = aberto ? "Menos opções ▴" : "Opções do gráfico ▾";
    });
    new ResizeObserver(() => posicionarRotulos()).observe($("grafico"));
    PD.aoCarregarLista.push(mostrarAtalhosInicio);
  }

  function baixarCSV() {
    if (!estado.pontos.length) return;
    const linhas = [["inicio", "fim", "abertura", "maxima", "minima", "fechamento", "volume",
      "dividendo_usado", "data_com_ref", "preco_div_fech", "dy_ano_pct"].join(";")];
    const n = (v, c) => (v == null || !isFinite(v) ? "" : v.toFixed(c).replace(".", ","));
    const quando = (t) => utc(t).toISOString().slice(0, INTRADIARIO.has(estado.intervalo) ? 16 : 10).replace("T", " ");
    for (const p of estado.pontos) {
      linhas.push([quando(p.t), quando(p.tf), n(p.o, 2), n(p.h, 2), n(p.l, 2), n(p.c, 2), n(p.v, 0),
        n(p.div, 6), p.ref ? p.ref.dataCom : "", n(p.pdC, 4), n(p.dy, 4)].join(";"));
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + linhas.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = `${estado.ticker}_${estado.intervalo}_preco_dividendo.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  return {
    iniciar, carregar, estado,
    aoMostrar() { requestAnimationFrame(posicionarRotulos); },
  };
})();
