/* Preço ÷ Dividendo — backtest mensal de estratégias pelo P/D e projeção Monte Carlo da estratégia. */
"use strict";
PD.backtest = (() => {
  const { LWC, $, f0, f1, f2, esc, guardar, mesParaT, mesTexto, mesInput, inputMes, corSerie, brl, pct } = PD;

  const COR = { estrategia: "#257de0", segurar: "#f47230", cdi: "#8a8a8a", indice: "#00b894", universo: "#f2a600" };
  let modo = "ativo";
  let ticker = guardar.ler("pd-bt-ticker", "MXRF11");
  let ultimo = null; // último resultado (para o Monte Carlo)
  let indices = null;
  let charts = {};

  // ------------------------------------------------------------------ ajudas
  const em = (m, mes) => { const i = mes - m.m0; return i >= 0 && i < m.c.length ? i : -1; };

  // média do P/D até um mês (inclusive), só com o passado
  function mediaAte(m, i) {
    if (!m._soma) {
      m._soma = []; m._n = [];
      // média pelo yield (harmônica): meses em que o ativo quase não pagou não dominam a média
      let s = 0, n = 0;
      for (let k = 0; k < m.pd.length; k++) { if (m.pd[k] != null) { s += 1 / m.pd[k]; n++; } m._soma.push(s); m._n.push(n); }
    }
    return m._n[i] ? { media: m._n[i] / m._soma[i], n: m._n[i] } : { media: null, n: 0 };
  }

  function cdiDoMes(mes) {
    const c = indices?.cdi;
    if (!c) return 0;
    const i = mes - c.m0;
    if (i < 0) return 0;
    return (c.v[Math.min(i, c.v.length - 1)] || 0) / 100;
  }
  function retIndice(nome, mes) {
    const x = indices?.[nome];
    if (!x) return null;
    const i = mes - x.m0;
    if (i < 1 || i >= x.c.length) return null;
    return x.c[i] / x.c[i - 1] - 1;
  }

  // ------------------------------------------------------------------ estratégias
  // um ativo: compra quando o P/D está barato, vende quando está caro; fora do mercado rende CDI
  function rodarAtivo(m, cfg) {
    const ini = Math.max(cfg.de, m.m0 + 1), fim = Math.min(cfg.ate, m.m0 + m.c.length - 1);
    const r = [], meses = [], ops = [], marcas = [];
    let dentro = false, mesesDentro = 0;
    for (let mes = ini; mes <= fim; mes++) {
      const i0 = em(m, mes - 1), i = em(m, mes);
      // decisão no fechamento do mês anterior
      const pd = m.pd[i0];
      let compra = null, venda = null;
      if (cfg.regra === "fixo") { compra = cfg.compraPD; venda = cfg.vendaPD; }
      else {
        const { media, n } = mediaAte(m, i0);
        if (media != null && n >= 12) { compra = media * (1 - cfg.compraPct / 100); venda = media * (1 + cfg.vendaPct / 100); }
      }
      let custo = 0;
      if (pd != null && compra != null) {
        if (!dentro && pd <= compra) {
          dentro = true; custo = cfg.custo;
          ops.push({ mes: mes - 1, tipo: "Compra", pd, ref: compra, preco: m.c[i0] });
          marcas.push({ mes: mes - 1, compra: true });
        } else if (dentro && pd >= venda) {
          dentro = false; custo = cfg.custo;
          ops.push({ mes: mes - 1, tipo: "Venda", pd, ref: venda, preco: m.c[i0] });
          marcas.push({ mes: mes - 1, compra: false });
        }
      }
      const rm = dentro ? (m.ret[i] ?? 0) : cdiDoMes(mes);
      if (dentro) mesesDentro++;
      r.push((1 - custo) * (1 + rm) - 1);
      meses.push(mes);
    }
    return { r, meses, ops, marcas, extra: { mesesDentro } };
  }

  function segurar(m, cfg) {
    const ini = Math.max(cfg.de, m.m0 + 1), fim = Math.min(cfg.ate, m.m0 + m.c.length - 1);
    const r = [], meses = [];
    for (let mes = ini; mes <= fim; mes++) {
      r.push((mes === ini ? 1 - cfg.custo : 1) * (1 + (m.ret[em(m, mes)] ?? 0)) - 1);
      meses.push(mes);
    }
    return { r, meses };
  }

  // carteira: a cada rebalanceamento, os N mais baratos do universo, com pesos iguais
  function rodarCarteira(universo, cfg, todos) {
    const r = [], meses = [], ops = [];
    let pesos = new Map(); // ticker -> peso (soma 1); vazio = CDI
    const escolhidos = [];
    for (let mes = cfg.de; mes <= cfg.ate; mes++) {
      const ant = mes - 1;
      let custo = 0;
      if ((mes - cfg.de) % cfg.rebal === 0) {
        const cand = [];
        for (const m of universo) {
          const i = em(m, ant);
          if (i < 0 || !(m.c[i] > 0) || em(m, mes) < 0) continue;
          if ((m.v[i] || 0) < cfg.liq) continue;
          const { media, n } = mediaAte(m, i);
          if (n < cfg.hist) continue;
          let nota = null;
          if (todos) nota = 0;
          else if (cfg.criterio === "pd") nota = m.pd[i];
          else if (cfg.criterio === "dy") nota = m.dy[i] != null ? -m.dy[i] : null;
          else if (cfg.criterio === "desconto") nota = m.pd[i] != null && media ? m.pd[i] / media - 1 : null;
          else {
            // critérios por variação na janela (sem olhar o futuro: termina no mês da decisão)
            const v = PD.variacoes(m, cfg.janela, i);
            const rendaOk = v.dD != null && v.dD >= -0.01;
            if (cfg.criterio === "desconto-renda") nota = rendaOk && m.pd[i] != null && media ? m.pd[i] / media - 1 : null;
            else if (cfg.criterio === "dpd") nota = v.dPD;
            else if (cfg.criterio === "dpd-renda") nota = rendaOk ? v.dPD : null;
            else if (cfg.criterio === "dp") nota = v.dP;
            else if (cfg.criterio === "cen1") nota = v.cen && v.cen.id === 1 ? v.dPD : null;
          }
          if (nota == null) continue;
          cand.push({ m, nota, pd: m.pd[i], media, dy: m.dy[i] });
        }
        cand.sort((a, b) => a.nota - b.nota);
        const sel = todos ? cand : cand.slice(0, cfg.n);
        const novos = new Map(sel.map((x) => [x.m.t, 1 / sel.length]));
        let giro = 0;
        for (const [t, w] of novos) giro += Math.abs(w - (pesos.get(t) || 0));
        for (const [t, w] of pesos) if (!novos.has(t)) giro += w;
        custo = cfg.custo * giro;
        if (!todos) {
          const entram = sel.filter((x) => !pesos.has(x.m.t)).map((x) => x.m.t);
          const saem = [...pesos.keys()].filter((t) => !novos.has(t));
          ops.push({ mes: ant, carteira: sel.map((x) => ({ t: x.m.t, pd: x.pd, media: x.media, dy: x.dy })), entram, saem });
          escolhidos.push(sel.length);
        }
        pesos = novos;
      }
      // retorno do mês e deriva dos pesos
      let rm = 0;
      if (!pesos.size) rm = cdiDoMes(mes);
      else {
        const novos = new Map();
        let tot = 0;
        for (const [t, w] of pesos) {
          const m = PD.mensalPorT.get(t);
          const ri = m.ret[em(m, mes)] ?? 0;
          novos.set(t, w * (1 + ri));
          tot += w * (1 + ri);
          rm += w * ri;
        }
        for (const [t, v] of novos) novos.set(t, v / tot);
        pesos = novos;
      }
      r.push((1 - custo) * (1 + rm) - 1);
      meses.push(mes);
    }
    return { r, meses, ops, extra: { mediaN: escolhidos.length ? escolhidos.reduce((a, b) => a + b, 0) / escolhidos.length : 0 } };
  }

  // ------------------------------------------------------------------ medidas
  function patrimonio(r, cfg) {
    const w = [];
    let v = cfg.inicial;
    for (let k = 0; k < r.length; k++) { v = (v + (k ? cfg.mensal : 0)) * (1 + r[k]); w.push(v); }
    return w;
  }
  function medidas(r, meses, cfg) {
    const n = r.length;
    if (!n) return null;
    let idx = 1, pico = 1, maxDD = 0, pos = 0;
    const dd = [];
    for (const x of r) { idx *= 1 + x; pico = Math.max(pico, idx); const d = idx / pico - 1; dd.push(d); maxDD = Math.min(maxDD, d); if (x > 0) pos++; }
    const anosN = n / 12;
    const media = r.reduce((a, b) => a + b, 0) / n;
    const dp = Math.sqrt(r.reduce((a, b) => a + (b - media) ** 2, 0) / Math.max(1, n - 1));
    const exc = r.map((x, k) => x - cdiDoMes(meses[k]));
    const me = exc.reduce((a, b) => a + b, 0) / n;
    const de = Math.sqrt(exc.reduce((a, b) => a + (b - me) ** 2, 0) / Math.max(1, n - 1));
    const w = patrimonio(r, cfg);
    return {
      total: idx - 1, cagr: Math.pow(idx, 1 / anosN) - 1, vol: dp * Math.sqrt(12), maxDD, dd,
      sharpe: de > 0 ? (me / de) * Math.sqrt(12) : null, pos: pos / n, pior: Math.min(...r), melhor: Math.max(...r),
      final: w[w.length - 1], aportado: cfg.inicial + cfg.mensal * (n - 1), w,
    };
  }

  // ------------------------------------------------------------------ tela
  function lerCfg() {
    const n = (id) => +$(id).value;
    return {
      regra: $("bt-regra").value, compraPct: n("bt-compra-pct"), vendaPct: n("bt-venda-pct"),
      compraPD: n("bt-compra-pd"), vendaPD: n("bt-venda-pd"),
      universo: $("bt-universo").value, criterio: $("bt-criterio").value, n: Math.max(1, n("bt-n")),
      rebal: n("bt-rebal"), janela: n("bt-janela") || 12, liq: n("bt-liq"), hist: n("bt-hist"),
      de: inputMes($("bt-de").value), ate: inputMes($("bt-ate").value),
      inicial: Math.max(0, n("bt-inicial")), mensal: Math.max(0, n("bt-mensal")), custo: Math.max(0, n("bt-custo")) / 100,
    };
  }

  function erro(txt) {
    $("bt-saida").hidden = true;
    $("bt-vazio").hidden = false;
    $("bt-vazio").innerHTML = `<span class="negativo">${esc(txt)}</span>`;
  }

  async function rodar() {
    $("bt-vazio").hidden = false;
    $("bt-vazio").textContent = "Calculando…";
    let mensal;
    try {
      [mensal, indices] = await Promise.all([PD.carregarMensal(), indices ? Promise.resolve(indices) : PD.baixarJSON("indices.json").catch(() => ({}))]);
    } catch (e) { erro("Não foi possível carregar os dados mensais: " + e.message); return; }
    const cfg = lerCfg();
    const ultimoMes = Math.max(...[...mensal.values()].map((m) => m.m0 + m.c.length - 1));
    if (cfg.ate == null || cfg.ate > ultimoMes) cfg.ate = ultimoMes;
    if (cfg.de == null) cfg.de = ultimoMes - 120;
    if (cfg.ate - cfg.de < 6) { erro("Escolha um período de pelo menos 6 meses."); return; }

    const linhas = []; // {nome, cor, r, meses, principal}
    let res, titulo;
    if (modo === "ativo") {
      const m = mensal.get(ticker);
      if (!m) { erro(`${ticker} não está nos dados mensais.`); return; }
      if (!m.pd.some((x) => x != null)) { erro(`${ticker} não tem proventos suficientes para calcular o P/D.`); return; }
      res = rodarAtivo(m, cfg);
      if (res.r.length < 6) { erro(`${ticker} tem pouco histórico neste período.`); return; }
      titulo = `${ticker}: ${cfg.regra === "fixo" ? `compra com P/D ≤ ${f1.format(cfg.compraPD)}, vende com P/D ≥ ${f1.format(cfg.vendaPD)}`
        : `compra ${cfg.compraPct}% abaixo da média do P/D, vende ${cfg.vendaPct}% acima`}`;
      linhas.push({ nome: "Estratégia P/D", cor: COR.estrategia, ...res, principal: true });
      const seg = segurar(m, cfg);
      linhas.push({ nome: `Comprar e segurar ${ticker}`, cor: COR.segurar, ...seg });
      cfg.de = res.meses[0];
    } else {
      let universo = [...mensal.values()];
      if (cfg.universo === "fii") universo = universo.filter((m) => !m.k);
      else if (cfg.universo === "acao") universo = universo.filter((m) => m.k === "a");
      else if (cfg.universo === "sel") universo = universo.filter((m) => PD.selecionados.has(m.t));
      if (!universo.length) { erro(cfg.universo === "sel" ? "Nenhum ativo selecionado no ranking." : "Universo vazio."); return; }
      res = rodarCarteira(universo, cfg, false);
      const nj = PD.nomeJanela(cfg.janela);
      const nomeCrit = { desconto: "maior desconto vs. média", pd: "menor P/D", dy: "maior DY 12m",
        "desconto-renda": `maior desconto vs. média com renda estável/subindo em ${nj}`,
        dpd: `maior queda do P/D em ${nj}`, "dpd-renda": `maior queda do P/D com renda estável/subindo em ${nj}`,
        dp: `maior queda do preço em ${nj}`, cen1: `"caiu, renda subiu" em ${nj}` }[cfg.criterio];
      titulo = `Os ${cfg.n} com ${nomeCrit}, rebalanceando a cada ${cfg.rebal} ${cfg.rebal > 1 ? "meses" : "mês"}`;
      linhas.push({ nome: "Carteira P/D", cor: COR.estrategia, ...res, principal: true });
      const tudo = rodarCarteira(universo, { ...cfg, rebal: 1 }, true);
      linhas.push({ nome: "Todos do universo (pesos iguais)", cor: COR.universo, ...tudo });
    }
    // CDI e índice no mesmo período
    const mesesBase = linhas[0].meses;
    linhas.push({ nome: "CDI", cor: COR.cdi, r: mesesBase.map(cdiDoMes), meses: mesesBase });
    const nomeIndice = (modo === "ativo" ? (mensal.get(ticker).k === "a" ? "ibov" : "ifix") : (cfg.universo === "acao" ? "ibov" : "ifix"));
    const ri = mesesBase.map((mes) => retIndice(nomeIndice, mes));
    if (ri.filter((x) => x != null).length > ri.length * 0.8) {
      linhas.push({ nome: nomeIndice === "ibov" ? "Ibovespa" : "IFIX", cor: COR.indice, r: ri.map((x) => x ?? 0), meses: mesesBase });
    }
    for (const l of linhas) l.med = medidas(l.r, l.meses, cfg);
    ultimo = { linhas, cfg, titulo, res };
    mostrar(linhas, cfg, titulo, res);
  }

  function mostrar(linhas, cfg, titulo, res) {
    $("bt-vazio").hidden = true;
    $("bt-saida").hidden = false;
    const p = linhas[0], b = linhas[1], cdi = linhas.find((l) => l.nome === "CDI");
    const c = (k, v, s, cls = "") => `<div class="c ${cls}"><div class="k">${k}</div><div class="v">${v}</div><div class="s">${s}</div></div>`;
    const mesesTot = p.r.length;
    let extra = "";
    if (modo === "ativo") extra = c("Tempo comprado", pct(100 * res.extra.mesesDentro / mesesTot, 0), `${res.ops.length} operações em ${mesesTot} meses`);
    else extra = c("Ativos na carteira", f1.format(res.extra.mediaN), `em média · ${res.ops.length} rebalanceamentos`);
    $("bt-cartoes").innerHTML =
      `<div class="c principal" style="grid-column:1/-1"><div class="k">${esc(titulo)}</div><div class="s">${mesTexto(p.meses[0])} a ${mesTexto(p.meses[mesesTot - 1])} · ${mesesTot} meses · custo ${f2.format(cfg.custo * 100)}% por operação</div></div>` +
      c("Patrimônio final", brl(p.med.final, 0), `aportado ${brl(p.med.aportado, 0)} · ${b.nome}: ${brl(b.med.final, 0)}`, "principal") +
      c("Retorno ao ano", pct(p.med.cagr * 100, 1, true), `${b.nome}: ${pct(b.med.cagr * 100, 1, true)} · CDI ${pct(cdi.med.cagr * 100, 1, true)}`) +
      c("Retorno total", pct(p.med.total * 100, 0, true), `${b.nome}: ${pct(b.med.total * 100, 0, true)}`) +
      c("Maior queda", pct(p.med.maxDD * 100, 1), `${b.nome}: ${pct(b.med.maxDD * 100, 1)}`) +
      c("Volatilidade ao ano", pct(p.med.vol * 100, 1), `${b.nome}: ${pct(b.med.vol * 100, 1)}`) +
      c("Sharpe (vs. CDI)", p.med.sharpe != null ? f2.format(p.med.sharpe) : "–", `${b.nome}: ${b.med.sharpe != null ? f2.format(b.med.sharpe) : "–"}`) +
      c("Meses positivos", pct(p.med.pos * 100, 0), `pior ${pct(p.med.pior * 100, 1)} · melhor ${pct(p.med.melhor * 100, 1, true)}`) +
      extra;

    graficoPatrimonio(linhas, res);
    graficoQuedas(linhas);
    tabelaAnos(linhas);
    tabelaOps(res);
    $("mc-grafico").innerHTML = "";
    $("mc-tabela").innerHTML = "";
    if (charts.mc) { charts.mc.remove(); charts.mc = null; }
    monteCarlo();
  }

  function novoGrafico(id, chave, formatoTempo) {
    if (charts[chave]) charts[chave].remove();
    charts[chave] = LWC.createChart($(id), {
      ...PD.opcoesBase(), localization: { locale: "pt-BR", timeFormatter: formatoTempo || ((t) => PD.mesAno(t)) },
    });
    return charts[chave];
  }

  function graficoPatrimonio(linhas, res) {
    const ch = novoGrafico("bt-grafico", "pat");
    const porT = new Map();
    const series = linhas.map((l) => {
      const s = ch.addSeries(LWC.LineSeries, {
        color: l.cor, lineWidth: l.principal ? 3 : 2, title: l.nome, priceLineVisible: false, lastValueVisible: l.principal,
        priceFormat: { type: "custom", minMove: 1, formatter: (v) => PD.dinheiroCurto(v) },
      });
      // ponto zero: patrimônio inicial no fim do mês anterior ao início
      const dados = [{ time: mesParaT(l.meses[0] - 1), value: ultimo.cfg.inicial }]
        .concat(l.med.w.map((v, k) => ({ time: mesParaT(l.meses[k]), value: v })));
      s.setData(dados);
      for (const d of dados) { if (!porT.has(d.time)) porT.set(d.time, []); porT.get(d.time).push({ nome: l.nome, cor: l.cor, v: d.value }); }
      return s;
    });
    if (modo === "ativo" && res.marcas?.length) {
      LWC.createSeriesMarkers(series[0], res.marcas.map((m) => ({
        time: mesParaT(m.mes), position: m.compra ? "belowBar" : "aboveBar", shape: m.compra ? "arrowUp" : "arrowDown",
        color: m.compra ? "#00a37a" : "#e0484a", text: m.compra ? "C" : "V",
      })).filter((m) => m.time >= mesParaT(linhas[0].meses[0] - 1)));
    }
    ch.priceScale("right").applyOptions({ mode: $("bt-log").checked ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
    ch.timeScale().fitContent();
    ch.subscribeCrosshairMove((param) => {
      const el = $("bt-legenda");
      if (!param || param.time == null || !param.point) { el.hidden = true; return; }
      const itens = porT.get(param.time) || [];
      el.innerHTML = `<div class="quando">${PD.mesAno(param.time)}</div>` +
        itens.map((x) => `<div><span class="ponto" style="background:${x.cor}"></span>${esc(x.nome)}: <b>${brl(x.v, 0)}</b></div>`).join("");
      el.hidden = false;
    });
  }

  function graficoQuedas(linhas) {
    const ch = novoGrafico("bt-dd", "dd");
    for (const l of linhas) {
      if (l.nome === "CDI") continue;
      const s = ch.addSeries(LWC.LineSeries, {
        color: l.cor, lineWidth: l.principal ? 2 : 1, priceLineVisible: false, lastValueVisible: false,
        priceFormat: { type: "custom", minMove: 0.1, formatter: (v) => f1.format(v) + "%" },
      });
      s.setData(l.med.dd.map((d, k) => ({ time: mesParaT(l.meses[k]), value: d * 100 })));
    }
    ch.timeScale().fitContent();
  }

  function tabelaAnos(linhas) {
    const anos = new Map();
    for (const l of linhas) {
      l.meses.forEach((mes, k) => {
        const a = Math.floor(mes / 12);
        if (!anos.has(a)) anos.set(a, new Map());
        const m = anos.get(a);
        m.set(l.nome, (m.get(l.nome) ?? 1) * (1 + l.r[k]));
      });
    }
    const cab = linhas.map((l) => `<th><span class="ponto" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${l.cor};margin-right:5px"></span>${esc(l.nome)}</th>`).join("");
    const corpo = [...anos.entries()].sort((a, b) => b[0] - a[0]).map(([a, m]) =>
      `<tr><td class="esq">${a}</td>${linhas.map((l) => {
        const v = m.get(l.nome);
        return v == null ? "<td>–</td>" : `<td class="${v >= 1 ? "positivo" : "negativo"}">${pct((v - 1) * 100, 1, true)}</td>`;
      }).join("")}</tr>`).join("");
    $("bt-anos").innerHTML = `<table class="ranking"><thead><tr><th class="esq">Ano</th>${cab}</tr></thead><tbody>${corpo}</tbody></table>`;
  }

  function tabelaOps(res) {
    if (modo === "ativo") {
      $("bt-ops-titulo").textContent = `Operações (${res.ops.length})`;
      $("bt-ops").innerHTML = res.ops.length ? `<table class="ranking"><thead><tr><th class="esq">Fim de</th><th class="esq">Operação</th>
        <th>P/D</th><th>Limite</th><th>Preço</th></tr></thead><tbody>${res.ops.slice().reverse().map((o) =>
        `<tr><td class="esq">${mesTexto(o.mes)}</td><td class="esq ${o.tipo === "Compra" ? "positivo" : "negativo"}">${o.tipo}</td>
        <td>${f1.format(o.pd)}</td><td>${f1.format(o.ref)}</td><td>${brl(o.preco)}</td></tr>`).join("")}</tbody></table>`
        : `<p class="nota">Nenhuma operação: o sinal de compra não apareceu no período (o dinheiro ficou no CDI).</p>`;
    } else {
      $("bt-ops-titulo").textContent = `Carteiras escolhidas (${res.ops.length} rebalanceamentos)`;
      $("bt-ops").innerHTML = `<table class="ranking"><thead><tr><th class="esq">Fim de</th><th class="esq">Carteira</th>
        <th class="esq">Entram</th><th class="esq">Saem</th></tr></thead><tbody>${res.ops.slice().reverse().map((o) =>
        `<tr><td class="esq">${mesTexto(o.mes)}</td>
        <td class="esq" style="white-space:normal">${o.carteira.map((x) => `<b>${esc(x.t)}</b> <span class="nm" style="display:inline">${x.pd != null ? "P/D " + f1.format(x.pd) : ""}</span>`).join(" · ") || "CDI"}</td>
        <td class="esq positivo" style="white-space:normal">${o.entram.join(", ")}</td><td class="esq negativo" style="white-space:normal">${o.saem.join(", ")}</td></tr>`).join("")}</tbody></table>`;
    }
  }

  // ------------------------------------------------------------------ Monte Carlo da estratégia
  function monteCarlo() {
    if (!ultimo) return;
    const r = ultimo.linhas[0].r;
    const anos = Math.max(1, Math.min(40, +$("mc-anos").value || 10));
    const N = +$("mc-n").value || 5000;
    const H = anos * 12, B = 6, cfg = ultimo.cfg;
    const qs = [0.05, 0.25, 0.5, 0.75, 0.95];
    const finais = new Float64Array(N);
    const traj = Array.from({ length: H }, () => new Float64Array(N));
    let seed = 12345;
    const aleat = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let n = 0; n < N; n++) {
      let v = cfg.inicial, h = 0;
      while (h < H) {
        const ini = Math.floor(aleat() * r.length);
        for (let b = 0; b < B && h < H; b++, h++) {
          v = (v + (h ? cfg.mensal : 0)) * (1 + r[(ini + b) % r.length]);
          traj[h][n] = v;
        }
      }
      finais[n] = v;
    }
    const quantil = (arr, q) => { const s = Float64Array.from(arr).sort(); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
    const ultimoMes = ultimo.linhas[0].meses[ultimo.linhas[0].meses.length - 1];
    const ch = novoGrafico("mc-grafico", "mc");
    const nomes = ["5% piores", "25%", "Mediana", "75%", "5% melhores"];
    const cores = ["#e0484a", "#f2a600", "#257de0", "#00b894", "#008a17"];
    const porT = new Map();
    qs.forEach((q, j) => {
      const s = ch.addSeries(LWC.LineSeries, {
        color: cores[j], lineWidth: q === 0.5 ? 3 : 1.5, lineStyle: q === 0.5 ? 0 : 2, title: nomes[j], priceLineVisible: false,
        priceFormat: { type: "custom", minMove: 1, formatter: (v) => PD.dinheiroCurto(v) },
      });
      const dados = [{ time: mesParaT(ultimoMes), value: cfg.inicial }];
      for (let h = 0; h < H; h += h < 24 ? 1 : 3) dados.push({ time: mesParaT(ultimoMes + h + 1), value: quantil(traj[h], q) });
      if (dados[dados.length - 1].time !== mesParaT(ultimoMes + H)) dados.push({ time: mesParaT(ultimoMes + H), value: quantil(traj[H - 1], q) });
      s.setData(dados);
      for (const d of dados) { if (!porT.has(d.time)) porT.set(d.time, []); porT.get(d.time).push({ nome: nomes[j], cor: cores[j], v: d.value }); }
    });
    ch.priceScale("right").applyOptions({ mode: LWC.PriceScaleMode.Logarithmic });
    ch.timeScale().fitContent();
    ch.subscribeCrosshairMove((param) => {
      const el = $("mc-legenda");
      if (!param || param.time == null || !param.point) { el.hidden = true; return; }
      el.innerHTML = `<div class="quando">${PD.mesAno(param.time)}</div>` + (porT.get(param.time) || []).slice().reverse()
        .map((x) => `<div><span class="ponto" style="background:${x.cor}"></span>${x.nome}: <b>${brl(x.v, 0)}</b></div>`).join("");
      el.hidden = false;
    });
    const aportado = cfg.inicial + cfg.mensal * (H - 1);
    const cdiMedio = (() => { const v = indices?.cdi?.v || []; const u = v.slice(-12); return u.length ? u.reduce((a, b) => a + b, 0) / u.length / 100 : 0.008; })();
    let cdiFinal = cfg.inicial;
    for (let h = 0; h < H; h++) cdiFinal = (cdiFinal + (h ? cfg.mensal : 0)) * (1 + cdiMedio);
    const perdas = finais.filter((v) => v < aportado).length / N;
    const bateCDI = finais.filter((v) => v > cdiFinal).length / N;
    $("mc-tabela").innerHTML = `<div class="cartoes" style="margin-top:12px">
      ${qs.map((q, j) => `<div class="c ${q === 0.5 ? "principal" : ""}"><div class="k">${nomes[j]}</div><div class="v">${brl(quantil(finais, q), 0)}</div>
        <div class="s">${pct((Math.pow(quantil(finais, q) / Math.max(1, aportado), 1 / anos) - 1) * 100, 1, true)} ao ano sobre o aportado</div></div>`).join("")}
      <div class="c"><div class="k">Chance de terminar abaixo do aportado</div><div class="v">${pct(perdas * 100, 0)}</div><div class="s">aportado: ${brl(aportado, 0)}</div></div>
      <div class="c"><div class="k">Chance de bater o CDI</div><div class="v">${pct(bateCDI * 100, 0)}</div><div class="s">CDI atual mantido: ${brl(cdiFinal, 0)}</div></div>
    </div>`;
  }

  // ------------------------------------------------------------------ controles
  function definirModo(m) {
    modo = m;
    $("bt-modo").querySelectorAll("button").forEach((b) => b.classList.toggle("ativo", b.dataset.m === m));
    $("bt-f-ativo").hidden = m !== "ativo";
    $("bt-f-carteira").hidden = m !== "carteira";
  }
  function definirTicker(tk) {
    ticker = tk;
    $("bt-busca").value = tk;
    guardar.gravar("pd-bt-ticker", tk);
  }

  function iniciar() {
    definirModo("ativo");
    definirTicker(ticker);
    PD.ligarBusca($("bt-busca"), $("bt-sugestoes"), definirTicker, { manter: true });
    $("bt-modo").addEventListener("click", (e) => { const b = e.target.closest("button[data-m]"); if (b) definirModo(b.dataset.m); });
    $("bt-regra").addEventListener("change", () => {
      $("bt-regra-media").hidden = $("bt-regra").value !== "media";
      $("bt-regra-fixo").hidden = $("bt-regra").value !== "fixo";
    });
    $("bt-janela").innerHTML = PD.opcoesJanela(PD.janela);
    const mostrarJanela = () => { $("bt-campo-janela").hidden = ["desconto", "pd", "dy"].includes($("bt-criterio").value); };
    $("bt-criterio").addEventListener("change", mostrarJanela);
    mostrarJanela();
    PD.aoMudarJanela((n) => { $("bt-janela").value = String(n); });
    const hoje = new Date();
    const mesHoje = hoje.getFullYear() * 12 + hoje.getMonth();
    $("bt-de").value = mesInput(mesHoje - 120);
    $("bt-ate").value = mesInput(mesHoje);
    $("bt-rodar").addEventListener("click", rodar);
    $("mc-rodar").addEventListener("click", monteCarlo);
    $("bt-log").addEventListener("change", () => {
      charts.pat?.priceScale("right").applyOptions({ mode: $("bt-log").checked ? LWC.PriceScaleMode.Logarithmic : LWC.PriceScaleMode.Normal });
    });
  }

  return {
    iniciar,
    comAtivo(tk) { definirModo("ativo"); definirTicker(tk); location.hash = "backtest"; rodar(); },
    comSelecionados() {
      definirModo("carteira");
      $("bt-universo").value = "sel";
      $("bt-n").value = Math.min(+$("bt-n").value || 10, Math.max(1, Math.ceil(PD.selecionados.size / 2)));
      location.hash = "backtest";
      rodar();
    },
  };
})();
