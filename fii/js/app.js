/* Preço ÷ Dividendo — navegação entre as telas (pelo # da URL) e início. */
"use strict";
PD.app = (() => {
  const { $ } = PD;
  const VISOES = ["grafico", "ranking", "comparar", "backtest", "simulador", "sobre"];
  const TITULOS = {
    ranking: "Ranking por preço ÷ dividendo", comparar: "Comparar FIIs e ações", backtest: "Backtest pelo P/D",
    simulador: "Simulador Monte Carlo", sobre: "Como funciona",
  };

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
    if (v !== "grafico") document.title = `${TITULOS[v]} · Preço ÷ Dividendo`;
    if (v === "grafico") {
      const tk = h.toUpperCase();
      if (PD.reTicker.test(tk) && tk !== PD.grafico.estado.ticker) PD.grafico.carregar(tk);
      else if (!h && !PD.grafico.estado.ticker) document.title = "Preço ÷ Dividendo · FIIs e ações da B3";
      PD.grafico.aoMostrar();
    } else if (v === "ranking") PD.ranking.desenhar();
    else if (v === "comparar") {
      const lista = h.split(/[:=]/)[1];
      if (lista) PD.comparar.definir(lista.toUpperCase().split(",").filter((t) => PD.reTicker.test(t)));
      PD.comparar.desenhar();
    } else if (v === "simulador") {
      const f = $("sim-frame");
      if (!f.src) f.src = "simulador/index.html";
    }
    window.scrollTo(0, 0);
  }

  function abrirAtivo(tk) {
    if (location.hash !== "#" + tk) location.hash = tk; else rotear();
  }

  async function carregarMeta() {
    try {
      const m = await PD.baixarJSON("meta.json");
      const d = new Date(m.atualizado);
      const tz = { timeZone: "America/Sao_Paulo" };
      $("atualizado").textContent = `Dados de ${d.toLocaleDateString("pt-BR", tz)} às ${d.toLocaleTimeString("pt-BR", { ...tz, hour: "2-digit", minute: "2-digit" })} (Brasília)` +
        ` · ${m.fiis} FIIs${m.acoes ? ` e ${m.acoes} ações` : ""}`;
    } catch (_) { $("atualizado").textContent = ""; }
  }

  function iniciar() {
    PD.grafico.iniciar();
    PD.ligarBusca($("busca"), $("sugestoes"), abrirAtivo);
    PD.ranking.iniciar();
    PD.comparar.iniciar();
    PD.backtest.iniciar();
    // a aba "Gráfico" volta para o último ativo aberto
    document.querySelector('.abas a[data-v="grafico"]').addEventListener("click", (e) => {
      const tk = PD.grafico.estado.ticker;
      if (tk) { e.preventDefault(); location.hash = tk; }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("busca").focus(); }
    });
    window.addEventListener("hashchange", rotear);
    carregarMeta();
    PD.carregarLista().catch((e) => PD.mensagem($("msg"), "Não foi possível carregar a lista de ativos: " + (e.message || e), true));
    rotear();
  }

  return { iniciar, abrirAtivo, visaoAtual };
})();
PD.app.iniciar();
