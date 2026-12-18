#!/usr/bin/env python3
"""
FII: Preço ÷ Dividendo do mês
==============================

Para cada mês, divide o preço da cota de um fundo imobiliário pelo rendimento
pago naquele mês e desenha o resultado ao longo do tempo.

    P/D = preço da cota / rendimento do mês

O número diz quantos meses de rendimento "pagam" uma cota (é o chamado
"número mágico": quantas cotas você precisa ter para que o rendimento de um mês
compre uma cota nova). Quanto menor, mais barato o fundo está em relação ao que
ele distribui; o inverso (1/P/D) é o dividend yield do mês.

Fontes
------
* Preço de referência do mês: fechamento oficial da B3 (arquivos diários
  COTAHIST, guardados em cache na pasta .cache_b3), corrigido por
  desdobramentos e grupamentos. O Yahoo Finance dá a série diária, os
  desdobramentos e serve de reserva quando a B3 não tem o dia.
* Rendimentos: Investidor10 (histórico longo, com "data com" e valor com 8
  casas, corrigido por desdobramentos). Se falhar, Yahoo Finance.
* Conferência: B3 (fonte oficial, só os últimos ~12 meses). O programa compara
  os valores e avisa se houver diferença.

Uso
---
    python fii_pd.py MXRF11
    python fii_pd.py MXRF11 HGLG11 KNRI11 --inicio 2019-01
    python fii_pd.py XPML11 --preco fim-mes --saida graficos

Sem argumentos, o programa pergunta os tickers.
"""

from __future__ import annotations

import argparse
import base64
import json
import math
import re
import sys
import time
import webbrowser
from dataclasses import dataclass, field
from datetime import date, datetime, timedelta, timezone
from html import escape
from pathlib import Path

import pandas as pd
import requests

try:
    import plotly.graph_objects as go
    from plotly.subplots import make_subplots
except ImportError:  # pragma: no cover
    sys.exit("Falta o pacote plotly. Instale com:  pip install -r requirements.txt")

UA = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
    ),
    "Accept-Language": "pt-BR,pt;q=0.9",
}
TZ_B3 = timezone(timedelta(hours=-3))

# Paleta categórica (ordem fixa, validada para daltonismo nas linhas adjacentes).
CORES = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"]
TXT = "#191919"
TXT2 = "#666666"
GRADE = "#e6e6e6"

MODOS_PRECO = {
    "data-com": "fechamento na data com",
    "fim-mes": "fechamento do último pregão do mês",
    "media-mes": "média dos fechamentos do mês",
}


# --------------------------------------------------------------------------- #
# Utilidades
# --------------------------------------------------------------------------- #
def log(msg: str) -> None:
    print(msg, flush=True)


def get(url: str, tentativas: int = 3, **kw) -> requests.Response:
    """GET com algumas tentativas (as fontes às vezes falham por instantes)."""
    erro: Exception | None = None
    for i in range(tentativas):
        try:
            r = requests.get(url, headers=UA, timeout=30, **kw)
            if r.status_code == 200:
                return r
            erro = RuntimeError(f"HTTP {r.status_code} em {url}")
            if r.status_code in (401, 403, 404):
                break
        except requests.RequestException as e:
            erro = e
        time.sleep(1.5 * (i + 1))
    raise RuntimeError(str(erro))


def num_br(txt: str) -> float:
    """'1.234,56' -> 1234.56"""
    return float(txt.strip().replace(".", "").replace(",", "."))


def data_br(txt: str) -> date:
    return datetime.strptime(txt.strip(), "%d/%m/%Y").date()


def normalizar_ticker(t: str) -> str:
    t = t.strip().upper().removesuffix(".SA")
    if not re.fullmatch(r"[A-Z]{4}\d{2}B?", t):
        raise ValueError(f"'{t}' não parece um ticker de FII (ex.: MXRF11)")
    return t


# --------------------------------------------------------------------------- #
# Coleta de dados
# --------------------------------------------------------------------------- #
@dataclass
class Dados:
    ticker: str
    nome: str = ""
    precos: pd.Series = field(default_factory=pd.Series)   # índice: data, valor: fechamento (Yahoo)
    splits: list[tuple[date, float]] = field(default_factory=list)
    proventos: pd.DataFrame = field(default_factory=pd.DataFrame)  # data_com, pagamento, valor, tipo
    fonte_proventos: str = ""
    avisos: list[str] = field(default_factory=list)


