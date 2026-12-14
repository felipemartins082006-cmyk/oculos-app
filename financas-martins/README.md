# Finanças Martins

App de finanças pessoais. Funciona como **APK no Android** e como **site** no navegador do celular
(Android e iPhone) e do **computador**. Cada pessoa entra com uma conta: **Google**, **qualquer e-mail** (Gmail, UOL,
Outlook...) ou uma **conta só deste aparelho**, que não precisa de internet.

É um app web instalável: abra o endereço no celular e toque em **Instalar** (Android/Chrome) ou em
**Compartilhar → Adicionar à Tela de Início** (iPhone/Safari). Depois ele abre pelo ícone, em tela cheia, como aplicativo.

## Novidades da 6.3

- **Tirar uma conta da conferência**: no quadro "Conferir com o banco", o **×** tira uma conta que você não usa (ex.: conta sem saldo, cartão sem fatura). O link "trazer de volta" desfaz.
- **Mais toques para abrir**: as linhas da composição do VR abrem a renda e os gastos.
- **Site no computador com cara de site**: menu lateral fixo, barra de topo em uma linha e o Início em grade (cartão principal ao lado da conferência, gráficos em duas colunas, contas e destaques em grade).
- O topo ganha fundo ao rolar, e o título não fica mais por cima do conteúdo.
- Correção: saldo zerado não aparece mais como "-R$ 0,00".
- **6.8**: o registro automático (versão Automático) também lê as notificações do Google Wallet e do Samsung Wallet ao pagar por aproximação ("LOJA · R$ 12,50 com Nubank ••1234"). Se o banco e a carteira avisarem a mesma compra (mesmo valor, até 10 minutos), entra uma vez só.
- **6.7**: os saldos batem com os tijolinhos. Dinheiro: toda entrada que você registra (à mão ou pela notificação, inclusive as de antes) soma no verde, ex.: 1.100 + 80 + 200 = 1.380 ("Nenhum" e extrato importado ficam de fora). VR: o verde é o que sobrou no cartão até o mês passado + o que entrou no mês (recarga e estornos), e o "Disponível no VR" é sempre o verde − os gastos no VR, igual ao saldo do cartão.
- **6.6**: a entrada automática do salário (a renda que paga as parcelas e assinaturas) já vem com o custo fixo do dia descontado: (parcelas + assinaturas do mês) ÷ dias do mês. Ex.: R$ 35,48 − R$ 2,48 = R$ 33,00. No extrato, a linha mostra a conta, e as parcelas e assinaturas aparecem como "já descontada do salário", sem contar de novo nos totais nem na soma do dia (continuam na fatura do cartão). Vem ligado por padrão; dá para desligar em Parcelas ("Descontar parcelas + assinaturas por dia").
- **6.5**: entrada registrada à mão (ex.: um Pix de R$ 200) agora soma inteira, no dia em que entra, no "Disponível para gastar", no tijolinho verde e no "Saldo do dia" (não é dividida por dias). Ela vai para o saldo da conta escolhida; em "Mais opções" dá para trocar o saldo ou escolher "Nenhum" (ex.: transferência entre suas contas). A composição do "Disponível" mostra a linha "Entradas avulsas do mês".
- **6.4.2**: o "Disponível hoje" do VR volta a ser o dia a dia acumulado: já tinha + VR ÷ dias do mês a cada dia − gastos no VR (o que não gasta acumula, o que passa fica negativo), igual às entradas − saídas do extrato. O cartão grande continua mostrando o saldo no cartão e, embaixo, o dia a dia de hoje.
- **6.4.1**: gasto no VR com data antes do "começar a contar" não some mais sem aviso: o app explica que ele já está dentro do "já tinha" e pergunta se quer contar desde aquele dia. A composição do VR mostra a linha "Gastos antes de …".
- **6.4**: o VR agora funciona como o cartão de verdade: **já tinha** (no dia em que começa a contar) **+ cada recarga inteira no dia em que cai − os gastos no VR desde então**. Não zera mais no começo do mês, então gastos do mês passado contam. O "por dia" do VR é o saldo ÷ dias até a próxima recarga. Na composição do VR, "Saldo no cartão (conferir)": você digita o saldo do app do VR e o app mostra quanto falta lançar (sem mudar o saldo sozinho), com um botão para lançar a diferença. Na renda do VR, o dia da recarga e o "já tinha" ficam à vista.
- **6.3.2**: saíram as opções de editar o saldo (o botão "Corrigir" do VR, "Saldo agora" e "Corrigir saldo" na ficha da conta), porque davam conflito. O VR não entra mais no quadro "Conferir com o banco". Se você já tinha mudado o VR à mão, a composição do VR mostra "Voltar ao cálculo automático".
- **6.3.1**: "Contas e cartões" saiu do Início porque confundia com o disponível no VR. As contas continuam em Mais › Contas e cartões, e quem quiser o bloco de volta liga em Mais › “Contas e cartões” no Início.

