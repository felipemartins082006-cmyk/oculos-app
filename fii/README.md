# Site · Preço ÷ Dividendo (FIIs e ações da B3)

Endereço atual (GitHub Pages): **https://felipemartins082006-cmyk.github.io/oculos-app/fii/**

## Telas

- **Gráfico** — pesquise qualquer FII ou ação. Em "Ver" escolha o gráfico principal (preço ÷ dividendo,
  cotação ou DY) e marque **"por cima"** para sobrepor a cotação (escala à esquerda). Painéis de cotação e de
  proventos podem ser ligados e desligados. Barras de 1 minuto a 1 ano, período livre, linha ou candles, log, CSV.
  O link guarda o ativo (`.../fii/#PETR4`).
- **Ranking** — FIIs ou ações com P/D atual, P/D médio, desconto vs. a própria média, posição no histórico,
  DY 12 meses e liquidez. Ordena por **várias colunas** (marque "várias colunas" ou Shift + clique) e permite
  **selecionar vários ativos** para comparar ou testar juntos.
- **Comparar** — quantos ativos quiser, mês a mês: P/D, cotação (base 100) ou DY 12 meses, com retorno total.
- **Backtest** — estratégias pelo P/D, mês a mês, sem olhar o futuro:
  - *Um ativo*: compra quando o P/D fica X% abaixo da média do próprio ativo (ou abaixo de um limite fixo)
    e vende quando fica Y% acima; fora do mercado rende CDI. Compara com comprar e segurar, CDI e IFIX/Ibovespa.
  - *Carteira*: a cada 1, 3, 6 ou 12 meses, os N ativos mais baratos (maior desconto vs. média, menor P/D ou
    maior DY) do universo escolhido, com filtro de liquidez. Compara com o universo inteiro, CDI e índice.
  - Aportes, custo por operação, patrimônio, quedas, retorno por ano, operações e **projeção Monte Carlo**
    (bootstrap em blocos dos retornos da estratégia).
- **Simulador** — o Simulador Martins (Monte Carlo de carteiras com 11 mil ativos), na pasta `simulador/`.
- **Como funciona** — a conta, as fontes e os limites.

## O número

- FII: preço ÷ rendimento do mês (ou média de 12 meses).
- Ação: preço ÷ (proventos dos últimos 12 meses ÷ 12), porque ações pagam de forma irregular.
- A média histórica do P/D é a média pelo yield (harmônica), para que meses quase sem provento não a distorçam.

## Código

| Arquivo | O que faz |
|---|---|
| `index.html`, `style.css` | estrutura e visual |
| `js/comum.js` | dados, formatação, busca, série mensal |
| `js/grafico.js` | gráfico de um ativo |
| `js/ranking.js` | ranking com ordenação múltipla e seleção |
| `js/comparar.js` | comparação |
| `js/backtest.js` | backtest e Monte Carlo da estratégia |
| `js/app.js` | navegação pelo `#` da URL |
| `simulador/` | Simulador Martins (cópia da versão web) |

## De onde vêm os dados

O GitHub Actions (`.github/workflows/fii-dados.yml`) roda `go run ./fii-grafico exportar` a cada 2 horas no
pregão e depois do fechamento, e publica os JSON no branch **`fii-dados`**:

| Arquivo | Conteúdo |
|---|---|
| `meta.json` | horário da atualização |
| `ativos.json` | resumo de todos os FIIs e ações (ranking e busca) |
| `mensal.json` | fechamento, proventos e liquidez de cada mês (comparar e backtest) |
| `indices.json` | CDI (Banco Central), Ibovespa e IFIX mensais |
| `f/<ATIVO>.json` | proventos, barras diárias e de 1 hora |
| `i/<ATIVO>.json` | barras de 5 minutos (60 dias) e de 1 minuto (7 dias) |

Para testar com dados locais: `go run . exportar /caminho/dados`, sirva as pastas com um servidor estático e
abra `fii/index.html?dados=http://localhost:8000/dados/`.

Não é recomendação de investimento.
