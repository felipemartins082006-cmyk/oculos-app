# São Paulo — mundo aberto no Roblox

A cidade de São Paulo inteira em escala reduzida (1:10), com **relevo real** e cobertura do solo vinda de **dados de satélite**, prédios e carros.

![prévia](previa.png)

## Como jogar no Roblox Studio

1. Abra `SaoPaulo.rbxlx` no Roblox Studio.
2. **Gere o mapa uma vez** (leva de 1 a 3 minutos): abra *View → Command Bar* e rode
   ```lua
   require(game.ReplicatedStorage.SaoPaulo.Gerador).gerarTudo()
   ```
3. Salve o place (*File → Save to Roblox*). O terreno fica salvo e o jogo abre na hora.
   (Se você pular o passo 2, o servidor gera o mapa sempre que o jogo inicia, com uma tela de carregamento.)
4. Aperte **Play**.

**Controles:** `E` (ou o botão) chama um carro · `W/S` acelera e freia · `A/D` vira · o botão **📍 Ir para...** leva a pontos como a Paulista, Ibirapuera, Interlagos e o Pico do Jaraguá.

## O que tem no mapa

| Elemento | Origem |
|---|---|
| Relevo (morros, várzeas, Serra do Mar) | Copernicus DEM GLO-30, 30 m (© DLR/Airbus, distribuído pela ESA) |
| Cidade, mata, grama, represas e rios | ESA WorldCover 2021, 10 m, feito com imagens dos satélites Sentinel (CC BY 4.0) |
| Prédios | Gerados nas áreas urbanas; mais altos na Paulista, no Centro e na Faria Lima/Berrini |

Escala: 1 stud = 10 m na horizontal, com o relevo exagerado 2,5×. O mundo mede cerca de 4.800 × 7.200 studs.

## Estrutura

```
ferramentas/gerar_mapa.py    baixa os dados e gera src/shared/Mapa/*.lua
ferramentas/montar_place.py  monta SaoPaulo.rbxlx a partir de src/
src/shared/                  Gerador (terreno e prédios), Locais, Mapa (dados)
src/server/                  Main (servidor) e Carro (veículo)
src/client/                  Interface (menu, tela de carregamento)
default.project.json         para quem usa o Rojo
```

Para mudar a área, a escala ou o exagero do relevo, edite as constantes no topo de `gerar_mapa.py` e rode:

```bash
pip install numpy tifffile imagecodecs
python ferramentas/gerar_mapa.py
python ferramentas/montar_place.py
```

## Próximos passos

- Ruas e avenidas reais (Marginais, 23 de Maio, Radial) com dados do OpenStreetMap
- Trânsito com NPCs, postos de gasolina, garagem com modelos de carro
