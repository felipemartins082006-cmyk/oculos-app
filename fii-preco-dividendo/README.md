# FII: preço ÷ dividendo do mês

Programa que, para cada mês, divide o **preço da cota** de um fundo imobiliário
pelo **rendimento pago naquele mês** e desenha esse número ao longo do tempo.

```
P/D do mês = preço da cota ÷ rendimento do mês
```

O resultado diz quantos meses de rendimento "pagam" uma cota. É o chamado
**número mágico**: com essa quantidade de cotas, o rendimento de um mês compra
uma cota nova. **Quanto mais baixo, mais barato o fundo está em relação ao que
distribui.** O inverso é o dividend yield do mês (P/D = 100 → 1% no mês).

## Como usar

Precisa de Python 3.10 ou mais novo.

```bash
pip install -r requirements.txt
```

```bash
python fii_pd.py MXRF11
```

```bash
python fii_pd.py MXRF11 HGLG11 KNRI11 --inicio 2019-01
```

No Windows dá para dar dois cliques em `rodar_windows.bat`: ele instala o que
falta e pergunta os tickers.

Ao terminar, o gráfico abre no navegador. Os arquivos ficam na pasta `saida/`:

- `grafico_<TICKERS>.html`: o gráfico interativo (funciona offline).
- `<TICKER>_preco_dividendo.csv`: a tabela mês a mês (abre no Excel).

### Opções

| Opção | O que faz |
|---|---|
| `--inicio AAAA-MM` | primeiro mês do gráfico (padrão: todo o histórico) |
| `--preco data-com` | preço de fechamento na data com do rendimento (padrão) |
| `--preco fim-mes` | fechamento do último pregão do mês |
| `--preco media-mes` | média dos fechamentos do mês |
| `--incluir-amortizacao` | soma amortizações ao rendimento do mês |
| `--fonte yahoo` | pega os rendimentos do Yahoo em vez do Investidor10 |
| `--sem-b3` | não baixa as cotações oficiais da B3 (mais rápido, menos preciso) |
| `--saida PASTA` | onde salvar (padrão: `saida`) |
| `--nao-abrir` | não abre o navegador no final |

## O gráfico

- **Painel de cima:** preço ÷ dividendo, mês a mês. Com um fundo só, mostra a
  média do período e marca o mínimo, o máximo e o valor atual.
- **Painéis de baixo:** o preço e o dividendo de cada mês, para entender *por
  que* a linha de cima subiu ou desceu (a cota caiu? o rendimento subiu?).
- Botões **1a / 3a / 5a / 10a / tudo** para o período e **Escala log** para
  quando um mês de rendimento muito baixo gera um pico enorme.
- Passe o mouse para ver preço, dividendo e DY de cada mês. Arraste para dar
  zoom e dê dois cliques para voltar.
- Cartões no topo com o valor atual, médias, mínimo, máximo e em que posição o
  mês atual está no histórico. Embaixo, a tabela completa mês a mês.

## De onde vêm os dados

| Dado | Fonte |
|---|---|
| Rendimentos (data com e valor) | Investidor10: histórico completo, 8 casas decimais, já corrigido por desdobramentos. Reserva: Yahoo Finance. |
| Conferência dos rendimentos | B3 (oficial): os últimos 12 meses são comparados e qualquer diferença aparece como aviso. |
| Preço de referência do mês | B3, arquivos oficiais de cotação diária (COTAHIST), corrigidos por desdobramentos e grupamentos. |
| Série diária, desdobramentos | Yahoo Finance (também é a reserva quando a B3 não tem o dia). |

Por que não usar só o Yahoo: o "fechamento" que o Yahoo entrega para FIIs vem
levemente ajustado (de 1% a 3% abaixo do preço real negociado em anos
anteriores) e às vezes tem erros de escala (XPML11 aparece a R$ 1,06 em
jan/2026). Por isso o preço de cada mês vem do arquivo oficial da B3.

Os arquivos da B3 ficam guardados na pasta `.cache_b3`. A primeira execução
baixa ~150 dias e leva cerca de um minuto; as seguintes são rápidas.

## Regras do cálculo

- O **rendimento do mês** é a soma dos rendimentos cuja *data com* cai naquele
  mês (por cota). Amortizações ficam de fora, a não ser com
  `--incluir-amortizacao`.
- Mês sem rendimento aparece como **falha na linha**, não como zero nem como
  infinito.
- O mês corrente só entra depois que o rendimento dele é anunciado.
- Preço e rendimento estão na mesma base (corrigidos por desdobramentos e
  grupamentos), então a divisão vale para todo o histórico.

Não é recomendação de investimento.

## Exemplos

A pasta `exemplos/` tem o gráfico de MXRF11 sozinho e o comparativo
MXRF11 × HGLG11 × KNRI11 × XPML11, gerados em 18/12/2026, com os CSVs.
