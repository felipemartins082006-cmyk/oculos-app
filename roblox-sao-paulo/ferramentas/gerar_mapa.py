"""
Gera os dados do mapa de Sao Paulo para o Roblox.

Fontes (abertas, uso livre com atribuicao):
  - Relevo: Copernicus DEM GLO-30 (ESA / Airbus), 30 m
  - Uso do solo (derivado de satelite Sentinel): ESA WorldCover 2021, 10 m

Saida: src/shared/Mapa/*.lua (modulos com alturas e materiais)

Uso:
  pip install numpy tifffile imagecodecs
  python ferramentas/gerar_mapa.py
"""
import math, os, sys, urllib.request
import numpy as np
import tifffile

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
CACHE = os.path.join(AQUI, "cache")
SAIDA = os.path.join(RAIZ, "src", "shared", "Mapa")

# Retangulo que cobre o municipio de Sao Paulo
LAT_N, LAT_S = -23.35, -23.999
LON_O, LON_L = -46.83, -46.36

METROS_POR_STUD = 10.0   # escala horizontal 1:10
EXAGERO_VERTICAL = 2.5    # relevo exagerado para ficar visivel
CELULA = 20               # studs por celula da grade (200 m reais)
ALTITUDE_BASE = 700.0     # metros que viram y = 0

DEM_URL = "https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_S24_00_W047_00_DEM/Copernicus_DSM_COG_10_S24_00_W047_00_DEM.tif"
WC_URL = "https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_S24W048_Map.tif"

# WorldCover -> letra de material (interpretada no Lua)
#  C=concreto(cidade) F=floresta G=grama T=terra R=rocha A=agua
CLASSES = {10: "F", 20: "G", 30: "G", 40: "T", 50: "C", 60: "R", 80: "A", 90: "A", 95: "F", 100: "G"}
B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"


def baixar(url, nome):
    os.makedirs(CACHE, exist_ok=True)
    caminho = os.path.join(CACHE, nome)
    if not os.path.exists(caminho):
        print("baixando", url)
        urllib.request.urlretrieve(url, caminho)
    return caminho


def recorte(arr, lat0, lon0, graus):
    """arr cobre [lat0, lat0-graus] x [lon0, lon0+graus], linha 0 = norte."""
    n = arr.shape[0]
    px = n / graus
    r0 = int((lat0 - LAT_N) * px); r1 = int((lat0 - LAT_S) * px)
    c0 = int((LON_O - lon0) * px); c1 = int((LON_L - lon0) * px)
    return arr[r0:r1, c0:c1]


def reduzir(arr, linhas, colunas, func):
    out = np.zeros((linhas, colunas), dtype=np.float64)
    rs = np.linspace(0, arr.shape[0], linhas + 1).astype(int)
    cs = np.linspace(0, arr.shape[1], colunas + 1).astype(int)
    for i in range(linhas):
        for j in range(colunas):
            out[i, j] = func(arr[rs[i]:rs[i + 1], cs[j]:cs[j + 1]])
    return out


def moda(bloco):
    v, c = np.unique(bloco, return_counts=True)
    # agua so vence se cobrir 40% da celula (evita rios virarem lagos)
    d = dict(zip(v, c)); total = bloco.size
    agua = d.get(80, 0) + d.get(90, 0)
    if agua >= 0.4 * total:
        return 80
    d.pop(80, None); d.pop(90, None)
    return max(d, key=d.get) if d else 50


def main():
    m_lat = 111_320.0
    m_lon = 111_320.0 * math.cos(math.radians((LAT_N + LAT_S) / 2))
    largura = (LON_L - LON_O) * m_lon / METROS_POR_STUD
    altura = (LAT_N - LAT_S) * m_lat / METROS_POR_STUD
    colunas = int(largura // CELULA); linhas = int(altura // CELULA)
    print(f"mundo {largura:.0f} x {altura:.0f} studs, grade {colunas} x {linhas}")

    dem = tifffile.imread(baixar(DEM_URL, "dem.tif"))
    dem = recorte(dem, -23.0, -47.0, 1.0)
    alt = reduzir(dem, linhas, colunas, np.mean)

    wc = tifffile.imread(baixar(WC_URL, "worldcover.tif"))
    wc = recorte(wc, -21.0, -48.0, 3.0)
    cls = reduzir(wc, linhas, colunas, moda)

    studs = np.clip((alt - ALTITUDE_BASE) / METROS_POR_STUD * EXAGERO_VERTICAL, 0, 400)
    print(f"altura em studs: {studs.min():.1f} .. {studs.max():.1f}")

    os.makedirs(SAIDA, exist_ok=True)
    for f in os.listdir(SAIDA):
        os.remove(os.path.join(SAIDA, f))

    linhas_txt = []
    for i in range(linhas):
        s = []
        for j in range(colunas):
            v = int(round(studs[i, j] * 10))
            s.append(B64[v // 64] + B64[v % 64] + CLASSES.get(int(cls[i, j]), "G"))
        linhas_txt.append("".join(s))

    POR_MODULO = 60
    partes = 0
    for k in range(0, linhas, POR_MODULO):
        partes += 1
        corpo = ",\n".join(f'"{t}"' for t in linhas_txt[k:k + POR_MODULO])
        with open(os.path.join(SAIDA, f"Parte{partes}.lua"), "w") as f:
            f.write(f"-- gerado por ferramentas/gerar_mapa.py\nreturn {{ inicio = {k + 1}, linhas = {{\n{corpo}\n}} }}\n")

    with open(os.path.join(SAIDA, "Info.lua"), "w") as f:
        f.write(f"""-- gerado por ferramentas/gerar_mapa.py
-- Relevo: Copernicus DEM GLO-30 (c) DLR/Airbus, distribuido pela ESA
-- Uso do solo: ESA WorldCover 2021 (CC BY 4.0)
return {{
	colunas = {colunas},
	linhas = {linhas},
	celula = {CELULA},
	partes = {partes},
	latNorte = {LAT_N}, latSul = {LAT_S},
	lonOeste = {LON_O}, lonLeste = {LON_L},
	metrosPorStud = {METROS_POR_STUD},
	exagero = {EXAGERO_VERTICAL},
	altitudeBase = {ALTITUDE_BASE},
}}
""")
    print("ok:", partes, "partes em", SAIDA)


if __name__ == "__main__":
    main()