def yahoo(ticker: str) -> tuple[pd.Series, pd.DataFrame, str, list[tuple[date, float]]]:
    """Preços diários (fechamento) e proventos do Yahoo Finance."""
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{ticker}.SA"
        f"?period1=0&period2={int(time.time()) + 86400}&interval=1d&events=div,split"
    )
    try:
        j = get(url).json()
    except RuntimeError as e:
        if "HTTP 404" in str(e):
            raise RuntimeError(f"{ticker} não encontrado no Yahoo Finance (confira o ticker)") from None
        raise
    res = (j.get("chart") or {}).get("result")
    if not res:
        raise RuntimeError(f"Yahoo não tem dados de {ticker}")
    res = res[0]
    ts = res.get("timestamp") or []
    fech = res["indicators"]["quote"][0].get("close") or []
    dias = [datetime.fromtimestamp(t, TZ_B3).date() for t in ts]
    precos = pd.Series(fech, index=pd.to_datetime(dias), dtype="float64").dropna()
    precos = precos[precos > 0]
    precos = precos[~precos.index.duplicated(keep="last")].sort_index()

    divs = []
    for d in (res.get("events") or {}).get("dividends", {}).values():
        ex = datetime.fromtimestamp(d["date"], TZ_B3).date()
        # No Yahoo a data é a "ex" (primeiro pregão sem direito). A data com é o pregão anterior.
        anteriores = precos.index[precos.index < pd.Timestamp(ex)]
        dc = anteriores[-1].date() if len(anteriores) else ex - timedelta(days=1)
        divs.append({"data_com": dc, "pagamento": None, "valor": float(d["amount"]), "tipo": "Rendimento"})
    prov = pd.DataFrame(divs, columns=["data_com", "pagamento", "valor", "tipo"])
    splits = []
    for sp in (res.get("events") or {}).get("splits", {}).values():
        if sp.get("denominator"):
            splits.append((datetime.fromtimestamp(sp["date"], TZ_B3).date(), sp["numerator"] / sp["denominator"]))
    nome = res.get("meta", {}).get("longName") or res.get("meta", {}).get("shortName") or ""
    return precos, prov, nome, splits


def limpar_precos(precos: pd.Series) -> tuple[pd.Series, int]:
    """Remove pregões com preço absurdo (erros de escala que às vezes aparecem no Yahoo)."""
    if len(precos) < 10:
        return precos, 0
    mediana = precos.rolling(21, center=True, min_periods=5).median()
    razao = precos / mediana
    ruins = (razao < 0.6) | (razao > 1.6)
    return precos[~ruins], int(ruins.sum())


# ---- Cotações oficiais da B3 (arquivos COTAHIST diários) ------------------- #
PASTA_CACHE = Path(__file__).resolve().parent / ".cache_b3"
_b3_memoria: dict[date, dict[str, float] | None] = {}


def b3_fechamentos_do_dia(dia: date) -> dict[str, float] | None:
    """Fechamento oficial de todos os FIIs num pregão (None se não houve pregão)."""
    if dia in _b3_memoria:
        return _b3_memoria[dia]
    PASTA_CACHE.mkdir(exist_ok=True)
    arq = PASTA_CACHE / f"{dia:%Y-%m-%d}.json"
    if arq.exists():
        dados = json.loads(arq.read_text())
        _b3_memoria[dia] = dados
        return dados
    url = f"https://bvmf.bmfbovespa.com.br/InstDados/SerHist/COTAHIST_D{dia:%d%m%Y}.ZIP"
    r = None
    for tentativa in range(4):
        try:
            r = requests.get(url, headers=UA, timeout=30)
            if r.status_code in (200, 404):
                break
        except requests.RequestException:
            r = None
        time.sleep(1 + 2 * tentativa)
    if r is None:
        return None  # falha de rede: não grava no cache, tenta de novo na próxima vez
    if r.status_code == 404:
        dados = None
    elif r.status_code != 200:
        return None
    else:
        import io
        import zipfile
        dados = {}
        with zipfile.ZipFile(io.BytesIO(r.content)) as z:
            texto = z.read(z.namelist()[0]).decode("latin-1")
        for linha in texto.splitlines():
            # layout COTAHIST: tipo 01, CODBDI 12 = fundos imobiliários
            if not linha.startswith("01") or linha[10:12] != "12":
                continue
            tk = linha[12:24].strip()
            fator = int(linha[210:217] or 1) or 1
            dados[tk] = int(linha[108:121]) / 100 / fator
    # dias que já passaram vão para o cache (inclusive "sem pregão"); hoje pode ainda não ter arquivo
    if dados is not None or dia < date.today() - timedelta(days=3):
        arq.write_text(json.dumps(dados))
    _b3_memoria[dia] = dados
    return dados


def b3_precos_oficiais(ticker: str, dias: list[date], splits: list[tuple[date, float]]) -> dict[date, float]:
    """Fechamento oficial da B3 em cada dia pedido, corrigido por desdobramentos/grupamentos
    (splits: lista de (primeiro dia com o novo preço, fator); preços anteriores são divididos pelo fator)."""
    from concurrent.futures import ThreadPoolExecutor

    faltam = sorted({d for d in dias if d not in _b3_memoria})
    if faltam:
        with ThreadPoolExecutor(max_workers=8) as ex:
            list(ex.map(b3_fechamentos_do_dia, faltam))
    out = {}
    for d in dias:
        dados = _b3_memoria.get(d)
        if dados and ticker in dados:
            fator = 1.0
            for dia_split, f in splits:
                if d < dia_split:
                    fator *= f
            out[d] = dados[ticker] / fator
    return out


