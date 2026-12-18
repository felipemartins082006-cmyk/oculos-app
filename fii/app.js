/* FII · Preço ÷ Dividendo — site
 *
 * Os dados vêm de arquivos JSON atualizados pelo GitHub Actions (branch fii-dados).
 * Para testar com outra pasta de dados: index.html?dados=URL_DA_PASTA/
 */
(() => {
  "use strict";
  const LWC = window.LightweightCharts;
  const $ = (id) => document.getElementById(id);

  const DADOS = (() => {
    const q = new URLSearchParams(location.search).get("dados");
    const base = q || "https://raw.githubusercontent.com/felipemartins082006-cmyk/oculos-app/fii-dados/";
    return base.endsWith("/") ? base : base + "/";
  })();

  const CORES = {
    pd: "#257de0", pdArea: "rgba(37,125,224,0.10)", sobe: "#00a37a", desce: "#e0484a",
    div: "#f47230", grade: "#eef0f3", texto2: "#666666", media: "#8a8a8a",
  };
  // ordem fixa das cores das séries (comparação)
  const SERIES = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"];
  const INTRADIARIO = new Set(["1m", "5m", "15m", "1h"]);
  const NOME_INTERVALO = { "1m": "1 minuto", "5m": "5 minutos", "15m": "15 minutos", "1h": "1 hora",
    "1d": "dia", "1wk": "semana", "1mo": "mês", "1y": "ano" };
  const LIMITES = {
    "1m": "1 minuto: só os últimos ~30 dias", "5m": "5 minutos: só os últimos 60 dias",
    "15m": "15 minutos: só os últimos 60 dias", "1h": "1 hora: só os últimos 2 anos",
  };
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const reTicker = /^[A-Z]{4}\d{2}B?$/;

  const estado = {
    ticker: null, intervalo: "1d", tipo: "linha", referencia: "ultimo", amortizacao: false, log: false,
    serie: null, pontos: [], porTempo: new Map(), mensal: [],
  };

  // ------------------------------------------------------------------ armazenamento (pode não existir)
  const guardar = {
    ler(k, padrao) { try { const v = localStorage.getItem(k); return v == null ? padrao : JSON.parse(v); } catch (_) { return padrao; } },
    gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* sem armazenamento */ } },
  };

  // ------------------------------------------------------------------ formatação
  const nf = (casas) => new Intl.NumberFormat("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const f0 = nf(0), f1 = nf(1), f2 = nf(2), f4 = nf(4);
  const brl = (v, c = 2) => (v == null || !isFinite(v) ? "–" : "R$ " + (c === 4 ? f4 : f2).format(v));
  const dois = (n) => String(n).padStart(2, "0");
  const utc = (t) => new Date(t * 1000);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function dataBR(t) { const d = utc(t); return `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`; }
  function horaBR(t) { const d = utc(t); return `${dois(d.getUTCHours())}:${dois(d.getUTCMinutes())}`; }
  function mesAno(t) { const d = utc(t); return `${MESES[d.getUTCMonth()]}/${d.getUTCFullYear()}`; }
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
  const isoParaDia = (iso) => Math.floor(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000);
  const isoBR = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
  function dinheiroCurto(v) {
    if (!v) return "–";
    if (v >= 1e6) return "R$ " + f1.format(v / 1e6) + " mi";
    if (v >= 1e3) return "R$ " + f0.format(v / 1e3) + " mil";
    return "R$ " + f0.format(v);
  }

  // ------------------------------------------------------------------ dados
  const cache = new Map();
  function baixarJSON(caminho) {
    if (!cache.has(caminho)) {
      cache.set(caminho, fetch(DADOS + caminho, { cache: "no-cache" }).then((r) => {
        if (r.status === 404) throw Object.assign(new Error("sem dados"), { naoAchou: true });
        if (!r.ok) throw new Error(`Falha ao baixar os dados (HTTP ${r.status}).`);
        return r.json();
      }).catch((e) => { cache.delete(caminho); throw e; }));
    }
    return cache.get(caminho);
  }

  // barras compactas [tempo, a, m, m, f, vol] → objetos; tempo em dias ou minutos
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
  function chaveSemana(t) { const d = utc(t); const wd = (d.getUTCDay() + 6) % 7; return Math.floor(t / 86400) - wd; }
  function chaveMes(t) { const d = utc(t); return d.getUTCFullYear() * 12 + d.getUTCMonth(); }
  function chaveAno(t) { return utc(t).getUTCFullYear(); }

  async function serieDe(tk, intervalo) {
    let f;
    try { f = await baixarJSON(`f/${tk}.json`); }
    catch (e) {
      if (e.naoAchou) throw new Error(`${tk} não está nos dados do site. Confira o código: só fundos imobiliários negociados na B3.`);
      throw e;
    }
    const proventos = (f.prov || []).map((p) => ({ dataCom: p[0], valor: p[1], tipo: p[2] || "" }));
    const base = { ticker: f.tk, nome: f.nome, fonteProventos: f.fonte, avisos: f.avisos || [], proventos, intervalo };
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
        try { i = await baixarJSON(`i/${tk}.json`); } catch (e) { if (!e.naoAchou) throw e; }
        if (intervalo === "1m") barras = expandir(i.m1, 60, 59);
        else {
          const m5 = expandir(i.m5, 60, 299);
          barras = intervalo === "5m" ? m5 : agregar(m5, (t) => Math.floor(t / 900) * 900, true)
            .map((b) => ({ ...b, tf: b.t + 899 }));
        }
      }
    }
    if (INTRADIARIO.has(intervalo) && !barras.length) {
      throw new Error(`Sem negócios de ${tk} em barras de ${NOME_INTERVALO[intervalo]} no período disponível. Tente "Dia".`);
    }
    return { ...base, barras, limite: LIMITES[intervalo] || "" };
  }

  // rendimento de cada mês (soma por data com)
  function rendimentosMensais(proventos, comAmortizacao) {
    const porMes = new Map();
    for (const p of proventos) {
      if (!comAmortizacao && /amortiza/i.test(p.tipo)) continue;
      const mes = p.dataCom.slice(0, 7);
      const m = porMes.get(mes) || { mes, dataCom: p.dataCom, valor: 0 };
      m.valor += p.valor;
      if (p.dataCom > m.dataCom) m.dataCom = p.dataCom;
      porMes.set(mes, m);
    }
    return [...porMes.values()].filter((m) => m.valor > 0)
      .sort((a, b) => a.dataCom.localeCompare(b.dataCom))
      .map((m) => ({ ...m, dia: isoParaDia(m.dataCom) }));
  }

  // P/D mensal: fechamento no último pregão até a data com ÷ rendimento do mês
  function pdMensal(diarias, mensal) {
    const out = [];
    let i = 0;
    for (const m of mensal) {
      while (i + 1 < diarias.length && diarias[i + 1].t / 86400 <= m.dia) i++;
      const b = diarias[i];
      if (!b || b.t / 86400 > m.dia || m.dia - b.t / 86400 > 7) continue;
      out.push({ t: m.dia * 86400, pd: b.c / m.valor, preco: b.c, valor: m.valor, dataCom: m.dataCom });
    }
    return out;
  }

  // ------------------------------------------------------------------ gráfico principal
  let chart, sPD, sPreco, sDiv, marcadores, linhaMedia;

  const opcoesBase = () => ({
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
    timeScale: { borderColor: "#e2e4e8", rightOffset: 4, minBarSpacing: 0.2, tickMarkFormatter: marcaDeTempo },
    handleScale: { axisPressedMouseMove: { time: true, price: true } },
  });

  function criarGrafico() {
    chart = LWC.createChart($("grafico"), {
      ...opcoesBase(),
      localization: { locale: "pt-BR", timeFormatter: (t) => rotuloCruz(t) },
    });
    construirSeries();
    chart.subscribeCrosshairMove(aoMoverCursor);
    chart.timeScale().subscribeVisibleTimeRangeChange(aoMudarJanela);
    const ro = new ResizeObserver(() => posicionarRotulosPaineis());
    ro.observe($("grafico"));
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
      priceLineVisible: false,
    }, 2);
    marcadores = LWC.createSeriesMarkers(sPreco, []);
    linhaMedia = null;
    const panes = chart.panes();
    if (panes.length >= 3) { panes[0].setStretchFactor(0.56); panes[1].setStretchFactor(0.26); panes[2].setStretchFactor(0.18); }
    aplicarLog();
  }

  function aplicarLog() {
    if (sPD) sPD.priceScale().applyOptions({ mode: estado.log ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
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
  }

  function calcularPontos() {
    const s = estado.serie;
    const mensal = rendimentosMensais(s.proventos, estado.amortizacao);
    const media12 = estado.referencia === "media12";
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
          const mesesHist = Math.min(12, Math.round((diaFim - mensal[0].dia) / 30.44) + 1);
          div = soma / Math.max(1, mesesHist);
        } else {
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

  function desenhar() {
    if (!estado.serie) return;
    calcularPontos();
    const pts = estado.pontos;
    if (estado.tipo === "candle") {
      sPD.setData(pts.map((p) => p.pdC != null
        ? { time: p.t, open: p.pdO, high: p.pdH, low: p.pdL, close: p.pdC } : { time: p.t }));
    } else {
      sPD.setData(pts.map((p) => p.pdC != null ? { time: p.t, value: p.pdC } : { time: p.t }));
    }
    sPreco.setData(pts.map((p) => ({ time: p.t, open: p.o, high: p.h, low: p.l, close: p.c })));
    sDiv.setData(pts.map((p) => p.div != null ? { time: p.t, value: p.div } : { time: p.t }));

    // bolinhas nas datas com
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
    chart.applyOptions({ timeScale: { timeVisible: INTRADIARIO.has(estado.intervalo), secondsVisible: false } });
    atualizarResumo();
    mostrarLegenda(null);
    requestAnimationFrame(posicionarRotulosPaineis);
  }

  // ------------------------------------------------------------------ janela de tempo
  function janelaAtual() {
    const r = chart?.timeScale().getVisibleRange();
    return r ? { de: r.from, ate: r.to } : null;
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
    $("r-nome").textContent = s.nome || "";
    const pts = estado.pontos;
    let p = pts[pts.length - 1];
    for (let i = pts.length - 1; i >= 0; i--) if (pts[i].pdC != null) { p = pts[i]; break; }
    if (!p) return;
    $("r-pd").textContent = p.pdC != null ? f1.format(p.pdC) : "–";
    $("r-pd-s").textContent = `${quandoBarra(p, estado.intervalo)} · meses de rendimento por cota`;
    $("r-preco").textContent = brl(p.c);
    $("r-div").textContent = brl(p.div, 4);
    $("r-div-s").textContent = p.ref
      ? (estado.referencia === "media12" ? "média de 12 meses" : `data com ${isoBR(p.ref.dataCom)}`) : "sem rendimento";
    $("r-dy").textContent = p.dy != null ? f2.format(p.dy) + "%" : "–";
    $("r-dy-s").textContent = p.dy != null ? `≈ ${f1.format(p.dy * 12)}% ao ano` : "";
  }

  function atualizarEstatJanela(de, ate) {
    const vis = estado.pontos.filter((p) => p.t >= de && p.t <= ate && p.pdC != null);
    if (linhaMedia) { sPD.removePriceLine(linhaMedia); linhaMedia = null; }
    if (!vis.length) { $("r-media").textContent = "–"; $("r-faixa").textContent = ""; return; }
    let soma = 0, mn = vis[0], mx = vis[0];
    for (const p of vis) { soma += p.pdC; if (p.pdC < mn.pdC) mn = p; if (p.pdC > mx.pdC) mx = p; }
    const media = soma / vis.length;
    $("r-media").textContent = "média " + f1.format(media);
    $("r-faixa").textContent = `mín ${f1.format(mn.pdC)} (${quandoBarra(mn, estado.intervalo)}) · máx ${f1.format(mx.pdC)} (${quandoBarra(mx, estado.intervalo)})`;
    linhaMedia = sPD.createPriceLine({
      price: media, color: CORES.media, lineWidth: 1, lineStyle: LWC.LineStyle.Dashed, axisLabelVisible: true, title: "média",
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

  let pedidoAtual = 0;
  async function carregar(ticker, opcoes = {}) {
    ticker = ticker.toUpperCase().trim();
    const meu = ++pedidoAtual;
    let janela = null;
    if (opcoes.manterJanela && estado.serie && chart) {
      janela = janelaAtual();
      const pts0 = estado.pontos;
      if (janela && pts0.length && janela.ate >= pts0[pts0.length - 1].t) janela.ate = Infinity;
    }
    $("carregando").hidden = false;
    mensagem("");
    try {
      const s = await serieDe(ticker, estado.intervalo);
      if (meu !== pedidoAtual) return;
      estado.ticker = ticker;
      estado.serie = s;
      $("vazio").hidden = true;
      $("grafico").hidden = false;
      $("paineis").hidden = false;
      if (!chart) criarGrafico();
      desenhar();
      const avisoJanela = janela ? aplicarJanela(janela.de, janela.ate, true) : (mostrarPadrao(), "");
      guardarRecente(ticker);
      document.title = `${ticker} · Preço ÷ Dividendo`;
      if (location.hash !== "#" + ticker) history.replaceState(null, "", "#" + ticker);
      const avisos = [...s.avisos];
      if (s.limite) avisos.unshift(`Limite de ${s.limite}.`);
      else if (avisoJanela) avisos.unshift(avisoJanela);
      if (!s.proventos.length) avisos.unshift("Este fundo não tem rendimentos registrados.");
      mensagem(avisos.join(" "));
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

  // ------------------------------------------------------------------ lista de FIIs e busca
  let fiis = [];
  let carregouLista = false;
  const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  async function carregarLista() {
    try {
      fiis = (await baixarJSON("fiis.json")).map((f) => ({ ...f, busca: semAcento(f.t + " " + (f.n || "")) }));
    } catch (e) {
      mensagem("Não foi possível carregar a lista de FIIs: " + (e.message || e), true);
    }
    carregouLista = true;
    mostrarAtalhosInicio();
    if (visaoAtual() === "ranking") desenharRanking();
  }

  function buscarFIIs(q) {
    const qn = semAcento(q.trim()), qu = q.trim().toUpperCase();
    if (!qn) return [];
    const nota = (f) => f.t.startsWith(qu) ? 0 : f.busca.includes(qn) ? 1 : 9;
    return fiis.map((f) => [nota(f), f]).filter(([n]) => n < 9)
      .sort((a, b) => a[0] - b[0] || (b[1].vol || 0) - (a[1].vol || 0)).slice(0, 50).map(([, f]) => f);
  }

  // liga uma caixa de busca com lista de sugestões; aoEscolher(ticker)
  function ligarBusca(input, lista, aoEscolher) {
    let itens = [], sel = 0;
    const mostrar = () => {
      const q = input.value;
      if (!q.trim()) { lista.hidden = true; return; }
      itens = buscarFIIs(q);
      const qu = q.trim().toUpperCase();
      if (reTicker.test(qu) && !itens.some((f) => f.t === qu)) itens.unshift({ t: qu, n: "abrir este código" });
      sel = 0;
      lista.innerHTML = itens.length
        ? itens.map((f, i) => `<li data-t="${esc(f.t)}" class="${i === 0 ? "sel" : ""}"><b>${esc(f.t)}</b><span>${esc(f.n || "")}${f.pd ? " · P/D " + f1.format(f.pd) : ""}</span></li>`).join("")
        : `<li class="info">${carregouLista ? "Nenhum FII encontrado." : "Carregando a lista de FIIs…"}</li>`;
      lista.hidden = false;
    };
    const escolher = (tk) => { input.value = ""; lista.hidden = true; input.blur(); aoEscolher(tk); };
    input.addEventListener("input", mostrar);
    input.addEventListener("focus", mostrar);
    input.addEventListener("blur", () => setTimeout(() => (lista.hidden = true), 120));
    lista.addEventListener("mousedown", (e) => {
      const li = e.target.closest("li[data-t]");
      if (li) { e.preventDefault(); escolher(li.dataset.t); }
    });
    input.addEventListener("keydown", (e) => {
      const lis = lista.querySelectorAll("li[data-t]");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!lis.length) return;
        lis[sel]?.classList.remove("sel");
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + lis.length) % lis.length;
        lis[sel].classList.add("sel");
        lis[sel].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        const q = input.value.trim().toUpperCase();
        if (itens[sel]) escolher(itens[sel].t); else if (reTicker.test(q)) escolher(q);
      } else if (e.key === "Escape") lista.hidden = true;
    });
  }

  ligarBusca($("busca"), $("sugestoes"), (tk) => abrirFII(tk));
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("busca").focus(); }
  });

  function guardarRecente(tk) {
    const r = guardar.ler("fii-recentes", []).filter((x) => x !== tk);
    r.unshift(tk);
    guardar.gravar("fii-recentes", r.slice(0, 8));
  }

  function mostrarAtalhosInicio() {
    const recentes = guardar.ler("fii-recentes", []);
    const populares = [...fiis].sort((a, b) => (b.vol || 0) - (a.vol || 0)).slice(0, 10).map((f) => f.t);
    const lista = [...new Set([...recentes, ...populares])].slice(0, 12);
    const porT = new Map(fiis.map((f) => [f.t, f]));
    $("atalhos-inicio").innerHTML = lista.map((t) => {
      const f = porT.get(t);
      return `<button data-t="${esc(t)}">${esc(t)}${f?.pd ? `<span>P/D ${f1.format(f.pd)}</span>` : ""}</button>`;
    }).join("");
  }
  $("atalhos-inicio").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-t]");
    if (b) abrirFII(b.dataset.t);
  });

  function abrirFII(tk) {
    if (location.hash !== "#" + tk) location.hash = tk; else rotear();
  }

  // ------------------------------------------------------------------ controles do gráfico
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
  $("rapidos").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) atalho(b.dataset.r); });
  $("tipos").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.t === estado.tipo) return;
    estado.tipo = b.dataset.t;
    ativar("tipos", "t", estado.tipo);
    if (chart) { const j = janelaAtual(); construirSeries(); desenhar(); if (j) aplicarJanela(j.de, j.ate, true); }
  });
  const redesenharMantendo = () => { if (!estado.serie) return; const j = janelaAtual(); desenhar(); if (j) aplicarJanela(j.de, j.ate, true); };
  $("referencia").addEventListener("change", () => { estado.referencia = $("referencia").value; redesenharMantendo(); });
  $("amortizacao").addEventListener("change", () => { estado.amortizacao = $("amortizacao").checked; redesenharMantendo(); });
  $("log").addEventListener("change", () => { estado.log = $("log").checked; aplicarLog(); });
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
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + linhas.join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = `${estado.ticker}_${estado.intervalo}_preco_dividendo.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  // ------------------------------------------------------------------ ranking
  const ordem = guardar.ler("fii-ordem", { c: "vol", asc: false });
  const valorColuna = (f, c) => {
    if (c === "t") return f.t;
    if (c === "vs") return f.pd && f.md ? f.pd / f.md - 1 : null;
    if (c === "pc") return f.pd ? f.pc : null;
    return f[c] ?? null;
  };

  function desenharRanking() {
    const q = semAcento($("rk-busca").value.trim());
    const liq = +$("rk-liq").value, hist = +$("rk-hist").value;
    const linhas = fiis.filter((f) => (!q || f.busca.includes(q)) && (f.vol || 0) >= liq && (f.nm || 0) >= hist);
    const { c, asc } = ordem;
    linhas.sort((a, b) => {
      const va = valorColuna(a, c), vb = valorColuna(b, c);
      if (va == null && vb == null) return a.t.localeCompare(b.t);
      if (va == null) return 1;
      if (vb == null) return -1;
      const d = typeof va === "string" ? va.localeCompare(vb) : va - vb;
      return asc ? d : -d;
    });
    document.querySelectorAll("#rk-tabela th").forEach((th) => {
      th.classList.toggle("ord", th.dataset.c === c);
      th.classList.toggle("asc", th.dataset.c === c && asc);
    });
    $("rk-conta").textContent = carregouLista ? `${linhas.length} de ${fiis.length} FIIs` : "Carregando…";
    const corpo = $("rk-tabela").tBodies[0];
    if (!linhas.length) {
      corpo.innerHTML = `<tr><td colspan="9" class="vazio-tabela">${carregouLista ? "Nenhum FII com esses filtros." : "Carregando…"}</td></tr>`;
      return;
    }
    corpo.innerHTML = linhas.map((f) => {
      const vs = valorColuna(f, "vs");
      const vsTxt = vs == null ? "–" : `<span class="${vs < -0.05 ? "barato" : vs > 0.05 ? "caro" : ""}">${vs > 0 ? "+" : ""}${f0.format(vs * 100)}%</span>`;
      const pos = f.pd && f.nm ? `<span class="pos"><i><b style="left:calc(${f.pc}% - 2px)"></b></i>${f0.format(f.pc)}%</span>` : "–";
      return `<tr data-t="${esc(f.t)}">
        <td class="esq"><span class="tk">${esc(f.t)}</span><span class="nm">${esc(f.n || "")}</span></td>
        <td>${brl(f.p)}</td>
        <td>${f.dv ? brl(f.dv, 4) : "–"}</td>
        <td class="pd">${f.pd ? f1.format(f.pd) : "–"}</td>
        <td>${f.md ? f1.format(f.md) : "–"}</td>
        <td>${vsTxt}</td>
        <td>${pos}</td>
        <td>${f.dy ? f2.format(f.dy) + "%" : "–"}</td>
        <td>${dinheiroCurto(f.vol)}</td>
      </tr>`;
    }).join("");
  }
  $("rk-tabela").tHead.addEventListener("click", (e) => {
    const th = e.target.closest("th[data-c]");
    if (!th) return;
    if (ordem.c === th.dataset.c) ordem.asc = !ordem.asc;
    else { ordem.c = th.dataset.c; ordem.asc = ["t", "pd", "vs", "pc", "md"].includes(ordem.c); }
    guardar.gravar("fii-ordem", ordem);
    desenharRanking();
  });
  $("rk-tabela").tBodies[0].addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-t]");
    if (tr) abrirFII(tr.dataset.t);
  });
  for (const id of ["rk-busca", "rk-liq", "rk-hist"]) $(id).addEventListener("input", desenharRanking);

  // ------------------------------------------------------------------ comparar
  let cpChart = null, cpSeries = [], cpLista = guardar.ler("fii-comparar", ["MXRF11", "HGLG11", "KNRI11"]), cpAnos = 0;
  const cpDados = new Map(); // ticker -> pontos mensais

  function criarCp() {
    cpChart = LWC.createChart($("cp-grafico"), {
      ...opcoesBase(),
      localization: { locale: "pt-BR", timeFormatter: (t) => mesAno(t) },
    });
    cpChart.subscribeCrosshairMove((param) => {
      const el = $("cp-legenda");
      if (!param || param.time == null || !param.point) { el.hidden = true; return; }
      const linhas = cpSeries.map(({ tk, cor, porTempo }) => {
        const p = porTempo.get(param.time);
        return p ? `<div><span class="ponto" style="background:${cor}"></span><b>${esc(tk)}</b> ${f1.format(p.pd)}
          <span class="m">· R$ ${f2.format(p.preco)} ÷ ${f4.format(p.valor)}</span></div>` : "";
      }).join("");
      el.innerHTML = `<div class="quando">${mesAno(param.time)}</div>${linhas || "<span class='m'>sem dados neste mês</span>"}`;
      el.hidden = false;
    });
  }

  async function pontosMensaisDe(tk) {
    if (!cpDados.has(tk)) {
      cpDados.set(tk, serieDe(tk, "1d").then((s) =>
        pdMensal(s.barras, rendimentosMensais(s.proventos, false))).catch((e) => { cpDados.delete(tk); throw e; }));
    }
    return cpDados.get(tk);
  }

  async function desenharComparar() {
    $("cp-chips").innerHTML = cpLista.map((tk, i) =>
      `<span class="chip"><i style="background:${SERIES[i]}"></i>${esc(tk)}<button data-t="${esc(tk)}" aria-label="Remover ${esc(tk)}">×</button></span>`).join("");
    $("cp-vazio").hidden = cpLista.length > 0;
    if (!cpChart) criarCp();
    for (const s of cpSeries) cpChart.removeSeries(s.serie);
    cpSeries = [];
    const resultados = await Promise.allSettled(cpLista.map(pontosMensaisDe));
    const erros = [];
    resultados.forEach((r, i) => {
      const tk = cpLista[i];
      if (r.status !== "fulfilled") { erros.push(tk); return; }
      const cor = SERIES[i];
      const serie = cpChart.addSeries(LWC.LineSeries, {
        color: cor, lineWidth: 2, title: tk, priceLineVisible: false, crosshairMarkerRadius: 4,
        priceFormat: { type: "custom", formatter: (v) => f1.format(v), minMove: 0.1 },
      });
      serie.setData(r.value.map((p) => ({ time: p.t, value: p.pd })));
      cpSeries.push({ tk, cor, serie, pontos: r.value, porTempo: new Map(r.value.map((p) => [p.t, p])) });
    });
    cpChart.priceScale("right").applyOptions({ mode: $("cp-log").checked ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
    aplicarPeriodoCp();
    tabelaComparar(erros);
  }

  function aplicarPeriodoCp() {
    if (!cpChart || !cpSeries.length) return;
    const fim = Math.max(...cpSeries.map((s) => s.pontos.at(-1)?.t || 0));
    if (!cpAnos) { cpChart.timeScale().fitContent(); return; }
    cpChart.timeScale().setVisibleRange({ from: fim - cpAnos * 365 * 86400, to: fim });
  }

  function tabelaComparar(erros) {
    const linhas = cpSeries.map(({ tk, cor, pontos }) => {
      const corte = cpAnos ? (pontos.at(-1)?.t || 0) - cpAnos * 365 * 86400 : -Infinity;
      const vis = pontos.filter((p) => p.t >= corte);
      if (!vis.length) return "";
      const media = vis.reduce((s, p) => s + p.pd, 0) / vis.length;
      const atual = vis.at(-1);
      const mn = Math.min(...vis.map((p) => p.pd)), mx = Math.max(...vis.map((p) => p.pd));
      const vs = atual.pd / media - 1;
      return `<tr data-t="${esc(tk)}"><td class="esq"><span class="chip" style="border:0;padding:0"><i style="background:${cor}"></i>${esc(tk)}</span></td>
        <td class="pd">${f1.format(atual.pd)} <span class="nm" style="display:inline">${mesAno(atual.t)}</span></td>
        <td>${f1.format(media)}</td><td><span class="${vs < -0.05 ? "barato" : vs > 0.05 ? "caro" : ""}">${vs > 0 ? "+" : ""}${f0.format(vs * 100)}%</span></td>
        <td>${f1.format(mn)}</td><td>${f1.format(mx)}</td><td>${vis.length}</td></tr>`;
    }).join("");
    $("cp-tabela").innerHTML = (linhas ? `<div class="tabela-rolagem"><table class="ranking"><thead><tr>
      <th class="esq">FII</th><th>Último P/D mensal</th><th>Média no período</th><th>vs. média</th><th>Mínimo</th><th>Máximo</th><th>Meses</th>
      </tr></thead><tbody>${linhas}</tbody></table></div>` : "") +
      (erros.length ? `<p class="msg erro">Sem dados de ${erros.map(esc).join(", ")}.</p>` : "");
  }

  ligarBusca($("cp-busca"), $("cp-sugestoes"), (tk) => {
    if (cpLista.includes(tk)) return;
    if (cpLista.length >= 6) { cpLista.shift(); }
    cpLista.push(tk);
    guardar.gravar("fii-comparar", cpLista);
    desenharComparar();
  });
  $("cp-chips").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-t]");
    if (!b) return;
    cpLista = cpLista.filter((t) => t !== b.dataset.t);
    guardar.gravar("fii-comparar", cpLista);
    desenharComparar();
  });
  $("cp-periodo").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-a]");
    if (!b) return;
    cpAnos = +b.dataset.a;
    ativar("cp-periodo", "a", b.dataset.a);
    aplicarPeriodoCp();
    tabelaComparar([]);
  });
  $("cp-log").addEventListener("change", () => {
    cpChart?.priceScale("right").applyOptions({ mode: $("cp-log").checked ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
  });
  $("cp-tabela").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-t]"); if (tr) abrirFII(tr.dataset.t); });

  // ------------------------------------------------------------------ navegação por # na URL
  const VISOES = ["grafico", "ranking", "comparar", "sobre"];
  function visaoAtual() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("comparar")) return "comparar";
    return VISOES.includes(h) ? h : "grafico";
  }
  function rotear() {
    const h = decodeURIComponent(location.hash.slice(1));
    const v = visaoAtual();
    for (const x of VISOES) $("v-" + x).hidden = x !== v;
    document.querySelectorAll(".abas a").forEach((a) => a.classList.toggle("ativo", a.dataset.v === v));
    if (v === "grafico") {
      const tk = h.toUpperCase();
      if (reTicker.test(tk) && tk !== estado.ticker) carregar(tk);
      else if (!h && !estado.ticker) document.title = "FII · Preço ÷ Dividendo";
      requestAnimationFrame(posicionarRotulosPaineis);
    } else if (v === "ranking") {
      document.title = "Ranking de FIIs · Preço ÷ Dividendo";
      desenharRanking();
    } else if (v === "comparar") {
      document.title = "Comparar FIIs · Preço ÷ Dividendo";
      const lista = h.split(/[:=]/)[1];
      if (lista) cpLista = lista.toUpperCase().split(",").filter((t) => reTicker.test(t)).slice(0, 6);
      desenharComparar();
    } else document.title = "Como funciona · Preço ÷ Dividendo";
  }
  // a aba "Gráfico" volta para o último FII aberto
  document.querySelector('.abas a[data-v="grafico"]').addEventListener("click", (e) => {
    if (estado.ticker) { e.preventDefault(); location.hash = estado.ticker; }
  });
  window.addEventListener("hashchange", rotear);

  // ------------------------------------------------------------------ início
  async function carregarMeta() {
    try {
      const m = await baixarJSON("meta.json");
      const d = new Date(m.atualizado);
      const txt = `Dados atualizados em ${d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })} às ${d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" })} (Brasília)`;
      $("atualizado").textContent = txt + ` · ${m.fiis} FIIs`;
    } catch (_) { $("atualizado").textContent = ""; }
  }

  carregarMeta();
  carregarLista();
  rotear();
})();
