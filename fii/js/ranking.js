/* Preço ÷ Dividendo — ranking de FIIs e ações, com ordenação por várias colunas e seleção de vários ativos. */
"use strict";
PD.ranking = (() => {
  const { $, f0, f1, f2, brl, esc, guardar, dinheiroCurto } = PD;

  const NOMES = { t: "Ativo", p: "Preço", dv: "Dividendo", pd: "P/D atual", md: "P/D médio", vs: "vs. média",
    pc: "Posição no histórico", dy: "DY 12 meses", vol: "Liquidez/dia" };
  // sentido natural de cada coluna (ascendente = do menor para o maior)
  const ASC_PADRAO = new Set(["t", "pd", "vs", "pc", "md"]);

  const prefs = guardar.ler("pd-ranking", {});
  let mercado = prefs.mercado || "fii";
  let ordem = Array.isArray(prefs.ordem) && prefs.ordem.length ? prefs.ordem : [{ c: "vol", asc: false }];
  let visiveis = [];

  const gravar = () => guardar.gravar("pd-ranking", { mercado, ordem });

  const valorColuna = (f, c) => {
    if (c === "t") return f.t;
    if (c === "vs") return f.pd && f.md ? f.pd / f.md - 1 : null;
    if (c === "pc") return f.pd && f.nm ? f.pc : null;
    return f[c] ?? null;
  };

  function comparar(a, b) {
    for (const { c, asc } of ordem) {
      const va = valorColuna(a, c), vb = valorColuna(b, c);
      if (va == null && vb == null) continue;
      if (va == null) return 1;
      if (vb == null) return -1;
      const d = typeof va === "string" ? va.localeCompare(vb) : va - vb;
      if (d !== 0) return asc ? d : -d;
    }
    return a.t.localeCompare(b.t);
  }

  function textos() {
    const acao = mercado === "acao";
    $("rk-th-dv").textContent = acao ? "Provento médio/mês" : "Dividendo do mês";
    $("rk-explica").innerHTML = acao
      ? `Para ações, o <b>P/D atual</b> é o preço de hoje dividido pela <b>média mensal dos proventos dos últimos 12 meses</b>
        (dividendos + JCP). <b>vs. média</b> compara com a média histórica da própria ação: negativo = mais barata do que costuma estar.`
      : `O <b>P/D atual</b> é o preço de hoje dividido pelo último rendimento mensal. <b>vs. média</b> compara com a média
        histórica do próprio fundo: negativo = mais barato do que costuma estar.`;
    $("rk-explica").innerHTML += ` Clique num título para ordenar (com <b>várias colunas</b> marcado, ou Shift + clique, cada
      título vira um critério de desempate). Marque as caixas para comparar ou testar vários ativos juntos.`;
  }

  function desenhar() {
    textos();
    PD.$("rk-mercado").querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b.dataset.m === mercado));
    const q = PD.semAcento($("rk-busca").value.trim());
    const liq = +$("rk-liq").value, hist = +$("rk-hist").value, soPD = $("rk-compd").value === "1";
    const k = mercado === "acao" ? "a" : "";
    const doMercado = PD.ativos.filter((f) => f.k === k);
    visiveis = doMercado.filter((f) => (!q || f.busca.includes(q)) && (f.vol || 0) >= liq && (f.nm || 0) >= hist && (!soPD || f.pd));
    visiveis.sort(comparar);

    // títulos: posição de cada critério
    document.querySelectorAll("#rk-tabela th[data-c]").forEach((th) => {
      const i = ordem.findIndex((o) => o.c === th.dataset.c);
      th.classList.toggle("ord", i >= 0);
      th.classList.toggle("asc", i >= 0 && ordem[i].asc);
      th.dataset.n = i >= 0 && ordem.length > 1 ? String(i + 1) : "";
    });
    $("rk-ordem").innerHTML = ordem.map((o, i) =>
      `<span class="chip ordem" data-i="${i}" title="Clique para inverter"><b>${i + 1}.</b> ${NOMES[o.c]} ${o.asc ? "▲" : "▼"}${ordem.length > 1 ? `<button data-x="${i}" aria-label="Remover critério">×</button>` : ""}</span>`).join("");

    $("rk-conta").textContent = PD.listaPronta ? `${visiveis.length} de ${doMercado.length} ${mercado === "acao" ? "ações" : "FIIs"}` : "Carregando…";
    const corpo = $("rk-tabela").tBodies[0];
    if (!visiveis.length) {
      corpo.innerHTML = `<tr><td colspan="10" class="vazio-tabela">${PD.listaPronta ? (doMercado.length ? "Nada com esses filtros." : "Sem dados deste mercado ainda.") : "Carregando…"}</td></tr>`;
    } else {
      corpo.innerHTML = visiveis.map((f) => {
        const vs = valorColuna(f, "vs");
        const vsTxt = vs == null ? "–" : `<span class="${vs < -0.05 ? "barato" : vs > 0.05 ? "caro" : ""}">${vs > 0 ? "+" : ""}${f0.format(vs * 100)}%</span>`;
        const pos = f.pd && f.nm ? `<span class="pos"><i><b style="left:calc(${f.pc}% - 2px)"></b></i>${f0.format(f.pc)}%</span>` : "–";
        const marcado = PD.selecionados.has(f.t);
        return `<tr data-t="${esc(f.t)}" class="${marcado ? "marcado" : ""}">
          <td class="sel"><input type="checkbox" ${marcado ? "checked" : ""} aria-label="Selecionar ${esc(f.t)}"></td>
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
    $("rk-todos").checked = visiveis.length > 0 && visiveis.every((f) => PD.selecionados.has(f.t));
    barraSelecao();
  }

  function barraSelecao() {
    const n = PD.selecionados.size;
    $("rk-selecao").hidden = n === 0;
    const lista = [...PD.selecionados];
    $("rk-sel-txt").textContent = `${n} selecionado${n > 1 ? "s" : ""}: ${lista.slice(0, 8).join(", ")}${n > 8 ? "…" : ""}`;
  }

  function clicarTitulo(c, multi) {
    const i = ordem.findIndex((o) => o.c === c);
    if (multi) {
      if (i >= 0) ordem[i].asc = !ordem[i].asc;
      else ordem.push({ c, asc: ASC_PADRAO.has(c) });
    } else if (i === 0 && ordem.length === 1) {
      ordem[0].asc = !ordem[0].asc;
    } else {
      ordem = [{ c, asc: i >= 0 ? !ordem[i].asc : ASC_PADRAO.has(c) }];
    }
    gravar();
    desenhar();
  }

  function iniciar() {
    $("rk-multi").checked = !!prefs.multi;
    $("rk-multi").addEventListener("change", () => guardar.gravar("pd-ranking", { mercado, ordem, multi: $("rk-multi").checked }));
    $("rk-tabela").tHead.addEventListener("click", (e) => {
      const th = e.target.closest("th[data-c]");
      if (th) clicarTitulo(th.dataset.c, e.shiftKey || e.ctrlKey || e.metaKey || $("rk-multi").checked);
    });
    $("rk-ordem").addEventListener("click", (e) => {
      const x = e.target.closest("button[data-x]");
      if (x) { ordem.splice(+x.dataset.x, 1); gravar(); desenhar(); return; }
      const ch = e.target.closest(".chip[data-i]");
      if (ch) { ordem[+ch.dataset.i].asc = !ordem[+ch.dataset.i].asc; gravar(); desenhar(); }
    });
    $("rk-tabela").tBodies[0].addEventListener("click", (e) => {
      const tr = e.target.closest("tr[data-t]");
      if (!tr) return;
      if (e.target.closest("td.sel")) {
        const t = tr.dataset.t;
        if (PD.selecionados.has(t)) PD.selecionados.delete(t); else PD.selecionados.add(t);
        PD.gravarSelecionados();
        tr.classList.toggle("marcado", PD.selecionados.has(t));
        tr.querySelector("input").checked = PD.selecionados.has(t);
        $("rk-todos").checked = visiveis.every((f) => PD.selecionados.has(f.t));
        barraSelecao();
        return;
      }
      PD.app.abrirAtivo(tr.dataset.t);
    });
    $("rk-todos").addEventListener("change", () => {
      for (const f of visiveis) { if ($("rk-todos").checked) PD.selecionados.add(f.t); else PD.selecionados.delete(f.t); }
      PD.gravarSelecionados();
      desenhar();
    });
    $("rk-mercado").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-m]");
      if (!b || b.dataset.m === mercado) return;
      mercado = b.dataset.m;
      gravar();
      desenhar();
    });
    for (const id of ["rk-busca", "rk-liq", "rk-hist", "rk-compd"]) $(id).addEventListener("input", desenhar);
    $("rk-sel-comparar").addEventListener("click", () => PD.comparar.adicionar([...PD.selecionados], true));
    $("rk-sel-backtest").addEventListener("click", () => PD.backtest.comSelecionados());
    $("rk-sel-limpar").addEventListener("click", () => { PD.selecionados.clear(); PD.gravarSelecionados(); desenhar(); });
    PD.aoCarregarLista.push(() => { if (PD.app.visaoAtual() === "ranking") desenhar(); });
  }

  return { iniciar, desenhar, set mercado(m) { mercado = m; } };
})();