def investidor10(ticker: str) -> pd.DataFrame:
    """Histórico de proventos do Investidor10 (já corrigido por desdobramentos)."""
    html = get(f"https://investidor10.com.br/fiis/{ticker.lower()}/").text
    i = html.find("table-dividends-history")
    if i < 0:
        raise RuntimeError("tabela de proventos não encontrada no Investidor10")
    tabela = html[i : html.find("</table>", i)]
    linhas = []
    for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", tabela, re.S):
        tds = re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)
        if len(tds) < 4:
            continue
        limpo = [re.sub(r"<[^>]+>", " ", t) for t in tds]
        limpo = [re.sub(r"\s+", " ", t).strip() for t in limpo]
        valor = re.search(r"\d[\d.]*,\d+", limpo[3])
        try:
            linhas.append({
                "data_com": data_br(limpo[1]),
                "pagamento": data_br(limpo[2]) if re.match(r"\d{2}/\d{2}/\d{4}", limpo[2]) else None,
                "valor": num_br(valor.group(0)) if valor else float("nan"),
                "tipo": limpo[0],
            })
        except ValueError:
            continue
    df = pd.DataFrame(linhas, columns=["data_com", "pagamento", "valor", "tipo"]).dropna(subset=["valor"])
    if df.empty:
        raise RuntimeError("tabela de proventos vazia no Investidor10")
    return df


def b3_recentes(ticker: str) -> pd.DataFrame:
    """Rendimentos oficiais da B3 (últimos ~12 meses), só da cota principal."""
    payload = json.dumps({"cnpj": "0", "identifierFund": ticker[:4], "typeFund": 7})
    url = (
        "https://sistemaswebb3-listados.b3.com.br/fundsProxy/fundsCall/GetListedSupplementFunds/"
        + base64.b64encode(payload.encode()).decode()
    )
    j = get(url, tentativas=2).json()
    linhas = []
    for c in j.get("cashDividends") or []:
        isin = c.get("isinCode", "")
        if "CTF" not in isin:  # ignora recibos de subscrição e outras classes
            continue
        linhas.append({
            "data_com": data_br(c["lastDatePrior"]),
            "valor": num_br(c["rate"]),
            "tipo": c.get("label", ""),
        })
    return pd.DataFrame(linhas, columns=["data_com", "valor", "tipo"])


def coletar(ticker: str, fonte: str) -> Dados:
    d = Dados(ticker)
    log(f"\n[{ticker}] baixando preços (Yahoo Finance)...")
    precos, prov_yahoo, d.nome, d.splits = yahoo(ticker)
    precos, n_ruins = limpar_precos(precos)
    if n_ruins:
        d.avisos.append(f"{n_ruins} pregões com preço fora de escala no Yahoo foram descartados.")
    d.precos = precos
    log(f"[{ticker}] {len(precos)} pregões, de {precos.index[0]:%d/%m/%Y} a {precos.index[-1]:%d/%m/%Y}")

    if fonte in ("auto", "investidor10"):
        try:
            log(f"[{ticker}] baixando rendimentos (Investidor10)...")
            d.proventos = investidor10(ticker)
            d.fonte_proventos = "Investidor10"
        except Exception as e:  # noqa: BLE001
            if fonte == "investidor10":
                raise
            d.avisos.append(f"Investidor10 indisponível ({e}); rendimentos vindos do Yahoo Finance.")
    if d.proventos.empty:
        d.proventos = prov_yahoo
        d.fonte_proventos = "Yahoo Finance"
    log(f"[{ticker}] {len(d.proventos)} pagamentos de rendimento ({d.fonte_proventos})")

    # Conferência com a B3 (oficial) nos meses recentes.
    try:
        b3 = b3_recentes(ticker)
        if not b3.empty:
            b3 = b3[~b3["tipo"].str.contains("AMORT", case=False, na=False)]
            ref = d.proventos[~d.proventos["tipo"].str.contains("amortiza", case=False, na=False)]
            soma_ref = ref.groupby("data_com")["valor"].sum()
            soma_b3 = b3.groupby("data_com")["valor"].sum()
            difs = []
            for dc, v in soma_b3.items():
                # a fonte pode registrar a data com com 1 dia de diferença
                cand = [x for x in soma_ref.index if abs((x - dc).days) <= 3]
                if not cand:
                    difs.append(f"{dc:%d/%m/%Y}: B3 R$ {v:.4f}, fonte sem registro")
                elif abs(soma_ref[cand[0]] - v) > 0.0005 + 0.005 * v:
                    difs.append(f"{dc:%d/%m/%Y}: B3 R$ {v:.4f}, fonte R$ {soma_ref[cand[0]]:.4f}")
            if difs:
                d.avisos.append("Diferenças em relação à B3: " + "; ".join(difs))
            log(f"[{ticker}] conferido com a B3: {len(soma_b3)} meses recentes, "
                f"{'sem diferenças' if not difs else str(len(difs)) + ' diferença(s)'}")
    except Exception as e:  # noqa: BLE001
        log(f"[{ticker}] (conferência com a B3 não foi possível: {e})")
    return d


