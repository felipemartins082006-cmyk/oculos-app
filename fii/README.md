# Site · FII Preço ÷ Dividendo

Versão web do FIIGrafico. Endereço (GitHub Pages):
**https://felipemartins082006-cmyk.github.io/oculos-app/fii/**

## O que tem

- **Gráfico**: pesquise qualquer FII e veja preço ÷ rendimento do mês ao longo do tempo,
  com barras de 1 min, 5 min, 15 min, 1 h, dia, semana, mês ou ano e período livre.
  O link da página guarda o fundo (`.../fii/#MXRF11`), então dá para compartilhar.
- **Ranking**: todos os FIIs da B3 com P/D atual, P/D médio, comparação com a própria média,
  posição no histórico, DY de 12 meses e liquidez. Clique para ordenar ou abrir o gráfico.
- **Comparar**: até 6 FIIs no mesmo gráfico de P/D mensal.
- **Como funciona**: a conta, as fontes e os limites.

## De onde vêm os dados

O navegador não consegue baixar direto do Yahoo, da B3 ou do Investidor10, então o
GitHub Actions faz isso (`.github/workflows/fii-dados.yml`): de hora em hora no pregão
ele roda `go run ./fii-grafico exportar` e publica os JSON no branch **`fii-dados`**.
O site lê esses arquivos em `raw.githubusercontent.com`.

| Arquivo | Conteúdo |
|---|---|
| `meta.json` | horário da atualização, quantos FIIs, falhas |
| `fiis.json` | lista e resumo de todos os FIIs (ranking) |
| `f/<FII>.json` | rendimentos, barras diárias e de 1 hora |
| `i/<FII>.json` | barras de 5 e de 1 minuto |

Observações:
- O GitHub só roda agendamentos de workflows que estão no branch principal (`main`), e
  desliga o agendamento se o repositório ficar 60 dias sem nenhuma atividade. Para religar,
  é só abrir a aba Actions e ativar de novo (ou rodar à mão em "Run workflow").
- Para testar com dados locais: gere com `go run . exportar /caminho/dados`, sirva as pastas
  com um servidor estático e abra `fii/index.html?dados=http://localhost:8000/dados/`.

Não é recomendação de investimento.
