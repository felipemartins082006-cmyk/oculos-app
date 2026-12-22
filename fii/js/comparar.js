/* Preço ÷ Dividendo — comparação de quantos ativos quiser, mês a mês (P/D, cotação base 100 ou DY de 12 meses). */
"use strict";
PD.comparar = (() => {
  const { LWC, $, f0, f1, f2, f4, esc, guardar, corSerie, mesAno, mesParaT } = PD;

  let lista = guardar.ler("fii-comparar", ["MXRF11", "HGLG11", "KNRI11"]);
  let medida = "pd", anos = 0;
  let chart = null, series = [];
  const gravar = () => guardar.gravar("fii-comparar", lista);

  const MEDIDAS = {
    pd: { nome: "P/D", fmt: (v) => f1.format(v), casas: 1, sufixo: "" },
    pdv: { nome: "Variação do P/D", fmt: (v) => (v > 0 ? "+" : "") + f1.format(v) + "%", casas: 1, sufixo: "%" },
    preco: { nome: "Cotação (base 100)", fmt: (v) => f1.format(v), casas: 1, sufixo: "" },
    dy: { nome: "DY 12m", fmt: (v) => f2.format(v) + "%", casas: 2, sufixo: "%" },
  };

  function criar() {
    chart = LWC.createChart($("cp-grafico"), {
      ...PD.opcoesBase(),
      localization: { locale: "pt-BR", timeFormatter: (t) => mesAno(t) },
    });
    chart.subscribeCrosshairMove((param) => {
      const el = $("cp-legenda");
      if (!param || param.time == null || !param.point) { el.hidden = true; return; }
      const m = MEDIDAS[medida];
      const linhas = series.map(({ tk, cor, porTempo }) => {
        const p = porTempo.get(param.time);
        return p ? `<div><span class="ponto" style="background:${cor}"></span><b>${esc(tk)}</b> ${m.fmt(p.v)}
          <span class="m">· R$ ${f2.format(p.c)}${p.d ? " · prov. " + f4.format(p.d) : ""}</span></div>` : "";
      }).join("");
      el.innerHTML = `<div class="quando">${mesAno(param.time)}</div>${linhas || "<span class='m'>sem dados neste mês</span>"}`;
      el.hidden = false;
    });
  }

  function mesesDoPeriodo(m) {
    const fim = m.m0 + m.c.length - 1;
    return anos ? fim - anos * 12 : -Infinity;
  }

  // pontos de um ativo para a medida escolhida
  function pontos(m, inicio) {
    const out = [];
    let base = null;
    for (let i = 0; i < m.c.length; i++) {
      const mes = m.m0 + i;
      let v;
      if (medida === "pd") v = m.pd[i];
      else if (medida === "dy") v = m.dy[i];
      else if (medida === "pdv") {
        // P/D em % a partir do início do período: mostra quem barateou ou encareceu mais
        if (mes < inicio || m.pd[i] == null) continue;
        if (base == null) base = m.pd[i];
        v = 100 * (m.pd[i] / base - 1);
      } else {
        if (mes < inicio || !(m.c[i] > 0)) continue;
        if (base == null) base = m.c[i];
        v = (100 * m.c[i]) / base;
      }
      if (v == null || !isFinite(v)) continue;
      out.push({ t: mesParaT(mes), mes, v, c: m.c[i], d: m.d[i] });
    }
    return out;
  }

  async function desenhar() {
    $("cp-chips").innerHTML = lista.map((tk, i) =>
      `<span class="chip"><i style="background:${corSerie(i)}"></i>${esc(tk)}<button data-t="${esc(tk)}" aria-label="Remover ${esc(tk)}">×</button></span>`).join("");
    $("cp-vazio").hidden = lista.length > 0;
    $("cp-medida").querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b.dataset.v === medida));
    if (!chart) criar();
    for (const s of series) chart.removeSeries(s.serie);
    series = [];
    if (!lista.length) { $("cp-tabela").innerHTML = ""; return; }
    let mensal;
    try { mensal = await PD.carregarMensal(); }
    catch (e) { $("cp-tabela").innerHTML = `<p class="msg erro">Não foi possível carregar os dados mensais: ${esc(e.message)}</p>`; return; }
    const fimGeral = Math.max(...lista.map((t) => { const m = mensal.get(t); return m ? m.m0 + m.c.length - 1 : 0; }));
    const inicio = anos ? fimGeral - anos * 12 : -Infinity;
    const faltam = [];
    lista.forEach((tk, i) => {
      const m = mensal.get(tk);
      if (!m) { faltam.push(tk); return; }
      const pts = pontos(m, inicio);
      const cor = corSerie(i);
      const serie = chart.addSeries(LWC.LineSeries, {
        color: cor, lineWidth: 2, title: tk, priceLineVisible: false, crosshairMarkerRadius: 4,
        priceFormat: PD.formato(MEDIDAS[medida].casas, MEDIDAS[medida].sufixo),
      });
      serie.setData(pts.map((p) => ({ time: p.t, value: p.v })));
      series.push({ tk, cor, serie, m, pontos: pts, porTempo: new Map(pts.map((p) => [p.t, p])) });
    });
    chart.priceScale("right").applyOptions({ mode: $("cp-log").checked ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
    if (anos && series.length) chart.timeScale().setVisibleRange({ from: mesParaT(inicio), to: mesParaT(fimGeral) });
    else chart.timeScale().fitContent();
    tabela(inicio, faltam);
  }

  function tabela(inicio, faltam) {
    const m = MEDIDAS[medida];
    const linhas = series.map(({ tk, cor, pontos: pts, m: dados }) => {
      const vis = pts.filter((p) => p.mes >= inicio);
      if (!vis.length) return "";
      // P/D: média pelo yield (harmônica); demais medidas: média simples
      const media = medida === "pd" ? vis.length / vis.reduce((s, p) => s + 1 / p.v, 0) : vis.reduce((s, p) => s + p.v, 0) / vis.length;
      const atual = vis[vis.length - 1];
      const mn = Math.min(...vis.map((p) => p.v)), mx = Math.max(...vis.map((p) => p.v));
      const vs = atual.v / media - 1;
      // retorno total no período (preço + proventos reinvestidos)
      let acum = 1;
      for (let i = 0; i < dados.ret.length; i++) if (dados.m0 + i > Math.max(inicio, dados.m0) && dados.ret[i] != null) acum *= 1 + dados.ret[i];
      const a = PD.porTicker.get(tk);
      // variações do início ao fim do período (primeiro mês com P/D) e cenário
      const ult = dados.c.length - 1;
      let j = Math.max(0, inicio - dados.m0);
      while (j < ult && dados.pd[j] == null) j++;
      const vv = PD.variacoes(dados, ult - j);
      const classeVs = medida === "dy" ? (vs > 0.05 ? "barato" : vs < -0.05 ? "caro" : "") : medida === "pd" ? (vs < -0.05 ? "barato" : vs > 0.05 ? "caro" : "") : "";
      return `<tr data-t="${esc(tk)}"><td class="esq"><span class="chip" style="border:0;padding:0"><i style="background:${cor}"></i>${esc(tk)}</span> ${PD.seloClasse(a?.k ?? dados.k ?? "")}</td>
        <td class="pd">${m.fmt(atual.v)} <span class="nm" style="display:inline">${mesAno(atual.t)}</span></td>
        <td>${m.fmt(media)}</td><td>${medida === "pdv" || !isFinite(vs) ? "–" : `<span class="${classeVs}">${vs > 0 ? "+" : ""}${f0.format(vs * 100)}%</span>`}</td>
        <td>${m.fmt(mn)}</td><td>${m.fmt(mx)}</td>
        <td class="var">${PD.setaPct(vv.dP, 1)}</td><td class="var">${PD.setaPct(vv.dD, 1, true)}</td>
        <td class="var forte">${PD.setaPct(vv.dPD, 1)}</td><td class="esq">${PD.seloCenario(vv.cen)}</td>
        <td class="${acum >= 1 ? "positivo" : "negativo"}">${PD.pct((acum - 1) * 100, 1, true)}</td><td>${vis.length}</td></tr>`;
    }).join("");
    $("cp-tabela").innerHTML = (linhas ? `<div class="tabela-rolagem"><table class="ranking"><thead><tr>
      <th class="esq">Ativo</th><th>Último (${m.nome})</th><th>Média no período</th><th>vs. média</th><th>Mínimo</th><th>Máximo</th>
      <th title="Variação do preço no período">Δ Preço</th><th title="Variação do dividendo usado no P/D no período">Δ Dividendo</th>
      <th title="Variação do P/D no período">Δ P/D</th><th class="esq">Cenário</th>
      <th title="Variação do preço com os proventos reinvestidos">Retorno total</th><th>Meses</th>
      </tr></thead><tbody>${linhas}</tbody></table></div>` : "") +
      (faltam.length ? `<p class="msg erro">Sem dados de ${faltam.map(esc).join(", ")}.</p>` : "");
  }

  function adicionar(tks, abrir) {
    for (const tk of tks) if (tk && !lista.includes(tk)) lista.push(tk);
    gravar();
    if (abrir) location.hash = "comparar"; else desenhar();
  }

  function iniciar() {
    PD.ligarBusca($("cp-busca"), $("cp-sugestoes"), (tk) => adicionar([tk]), { manterFoco: true });
    $("cp-chips").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-t]");
      if (!b) return;
      lista = lista.filter((t) => t !== b.dataset.t);
      gravar();
      desenhar();
    });
    $("cp-medida").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-v]");
      if (!b || b.dataset.v === medida) return;
      medida = b.dataset.v;
      desenhar();
    });
    $("cp-periodo").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]");
      if (!b) return;
      anos = +b.dataset.a;
      $("cp-periodo").querySelectorAll("button").forEach((x) => x.classList.toggle("ativo", x === b));
      desenhar();
    });
    $("cp-log").addEventListener("change", () => {
      chart?.priceScale("right").applyOptions({ mode: $("cp-log").checked ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
    });
    $("cp-limpar").addEventListener("click", () => { lista = []; gravar(); desenhar(); });
    $("cp-tabela").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-t]"); if (tr) PD.app.abrirAtivo(tr.dataset.t); });
  }

  return {
    iniciar, desenhar, adicionar,
    definir(tks) { lista = tks; gravar(); },
  };
})();