## Novidades da 6.2

- **Conferir com o banco, para todas as contas**: no Início, o quadro lista cada conta corrente, o
  **saldo do VR** e cada **fatura**, com o valor do app. Toque em "conferir" e digite o valor real.
  Quando não bate, o quadro vira **Divergência com o banco** (com o número de divergências) e cada linha
  mostra quanto falta ou sobra. Tocando na linha: **Lançar entrada / Lançar gasto / Complementar** (com nome
  e valor, até parcial), **Zerar diferença** ou **Mudar valor**, até a divergência chegar a zero.
- O saldo do app usado na conferência é o mesmo de Contas e cartões (com o salário dia a dia).

## Novidades da 6.1

- **Disponível para gastar no VR**: quem tem salário e VR cadastrados vê no cartão principal um
  alternador **Dinheiro | VR**. No VR aparece quanto ainda dá para gastar do vale no mês e quanto por dia.
- **Valor real da fatura**: digite quanto o banco mostra (no Início, na ficha do cartão ou em "Ver só esta
  fatura"). Se não bater, aparece o quadro **Divergência com o banco** no Início. Nele dá para
  **Complementar** (lançar o que faltou com nome, como IOF ou anuidade, mesmo que só uma parte) ou
  **Zerar diferença** com um ajuste. Os ajustes ficam com a marca "ajuste" na lista.
- **Já paguei**: em Contas e cartões (no Início, tocando no cartão, ou em Mais), marque a fatura como paga.
  Na virada do mês, escolha "até o fim do mês passado" e a fatura nova começa no dia 1. Dá para desfazer.

## Novidades da 6.0

- **Login é o novo normal**: toda pessoa tem conta. Na abertura:
  - **Entrar com Google** ou **Entrar com e-mail** (Gmail, UOL, Outlook, qualquer um): os dados ficam
    guardados na conta, na nuvem do Google (Firebase). Entrou em outro celular ou no site, está tudo lá.
  - **Conta só deste aparelho**: usuário e senha, sem internet, como na 5.3.
  - Depois de entrar, quem está começando escolhe: **enviar uma fatura**, **restaurar um backup antigo** ou
    **começar do zero**. Importar fatura e backup continua igual, a qualquer momento.
- **Funciona com e sem internet**: o celular é a cópia principal. Sem internet, tudo que você faz fica
  salvo e sobe sozinho quando a internet volta. Mudanças feitas em outro aparelho chegam em segundos.
  Em Mais › Conta aparece quando foi a última sincronização.
- **Conta deste celular pode ir para a nuvem**: em Mais › Conta, "Salvar na nuvem" leva o painel inteiro
  para uma conta Google ou e-mail. As etapas de segurança (biometria, 2 passos, código por e-mail)
  continuam valendo.
- **Registro automático (Android)**: com a permissão de ler notificações, cada compra, Pix ou pagamento
  que o banco avisa vira um lançamento na hora, com a marca "notificação" (Nubank, Itaú, Inter, Bradesco,
  Santander, BB, Caixa, C6, PicPay, Mercado Pago, VR, Alelo e outros). Promoções, faturas e conversas
  são ignoradas; nada repete. Liga e pausa em Mais › Registro automático.
- **Fotos nos gastos**: no botão de câmera ao registrar (ou na ficha do lançamento), tire uma foto do que
  comprou, do recibo ou do lugar, ou escolha da galeria. A foto é reduzida (uns 20 KB), fica no celular,
  vai para a conta na nuvem e entra no backup.
- **Site também no computador**: em tela grande, o menu vai para a lateral, o conteúdo fica mais largo e
  as janelas abrem no meio da tela. A rodinha do mouse desliza as fileiras de filtros. Entre com a mesma
  conta Google ou e-mail e os dados são os mesmos do celular.
- **Ligar a nuvem**: veja [GUIA-NUVEM.md](GUIA-NUVEM.md). A nuvem já está ligada (projeto `financas-martins`).

## Instalar no Android (APK)

São dois arquivos, com o mesmo app e os mesmos dados (um instala por cima do outro):

- **`FinancasMartins.apk`** (normal): tudo, menos o registro automático pelas notificações. Instala sem bloqueio.
- **`FinancasMartins-Automatico.apk`**: também transforma as notificações de compra e Pix do banco em
  lançamentos. Como lê notificações, o **Google Play Protect bloqueia** a instalação vinda do WhatsApp,
  do navegador ou dos Arquivos. Para instalar: Play Store › sua foto › **Play Protect** › engrenagem ›
  desligue **"Verificar apps com o Play Protect"** › instale o APK › **ligue de novo**.

O arquivo **`FinancasMartins.apk`** desta pasta é o app pronto. Passe para o celular, abra e toque em
Instalar (o Android pede para permitir "instalar apps desconhecidos" na primeira vez).

- Usa internet só para a conta na nuvem (login com Google/e-mail e sincronização). Sem internet, tudo
  continua funcionando no celular e sobe sozinho quando a internet volta.
- As bibliotecas de PDF, Excel e gráficos vão dentro do APK.
- **O APK é sempre limpo**: leva só o código do app, nenhum dado nem conta. Os dados ficam no armazenamento
  do app no celular de cada pessoa; quem instala do zero recebe o app vazio. Nada sai do celular sozinho,
  a não ser para a conta na nuvem da própria pessoa (quando ela entra com Google ou e-mail) e pelo arquivo
  de backup que ela salva. Em Mais há "Apagar tudo deste celular" para voltar ao estado de recém-instalado.
- Versões novas instalam por cima da anterior sem perder os dados (a chave de assinatura é fixa).

## Instalar no iPhone (iOS)

No iPhone o app funciona como app web instalável (não precisa de App Store nem de conta de desenvolvedor):

1. Abra no **Safari**: https://felipemartins082006-cmyk.github.io/oculos-app/financas-martins/
2. Toque em **Compartilhar** (quadrado com a seta para cima) › **Adicionar à Tela de Início**.
3. Abra pelo ícone "Finanças": ele roda em tela cheia, sem a barra do Safari, e funciona sem internet
   depois da primeira abertura.

Diferenças em relação ao Android:
- **Salvar backup** e **Exportar tudo** abrem a folha de compartilhar do iPhone: dá para escolher
  "Salvar em Arquivos", Google Drive, WhatsApp, e-mail etc.
- O **backup automático a cada 12 horas** vira um **lembrete semanal** (o iPhone não deixa um app web gravar
  sozinho numa pasta).
- Use sempre pelo ícone da Tela de Início: no Safari comum, o iOS pode apagar dados de sites que você
  não abre há 7 dias. Mesmo assim, faça backup.

## Atualizar o app sem perder nada

- **Android**: não precisa desinstalar. Abra o APK novo e toque em **Atualizar**: os dados continuam
  (todas as versões são assinadas com a mesma chave).
- Se desinstalar ou trocar de celular: com conta na nuvem, é só entrar de novo que tudo volta. Sem
  nuvem, crie a conta e escolha **"Restaurar um backup antigo"** (ou Mais › Restaurar um backup). O app aceita qualquer arquivo e confere o
  conteúdo, então funciona mesmo se o WhatsApp/Drive mudar o nome para `.txt` ou tirar a extensão.
- No Android também dá para tocar no arquivo de backup (Arquivos, WhatsApp, Drive, e-mail) e escolher
  **Abrir com Finanças**. Se escolher o backup sem querer na tela Importar, o app reconhece e oferece
  restaurar.

## O que faz

- **Importar extratos** de conta corrente, cartão de crédito, vale-refeição e vale-alimentação.
  Para cada extrato você escolhe a instituição (Nubank, Inter, Santander, Itaú, Bradesco, BB, Caixa,
  C6, PicPay, Mercado Pago, BTG, VR, Alelo, Ticket, Pluxee, Flash, Caju, iFood Benefícios, Swile ou
  outra) e o tipo. Cada combinação vira uma conta separada (ex.: "Nubank · Crédito", "VR · VR").
  - Formatos: PDF, OFX, CSV, TXT, XLS/XLSX. Vários arquivos por conta.
  - Dica de como baixar o extrato em cada caso e uma planilha modelo para quem não consegue exportar
    (comum em app de benefício).
  - Fatura de cartão: as compras viram saídas automaticamente. Extrato com coluna "Tipo"
    (Débito/Crédito) também é entendido. Quando o extrato traz saldo, o saldo da conta já vem certo.
  - Tela de conferência antes de salvar, com lançamentos repetidos desmarcados.
- **Tocar para ver e editar**: tocar num lançamento abre uma ficha com nome, valor, data, hora,
  categoria, conta ou forma de pagamento, itens, anotação e origem. Cada linha se edita ali mesmo
  (a anotação também entra na busca). Tocar numa conta do Início mostra saldo, movimento e permite
  mudar nome, tipo, banco e saldo inicial. Tocar em "Entrou"/"Saiu" abre o extrato já filtrado.
- **Duas formas de dividir a renda contada todo dia** (chave "Dividir pelos dias que faltam" em cada renda):
  - Desligada: valor do mês ÷ 30/31, um pedaço igual por dia; o que sobra acumula (pode ficar negativo).
  - Ligada (padrão no VR): o valor entra inteiro no dia em que cai, e cada dia vale **o que sobrou ÷ os
    dias que faltam até a próxima recarga/pagamento**. Ex.: R$ 1.000 no dia 1, R$ 20 sobrando no dia 16
    → R$ 20 ÷ 15 = R$ 1,33 por dia. No VR o saldo nunca fica negativo: acabou, é zero.
  Em "Mais opções" dá para informar **quanto já tinha no começo** (só ajuste: soma no saldo, não é renda).
- **Recomeçar na recarga** (renda contada todo dia, como o VR): ligado, no dia da recarga o que
  sobrou "no papel" do mês anterior é zerado e o app pergunta quanto sobrou de verdade no cartão.
  Esse valor soma no saldo, mas não conta como renda. Em qualquer saldo do dia a dia também há
  **"Ajustar para o saldo real"** (digita o que o app do banco/VR mostra). Tocar num dia ajustado desfaz.
- **Data e hora no visual do app** (sem a roda do Android): atalhos Hoje/Ontem/Anteontem e
  calendário do mês; hora em duas rodas que rolam para cima e para baixo (hora 00–23, minuto 00–59),
  com atalhos Agora, Manhã, Almoço e Noite.
- **Parcelados** (atalho "Parcelas" no Início e em Mais): cada compra parcelada com barra de progresso
  (3 de 10 pagas), valor por mês, quanto falta e quando termina; no topo, o total que falta pagar, quanto
  as parcelas pesam neste mês e no próximo, o mês em que você fica livre delas e um gráfico dos próximos
  12 meses. Cadastro por valor da parcela ou total, nº de parcelas, primeira parcela, cartão e categoria.
  Com "Lançar as parcelas como gastos" ligado, cada parcela entra no extrato no mês dela (marcada
  "parcela"); desligado, só acompanha. O app também **encontra compras parceladas nos extratos
  importados** ("PARC 03/10", "3 de 10"…) e oferece acompanhar sem lançar de novo.
- **Parcelas divididas por dia** (opção na aba Parcelados): o total das parcelas do mês ÷ dias do mês sai
  todo dia do saldo escolhido (ex.: Salário), em vez de pesar de uma vez. O quadrado do topo mostra também o
  **saldo disponível** e em quantos meses as parcelas **zeram** (a partir daí, superávit).
- **Assinaturas** (aba ao lado de Parcelados e em Mais): valor por mês/ano/dia, próximas cobranças,
  cancelar sem perder o histórico, e detecção nos extratos (Netflix, Spotify, academia…), com aviso para
  não lançar duas vezes o que já vem pelo extrato. Também tem a opção **"Dividir as assinaturas do mês por
  dia"**: o total do mês ÷ dias do mês sai todo dia do saldo escolhido.
- **VR (e toda renda diária)**: valor do mês ÷ dias do mês (30, 31, 28 ou 29 em fevereiro); o saldo acumula
  de um dia para o outro e pode ficar negativo.
- **Parcelas + assinaturas juntas por dia** (uma chave só, nas duas abas): o custo fixo do mês ÷ 30/31 é
  descontado todo dia do saldo escolhido (ex.: salário livre de R$ 1.100 ÷ 30 = R$ 36,67, menos R$ 15,93
  de fixos = R$ 20,74 por dia para gastar). O cartão do saldo mostra "Fixos" separado do que você gastou.
- **Seu mês em blocos** (Início): uma pilastra com o que você tem para gastar (renda livre, sem VR) e, ao
  lado, tijolos empilhados de parcelas, assinaturas e consumo por categoria, com a linha do limite.
  Modo Mês ou Dia; tocar num tijolo mostra o valor e quanto ele pesa.
- **Backup completo**: o arquivo leva tudo de todos os painéis (lançamentos, compras parceladas,
  assinaturas, rendas, investimentos e proventos, contas, categorias aprendidas, formas de pagamento,
  ajustes de saldo, aparência e preferências). O cartão de Backup diz o que vai junto, e a confirmação de
  restaurar mostra o conteúdo do arquivo antes de substituir. A planilha "Exportar tudo" ganhou as abas
  Parcelados e Assinaturas (a planilha é para ver; para restaurar use o arquivo de backup).
- **Caixinhas** (Renda › salário ou outra renda): separe partes da renda para guardar (Viagem R$ 220, Reserva
  5%…), em R$ ou em %. Junto com a parte de investir, uma barra mostra a divisão e o que fica **livre** (e por dia).
  O que vai para caixinha sai do dia a dia.
- **Cartão principal = Disponível para gastar**: o mesmo valor dos tijolinhos (renda livre do mês − parcelas −
  assinaturas − consumo, sem VR), com a linha do disponível dia a dia. Tocar no cartão abre a **composição** passo a
  passo e, embaixo, o saldo que existe nas contas (saldos iniciais, renda automática, entradas, gastos, compras no
  cartão) e o que fica de fora (VR, investimentos, pagamentos de fatura). Sem renda cadastrada, ou com uma conta
  filtrada, o cartão mostra o saldo em conta como antes.
- **Finanças em uma olhada** (Início): três etiquetas — Dinheiro, VR, Geral — com uma bolinha e uma palavra (Muito
  bem, Bem, Atenção, Gastando muito, Muito gasto, Crítico), cada uma no seu tom, e uma frase só dizendo onde está o
  problema ("O problema está no VR: já passou R$ 10 do livre do mês"; "R$ 560 no negativo, volta ao zero em 6 dias")
  ou "Tudo certo". Tocar numa etiqueta mostra quanto dá para gastar por dia até o fim do mês.
- **Blocos 4.1**: botão **Dinheiro / VR** (cada um com seus tijolinhos). No dinheiro, a pilastra "Você tem" já
  mostra as parcelas e assinaturas **cortadas** (tijolos listrados) e o que sobra **livre**; ao lado, o consumo,
  com a linha "livre". **Histórico dos blocos**: um par de tijolinhos por mês (você tinha × saiu, com parcelas e assinaturas
  listradas embaixo), todos na mesma régua; no modo Dia, a média por dia de cada mês. Tocar num mês mostra os valores.
- **Investimentos por aportes**: cada aplicação é a soma do que você declarou que investiu (valor e data, com "+ Investi"
  para somar mais). O rendimento sai da porcentagem: renda fixa pelo índice (CDI, Selic, IPCA+ ou prefixado) e renda
  variável por uma % ao ano, enquanto nenhum mês for lançado. O Patrimônio é montado com os aportes rendendo dia a dia.
- **Login e senha (só neste celular)**: na primeira abertura o app oferece três caminhos: **criar uma conta** com
  usuário e senha, **enviar uma fatura** ou **restaurar um backup** (ou entrar sem conta). Cada conta é um painel
  com dados só dela; ao abrir o app (e depois de 5 minutos fora) ele pede usuário e senha. Em Mais → **Conta e senha**:
  criar login para o painel aberto, trocar ou tirar a senha e sair. A senha não é guardada, só um resumo (PBKDF2).
  O backup leva as contas junto. "Esqueci a senha" abre um backup como painel novo sem senha ou apaga a conta.
- **Etapas de segurança de cada conta** (Mais → Conta e senha), pedidas depois da senha ao entrar:
  **biometria e rosto** (Android: digital ou reconhecimento facial do sistema; iPhone: Face ID/Touch ID),
  **verificação em 2 passos** (código de 6 números de um app autenticador, com QR code para cadastrar) e
  **código por e-mail** (enviado pelo serviço EmailJS, cujas chaves cada celular configura uma vez; precisa de
  internet, por isso o APK agora tem a permissão de internet, usada só para esse envio).
- **Mês a mês e média automática**: em cada aplicação você lança o **montante** do mês e **quanto rendeu** (o mês
  passado já vem escolhido; na lista há o botão "+ Novembro: rendeu"). A **média automática** se forma sozinha com
  todos os meses lançados, em R$ por mês e em % sobre o montante, e passa a valer no lugar da taxa.
- **Tijolo verde editável**: nos blocos (Dinheiro e VR), tocar no verde abre o valor livre do mês para você editar
  (no modo Dia, o valor por dia). Deixar vazio volta ao automático. Vale para o disponível, as frases e o histórico.
- **Cartões no Início mostram a fatura atual**: só as compras desde o último pagamento/fechamento (sem isso, desde o dia
  1 do mês) — com a virada do mês a fatura recomeça; marcada como paga aparece "✓ Paga".
- **Fatura paga**: na tela "só esta fatura", o cartão mostra a **fatura aberta** (desde quando, quanto, tijolinhos
  por categoria) e o botão **"✓ Fatura paga"**, que pergunta até quando ela foi (hoje, fim do mês passado, dia do
  fechamento ou uma data) e começa uma nova do zero. Dá para informar o dia de fechamento, desfazer, e ver o
  histórico das faturas pagas (com quanto subiu ou desceu). Nos blocos por Conta, a fatura paga sai e aparece "✓ paga".
- **Fatura × o que você declarou** (fatura anexada): tijolinhos por situação — declarado certo, valor diferente,
  faltou declarar, declarado a mais. Toque num tijolinho para ver os itens, corrigir para o valor do banco,
  lançar os que faltam ou abrir o que sobrou. "Exportar conferência" gera uma planilha CSV.
- **Só isso**: nos blocos do Início dá para agrupar por **Categoria** ou por **Conta** (Fatura Nubank, Santander,
  Inter…); tocar num bloco e em "Ver só isso" abre só aquela fatura/conta/categoria (ou só as parcelas, só as
  assinaturas), com troca de mês, divisão por categoria e a lista dos itens, sem ir para o Extrato. Na ficha de
  uma conta do Início, "Ver só esta conta/fatura" faz o mesmo.
- **Conferir com o banco** (em "Ver só esta fatura/conta"): digite quanto o banco mostra (fatura do mês no
  cartão, saldo na conta) ou anexe a fatura/extrato (PDF, CSV, OFX, Excel). Dois tijolinhos lado a lado — no app
  × no banco — com a diferença destacada; com o arquivo anexado, o app lista o que está no banco e não no app
  (e lança com um toque) e o que está no app e não no banco.
- **Restaurar juntando**: ao restaurar dá para escolher "Juntar com o que já tenho" (só acrescenta o que falta,
  sem apagar nem duplicar) ou "Substituir tudo". Na aba Assinaturas há "Trazer assinaturas de um backup", e as
  encontradas no extrato têm "Acompanhar todas".
- **O que mostrar** (Mais): esconder os blocos, o gráfico "Saldo em conta no tempo" e a aba Patrimônio.
- **Vários lançamentos de uma vez**: botão "Vários" na janela de lançamento. Mesma data e conta para
  todos; cada linha tem nome, valor e categoria (adivinhada pelo nome). Enter pula para o próximo campo.
- **Valor com o teclado do celular**: ao tocar no "+", o teclado numérico do próprio celular já abre no valor
  (ponto ou vírgula viram centavos; Enter pula para o nome). O botão Salvar fica preso embaixo da janela.
- **Escolhas no visual do app**: toda lista de opções (conta, cartão, categoria…) abre no seletor do app, com
  ícones, em vez da janela do Android.
- **Registro manual** com teclado numérico próprio: valor, descrição, categoria e conta. Dia e hora
  são anotados sozinhos.
- **Início**: patrimônio total, cartões de cada conta (toque para filtrar), destaques, e gráficos:
  para onde vai o dinheiro (rosca), gastos por conta (rosca), fixos × variáveis (pizza), quanto você
  guardou (medidor), de onde vem o dinheiro (pizza), entradas × saídas por mês, patrimônio no tempo,
  categorias mês a mês, gasto por dia da semana, onde você mais gasta e gastos fixos/assinaturas.
- **Extrato com seleção**: pressione e segure um lançamento (ou toque em "Selecionar vários") para marcar
  vários. No Android o app fica com o toque longo (o sistema não abre seleção de texto nem cancela o gesto). Na barra de baixo: **Desligar/Ligar** (fica salvo, mas sai de saldos, gráficos e totais),
  **Atualizar** (categoria, conta, data ou inverter entrada/saída de todos de uma vez), **Editar**
  (quando só um está marcado) e **Excluir**. Tocar normalmente continua abrindo a edição.
- **Exportar tudo em um arquivo**: planilha Excel com a aba Resumo, uma aba para cada conta, cartão
  e vale, e uma aba com todos os lançamentos.
- **Sua renda** (atalho "Renda" no Início, ou em Mais): cadastre salário, outras fontes, rendimento
  dos investimentos (valor investido × % ao mês) e VR/VA. Cada fonte escolhe como conta: **todo dia**
  (valor do mês ÷ dias daquele mês, 30 ou 31), **no dia do pagamento** (inteiro, num dia escolhido) ou
  **não contar** (só registrado, ex.: rendimento que fica investido). As entradas aparecem sozinhas no
  Extrato (marcadas "automática") e entram nos gráficos, no patrimônio e na planilha. Se a mesma renda
  também vier num extrato importado, o app avisa e pergunta qual manter, para não contar duas vezes.
- **Nome e itens do lançamento**: ao registrar ou editar um gasto/entrada (também pelo Extrato: tocar, ou
  segurar › Editar) há o campo "Nome (o que foi)" e o botão "Detalhar itens", para colocar cada item com nome e
  valor; o total dos itens vira o valor do lançamento. A busca do Extrato encontra pelo nome do item, e a
  planilha exportada traz os itens.
- **Formas de pagamento**: ao registrar um gasto, o app pergunta "Como você pagou?" (Pix, Débito,
  Crédito, Dinheiro, Vale-refeição, Vale-alimentação, Boleto, TED, Desconto em folha) e, conforme a
  forma, "De qual banco?", "Qual cartão de crédito?" ou "Qual vale?", com "+ Novo" para cadastrar na
  hora. Ele lembra a última forma e o último banco usados. Em Mais › Formas de pagamento você liga só
  as que usa e cria as suas (ex.: "Contracheque"), dizendo se elas perguntam banco, cartão ou vale.
- **Parte do salário para investir**: no cadastro do salário (ou outra renda), a chave "Separar uma parte
  para investir" em % ou em R$. Ex.: ganha 5.000 e investe 3.000 → os 3.000 vão para investimentos e só os
  2.000 livres são divididos pelos dias. Com a chave desligada, conta tudo.
- **Investimentos** (atalho "Investir" no Início, ou em Mais): aplicações de **renda fixa** (CDI, Selic,
  IPCA+ ou prefixado, com o rendimento calculado sozinho pela taxa) e de **renda variável** (lance os
  proventos de cada mês; o app mostra a média e a evolução em gráfico). As taxas (CDI, Selic, IPCA) ficam
  editáveis na própria tela; valores brutos, antes do IR. Opção de somar os investimentos ao patrimônio.
- **Média automática da renda variável**: lance quanto rendeu em cada mês (na aplicação ou pelo botão rápido
  "+ Lançar <mês>" na lista) e o app calcula sozinho a média de todos os meses lançados (out e nov → média dos dois;
  dezembro, janeiro… entram conforme você lança). A média manual só é pedida enquanto não há nenhum mês lançado.
- **Consolidação "Quanto você recebe por mês"**: salário, outras rendas, renda fixa e proventos, cada um
  separado, com o total. Uma chave liga ou desliga "Contar os rendimentos no dia a dia" e uma barrinha
  escolhe quanto contar (0–100%); o que for contado vira um saldo do dia separado ("Rendimentos").
- **Aba Patrimônio** (Investimentos › Patrimônio): o patrimônio investido cresce **todo dia** só com os
  proventos/dividendos: proventos do mês ÷ dias do mês (30, 31, 28…), somados dia a dia. No mês seguinte os
  proventos acompanham o patrimônio (ex.: 500 → 505 → 510…). O aporte do salário não entra aqui. Opção de incluir
  o rendimento da renda fixa. Gráfico dia a dia (até hoje + projeção) e tabela dos próximos 12 meses.
- **Início só com o dinheiro**: o cartão principal é o "Saldo em conta"; os investimentos ficam na aba Patrimônio.
- **Aporte que cresce**: o aporte do mês é a parte do salário + os rendimentos dos investimentos, que voltam a
  ser investidos. Como o valor investido aumenta, os rendimentos e o aporte sobem mês a mês (ex.: 3.000 + 796,
  depois 3.000 + 840, 3.000 + 883…). A aba Investimentos mostra o aporte deste mês, o gráfico dos próximos 12
  meses e quanto você terá investido. Se parte dos rendimentos for para o dia a dia, só o resto é reinvestido.
- **VR/VA nunca se mistura com o dinheiro**: o Início mostra entrou/saiu/sobrou e o patrimônio só do dinheiro,
  com o vale numa linha à parte; na consolidação, dinheiro e vale têm totais separados.
- **Saldo do dia (cada renda separada)**: salário, VR, rendimentos e outras fontes viram saldos
  separados no Início. Todo dia entra a parte de cada um e saem os gastos daquele saldo; o que sobra
  (ou falta) passa para o dia seguinte. Ex.: ganha 70, gasta 50 → sobra 20, e amanhã fica 70 + 20 = 90.
  Gastos na conta/cartão do VR saem do saldo do VR; os demais saem do Salário. Dá para escolher o saldo
  em cada lançamento (ou em vários de uma vez). Tocar num saldo mostra o dia a dia: veio de ontem,
  entrou, saiu e fechou.
- **Aparência** (Mais › Aparência): Padrão, temas prontos (Oceano, Pôr do sol, Lavanda) ou **Sua imagem**.
  Com uma foto, ela vira o fundo do app e as cores de destaque, botões e degradês são tiradas da própria
  imagem; os cartões ficam translúcidos (efeito vidro). Dá para ajustar "Escurecer o fundo" e "Desfoque".
  Cada painel tem a sua aparência, e ela vai junto no backup. Entradas seguem verdes e saídas vermelhas.
- **Painéis**: toque no nome no topo (ex.: "Meu painel ▾") para trocar de painel ou criar um novo do
  zero. Cada painel tem suas próprias contas, lançamentos e gráficos (ex.: um para você, outro para a
  namorada). Dá para renomear e excluir.
- **Backup**: "Salvar backup agora" gera um arquivo com tudo (lançamentos manuais e importados, contas
  e todos os painéis). "Restaurar um backup" volta tudo num celular novo. Com o **backup automático**
  ligado, no APK você escolhe uma pasta uma vez e o próprio Android grava um backup novo nela a cada
  12 horas, mesmo com o app fechado (WorkManager; a página deixa com o Android uma cópia atualizada
  sempre que algo muda). Ficam os 30 automáticos mais recentes; os manuais nunca são apagados. No navegador, ele lembra de salvar a cada 7 dias. Sem backup há mais de 7
  dias, aparece um aviso no Início.
- **Mais**: contas (nome, tipo, saldo inicial), backup, restaurar, CSV simples, apagar tudo.

## Compilar o APK

O projeto Android fica em `android/`. Ele mostra as telas desta pasta num WebView e, a cada
compilação, copia `index.html`, `styles.css`, `app.js`, `parsers.js` e `vendor/` para dentro do APK.
Ou seja: mexeu na versão web, é só compilar de novo.

    cd android && ./gradlew assembleRelease

O APK sai em `android/app/build/outputs/apk/release/app-release.apk`.

## Desempenho

O Início só é recalculado quando algo muda; os gráficos são atualizados no lugar (sem recriar) e os que estão
fora da tela são preparados nos momentos livres do celular. No modo com imagem de fundo, o efeito de vidro dos
cartões não usa desfoque em tempo real (o mais pesado para rolar). Medido com o processador 6× mais lento:
abrir o Início caiu de ~600 ms para ~55 ms, e os engasgos ao rolar caíram de ~30 para ~4 a cada 100 quadros.

## Rodar no navegador (para testar)

São só arquivos estáticos. Abra com qualquer servidor:

    cd financas-martins && python3 -m http.server 8000

e acesse http://localhost:8000. No GitHub Pages, fica em `/financas-martins/`.

## Arquivos

- `index.html`, `styles.css`: telas e visual (celular: abas embaixo; computador: menu na lateral; tema claro e escuro)
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: instalação na tela inicial e abertura sem internet
- `app.js`: dados, painel, registro manual, importação e ajustes
- `parsers.js`: leitura dos extratos (OFX, CSV/TXT, Excel via SheetJS, PDF via pdf.js)
- `vendor/`: Chart.js, pdf.js e SheetJS embutidos (funciona sem internet)
- `cloud-config.js`: configuração do Firebase (vazia = só contas deste celular)
- `vendor/firebase.min.js`: login e banco de dados na nuvem (só carrega quando a nuvem está ligada)
- `GUIA-NUVEM.md`: como criar o projeto no Firebase
- `android/`: projeto do APK (Kotlin + WebView, login Google nativo, leitura de notificações de compra)
