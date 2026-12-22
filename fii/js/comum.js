/* Preço ÷ Dividendo — partes comuns a todas as telas (dados, formatação, busca).
 *
 * Os dados vêm de arquivos JSON atualizados pelo GitHub Actions (branch fii-dados).
 * Para testar com outra pasta de dados: index.html?dados=URL_DA_PASTA/
 */
"use strict";
window.PD = (() => {
  const LWC = window.LightweightCharts;
  const $ = (id) => document.getElementById(id);

  const DADOS = (() => {
    const q = new URLSearchParams(location.search).get("dados");
    const base = q || "https://raw.githubusercontent.com/felipemartins082006-cmyk/oculos-app/fii-dados/";
    return base.endsWith("/") ? base : base + "/";
  })();

  const CORES = {
    pd: "#257de0", pdArea: "rgba(37,125,224,0.10)", sobe: "#00a37a", desce: "#e0484a",
    div: "#f47230", grade: "#eef0f3", texto2: "#666666", media: "#8a8a8a", preco: "#6b5bd2", cdi: "#8a8a8a",
  };
  // cores das séries em ordem fixa; depois da sexta, tons espaçados pelo ângulo de ouro
  const SERIES = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"];
  const corSerie = (i) => i < SERIES.length ? SERIES[i] : `hsl(${Math.round((i * 137.508 + 200) % 360)} 62% 46%)`;

  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const reTicker = /^[A-Z]{4}(\d{1,2}|11B)$/;

  // ------------------------------------------------------------------ armazenamento (pode não existir)
  const guardar = {
    ler(k, padrao) { try { const v = localStorage.getItem(k); return v == null ? padrao : JSON.parse(v); } catch (_) { return padrao; } },
    gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* sem armazenamento */ } },
  };

  // ------------------------------------------------------------------ formatação
  const nf = (casas) => new Intl.NumberFormat("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const f0 = nf(0), f1 = nf(1), f2 = nf(2), f4 = nf(4);
  const brl = (v, c = 2) => (v == null || !isFinite(v) ? "–" : "R$ " + (c === 4 ? f4 : c === 0 ? f0 : f2).format(v));
  const pct = (v, c = 1, sinal = false) => (v == null || !isFinite(v) ? "–" : (sinal && v > 0 ? "+" : "") + nf(c).format(v) + "%");
  const dois = (n) => String(n).padStart(2, "0");
  const utc = (t) => new Date(t * 1000);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dataBR = (t) => { const d = utc(t); return `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`; };
  const horaBR = (t) => { const d = utc(t); return `${dois(d.getUTCHours())}:${dois(d.getUTCMinutes())}`; };
  const mesAno = (t) => { const d = utc(t); return `${MESES[d.getUTCMonth()]}/${d.getUTCFullYear()}`; };
  const isoParaDia = (iso) => Math.floor(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86400000);
  const isoBR = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
  // meses contados como ano*12 + (mês-1)
  const mesParaT = (m) => Date.UTC(Math.floor(m / 12), m % 12, 1) / 1000;
  const tParaMes = (t) => { const d = utc(t); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
  const mesTexto = (m) => `${MESES[m % 12]}/${Math.floor(m / 12)}`;
  const mesInput = (m) => `${Math.floor(m / 12)}-${dois(m % 12 + 1)}`;
  const inputMes = (v) => (v && /^\d{4}-\d{2}$/.test(v) ? +v.slice(0, 4) * 12 + (+v.slice(5, 7) - 1) : null);
  function dinheiroCurto(v) {
    if (!v) return "–";
    if (v >= 1e9) return "R$ " + f1.format(v / 1e9) + " bi";
    if (v >= 1e6) return "R$ " + f1.format(v / 1e6) + " mi";
    if (v >= 1e3) return "R$ " + f0.format(v / 1e3) + " mil";
    return "R$ " + f0.format(v);
  }
  const nomeClasse = (k) => (k === "a" ? "Ação" : "FII");
  const seloClasse = (k) => `<span class="selo ${k === "a" ? "acao" : ""}">${nomeClasse(k)}</span>`;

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

  // lista de todos os ativos (FIIs e ações) com o resumo
  let ativos = [];
  const porTicker = new Map();
  let listaPronta = false;
  const aoCarregarLista = [];
  const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  async function carregarLista() {
    let lista;
    try { lista = await baixarJSON("ativos.json"); }
    catch (e) { lista = await baixarJSON("fiis.json"); } // dados antigos, só com FIIs
    ativos = lista.map((f) => ({ ...f, k: f.k || "", busca: semAcento(f.t + " " + (f.n || "")) }));
    for (const a of ativos) porTicker.set(a.t, a);
    listaPronta = true;
    aoCarregarLista.forEach((f) => f());
    return ativos;
  }

  function buscarAtivos(q, filtro) {
    const qn = semAcento(q.trim()), qu = q.trim().toUpperCase();
    if (!qn) return [];
    const nota = (f) => f.t === qu ? -1 : f.t.startsWith(qu) ? 0 : f.busca.includes(qn) ? 1 : 9;
    return ativos.filter((f) => !filtro || filtro(f)).map((f) => [nota(f), f]).filter(([n]) => n < 9)
      .sort((a, b) => a[0] - b[0] || (b[1].vol || 0) - (a[1].vol || 0)).slice(0, 50).map(([, f]) => f);
  }

  // liga uma caixa de busca com lista de sugestões; aoEscolher(ticker)
  function ligarBusca(input, lista, aoEscolher, opcoes = {}) {
    let itens = [], sel = 0;
    const mostrar = () => {
      const q = input.value;
      if (!q.trim()) { lista.hidden = true; return; }
      itens = buscarAtivos(q, opcoes.filtro);
      const qu = q.trim().toUpperCase();
      if (reTicker.test(qu) && !itens.some((f) => f.t === qu)) itens.unshift({ t: qu, n: "abrir este código" });
      sel = 0;
      lista.innerHTML = itens.length
        ? itens.map((f, i) => `<li data-t="${esc(f.t)}" class="${i === 0 ? "sel" : ""}"><b>${esc(f.t)}</b>${f.n !== "abrir este código" ? seloClasse(f.k) : ""}<span>${esc(f.n || "")}${f.pd ? " · P/D " + f1.format(f.pd) : ""}</span></li>`).join("")
        : `<li class="info">${listaPronta ? "Nada encontrado." : "Carregando a lista…"}</li>`;
      lista.hidden = false;
    };
    const escolher = (tk) => {
      if (!opcoes.manter) input.value = "";
      else input.value = tk;
      lista.hidden = true;
      if (!opcoes.manterFoco) input.blur();
      aoEscolher(tk);
    };
    input.addEventListener("input", mostrar);
    input.addEventListener("focus", () => { if (!opcoes.manter) mostrar(); });
    input.addEventListener("blur", () => setTimeout(() => (lista.hidden = true), 150));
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
        if (!lista.hidden && itens[sel]) escolher(itens[sel].t); else if (reTicker.test(q)) escolher(q);
      } else if (e.key === "Escape") lista.hidden = true;
    });
  }

  // ------------------------------------------------------------------ série mensal (comparar e backtest)
  // mensal.json: [{t, k, m0, c:[fechamento], d:[proventos], v:[volume R$ mil/dia]}]
  let mensalP = null;
  const mensalPorT = new Map();
  function carregarMensal() {
    if (!mensalP) {
      mensalP = baixarJSON("mensal.json").then((lista) => {
        for (const m of lista) mensalPorT.set(m.t, prepararMensal(m));
        return mensalPorT;
      });
    }
    return mensalP;
  }

  // calcula P/D, DY de 12 meses e retorno total de cada mês, só com o que se sabia até ali
  function prepararMensal(m) {
    const n = m.c.length, acao = m.k === "a";
    const pd = new Array(n).fill(null), dy = new Array(n).fill(null), ret = new Array(n).fill(null);
    let primeiroDiv = -1, ultimoDiv = -1, soma12 = 0;
    for (let i = 0; i < n; i++) {
      const d = m.d[i] || 0, c = m.c[i];
      soma12 += d - (i >= 12 ? (m.d[i - 12] || 0) : 0);
      if (d > 0) { if (primeiroDiv < 0) primeiroDiv = i; ultimoDiv = i; }
      if (i > 0 && m.c[i - 1] > 0 && c > 0) ret[i] = (c + d) / m.c[i - 1] - 1;
      if (c > 0 && primeiroDiv >= 0) {
        const cheio = i - primeiroDiv >= 11;
        if (soma12 > 0) dy[i] = cheio ? (100 * soma12) / c : null;
        if (acao) {
          if (cheio && soma12 > 0) pd[i] = c / (soma12 / 12);
        } else if (i - ultimoDiv <= 2) {
          pd[i] = c / m.d[ultimoDiv];
        }
      }
    }
    // retornos absurdos (erro de dado) ficam de fora
    for (let i = 0; i < n; i++) if (ret[i] != null && (ret[i] > 3 || ret[i] < -0.9)) ret[i] = null;
    return { ...m, pd, dy, ret };
  }

  // ------------------------------------------------------------------ variações em uma janela de meses
  // Δ P/D = Δ preço − Δ dividendo (em proporção): (1 + ΔP/D) = (1 + Δpreço) ÷ (1 + Δdividendo).
  // O dividendo é o mesmo usado no P/D (FII: rendimento do mês; ação: média de 12 meses), então as três
  // variações fecham entre si.
  const JANELAS = [[1, "1 mês"], [3, "3 meses"], [6, "6 meses"], [12, "12 meses"], [24, "2 anos"], [36, "3 anos"], [60, "5 anos"], [120, "10 anos"]];
  const nomeJanela = (n) => (JANELAS.find((j) => j[0] === n) || [n, n + " meses"])[1];
  const curtoJanela = (n) => (n % 12 === 0 && n >= 24 ? n / 12 + "a" : n + "m");

  // cenários em ordem do melhor para o pior (retorno dos 12 meses seguintes nos FIIs, 2010 a 2026)
  const CENARIOS = [
    null,
    { id: 1, nome: "Caiu, renda subiu", cls: "c1", txt: "Preço caiu e o dividendo ficou estável ou subiu: ficou barato sem perder renda. Nos FIIs, foi o cenário com o melhor retorno nos 12 meses seguintes (mediana +10,8%, positivo em 82% dos casos)." },
    { id: 2, nome: "Caiu, renda caiu menos", cls: "c2", txt: "Preço e dividendo caíram, o preço mais: o P/D baixou, mas a renda está piorando (risco de armadilha). Nos FIIs: mediana +9,8% nos 12 meses seguintes, positivo em 68%." },
    { id: 3, nome: "Subiu, renda subiu mais", cls: "c3", txt: "Preço subiu, mas o dividendo subiu mais: o P/D baixou por melhora da renda. Nos FIIs: mediana +6,1%, positivo em 69%." },
    { id: 4, nome: "Renda caiu mais que o preço", cls: "c4", txt: "Preço caiu, mas o dividendo caiu mais: o P/D subiu mesmo com o preço em queda. Nos FIIs: mediana +6,1%, positivo em 63%." },
    { id: 5, nome: "Subiu, renda caiu", cls: "c5", txt: "Preço subiu enquanto o dividendo caiu: o P/D subiu pelos dois lados. Nos FIIs: mediana +2,9%, positivo em 59%." },
    { id: 6, nome: "Subiu mais que a renda", cls: "c6", txt: "Preço subiu mais que o dividendo: ficou caro mais rápido do que a renda melhorou. Nos FIIs foi o pior cenário: mediana −2,1%, positivo em só 43%." },
  ];
  function cenario(dP, dD, dPD) {
    if (dP == null || dD == null || dPD == null) return null;
    const rendaOk = dD >= -0.01; // variação de até −1% conta como renda estável
    if (dP < 0) return rendaOk ? CENARIOS[1] : dPD < 0 ? CENARIOS[2] : CENARIOS[4];
    if (!rendaOk) return CENARIOS[5];
    return dPD <= 0 ? CENARIOS[3] : CENARIOS[6];
  }
  const seloCenario = (c) => (c ? `<span class="cen ${c.cls}" title="${esc(c.txt)}">${esc(c.nome)}</span>` : "–");

  // variações entre o mês i−n e o mês i (padrão: o último mês) de uma série mensal preparada
  function variacoes(m, n, i = m.c.length - 1) {
    const j = i - n;
    if (j < 0 || !(m.c[i] > 0) || !(m.c[j] > 0)) return { dP: null, dD: null, dPD: null, cen: null };
    const dP = m.c[i] / m.c[j] - 1;
    let dPD = null, dD = null;
    // P/D abaixo de 3 (preço pago com menos de 3 meses de provento) é provento extraordinário, não renda
    if (m.pd[i] >= 3 && m.pd[j] >= 3) {
      dPD = m.pd[i] / m.pd[j] - 1;
      dD = (1 + dP) / (1 + dPD) - 1;
      if (dPD > 20 || dD > 20) dPD = dD = null; // variação acima de 2.000%: dado fora da curva
    }
    return { dP, dD, dPD, cen: cenario(dP, dD, dPD) };
  }
  // cor: verde quando a variação é boa para quem compra (preço/P/D caindo; dividendo subindo, com subirBom)
  const setaPct = (v, casas = 0, subirBom = false) => (v == null || !isFinite(v) ? "–"
    : `<span class="${v > 0.0005 ? (subirBom ? "desce" : "sobe") : v < -0.0005 ? (subirBom ? "sobe" : "desce") : ""}">${v > 0.0005 ? "▲" : v < -0.0005 ? "▼" : ""} ${pct(Math.abs(v) * 100, casas)}</span>`);

  let janela = guardar.ler("pd-janela", 12);
  const ouvintesJanela = [];

  // ------------------------------------------------------------------ gráficos
  function marcaDeTempo(t, tipo) {
    const d = utc(t);
    switch (tipo) {
      case LWC.TickMarkType.Year: return String(d.getUTCFullYear());
      case LWC.TickMarkType.Month: return `${MESES[d.getUTCMonth()]}${d.getUTCMonth() === 0 ? " " + d.getUTCFullYear() : ""}`;
      case LWC.TickMarkType.DayOfMonth: return `${dois(d.getUTCDate())}/${dois(d.getUTCMonth() + 1)}`;
      default: return horaBR(t);
    }
  }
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
    leftPriceScale: { borderColor: "#e2e4e8" },
    crosshair: { mode: LWC.CrosshairMode.Normal },
    timeScale: { borderColor: "#e2e4e8", rightOffset: 4, minBarSpacing: 0.2, tickMarkFormatter: marcaDeTempo },
    handleScale: { axisPressedMouseMove: { time: true, price: true } },
  });
  const formato = (casas, sufixo = "") => ({
    type: "custom", minMove: Math.pow(10, -casas), formatter: (v) => nf(casas).format(v) + sufixo,
  });

  function mensagem(el, txt, erro) {
    el.textContent = txt;
    el.className = "msg" + (erro ? " erro" : "");
  }

  return {
    LWC, $, DADOS, CORES, corSerie, MESES, reTicker, guardar,
    nf, f0, f1, f2, f4, brl, pct, dois, utc, esc, dataBR, horaBR, mesAno, isoParaDia, isoBR,
    mesParaT, tParaMes, mesTexto, mesInput, inputMes, dinheiroCurto, nomeClasse, seloClasse,
    baixarJSON, carregarLista, buscarAtivos, ligarBusca, semAcento,
    get ativos() { return ativos; }, porTicker, get listaPronta() { return listaPronta; }, aoCarregarLista,
    carregarMensal, mensalPorT,
    JANELAS, nomeJanela, curtoJanela, CENARIOS, cenario, seloCenario, variacoes, setaPct,
    get janela() { return janela; },
    definirJanela(n) { janela = n; guardar.gravar("pd-janela", n); ouvintesJanela.forEach((f) => f(n)); },
    aoMudarJanela(f) { ouvintesJanela.push(f); },
    opcoesJanela: (sel) => JANELAS.map(([n, t]) => `<option value="${n}" ${n === sel ? "selected" : ""}>${t}</option>`).join(""),
    marcaDeTempo, opcoesBase, formato, mensagem,
    selecionados: new Set(guardar.ler("pd-selecionados", [])),
    gravarSelecionados() { guardar.gravar("pd-selecionados", [...this.selecionados]); },
  };
})();
