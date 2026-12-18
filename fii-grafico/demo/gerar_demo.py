"""Gera demo.html: a interface do FII Gráfico com dados embutidos (sem servidor),
para abrir direto num navegador ou num painel de pré-visualização.

Uso: com o programa rodando (FIIGrafico --sem-janela), rode
    python demo/gerar_demo.py
"""
import json
import urllib.request
from pathlib import Path

BASE = "http://127.0.0.1:47810"
TICKERS = ["MXRF11", "HGLG11", "KNRI11", "XPML11", "BTLG11"]
INTERVALOS = ["1m", "5m", "15m", "1h", "1d", "1wk", "1mo", "1y"]
RAIZ = Path(__file__).resolve().parent.parent
META = ('<meta name="claude:search" content="Gráfico interativo de fundos imobiliários que divide o preço da cota pelo rendimento do mês. Pesquise um FII, escolha o intervalo de 1 minuto a 1 ano e o período, e veja preço ÷ dividendo, preço em candles e o dividendo usado. Estilo de plataforma de gráficos financeiros, com dados de demonstração.">')


def get(u):
    return json.load(urllib.request.urlopen(BASE + u, timeout=180))


def main():
    series = {}
    for t in TICKERS:
        for iv in INTERVALOS:
            s = get(f"/api/serie?ticker={t}&intervalo={iv}")
            s["barras"] = [[b["t"], b["tf"], round(b["o"], 4), round(b["h"], 4), round(b["l"], 4),
                            round(b["c"], 4), int(b["v"])] for b in s["barras"]]
            series[f"{t}|{iv}"] = s
    dados = {"fiis": get("/api/fiis"), "tickers": TICKERS, "series": series}

    web = RAIZ / "web"
    html = (web / "index.html").read_text(encoding="utf-8")
    shim = (Path(__file__).parent / "shim.js").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="style.css">',
                        "<style>\n" + (web / "style.css").read_text(encoding="utf-8") + "\n</style>")
    html = html.replace('<script src="lightweight-charts.js"></script>',
                        "<script>" + (web / "lightweight-charts.js").read_text(encoding="utf-8") + "</script>")
    html = html.replace('<script src="app.js"></script>',
                        "<script>window.__DEMO__=" + json.dumps(dados, separators=(",", ":")) + ";</script>\n"
                        "<script>" + shim + "</script>\n"
                        "<script>" + (web / "app.js").read_text(encoding="utf-8").replace("</script", "<\\/script") + "</script>")
    titulo = "<title>FII · Preço ÷ Dividendo</title>"
    html = html.replace(titulo, titulo + "\n" + META)
    (RAIZ / "demo.html").write_text(html, encoding="utf-8")
    print("demo.html gerado:", (RAIZ / "demo.html").stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
