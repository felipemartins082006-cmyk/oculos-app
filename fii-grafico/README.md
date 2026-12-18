# FII Gráfico: preço ÷ dividendo

Programa para computador que pesquisa qualquer **fundo imobiliário** da B3 e
desenha o gráfico do **preço da cota dividido pelo rendimento do mês**, com o
intervalo e o período que você quiser: **1 minuto, 5 minutos, 15 minutos,
1 hora, dia, semana, mês ou ano**.

```
P/D = preço da cota ÷ rendimento do mês
```

O resultado é quantos meses de rendimento "pagam" uma cota (o "número
mágico"). **Quanto mais baixo, mais barato o fundo está em relação ao que
distribui.** O inverso é o dividend yield do mês (P/D = 100 → 1% no mês).

> Também existe a versão **site**, sem instalar nada: veja [`../fii/`](../fii/README.md).
> `go run . exportar <pasta>` gera os arquivos de dados que o site usa.

## Como abrir (Windows)

1. Baixe o **`FIIGrafico.exe`** e coloque numa pasta qualquer.
2. Dê dois cliques. Não precisa instalar nada.
   - Se aparecer **"O Windows protegeu o computador"**, clique em
     **Mais informações › Executar assim mesmo** (o aviso aparece porque o
     programa não tem assinatura paga da Microsoft).
3. Abre uma janela própria (usa o Edge ou o Chrome que já estão no computador).
   Fechou a janela, o programa encerra sozinho.

Na **primeira vez**, a barra de baixo mostra "Baixando cotações oficiais da
B3…": são ~200 arquivos pequenos, cerca de 1 minuto. Dá para usar o programa
enquanto isso; depois ficam guardados e não baixam de novo.

Precisa de internet: os dados são buscados na hora.

## Como usar

- **Pesquisar:** digite o código (MXRF11) ou parte do nome (kinea, logística)
  e escolha na lista. Só aparecem fundos imobiliários; ações e units (como
  TAEE11) são recusadas. Atalho: tecla `/`.
- **Intervalo:** o tamanho de cada ponto do gráfico, de **1 min** a **Ano**.
- **Período:** escreva as datas em **de / até** e clique em **Aplicar**, ou use
  os atalhos **1D 5D 1M 3M 6M Ano 1A 5A Máx**. Também dá para **arrastar** o
  gráfico para andar no tempo e usar a **roda do mouse** para dar zoom. As
  datas acompanham o que está na tela.
- **Dividendo:** *do mês* usa o último rendimento anunciado (data com até
  aquele momento). *Média dos últimos 12 meses* suaviza meses atípicos.
- **amortizações:** soma amortizações ao rendimento.
- **Linha / Candles:** o P/D como linha ou como candles (abertura, máxima,
  mínima e fechamento de cada barra divididos pelo rendimento).
- **escala log:** útil quando um mês de rendimento muito baixo gera um pico.
- **CSV:** baixa os dados do gráfico (abre no Excel).

O gráfico tem três painéis:

1. **Preço ÷ dividendo**, com a linha da média do período visível.
2. **Preço da cota** em candles; as bolinhas laranja marcam as datas com.
3. **Dividendo usado na divisão**: mostra qual rendimento valia em cada momento.

No topo ficam o P/D atual, o preço, o dividendo usado, o DY do mês e a
média, o mínimo e o máximo **do período que está na tela**. Passe o mouse no
gráfico para ver os valores de cada ponto.

## Até onde vai cada intervalo

As fontes gratuitas guardam os dados intradiários por pouco tempo:

| Intervalo | Histórico disponível |
|---|---|
| 1 minuto | últimos ~30 dias |
| 5 e 15 minutos | últimos 60 dias |
| 1 hora | últimos 2 anos |
| dia, semana, mês, ano | todo o histórico do fundo |

## De onde vêm os dados

| Dado | Fonte |
|---|---|
| Lista de FIIs | B3 (arquivos oficiais de cotação dos últimos pregões) |
| Preços (todos os intervalos) | Yahoo Finance |
| Correção dos preços | B3: fechamento oficial do último pregão de cada mês (COTAHIST) |
| Rendimentos | Investidor10 (data com e valor, 8 casas); reserva: Yahoo Finance |

O "fechamento" que o Yahoo entrega para FIIs vem levemente ajustado em anos
anteriores (1% a 3% abaixo do preço real) e às vezes tem erros de escala. Por
isso o programa compara o Yahoo com o fechamento oficial da B3 no fim de cada
mês e corrige todas as barras daquele mês pelo mesmo fator; pregões com preço
absurdo são descartados. Preço e rendimento ficam na mesma base, corrigidos
por desdobramentos e grupamentos.

O cache (cotações da B3) e o registro de erros ficam em
`%LocalAppData%\FIIGrafico`. Pode apagar a pasta à vontade.

## Para quem quer mexer no código

É um programa em Go sem dependências externas. A interface (pasta `web/`) fica
embutida no executável.

```bash
go run .
```

```bash
GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "-H=windowsgui -s -w" -o FIIGrafico.exe .
```

`--sem-janela` só sobe o servidor (em `http://127.0.0.1:47810/`), sem abrir
janela.

Gráficos: [TradingView Lightweight Charts™](https://www.tradingview.com/lightweight-charts/)
(Apache 2.0, licença em `web/LICENSE-lightweight-charts.txt`).

Não é recomendação de investimento.