# --------------------------------------------------------------------------- #
# Cálculo
# --------------------------------------------------------------------------- #
def calcular(d: Dados, modo_preco: str, incluir_amortizacao: bool, inicio: str | None,
             usar_b3: bool = True) -> pd.DataFrame:
    prov = d.proventos.copy()
    if not incluir_amortizacao:
        prov = prov[~prov["tipo"].str.contains("amortiza", case=False, na=False)]
    prov["data_com"] = pd.to_datetime(prov["data_com"])
    prov["mes"] = prov["data_com"].dt.to_period("M")

    por_mes = prov.groupby("mes").agg(
        dividendo=("valor", "sum"),
        data_com=("data_com", "max"),
        pagamentos=("valor", "size"),
    )

    precos = d.precos
    mes_precos = precos.groupby(precos.index.to_period("M"))
    media_mes = mes_precos.mean()

    # Todos os meses, do primeiro preço/rendimento até hoje (meses sem rendimento ficam vazios).
    primeiro = por_mes.index.min() if len(por_mes) else precos.index[0].to_period("M")
    if not usar_b3:  # sem a B3 só dá para usar os meses em que o Yahoo tem preço
        primeiro = max(primeiro, precos.index[0].to_period("M"))
    meses = pd.period_range(primeiro, precos.index[-1].to_period("M"), freq="M")
    df = pd.DataFrame(index=meses)
    df.index.name = "mes"
    df = df.join(por_mes)
    if inicio:
        df = df[df.index >= pd.Period(inicio, freq="M")]
    # tira meses iniciais sem rendimento nenhum
    tem_div = df["dividendo"] > 0
    if tem_div.any():
        df = df[df.index >= tem_div.idxmax()]

    # Pregão de referência de cada mês: o da data com (ou o último anterior a ela),
    # ou o último pregão do mês.
    def pregao_ate(ts: pd.Timestamp) -> pd.Timestamp | None:
        i = precos.index.searchsorted(ts, side="right")
        return precos.index[i - 1] if i > 0 else None

    refs, alvos = [], []
    for m, dc in zip(df.index, df["data_com"]):
        fim = m.to_timestamp(how="end").normalize()
        alvo = dc if (modo_preco == "data-com" and pd.notna(dc)) else fim
        r = pregao_ate(alvo)
        # aceita um pregão de até 7 dias antes (data com num fim de semana no dia 1º, por ex.)
        refs.append(r if r is not None and (alvo - r).days <= 7 else None)
        alvos.append(alvo)

    # Fechamento oficial da B3 no pregão de referência (o "close" do Yahoo vem levemente
    # ajustado e às vezes tem erros; a B3 é a fonte oficial).
    oficiais: dict[date, float] = {}
    if usar_b3:
        dias = [r.date() for r in refs if r is not None]
        oficiais = b3_precos_oficiais(d.ticker, dias, d.splits)
        # meses sem pregão no Yahoo (antes do início da série, p. ex.): procura direto na B3
        for i, (r, alvo) in enumerate(zip(refs, alvos)):
            if r is not None and r.date() in oficiais:
                continue
            for k in range(0 if r is None else 1, 8):
                dia = (alvo - pd.Timedelta(days=k)).date()
                if dia.weekday() >= 5:
                    continue
                achou = b3_precos_oficiais(d.ticker, [dia], d.splits)
                if achou:
                    oficiais.update(achou)
                    refs[i] = pd.Timestamp(dia)
                    break
    df["pregao_ref"] = refs
    df["preco_yahoo"] = [precos.get(r, float("nan")) if r is not None else float("nan") for r in refs]
    df["preco_b3"] = [oficiais.get(r.date(), float("nan")) if r is not None else float("nan") for r in refs]
    df["fonte_preco"] = ["B3" if pd.notna(v) else "Yahoo" for v in df["preco_b3"]]
    ref = df["preco_b3"].fillna(df["preco_yahoo"])

    if modo_preco == "media-mes":
        # média do mês no Yahoo, trazida para a escala oficial pelo fator B3/Yahoo do mês
        fator = (df["preco_b3"] / df["preco_yahoo"]).fillna(1.0)
        df["preco"] = (media_mes.reindex(df.index) * fator).fillna(ref)
    else:
        df["preco"] = ref

    usados = df[df["dividendo"] > 0]
    n_yahoo = int((usados["fonte_preco"] == "Yahoo").sum())
    if usar_b3 and n_yahoo:
        d.avisos.append(f"{n_yahoo} de {len(usados)} meses usaram o preço do Yahoo (sem cotação oficial da B3 no dia).")

    df["pagamentos"] = df["pagamentos"].fillna(0).astype(int)
    df["preco_div"] = df["preco"] / df["dividendo"]
    df.loc[~(df["dividendo"] > 0), "preco_div"] = float("nan")
    df["dy_mes_pct"] = 100 * df["dividendo"] / df["preco"]
    # meses finais ainda sem rendimento anunciado (o mês corrente, normalmente) saem do gráfico
    validos = df["preco_div"].notna()
    if validos.any():
        df = df[df.index <= validos[validos].index[-1]]
    return df


