/* FII · Preço ÷ Dividendo — interface */
(() => {
  "use strict";
  const LWC = window.LightweightCharts;
  const $ = (id) => document.getElementById(id);

  const CORES = {
    pd: "#257de0", pdArea: "rgba(37,125,224,0.10)", sobe: "#00a37a", desce: "#e0484a",
    div: "#f47230", grade: "#eef0f3", texto: "#191919", texto2: "#666666", media: "#8a8a8a",
  };
  const INTRADIARIO = new Set(["1m", "5m", "15m", "1h"]);
  const NOME_INTERVALO = { "1m": "1 minuto", "5m": "5 minutos", "15m": "15 minutos", "1h": "1 hora",
    "1d": "dia", "1wk": "semana", "1mo": "mês", "1y": "ano" };
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  const estado = {
    ticker: null, intervalo: "1d", tipo: "linha", referencia: "ultimo", amortizacao: false, log: false,
    serie: null, pontos: [], porTempo: new Map(), fiis: [], janela: null, b3Pronto: false,
  };

  // ------------------------------------------------------------------ formatação
  const nf = (casas) => new Intl.NumberFormat("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const f1 = nf(1), f2 = nf(2), f4 = nf(4);
  const brl = (v, c = 2) => (v == null || !isFinite(v) ? "–" : "R$ " + (c === 4 ? f4 : f2).format(v));
  const dois = (n) => String(n).padStart(2, "0");
  const utc = (t) => new Date(t * 1000);
  function dataBR(t) { const d = utc(t); return `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`; }
  function horaBR(t) { const d = utc(t); return `${dois(d.getUTCHours())}:${dois(d.getUTCMinutes())}`; }
  function quandoBarra(b, intervalo) {
    const d = utc(b.t);
    switch (intervalo) {
      case "1y": return String(d.getUTCFullYear());
      case "1mo": return `${MESES[d.getUTCMonth()]}/${d.getUTCFullYear()}`;
      case "1wk": return `semana de ${dataBR(b.t)}`;
      case "1d": return dataBR(b.t);
      default: return `${dataBR(b.t)} ${horaBR(b.t)}`;
    }
  }
  const isoParaDia = (iso) => Math.floor(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000);
  const isoBR = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;

  // ------------------------------------------------------------------ gráfico
  let chart, sPD, sPreco, sDiv, marcadores, linhaMedia;

  function criarGrafico() {
    const el = $("grafico");
    chart = LWC.createChart(el, {
      autoSize: true,
      layout: {
        background: { type: "solid", color: "#ffffff" }, textColor: CORES.texto2, fontSize: 12,
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        panes: { separatorColor: "#e2e4e8", separatorHoverColor: "rgba(37,125,224,0.15)", enableResize: true },
        attributionLogo: true,
      },
      grid: { vertLines: { color: CORES.grade }, horzLines: { color: CORES.grade } },
      rightPriceScale: { borderColor: "#e2e4e8" },
      crosshair: { mode: LWC.CrosshairMode.Normal },
      timeScale: {
        borderColor: "#e2e4e8", rightOffset: 4, minBarSpacing: 0.2,
        tickMarkFormatter: marcaDeTempo,
      },
      localization: { locale: "pt-BR", timeFormatter: (t) => rotuloCruz(t) },
      handleScale: { axisPressedMouseMove: { time: true, price: true } },
    });
    construirSeries();
    chart.subscribeCrosshairMove(aoMoverCursor);
    chart.timeScale().subscribeVisibleTimeRangeChange(aoMudarJanela);
    new ResizeObserver(() => posicionarRotulosPaineis()).observe(el);
  }

  function construirSeries() {
    if (sPD) chart.removeSeries(sPD);
    if (sPreco) chart.removeSeries(sPreco);
    if (sDiv) chart.removeSeries(sDiv);
    const fmtPD = { type: "custom", formatter: (v) => f1.format(v), minMove: 0.1 };
    if (estado.tipo === "candle") {
      sPD = chart.addSeries(LWC.CandlestickSeries, {
        upColor: CORES.sobe, downColor: CORES.desce, borderVisible: false,
        wickUpColor: CORES.sobe, wickDownColor: CORES.desce, priceFormat: fmtPD,
      }, 0);
    } else {
      sPD = chart.addSeries(LWC.AreaSeries, {
        lineColor: CORES.pd, topColor: CORES.pdArea, bottomColor: "rgba(37,125,224,0.0)", lineWidth: 2,
        priceFormat: fmtPD, crosshairMarkerRadius: 4,
      }, 0);
    }
    sPreco = chart.addSeries(LWC.CandlestickSeries, {
      upColor: CORES.sobe, downColor: CORES.desce, borderVisible: false,
      wickUpColor: CORES.sobe, wickDownColor: CORES.desce,
      priceFormat: { type: "custom", formatter: (v) => f2.format(v), minMove: 0.01 },
    }, 1);
    sDiv = chart.addSeries(LWC.LineSeries, {
      color: CORES.div, lineWidth: 2, lineType: LWC.LineType.WithSteps, crosshairMarkerRadius: 3,
      priceFormat: { type: "custom", formatter: (v) => f4.format(v), minMove: 0.0001 },
      lastValueVisible: true, priceLineVisible: false,
    }, 2);
    marcadores = LWC.createSeriesMarkers(sPreco, []);
    linhaMedia = null;
    const panes = chart.panes();
    if (panes.length >= 3) { panes[0].setStretchFactor(0.56); panes[1].setStretchFactor(0.26); panes[2].setStretchFactor(0.18); }
    aplicarLog();
  }

  function aplicarLog() {
    if (!sPD) return;
    sPD.priceScale().applyOptions({ mode: estado.log ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
  }

  function marcaDeTempo(t, tipo) {
    const d = utc(t);
    switch (tipo) {
      case LWC.TickMarkType.Year: return String(d.getUTCFullYear());
      case LWC.TickMarkType.Month: return `${MESES[d.getUTCMonth()]}${d.getUTCMonth() === 0 ? " " + d.getUTCFullYear() : ""}`;
      case LWC.TickMarkType.DayOfMonth: return `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}`;
      default: return horaBR(t);
    }
  }
  function rotuloCruz(t) {
    const i = estado.porTempo.get(t);
    return i == null ? dataBR(t) : quandoBarra(estado.pontos[i], estado.intervalo);
  }

  function posicionarRotulosPaineis() {
    if (!chart || $("grafico").hidden) return;
    let topo = 0;
    const spans = $("paineis").querySelectorAll("span");
    chart.panes().forEach((p, i) => {
      if (spans[i]) spans[i].style.top = (topo + 6) + "px";
      topo += p.getHeight() + 1;
    });
    // o primeiro painel tem a legenda à esquerda; o rótulo fica à direita
  }

  // ------------------------------------------------------------------ cálculo P/D
  function rendimentosMensais() {
    const prov = (estado.serie?.proventos || []).filter((p) =>
      estado.amortizacao || !/amortiza/i.test(p.tipo));
    const porMes = new Map();
    for (const p of prov) {
      const mes = p.dataCom.slice(0, 7);
      const m = porMes.get(mes) || { mes, dataCom: p.dataCom, valor: 0, n: 0 };
      m.valor += p.valor; m.n++;
      if (p.dataCom > m.dataCom) m.dataCom = p.dataCom;
      porMes.set(mes, m);
    }
    return [...porMes.values()].filter((m) => m.valor > 0)
      .sort((a, b) => a.dataCom.localeCompare(b.dataCom))
      .map((m) => ({ ...m, dia: isoParaDia(m.dataCom) }));
  }

  function calcularPontos() {
    const s = estado.serie;
    const mensal = rendimentosMensais();
    const pontos = [];
    let j = -1;
    const media12 = estado.referencia === "media12";
    for (const b of s.barras) {
      const diaFim = Math.floor(b.tf / 86400);
      while (j + 1 < mensal.length && mensal[j + 1].dia <= diaFim) j++;
      let div = null, ref = null;
      if (j >= 0) {
        ref = mensal[j];
        if (media12) {
          let soma = 0, k = j;
          while (k >= 0 && mensal[k].dia > diaFim - 365) { soma += mensal[k].valor; k--; }
          const mesesHist = Math.min(12, Math.round((diaFim - mensal[0].dia) / 30.44) + 1);
          div = soma / Math.max(1, mesesHist);
        } else {
          // o rendimento "vale" até a data com seguinte; se o fundo parou de pagar há mais de
          // ~2 meses, não divide por um valor velho
          div = diaFim - ref.dia <= 70 ? ref.valor : null;
        }
      }
      const p = { ...b, div, ref };
      if (div > 0) {
        p.pdO = b.o / div; p.pdH = b.h / div; p.pdL = b.l / div; p.pdC = b.c / div;
        p.dy = (100 * div) / b.c;
      }
      pontos.push(p);
    }
    estado.pontos = pontos;
    estado.porTempo = new Map(pontos.map((p, i) => [p.t, i]));
    estado.mensal = mensal;
  }

  function desenhar(manterJanela) {
    if (!estado.serie) return;
    const janela = manterJanela ? janelaAtual() : null;
    calcularPontos();
    const pts = estado.pontos;
    if (estado.tipo === "candle") {
      sPD.setData(pts.map((p) => p.pdC != null
        ? { time: p.t, open: p.pdO, high: p.pdH, low: p.pdL, close: p.pdC }
        : { time: p.t }));
    } else {
      sPD.setData(pts.map((p) => p.pdC != null ? { time: p.t, value: p.pdC } : { time: p.t }));
    }
    sPreco.setData(pts.map((p) => ({ time: p.t, open: p.o, high: p.h, low: p.l, close: p.c })));
    sDiv.setData(pts.map((p) => p.div != null ? { time: p.t, value: p.div } : { time: p.t }));

    // marcadores de data com no painel de preço
    const mk = [];
    const vistos = new Set();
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

    chart.applyOptions({ timeScale: { timeVisible: INTRADIARIO.has(estado.intervalo), secondsVisible: false } });
    if (janela) aplicarJanela(janela.de, janela.ate, true);
    else mostrarPadrao();
    atualizarResumo();
    mostrarLegenda(null);
    requestAnimationFrame(posicionarRotulosPaineis);
  }

  // ------------------------------------------------------------------ janela de tempo
  function janelaAtual() {
    const r = chart.timeScale().getVisibleRange();
    return r ? { de: r.from, ate: r.to } : null;
  }

  function mostrarPadrao() {
    const pts = estado.pontos;
    if (!pts.length) return;
    const ult = pts[pts.length - 1].t;
    const padrao = { "1m": 1, "5m": 5, "15m": 20, "1h": 90, "1d": 3 * 365, "1wk": 6 * 365, "1mo": 1e6, "1y": 1e6 }[estado.intervalo];
    aplicarJanela(ult - padrao * 86400, ult, true);
  }

  function aplicarJanela(de, ate, silencioso) {
    const pts = estado.pontos;
    if (!pts.length) return;
    const ini = pts[0].t, fim = pts[pts.length - 1].t;
    let aviso = "";
    if (de < ini) { if (de < ini - 86400 * 3) aviso = `Não há dados de ${NOME_INTERVALO[estado.intervalo]} antes de ${dataBR(ini)}.`; de = ini; }
    if (ate > fim) ate = fim;
    if (ate <= de) { de = ini; ate = fim; }
    // garante pelo menos algumas barras na tela
    const nVis = pts.filter((p) => p.t >= de && p.t <= ate).length;
    if (nVis < 3) {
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
    const de = utc(r.from), ate = utc(r.to);
    const intra = INTRADIARIO.has(estado.intervalo);
    for (const [id, d] of [["de", de], ["ate", ate]]) {
      $(id).type = intra ? "datetime-local" : "date";
      const iso = d.toISOString();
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
    const dias = { "1D": 1, "5D": 5, "1M": 31, "3M": 92, "6M": 183, "1A": 365, "5A": 5 * 365 }[r];
    let de;
    if (r === "MAX") de = pts[0].t;
    else if (r === "YTD") de = Date.UTC(utc(fim).getUTCFullYear(), 0, 1) / 1000;
    else if (r === "1D") de = Math.floor(fim / 86400) * 86400; // o último pregão inteiro
    else de = fim - dias * 86400;
    aplicarJanela(de, fim + 86399, r === "MAX");
  }

  // ------------------------------------------------------------------ resumo e legenda
  function ultimoComPD() {
    const pts = estado.pontos;
    for (let i = pts.length - 1; i >= 0; i--) if (pts[i].pdC != null) return pts[i];
    return pts[pts.length - 1];
  }

  function atualizarResumo() {
    const s = estado.serie;
    $("resumo").hidden = false;
    $("r-ticker").textContent = s.ticker;
    $("r-nome").textContent = s.nome || "";
    const p = ultimoComPD();
    if (!p) return;
    $("r-pd").textContent = p.pdC != null ? f1.format(p.pdC) : "–";
    $("r-pd-s").textContent = `${quandoBarra(p, estado.intervalo)} · meses de rendimento por cota`;
    $("r-preco").textContent = brl(p.c);
    $("r-div").textContent = brl(p.div, 4);
    $("r-div-s").textContent = p.ref
      ? (estado.referencia === "media12" ? "média de 12 meses" : `data com ${isoBR(p.ref.dataCom)}`)
      : "sem rendimento";
    $("r-dy").textContent = p.dy != null ? f2.format(p.dy) + "%" : "–";
    $("r-dy-s").textContent = p.dy != null ? `≈ ${f1.format(p.dy * 12)}% ao ano` : "";
    atualizarVariacao();
  }

  // variação do preço, do dividendo e do P/D nos últimos N meses (sobre os pontos do intervalo atual)
  // (1 + ΔP/D) = (1 + Δpreço) ÷ (1 + Δdividendo)
  const CENARIOS = [null,
    ["Caiu, renda subiu", "Preço caiu e o dividendo ficou estável ou subiu: historicamente o melhor cenário nos FIIs."],
    ["Caiu, renda caiu menos", "Preço e dividendo caíram, o preço mais: P/D baixou, mas a renda está piorando."],
    ["Subiu, renda subiu mais", "Preço subiu, mas o dividendo subiu mais: P/D baixou por melhora da renda."],
    ["Renda caiu mais que o preço", "Preço caiu, mas o dividendo caiu mais: P/D subiu."],
    ["Subiu, renda caiu", "Preço subiu e o dividendo caiu: P/D subiu pelos dois lados."],
    ["Subiu mais que a renda", "Preço subiu mais que o dividendo: historicamente o pior cenário nos FIIs."]];
  function cenarioDe(dP, dD, dPD) {
    const ok = dD >= -0.01;
    if (dP < 0) return ok ? 1 : dPD < 0 ? 2 : 4;
    if (!ok) return 5;
    return dPD <= 0 ? 3 : 6;
  }
  const seta = (v, subirBom) => {
    const cls = v > 0.0005 ? (subirBom ? "desce" : "sobe") : v < -0.0005 ? (subirBom ? "sobe" : "desce") : "";
    return `<span class="${cls}">${v > 0.0005 ? "▲" : v < -0.0005 ? "▼" : ""} ${f1.format(Math.abs(v) * 100)}%</span>`;
  };
  function atualizarVariacao() {
    const pts = estado.pontos, fim = ultimoComPD();
    const n = +$("v-janela").value;
    if (!fim || fim.pdC == null) { $("v-pd").textContent = "–"; $("v-partes").textContent = ""; return; }
    const alvo = fim.t - Math.round(n * 30.4375 * 86400);
    let ini = null;
    for (const p of pts) { if (p.t > alvo) break; if (p.pdC != null) ini = p; }
    if (!ini || fim.t - ini.t < n * 30.4375 * 86400 * 0.9 || ini.pdC < 3 || fim.pdC < 3) {
      $("v-pd").textContent = "–";
      $("v-partes").textContent = "histórico curto neste intervalo (use Dia, Semana ou Mês)";
      return;
    }
    const dP = fim.c / ini.c - 1, dPD = fim.pdC / ini.pdC - 1, dD = (1 + dP) / (1 + dPD) - 1;
    const c = cenarioDe(dP, dD, dPD);
    $("v-pd").innerHTML = `P/D ${seta(dPD)}`;
    $("v-partes").innerHTML = `preço ${seta(dP)} · dividendo ${seta(dD, true)}<span class="cen c${c}" title="${CENARIOS[c][1]}">${CENARIOS[c][0]}</span>`;
  }

  function atualizarEstatJanela(de, ate) {
    const vis = estado.pontos.filter((p) => p.t >= de && p.t <= ate && p.pdC != null);
    if (!vis.length) { $("r-media").textContent = "–"; $("r-faixa").textContent = ""; return; }
    let soma = 0, mn = vis[0], mx = vis[0];
    for (const p of vis) { soma += p.pdC; if (p.pdC < mn.pdC) mn = p; if (p.pdC > mx.pdC) mx = p; }
    const media = soma / vis.length;
    $("r-media").textContent = "média " + f1.format(media);
    $("r-faixa").textContent = `mín ${f1.format(mn.pdC)} (${quandoBarra(mn, estado.intervalo)}) · máx ${f1.format(mx.pdC)} (${quandoBarra(mx, estado.intervalo)})`;
    if (linhaMedia) sPD.removePriceLine(linhaMedia);
    linhaMedia = sPD.createPriceLine({
      price: media, color: CORES.media, lineWidth: 1, lineStyle: LWC.LineStyle.Dashed,
      axisLabelVisible: true, title: "média",
    });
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
    const candle = estado.tipo === "candle";
    const pd = p.pdC == null ? "<span class='m'>sem rendimento de referência</span>"
      : candle ? `A ${f1.format(p.pdO)} · M ${f1.format(p.pdH)} · m ${f1.format(p.pdL)} · F <span class="pd">${f1.format(p.pdC)}</span>`
      : `<span class="pd">${f1.format(p.pdC)}</span>`;
    const refTxt = p.ref ? (estado.referencia === "media12" ? " (média 12 meses)" : ` (data com ${isoBR(p.ref.dataCom)})`) : "";
    el.innerHTML =
      `<div class="quando">${quandoBarra(p, estado.intervalo)}</div>` +
      `<div>Preço ÷ dividendo: ${pd}</div>` +
      `<div>Preço: A ${f2.format(p.o)} · M ${f2.format(p.h)} · m ${f2.format(p.l)} · F <b>${f2.format(p.c)}</b></div>` +
      `<div>Dividendo: ${brl(p.div, 4)}<span class="m">${refTxt}</span>` +
      (p.dy != null ? ` · DY ${f2.format(p.dy)}% no mês` : "") + `</div>`;
    el.hidden = false;
  }

  // ------------------------------------------------------------------ dados
  let pedidoAtual = 0;
  async function carregar(ticker, opcoes = {}) {
    ticker = ticker.toUpperCase().trim().replace(/\.SA$/, "");
    const meu = ++pedidoAtual;
    const janela = opcoes.manterJanela && estado.serie ? janelaAtual() : null;
    // se a janela ia até o fim dos dados, continua indo até o fim no novo intervalo
    const pts0 = estado.pontos;
    if (janela && pts0.length && janela.ate >= pts0[pts0.length - 1].t) janela.ate = Infinity;
    if (!opcoes.silencioso) $("carregando").hidden = false;
    mensagem("");
    try {
      const r = await fetch(`/api/serie?ticker=${encodeURIComponent(ticker)}&intervalo=${estado.intervalo}`);
      const j = await r.json();
      if (meu !== pedidoAtual) return;
      if (!r.ok) throw new Error(j.erro || "Falha ao carregar.");
      estado.ticker = ticker;
      estado.serie = j;
      $("vazio").hidden = true;
      $("grafico").hidden = false;
      $("paineis").hidden = false;
      if (!chart) criarGrafico();
      desenhar(false);
      const avisoJanela = janela ? aplicarJanela(janela.de, janela.ate, true) : "";
      guardarRecente(ticker);
      document.title = `${ticker} · Preço ÷ Dividendo`;
      const avisos = [...(j.avisos || [])];
      if (j.limite) avisos.unshift(`Limite do ${j.limite}.`);
      else if (avisoJanela) avisos.unshift(avisoJanela);
      if (!j.proventos?.length) avisos.unshift("Este fundo não tem rendimentos registrados.");
      if (avisos.length) mensagem(avisos.join(" "));
      localStorage.setItem("fii-ultimo", ticker);
    } catch (e) {
      if (meu !== pedidoAtual) return;
      mensagem(e.message || String(e), true);
    } finally {
      if (meu === pedidoAtual) $("carregando").hidden = true;
    }
  }

  function mensagem(txt, erro) {
    const el = $("msg");
    el.textContent = txt;
    el.className = "msg" + (erro ? " erro" : "");
  }

  // ------------------------------------------------------------------ busca
  const reTicker = /^[A-Z]{4}\d{2}B?$/;
  const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let selecionada = 0, itens = [];

  async function carregarLista() {
    try {
      const r = await fetch("/api/fiis");
      if (r.ok) estado.fiis = (await r.json()).map((f) => ({ ...f, busca: semAcento(f.ticker + " " + f.nome) }));
    } catch (_) { /* a busca por código funciona sem a lista */ }
    if (document.activeElement === $("busca") && $("busca").value) sugerir();
  }

  function sugerir() {
    const q = $("busca").value.trim();
    const lista = $("sugestoes");
    if (!q) { lista.hidden = true; return; }
    const qn = semAcento(q), qu = q.toUpperCase();
    const pontuar = (f) => f.ticker.startsWith(qu) ? 0 : f.busca.includes(qn) ? 1 : 9;
    itens = estado.fiis.map((f) => [pontuar(f), f]).filter(([p]) => p < 9)
      .sort((a, b) => a[0] - b[0] || a[1].ticker.localeCompare(b[1].ticker)).slice(0, 60).map(([, f]) => f);
    if (reTicker.test(qu) && !itens.some((f) => f.ticker === qu)) itens.unshift({ ticker: qu, nome: "abrir este código" });
    selecionada = 0;
    lista.innerHTML = "";
    if (!itens.length) {
      lista.innerHTML = `<li class="info">${estado.fiis.length ? "Nenhum FII encontrado." : "Carregando a lista de FIIs da B3… digite o código completo (ex.: MXRF11)."}</li>`;
    }
    itens.forEach((f, i) => {
      const li = document.createElement("li");
      li.innerHTML = `<b></b><span></span>`;
      li.firstChild.textContent = f.ticker;
      li.lastChild.textContent = f.nome;
      li.className = i === 0 ? "sel" : "";
      li.addEventListener("mousedown", (e) => { e.preventDefault(); escolher(f.ticker); });
      lista.appendChild(li);
    });
    lista.hidden = false;
  }

  function escolher(tk) {
    $("busca").value = "";
    $("sugestoes").hidden = true;
    $("busca").blur();
    carregar(tk);
  }

  $("busca").addEventListener("input", sugerir);
  $("busca").addEventListener("focus", sugerir);
  $("busca").addEventListener("blur", () => setTimeout(() => ($("sugestoes").hidden = true), 100));
  $("busca").addEventListener("keydown", (e) => {
    const lis = $("sugestoes").querySelectorAll("li:not(.info)");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!lis.length) return;
      lis[selecionada]?.classList.remove("sel");
      selecionada = (selecionada + (e.key === "ArrowDown" ? 1 : -1) + lis.length) % lis.length;
      lis[selecionada].classList.add("sel");
      lis[selecionada].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      const q = $("busca").value.trim().toUpperCase();
      if (itens[selecionada]) escolher(itens[selecionada].ticker);
      else if (reTicker.test(q)) escolher(q);
    } else if (e.key === "Escape") {
      $("sugestoes").hidden = true;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT") { e.preventDefault(); $("busca").focus(); }
  });

  function guardarRecente(tk) {
    let r = JSON.parse(localStorage.getItem("fii-recentes") || "[]").filter((x) => x !== tk);
    r.unshift(tk);
    r = r.slice(0, 8);
    localStorage.setItem("fii-recentes", JSON.stringify(r));
    mostrarRecentes();
  }
  function mostrarRecentes() {
    const r = JSON.parse(localStorage.getItem("fii-recentes") || "[]");
    const el = $("recentes");
    el.innerHTML = "";
    for (const tk of r) {
      const b = document.createElement("button");
      b.textContent = tk;
      b.title = "Abrir " + tk;
      b.onclick = () => carregar(tk);
      el.appendChild(b);
    }
  }

  // ------------------------------------------------------------------ controles
  function ativar(grupo, attr, valor) {
    $(grupo).querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b.dataset[attr] === valor));
  }
  $("intervalos").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.i === estado.intervalo) return;
    estado.intervalo = b.dataset.i;
    ativar("intervalos", "i", estado.intervalo);
    if (estado.ticker) carregar(estado.ticker, { manterJanela: true });
  });
  $("rapidos").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) atalho(b.dataset.r);
  });
  $("tipos").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.t === estado.tipo) return;
    estado.tipo = b.dataset.t;
    ativar("tipos", "t", estado.tipo);
    if (chart) { const j = janelaAtual(); construirSeries(); desenhar(false); if (j) aplicarJanela(j.de, j.ate, true); }
  });
  $("referencia").addEventListener("change", () => { estado.referencia = $("referencia").value; if (estado.serie) desenhar(true); });
  $("amortizacao").addEventListener("change", () => { estado.amortizacao = $("amortizacao").checked; if (estado.serie) desenhar(true); });
  $("log").addEventListener("change", () => { estado.log = $("log").checked; aplicarLog(); });
  $("v-janela").addEventListener("change", () => { if (estado.serie) atualizarVariacao(); });
  $("aplicar").addEventListener("click", () => {
    const de = lerCampo("de", false), ate = lerCampo("ate", true);
    if (de == null || ate == null) { mensagem("Preencha as duas datas.", true); return; }
    if (ate <= de) { mensagem("A data final precisa ser depois da inicial.", true); return; }
    mensagem("");
    aplicarJanela(de, ate, false);
  });
  for (const id of ["de", "ate"]) $(id).addEventListener("keydown", (e) => { if (e.key === "Enter") $("aplicar").click(); });

  $("csv").addEventListener("click", () => {
    if (!estado.pontos.length) return;
    const linhas = [["inicio", "fim", "abertura", "maxima", "minima", "fechamento", "volume",
      "dividendo_usado", "data_com_ref", "preco_div_fech", "dy_mes_pct"].join(";")];
    const n = (v, c) => (v == null || !isFinite(v) ? "" : v.toFixed(c).replace(".", ","));
    const quando = (t) => utc(t).toISOString().slice(0, INTRADIARIO.has(estado.intervalo) ? 16 : 10).replace("T", " ");
    for (const p of estado.pontos) {
      linhas.push([quando(p.t), quando(p.tf), n(p.o, 2), n(p.h, 2), n(p.l, 2), n(p.c, 2), n(p.v, 0),
        n(p.div, 6), p.ref ? p.ref.dataCom : "", n(p.pdC, 4), n(p.dy, 4)].join(";"));
    }
    const blob = new Blob(["\ufeff" + linhas.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${estado.ticker}_${estado.intervalo}_preco_dividendo.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  // ------------------------------------------------------------------ B3 e ciclo de vida
  async function verStatus() {
    try {
      const s = await (await fetch("/api/status")).json();
      if (s.b3Pronto) {
        $("b3").textContent = "";
        if (!estado.b3Pronto && estado.ticker && !INTRADIARIO.has(estado.intervalo)) {
          carregar(estado.ticker, { manterJanela: true, silencioso: true });
        }
        estado.b3Pronto = true;
        return;
      }
      $("b3").textContent = `Baixando cotações oficiais da B3 (só na primeira vez): ${s.b3Feitos}/${s.b3Total} meses`;
    } catch (_) { /* servidor fechado */ }
    setTimeout(verStatus, 3000);
  }

  setInterval(() => fetch("/api/ping").catch(() => {}), 20000);
  fetch("/api/ping").catch(() => {});
  window.addEventListener("pagehide", () => navigator.sendBeacon("/api/fechar"));

  mostrarRecentes();
  carregarLista();
  verStatus();
  const ultimo = localStorage.getItem("fii-ultimo");
  if (ultimo) carregar(ultimo); else $("busca").focus();
})();
