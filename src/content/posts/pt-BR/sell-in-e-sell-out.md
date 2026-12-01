---
title: "Sell-in e sell-out: a diferença, e por que a indústria mede a mídia pelo número errado"
description: "Sell-in é o que a indústria fatura ao canal; sell-out é o que o canal vende ao cliente final. Mídia medida pelo sell-in mede estoque, não demanda."
slug: "sell-in-e-sell-out"
lang: "pt-BR"
translationKey: "sell-in-e-sell-out"
publishedAt: 2026-12-01
tags: ["segmento-industria", "erp", "divergencia-de-dados", "camada-semantica"]
draft: false
llmSummary: "Sell-in é a venda da indústria ao canal e sell-out a venda do canal ao cliente final; a diferença é estoque no canal: SO = (SI + E inicial) - E final (Bessani e Bajay, Quaestum, 2022). Mídia avaliada pelo sell-in mede a compra do distribuidor, não a demanda."
citations: ["https://doi.org/10.22167/2675-441X-2022623", "https://ipecege.emnuvens.com.br/quaestum/article/download/619/326/3326", "https://static.portaldaindustria.com.br/media/filer_public/24/fe/24fe3e47-dc12-4b0b-8a4b-142559def6ee/sondagemindustrial_outubro2026.pdf", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/fe6f3eda2f914d81b512493fd79e9769.html", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/00d244581efca007e10000000a441470.html"]
about: ["https://en.wikipedia.org/wiki/Sell-through", "https://pt.wikipedia.org/wiki/Distribui%C3%A7%C3%A3o_(marketing)", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
Sell-in é o que a indústria fatura para o distribuidor, o atacado ou o varejo; sell-out é o que esse canal vende ao cliente final. A diferença entre os dois, num período, é a variação do estoque no canal, e um artigo publicado na revista *Quaestum* escreve a conta como `SO = (SI + E inicial) - E final` ([Bessani e Bajay, 2022](https://doi.org/10.22167/2675-441X-2022623)). Por isso o pedido do distribuidor responde à política comercial e ao estoque, e a mídia avaliada por ele parece funcionar quando o canal compra, não quando o consumidor compra.

> **Sell-in** é a venda da indústria para o canal (distribuidor, atacadista, varejista), registrada no faturamento da própria indústria. **Sell-out** é a venda do canal para quem consome ou usa o produto, registrada no sistema de quem revende. A indústria controla o primeiro e recebe o segundo de terceiros, com atraso e no formato deles.

## Qual é a diferença entre sell-in e sell-out, na prática?

São dois registros de venda do mesmo produto, em pontos diferentes da cadeia, e cada um mora num sistema diferente.

O sell-in é o documento de faturamento da indústria. No SAP S/4HANA Cloud, por exemplo, ele sai pelo serviço `API_BILLING_DOCUMENT_SRV`, que *"enables external systems and other consumers to read billing document data"*, com entidades de cabeçalho, item, parceiro e elemento de preço ([SAP Help Portal, versão 2608, lida em 01/12/2026](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/fe6f3eda2f914d81b512493fd79e9769.html)). É um dado que a indústria tem completo, no dia, com cliente e elementos de preço.

O sell-out é a venda do distribuidor ao varejo, ou do varejo ao consumidor. Ele mora no ERP do distribuidor ou no PDV da loja, e chega à indústria por arquivo, EDI ou portal, quando chega. Como esse dado viaja e por que ele não casa com o cadastro da fábrica é o assunto de [dados de sell-out](https://precisian.io/blog/pt-BR/posts/dados-de-sell-out/).

O artigo da *Quaestum*, que estudou 17 produtos e 10 regionais de uma indústria de defensivos agrícolas ao longo de 30 meses, define os termos de forma operacional: *"SO é o sell-out do período, ou seja, as vendas que os distribuidores fizeram ao cliente final; SI é o sell-in do período, ou seja, as vendas que a indústria de defensivos fez para os distribuidores"* ([Bessani e Bajay, *Quaestum*, 2022](https://ipecege.emnuvens.com.br/quaestum/article/download/619/326/3326)). A fórmula tem uma consequência prática: com o sell-in e o estoque inicial e final do canal, dá para estimar o sell-out mesmo quando o distribuidor não o envia.

| Critério | Sell-in | Sell-out | Estoque no canal |
|---|---|---|---|
| Quem registra | A indústria, no faturamento | O distribuidor ou o varejo, na venda dele | O distribuidor ou o varejo, no inventário |
| Onde mora | ERP da indústria | ERP do distribuidor, PDV da loja | Sistema de quem revende |
| Quando a indústria vê | No mesmo dia | Dias ou semanas depois, se o canal enviar | Quando o canal informa |
| O que move o número | Meta, desconto, bonificação, prazo, fim de trimestre | Preço na gôndola, ruptura, demanda, mídia | A diferença entre os dois |
| Leitura de mídia | Mistura demanda com compra do canal | Mais perto da demanda | Mostra se a venda foi empurrada |

## Por que a mídia avaliada pelo sell-in parece funcionar?

Porque, quando campanha e negociação de volume coincidem, o faturamento sobe pelos dois motivos ao mesmo tempo. A indústria anuncia para o consumidor e, no mesmo mês, o comercial negocia volume com o distribuidor para abastecer a gôndola. O faturamento sobe, a campanha leva o crédito, e no mês seguinte o pedido cai porque o canal está cheio.

Um exemplo com números redondos, sintético, só para mostrar a mecânica. Antes da campanha, a indústria fatura por mês o mesmo número de caixas que o canal vende, e o canal começa o mês 1 com um estoque de pouco menos de um mês de venda.

| Mês (exemplo sintético) | Sell-in | Sell-out | Estoque no canal no fim do mês |
|---|---|---|---|
| Antes (média) | 500 | 500 | 400 |
| Mês 1, campanha + negociação de volume | 1.000 | 600 | 800 |
| Mês 2 | 300 | 650 | 450 |
| Mês 3 | 500 | 520 | 430 |

O estoque da última coluna é a conta da [*Quaestum*](https://doi.org/10.22167/2675-441X-2022623) rearranjada. Pelo sell-in, a campanha dobrou a venda no mês 1 e derrubou o mês 2 a 60% da média. Pelo sell-out, ela trouxe uma alta moderada que durou dois meses, com o pico no mês 2, justamente o mês em que o faturamento despencou.

Quem decide verba pelo faturamento corta a campanha no mês em que ela mais vendeu ao consumidor. A conta do faturamento está certa. Ela registrou a negociação de volume, que é o que o sell-in mede.

## O que o pedido do distribuidor mede, se não mede demanda?

Mede a decisão de compra do distribuidor, que depende do estoque dele, do prazo, do desconto e da meta que a indústria precisa bater. O mesmo artigo afirma que *"somente utilizar o histórico de faturamento"* para planejar *"pode mascarar a real demanda"*, e descreve o custo de forçar o canal: *"uma rede de distribuição estocada acima do giro médio, e ainda pressionada a realizar novas compras (sell-in)"* acaba em desconto e perda de rentabilidade na cadeia ([Bessani e Bajay, 2022](https://ipecege.emnuvens.com.br/quaestum/article/download/619/326/3326)).

O desencontro entre produção e demanda aparece hoje nos dados públicos do lado da fábrica. Na Sondagem Industrial da CNI, o índice que compara o estoque das empresas industriais no fim do mês com o estoque planejado chegou a 50,9 pontos em outubro de 2026, a sexta alta seguida; acima de 50, o estoque está acima do planejado, e a CNI afirma que o acúmulo indesejado *"se tornou o maior desde outubro de 2023"* ([CNI, Sondagem Industrial, outubro de 2026](https://static.portaldaindustria.com.br/media/filer_public/24/fe/24fe3e47-dc12-4b0b-8a4b-142559def6ee/sondagemindustrial_outubro2026.pdf), amostra de 1.344 empresas, publicada em 24/11/2026). Na mesma pesquisa, o índice de expectativa de demanda para os próximos seis meses caiu para 47,3 pontos em novembro, abaixo de 50 pela primeira vez desde junho de 2020.

O índice da CNI mede o estoque da própria indústria, não o do distribuidor. Ele não prova que o canal está cheio. Mostra que, no agregado, o estoque da fábrica ficou acima do que as empresas planejaram, e que o empresário espera demanda menor. É o cenário em que a tentação de empurrar volume para o canal no fim do trimestre é maior, e em que o sell-in mais se afasta do sell-out.

## O que sell-in e sell-out não são?

**Sell-in não é pedido.** O pedido de venda e o documento de faturamento são objetos diferentes no ERP. No SAP, o pedido sai por outro serviço, o `API_SALES_ORDER_SRV`, com as entidades `A_SalesOrder` e `A_SalesOrderItem` ([SAP Help Portal, lida em 01/12/2026](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/00d244581efca007e10000000a441470.html)). Pedido cortado por crédito ou por falta de produto nunca vira faturamento.

**Sell-out não é demanda.** É a demanda que encontrou produto na prateleira. Venda perdida por ruptura não aparece em lugar nenhum, e uma região com sell-out baixo pode estar sem produto, não sem comprador.

**Sell-out não é participação de mercado.** Ele diz quanto o canal vendeu do seu produto, não quanto vendeu do concorrente. Participação exige um painel de mercado, que é outra fonte.

**Nenhum dos dois é receita reconhecida.** A receita do financeiro segue a norma contábil, com devolução, bonificação e desconto financeiro tratados à parte, o mesmo descompasso de [marketing e financeiro sem a mesma receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/).

## Quando a diferença passa a importar na sua operação?

Quando três coisas acontecem juntas: a indústria vende quase tudo por canal, investe em mídia para o consumidor final e concentra negociação de volume em fim de mês ou de trimestre. Nesse desenho, qualquer leitura de campanha pelo faturamento mistura o efeito da mídia com o efeito da política comercial, e não há como separar os dois só com o dado do ERP.

A diferença também importa quando a indústria abre um canal próprio. A loja online da marca gera um terceiro número, venda direta ao consumidor, que precisa ser lido junto com o sell-out para não parecer que a loja cresce às custas do distribuidor, como mostro em [indústria D2C](https://precisian.io/blog/pt-BR/posts/industria-d2c-dados/).

## Que pergunta passa a ter resposta quando os dois números ficam na mesma linha?

Perguntas de região, de linha e de distribuidor, que hoje viram discussão de opinião entre comercial e marketing:

- Qual região tem sell-out caindo com sell-in estável, ou seja, estoque sendo empurrado para o canal?
- Qual linha de produto respondeu à campanha no sell-out, e não só no faturamento do mês?
- Qual distribuidor compra bem e gira mal?
- Quanto do pico de faturamento do trimestre voltou como desconto no trimestre seguinte?

Nenhuma delas se responde com uma fonte só. O sell-in está no ERP; o sell-out, nos arquivos dos distribuidores; a mídia, nas plataformas; e o cadastro de produto e de cliente de cada um usa códigos diferentes. Essas perguntas, com as fontes que cada uma exige, estão em [IA na indústria](https://precisian.io/blog/pt-BR/posts/ia-na-industria-perguntas-comerciais/); a ação de ponto de venda medida pelo sell-out está em [trade marketing](https://precisian.io/blog/pt-BR/posts/trade-marketing-dados/).

Antes de qualquer cruzamento, a definição precisa estar escrita: o que conta como sell-out (com ou sem devolução, com ou sem bonificação), em que unidade (caixa, unidade, quilo), em que calendário (semana do varejista ou mês da indústria) e com que regra de de-para de produto. Se cada área decide isso sozinha, cada planilha dá um número, e todas estão certas pelas próprias regras.

**Onde a Precisian entra.** A Precisian coleta o SAP e as plataformas de mídia para um lake isolado por cliente, na infraestrutura da Precisian; o arquivo de sell-out do distribuidor entra no mesmo lake como conexão adicional. A camada semântica guarda a definição de sell-in, sell-out e estoque no canal, versionada, e a IA, o BI ou a automação do próprio cliente consulta essa definição por MCP, API ou BI direto. Quem lê a campanha é o cliente; a Precisian entrega o dado pronto para ser perguntado, sem painel nem relatório. Os outros problemas de dado do fabricante estão reunidos em [dados na indústria](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-industria/).

## O que este artigo não cobre?

Não traz um benchmark de razão entre sell-out e sell-in por setor: não encontramos número público confiável sobre isso no Brasil, e a relação depende do giro de cada categoria. O artigo da *Quaestum* relata um ganho de vendas para a empresa estudada, mas é um caso único de terceiro, e não o generalizo. Não cobre como prever demanda com sinais anteriores ao sell-out, que está em [previsão de demanda](https://precisian.io/blog/pt-BR/posts/previsao-de-demanda-e-midia/), nem como o arquivo do distribuidor chega e é tratado.

Se a sua campanha é julgada pelo faturamento do mês e o faturamento depende do que o distribuidor decidiu comprar, o primeiro passo é pôr sell-in, sell-out e estoque no canal na mesma linha, por região e por mês. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=sell-in-e-sell-out&utm_content=texto), sem compromisso de contrato.