def estatisticas(df: pd.DataFrame) -> dict:
    s = df["preco_div"].dropna()
    if s.empty:
        return {}
    atual = s.iloc[-1]
    return {
        "atual": atual,
        "mes_atual": s.index[-1],
        "media": s.mean(),
        "mediana": s.median(),
        "min": s.min(), "mes_min": s.idxmin(),
        "max": s.max(), "mes_max": s.idxmax(),
        "percentil": 100 * (s < atual).mean(),
        "media_12m": s.iloc[-12:].mean(),
        "meses": len(s),
        "sem_rend": int(df["preco_div"].isna().sum()),
    }


# --------------------------------------------------------------------------- #
# Gráfico
# --------------------------------------------------------------------------- #
MESES_PT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]


def mes_pt(p: pd.Period) -> str:
    return f"{MESES_PT[p.month - 1]}/{p.year}"


def brl(v: float, casas: int = 2) -> str:
    if v is None or (isinstance(v, float) and math.isnan(v)):
        return "–"
    s = f"{v:,.{casas}f}"
    return s.replace(",", "X").replace(".", ",").replace("X", ".")


def montar_figura(series: dict[str, pd.DataFrame], modo_preco: str) -> go.Figure:
    varios = len(series) > 1
    fig = make_subplots(
        rows=3, cols=1, shared_xaxes=True, vertical_spacing=0.06,
        row_heights=[0.58, 0.22, 0.20],
        subplot_titles=(
            "Preço ÷ dividendo do mês (meses de rendimento para pagar uma cota)",
            f"Preço da cota (R$, {MODOS_PRECO[modo_preco]})",
            "Dividendo do mês por cota (R$)",
        ),
    )
    for i, (tk, df) in enumerate(series.items()):
        cor = CORES[i % len(CORES)]
        x = df.index.to_timestamp(how="start") + pd.Timedelta(days=14)  # centro do mês
        rotulos = [mes_pt(p) for p in df.index]
        extra = list(zip(rotulos, df["preco"], df["dividendo"].fillna(0), df["dy_mes_pct"].fillna(0), df["pagamentos"]))

        fig.add_trace(go.Scatter(
            x=x, y=df["preco_div"], name=tk, legendgroup=tk, mode="lines+markers",
            line=dict(color=cor, width=2), marker=dict(size=5, color=cor),
            connectgaps=False, customdata=extra,
            hovertemplate=(
                f"<b>{tk}</b> · %{{customdata[0]}}<br>"
                "Preço ÷ dividendo: <b>%{y:.1f}</b><br>"
                "Preço: R$ %{customdata[1]:.2f}<br>"
                "Dividendo: R$ %{customdata[2]:.4f}<br>"
                "DY do mês: %{customdata[3]:.2f}%<extra></extra>"
            ),
        ), row=1, col=1)
        fig.add_trace(go.Scatter(
            x=x, y=df["preco"], name=tk, legendgroup=tk, showlegend=False, mode="lines",
            line=dict(color=cor, width=2),
            hovertemplate=f"<b>{tk}</b> · %{{customdata}}<br>Preço: R$ %{{y:.2f}}<extra></extra>",
            customdata=rotulos,
        ), row=2, col=1)
        fig.add_trace(go.Bar(
            x=x, y=df["dividendo"], name=tk, legendgroup=tk, showlegend=False,
            marker=dict(color=cor, line=dict(width=0)), opacity=0.9 if not varios else 0.75,
            hovertemplate=f"<b>{tk}</b> · %{{customdata}}<br>Dividendo: R$ %{{y:.4f}}<extra></extra>",
            customdata=rotulos,
        ), row=3, col=1)

        if not varios:
            st = estatisticas(df)
            if st:
                fig.add_hline(
                    y=st["media"], line=dict(color=TXT2, width=1.5, dash="dash"), row=1, col=1,
                    annotation=dict(text=f"média {st['media']:.1f}", font=dict(color=TXT2, size=12),
                                    xanchor="left", yanchor="bottom"),
                    annotation_position="top left",
                )
                for chave, pos in (("min", "bottom center"), ("max", "top center")):
                    p = st[f"mes_{chave}"]
                    fig.add_trace(go.Scatter(
                        x=[p.to_timestamp(how="start") + pd.Timedelta(days=14)], y=[st[chave]],
                        mode="markers+text", showlegend=False, hoverinfo="skip",
                        marker=dict(size=10, color=cor, line=dict(color="white", width=2)),
                        text=[f"{'mín' if chave == 'min' else 'máx'} {st[chave]:.1f} ({mes_pt(p)})"],
                        textposition=pos, textfont=dict(color=TXT, size=12),
                    ), row=1, col=1)
                ult = st["mes_atual"]
                fig.add_trace(go.Scatter(
                    x=[ult.to_timestamp(how="start") + pd.Timedelta(days=14)], y=[st["atual"]],
                    mode="markers+text", showlegend=False, hoverinfo="skip",
                    marker=dict(size=11, color=cor, line=dict(color="white", width=2)),
                    text=[f"atual {st['atual']:.1f}"], textposition="middle right",
                    textfont=dict(color=TXT, size=12),
                ), row=1, col=1)

    # Picos isolados (um mês de rendimento quase zero, p. ex.) esmagariam o resto da linha:
    # a escala inicial vai até um pouco acima do percentil 97 e o pico fica indicado.
    todos = pd.concat([df["preco_div"].dropna() for df in series.values()])
    teto = float(todos.quantile(0.97)) * 1.25
    if len(todos) > 20 and todos.max() > teto * 1.3:
        fora = int((todos > teto).sum())
        fig.update_yaxes(range=[0, teto], autorange=False, row=1, col=1)
        fig.add_annotation(
            xref="x domain", yref="y domain", x=1, y=1, xanchor="right", yanchor="bottom",
            text=(f"{fora} mês(es) acima de {teto:.0f} (máx. {todos.max():.0f}) fora da escala · "
                  "use \u201cEscala log\u201d ou dê dois cliques no gráfico para ver tudo"),
            showarrow=False, font=dict(size=11, color=TXT2),
        )
    if varios:
        fig.update_layout(barmode="group", bargap=0.15)
    fig.update_layout(
        template="plotly_white",
        height=900,
        margin=dict(l=70, r=40, t=110 if varios else 60, b=40),
        font=dict(family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif", color=TXT, size=13),
        hovermode="closest",
        legend=dict(orientation="h", yanchor="bottom", y=1.04, xanchor="left", x=0, title_text=""),
        showlegend=varios,
        bargap=0.25,
        updatemenus=[dict(
            type="buttons", direction="right", x=1, xanchor="right", y=1.075, yanchor="bottom",
            showactive=True, bgcolor="#f3f3f3", bordercolor="#d0d0d0", font=dict(size=12),
            buttons=[
                dict(label="Escala linear", method="relayout", args=[{"yaxis.type": "linear", "yaxis.autorange": True}]),
                dict(label="Escala log", method="relayout", args=[{"yaxis.type": "log", "yaxis.autorange": True}]),
            ],
        )],
    )
    for a in fig.layout.annotations[:3]:
        a.update(font=dict(size=14, color=TXT), x=0, xanchor="left")
    fig.update_xaxes(showgrid=False, linecolor="#bdbdbd", ticks="outside", tickcolor="#bdbdbd")
    fig.update_yaxes(gridcolor=GRADE, zeroline=False, tickfont=dict(color=TXT2))
    fig.update_yaxes(rangemode="tozero", row=1, col=1)
    fig.update_yaxes(tickprefix="R$ ", row=2, col=1)
    fig.update_yaxes(tickprefix="R$ ", rangemode="tozero", row=3, col=1)
    fig.update_xaxes(
        rangeselector=dict(
            buttons=[
                dict(count=1, label="1a", step="year", stepmode="backward"),
                dict(count=3, label="3a", step="year", stepmode="backward"),
                dict(count=5, label="5a", step="year", stepmode="backward"),
                dict(count=10, label="10a", step="year", stepmode="backward"),
                dict(step="all", label="tudo"),
            ],
            bgcolor="#f3f3f3", activecolor="#cce3fd", font=dict(size=12), x=0, y=1.075, yanchor="bottom",
        ),
        row=1, col=1,
    )
    # Legenda acima dos botões, para não cobrir o título do painel.
    fig.update_layout(legend=dict(y=1.12, yanchor="bottom", font=dict(size=13)))
    return fig


def pagina_html(series: dict[str, pd.DataFrame], dados: dict[str, Dados], fig: go.Figure,
                modo_preco: str, incluir_amortizacao: bool) -> str:
    graf = fig.to_html(full_html=False, include_plotlyjs=True, config={
        "displaylogo": False, "locale": "pt-BR",
        "toImageButtonOptions": {"format": "png", "scale": 2, "filename": "fii-preco-dividendo"},
    })
    tks = " · ".join(series)

    cards = []
    for i, (tk, df) in enumerate(series.items()):
        st = estatisticas(df)
        d = dados[tk]
        if not st:
            continue
        leitura = ("abaixo" if st["atual"] < st["media"] else "acima")
        cards.append(f"""
        <div class="card" style="border-top-color:{CORES[i % len(CORES)]}">
          <div class="tk">{escape(tk)} <span class="nome">{escape(d.nome)}</span></div>
          <div class="hero">{brl(st['atual'], 1)}</div>
          <div class="sub">preço ÷ dividendo em {mes_pt(st['mes_atual'])}
            · DY do mês {brl(100 / st['atual'])}% · ~{brl(1200 / st['atual'], 1)}% ao ano</div>
          <table class="mini">
            <tr><td>Média do período</td><td>{brl(st['media'], 1)}</td></tr>
            <tr><td>Média 12 meses</td><td>{brl(st['media_12m'], 1)}</td></tr>
            <tr><td>Mínimo</td><td>{brl(st['min'], 1)} <span class="m">({mes_pt(st['mes_min'])})</span></td></tr>
            <tr><td>Máximo</td><td>{brl(st['max'], 1)} <span class="m">({mes_pt(st['mes_max'])})</span></td></tr>
            <tr><td>Posição atual</td><td>{st['percentil']:.0f}% dos meses foram mais baixos</td></tr>
          </table>
          <div class="sub">Hoje está <b>{leitura}</b> da média histórica.
            {st['meses']} meses com rendimento{f", {st['sem_rend']} sem" if st['sem_rend'] else ""}.
            Rendimentos: {escape(d.fonte_proventos)}.</div>
          {''.join(f'<div class="aviso">⚠ {escape(a)}</div>' for a in d.avisos)}
        </div>""")

    tabelas = []
    for tk, df in series.items():
        linhas = []
        for m, r in df.iloc[::-1].iterrows():
            dc = r["data_com"].strftime("%d/%m/%Y") if pd.notna(r["data_com"]) else "–"
            linhas.append(
                f"<tr><td>{mes_pt(m)}</td><td>{dc}</td><td>{brl(r['preco'])}</td>"
                f"<td>{brl(r['dividendo'], 4) if pd.notna(r['dividendo']) else 'sem rendimento'}</td>"
                f"<td><b>{brl(r['preco_div'], 1)}</b></td><td>{brl(r['dy_mes_pct']) + '%' if pd.notna(r['dividendo']) else '–'}</td></tr>"
            )
        tabelas.append(f"""
        <details><summary>Tabela mês a mês · {escape(tk)} ({len(df)} meses)</summary>
        <table class="dados"><thead><tr><th>Mês</th><th>Data com</th><th>Preço (R$)</th>
        <th>Dividendo (R$)</th><th>Preço ÷ div.</th><th>DY do mês</th></tr></thead>
        <tbody>{''.join(linhas)}</tbody></table></details>""")

    gerado = datetime.now(TZ_B3).strftime("%d/%m/%Y %H:%M")
    return f"""<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Preço ÷ dividendo · {escape(tks)}</title>
<style>
  body {{ margin:0; background:#fff; color:{TXT}; font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }}
  main {{ max-width:1200px; margin:0 auto; padding:24px 20px 48px; }}
  h1 {{ font-size:26px; margin:0 0 6px; }}
  .lead {{ color:{TXT2}; margin:0 0 18px; line-height:1.5; max-width:900px; }}
  .cards {{ display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:14px; margin-bottom:10px; }}
  .card {{ border:1px solid #e3e3e3; border-top:4px solid; border-radius:10px; padding:14px 16px; }}
  .tk {{ font-weight:700; font-size:17px; }} .nome {{ font-weight:400; color:{TXT2}; font-size:13px; }}
  .hero {{ font-size:40px; font-weight:600; margin:6px 0 2px; font-variant-numeric:tabular-nums; }}
  .sub {{ color:{TXT2}; font-size:13px; line-height:1.45; margin-top:6px; }}
  .mini {{ width:100%; border-collapse:collapse; margin-top:10px; font-size:13px; }}
  .mini td {{ padding:3px 0; border-bottom:1px solid #f0f0f0; }}
  .mini td:last-child {{ text-align:right; font-variant-numeric:tabular-nums; }}
  .m {{ color:{TXT2}; }}
  .aviso {{ margin-top:8px; font-size:12px; color:#8a5a00; background:#fff6e0; padding:6px 8px; border-radius:6px; }}
  details {{ margin-top:14px; border:1px solid #e3e3e3; border-radius:10px; padding:10px 14px; }}
  summary {{ cursor:pointer; font-weight:600; }}
  table.dados {{ border-collapse:collapse; width:100%; margin-top:10px; font-size:13px; font-variant-numeric:tabular-nums; }}
  table.dados th, table.dados td {{ padding:5px 8px; border-bottom:1px solid #eee; text-align:right; }}
  table.dados th:first-child, table.dados td:first-child {{ text-align:left; }}
  table.dados th {{ color:{TXT2}; font-weight:600; position:sticky; top:0; background:#fff; }}
  .nota {{ color:{TXT2}; font-size:12.5px; line-height:1.55; margin-top:18px; }}
</style></head>
<body><main>
  <h1>Preço ÷ dividendo do mês · {escape(tks)}</h1>
  <p class="lead">Para cada mês, o preço da cota dividido pelo rendimento pago naquele mês.
    O resultado é quantos meses de rendimento "pagam" uma cota (o "número mágico").
    <b>Quanto mais baixo, mais barato o fundo está em relação ao que distribui.</b>
    Passe o mouse para ver os valores; arraste para dar zoom e dê dois cliques para voltar.</p>
  <div class="cards">{''.join(cards)}</div>
  {graf}
  {''.join(tabelas)}
  <p class="nota">
    Preço usado: {MODOS_PRECO[modo_preco]}, pelo fechamento oficial da B3 (arquivos COTAHIST), corrigido por desdobramentos e grupamentos; quando a B3 não tem o dia, Yahoo Finance.
    Dividendo do mês: soma dos rendimentos com data com naquele mês{'' if not incluir_amortizacao else ', incluindo amortizações'}.
    Meses sem rendimento aparecem como falha na linha, não como zero. Os rendimentos dos últimos 12 meses foram conferidos com a B3.
    Gerado em {gerado}. Não é recomendação de investimento.
  </p>
</main></body></html>"""


# --------------------------------------------------------------------------- #
# Programa
# --------------------------------------------------------------------------- #
def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(
        description="Gráfico de preço ÷ dividendo do mês para fundos imobiliários.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="Exemplo: python fii_pd.py MXRF11 HGLG11 --inicio 2019-01",
    )
    ap.add_argument("tickers", nargs="*", help="um ou mais FIIs, ex.: MXRF11 HGLG11")
    ap.add_argument("--inicio", help="primeiro mês do gráfico, formato AAAA-MM (padrão: todo o histórico)")
    ap.add_argument("--preco", choices=list(MODOS_PRECO), default="data-com",
                    help="qual preço do mês usar (padrão: data-com)")
    ap.add_argument("--incluir-amortizacao", action="store_true",
                    help="somar amortizações ao rendimento do mês")
    ap.add_argument("--fonte", choices=["auto", "investidor10", "yahoo"], default="auto",
                    help="fonte dos rendimentos (padrão: auto = Investidor10, com Yahoo de reserva)")
    ap.add_argument("--sem-b3", action="store_true",
                    help="não baixar as cotações oficiais da B3 (mais rápido, usa só o Yahoo)")
    ap.add_argument("--saida", default="saida", help="pasta onde salvar o gráfico e os CSVs (padrão: saida)")
    ap.add_argument("--nao-abrir", action="store_true", help="não abrir o gráfico no navegador ao final")
    a = ap.parse_args(argv)

    tickers = a.tickers
    if not tickers:
        entrada = input("Quais FIIs? (separe por espaço, ex.: MXRF11 HGLG11): ")
        tickers = entrada.replace(",", " ").split()
    if not tickers:
        log("Nenhum ticker informado.")
        return 1
    try:
        tickers = list(dict.fromkeys(normalizar_ticker(t) for t in tickers))
    except ValueError as e:
        log(str(e))
        return 1
    if a.inicio and not re.fullmatch(r"\d{4}-\d{2}", a.inicio):
        log("--inicio deve estar no formato AAAA-MM, ex.: 2019-01")
        return 1

    saida = Path(a.saida)
    saida.mkdir(parents=True, exist_ok=True)
    series: dict[str, pd.DataFrame] = {}
    dados: dict[str, Dados] = {}
    for tk in tickers:
        try:
            d = coletar(tk, a.fonte)
            df = calcular(d, a.preco, a.incluir_amortizacao, a.inicio, usar_b3=not a.sem_b3)
        except Exception as e:  # noqa: BLE001
            log(f"[{tk}] ERRO: {e}")
            continue
        if df["preco_div"].dropna().empty:
            log(f"[{tk}] sem meses com preço e rendimento no período; ignorado.")
            continue
        series[tk], dados[tk] = df, d
        csv = saida / f"{tk}_preco_dividendo.csv"
        out = df.copy()
        out.index = out.index.astype(str)
        out["data_com"] = out["data_com"].dt.strftime("%Y-%m-%d")
        out["pregao_ref"] = pd.to_datetime(out["pregao_ref"]).dt.strftime("%Y-%m-%d")
        out[["data_com", "pregao_ref", "preco", "fonte_preco", "dividendo", "pagamentos", "preco_div", "dy_mes_pct"]].round(6).to_csv(
            csv, sep=";", decimal=",", encoding="utf-8-sig")
        st = estatisticas(df)
        for aviso in d.avisos:
            log(f"[{tk}] aviso: {aviso}")
        log(f"[{tk}] P/D atual {st['atual']:.1f} ({mes_pt(st['mes_atual'])}) · média {st['media']:.1f} · "
            f"mín {st['min']:.1f} · máx {st['max']:.1f}  ->  {csv}")

    if not series:
        log("\nNada para desenhar.")
        return 1

    fig = montar_figura(series, a.preco)
    nome = "_".join(series) if len(series) <= 4 else f"{len(series)}_fiis"
    html_path = saida / f"grafico_{nome}.html"
    html_path.write_text(pagina_html(series, dados, fig, a.preco, a.incluir_amortizacao), encoding="utf-8")
    log(f"\nGráfico salvo em: {html_path.resolve()}")
    if not a.nao_abrir:
        try:
            webbrowser.open(html_path.resolve().as_uri())
        except Exception:  # noqa: BLE001
            pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
