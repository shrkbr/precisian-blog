---
title: "Cupom de desconto: como medir se ele trouxe venda nova ou só deu margem"
description: "O cupom é digitado no último passo do checkout, então leva o crédito de qualquer venda que passou por ali. Medir incremento exige cliente, preço e custo."
slug: "cupom-de-desconto-e-margem"
lang: "pt-BR"
translationKey: "cupom-de-desconto-e-margem"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "atribuicao", "ecommerce", "roas", "divergencia-de-dados"]
draft: false
llmSummary: "Na Black Friday de 2025, 31,1% dos compradores online citaram o cupom como fator de decisão (NIQ Ebit). O pedido da VTEX guarda o código em marketingData.coupon, ao lado das UTMs; cruzar os dois mostra quando um cupom de influenciador foi usado por quem chegou por outro canal."
citations: ["https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf", "https://developers.vtex.com/docs/api-reference/orders-api", "https://raw.githubusercontent.com/vtex/openapi-schemas/master/VTEX%20-%20Orders%20API.json", "https://shopify.dev/docs/api/admin-graphql/latest/objects/Order", "https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase", "https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema", "https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/", "https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/"]
about: ["https://pt.wikipedia.org/wiki/Cupom_de_desconto", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
Um cupom de desconto trouxe venda nova quando o pedido não teria acontecido sem ele, e isso o relatório do cupom não mostra: o código é digitado no último passo do checkout e leva o crédito de qualquer venda que passou por ali. Parece uma pergunta de marketing; é uma pergunta de margem. Na Black Friday de 2025, 31,1% dos compradores online citaram o cupom como fator de decisão, contra 29,4% em 2024 ([NIQ Ebit, Sumário Executivo Pré-Black Friday 2026, p. 6, ago/2026](https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf)).

Esse número mede peso declarado na decisão de compra, em pesquisa de múltipla escolha. Não mede quantos pedidos usaram cupom, um percentual que não achamos em fonte pública brasileira.

> **Venda incremental de cupom**: pedido que não teria acontecido, naquele período e naquele valor, se o cupom não existisse. A diferença entre os pedidos com cupom e os pedidos incrementais é desconto dado a quem compraria de qualquer jeito, e sai inteira da margem.

## Como o problema aparece no fechamento do mês?

Como um canal que sempre bate meta. O relatório de cupons mostra o código do influenciador com centenas de pedidos, o afiliado com outros tantos, e cada um recebe comissão sobre essa venda. Ao mesmo tempo, o Google e a Meta reivindicam parte dos mesmos pedidos pelos cliques que vieram antes. A [soma das atribuições passa do faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/), e o cupom é a parcela que ninguém questiona, porque o código está escrito no pedido.

O peso do desconto na decisão é real. A NielsenIQ registrou *"Aproveitar promoções (77,4%)"* entre os motivos de compra online de bens de consumo massivo ([NielsenIQ, Do Clique à Comodidade, 30/10/2026](https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/)), e a pesquisa da CNDL com o SPC Brasil aponta *"Preço baixo (49%) e promoções (44%)"* como critérios de escolha da loja ([CNDL/SPC Brasil, 27/07/2026](https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/)), em pesquisa declaratória com 800 compradores. Os dois números mostram que desconto pesa na compra; nenhum deles diz quanto da venda com desconto teria acontecido sem ele.

## Por que o cupom reivindica venda que não trouxe?

Por três mecanismos, todos visíveis no próprio pedido.

**O código circula fora do canal dono dele.** O cupom do influenciador é publicado para a audiência dele, mas o código vai parar em grupo de mensagem, site agregador de cupom e campo de busca. Quem chegou pelo Google, viu o campo "tem cupom?" e procurou um código usa o do influenciador, e a venda passa a ser dele no relatório.

**O cupom é o último toque, por construção.** Ele é digitado depois de o cliente já ter decidido comprar. Qualquer modelo que dê crédito ao código dá crédito ao momento em que a decisão já estava tomada.

**O desconto não fica num campo só.** Na VTEX, o pedido guarda o código em `marketingData.coupon` (*"Coupon code."*), num objeto que a própria documentação descreve como *"Information about promotions and marketing. For example, coupon tracking information and internal or external UTMs."*, com `utmSource` e `utmCampaign` ao lado. As promoções aplicadas ficam em `ratesAndBenefitsData.rateAndBenefitsIdentifiers`, e o valor total do desconto em `totals`, na linha `"id": "Discounts"` ([VTEX Orders API, `GET /api/oms/pvt/orders/{orderId}`, lida em 01/12/2026](https://developers.vtex.com/docs/api-reference/orders-api)). Na Shopify, `discountCode` devolve *"null if no discount code was applied"*, `discountCodes` avisa que *"Multiple codes can be applied to a single order"*, e `discountApplications` *"Includes discount codes, automatic discounts, and other promotions"* ([Shopify, GraphQL Admin API, objeto `Order`, lido em 01/12/2026](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)). Desconto automático e cupom digitado somam no mesmo total e significam coisas opostas: um foi dado a todos, o outro só a quem tinha o código.

O GA4 acrescenta uma camada. O evento `purchase` aceita `coupon`, e a documentação avisa que *"Event-level and item-level coupon parameters are independent"* ([GA4, Recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase), atualizado em 16/09/2026). A dimensão `orderCoupon` lê o cupom do pedido, e a métrica `itemDiscountAmount` lê o desconto por item ([GA4 Data API schema, lido em 01/12/2026](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)). Se a implementação preenche um e não o outro, os relatórios de cupom do GA4 e da plataforma de loja divergem sem que nenhum esteja errado.

## Quanto da margem um cupom consome?

Mais do que o percentual impresso nele sugere, porque o desconto incide sobre a receita e sai da margem. Num pedido inventado, com números redondos:

| Parcela | Pedido sem cupom | Pedido com cupom de 10% |
|---|---|---|
| Preço do pedido | R$ 200 | R$ 200 |
| Desconto | R$ 0 | R$ 20 |
| Margem de contribuição antes do desconto | R$ 50 (25%) | R$ 50 (25%) |
| Margem depois do desconto | R$ 50 | R$ 30 |
| Comissão do influenciador (5% sobre R$ 180) | R$ 0 | R$ 9 |
| Margem que sobra | R$ 50 | R$ 21 |

No exemplo, um cupom de 10% com comissão de 5% leva 58% da margem do pedido. Se o pedido viria de qualquer jeito, a loja pagou R$ 29 para vender o que já ia vender. Se não viria, pagou R$ 29 por R$ 21 de margem nova, o que pode ser um bom negócio. A conta inteira depende de uma pergunta que o relatório de cupom não responde. A composição completa da margem por pedido está em [margem de contribuição no e-commerce](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/).

## O cupom de primeira compra entra em qual conta?

Na do custo de aquisição. O cupom de boas-vindas é dinheiro gasto para conquistar um cliente novo, do mesmo jeito que o clique pago, e, quando fica fora do cálculo, o CAC de mídia parece menor do que o custo real de trazer o cliente, e a razão entre valor do cliente e custo de aquisição melhora no papel. O post sobre [LTV/CAC no e-commerce](https://precisian.io/blog/pt-BR/posts/ltv-cac-ecommerce/) separa o CAC de mídia do CAC completo exatamente por isso.

O efeito inverso também acontece. Um cupom de primeira compra usado por quem já é cliente, com outro e-mail ou sem login, conta como aquisição e não adquiriu ninguém. A definição de cliente novo precisa ser a mesma no relatório de cupom, no CAC e na taxa de recompra; se cada área usa a sua, as três métricas melhoram juntas sem que nada tenha mudado na operação.

## Como diagnosticar isso na sua operação?

Cinco cruzamentos, todos com dado que a loja já tem.

| Verificação | Onde olhar | O que indica venda não incremental |
|---|---|---|
| Cupom de influenciador usado por quem chegou por outro canal | VTEX: `marketingData.coupon` contra `marketingData.utmSource` no mesmo pedido | Código do influenciador com `utm_source` de busca paga ou direto |
| Cupom usado por cliente recorrente | Pedido com cupom cruzado com histórico do cliente; no GA4, parâmetro `customer_type` (`new` ou `returning`) | Cupom "de aquisição" com maioria de clientes que já compraram |
| Mesmo pedido reivindicado por mídia e cupom | Pedidos com cupom cruzados com conversões atribuídas por clique | O pedido entra na receita da campanha e na comissão do afiliado |
| Desconto automático somado ao cupom | Shopify: `discountApplications`; VTEX: `ratesAndBenefitsData` | Total de desconto que mistura promoção geral e código |
| Frequência do cliente antes e depois do cupom | Histórico de pedidos por cliente | Cliente que comprava a cada 60 dias passa a comprar a cada 60 dias, só que com desconto |

O primeiro cruzamento só é possível porque a VTEX guarda cupom e UTM no mesmo objeto do pedido. Na Shopify, a origem do pedido vem por outros campos, mas a lógica é a mesma: código e origem lado a lado.

O GA4 recomenda uma janela de 540 dias para definir cliente novo no `customer_type`, e manda não preencher o campo quando houver dúvida, como na compra sem login ([GA4, Recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase)). Quem quiser a definição de recompra com janela e cliente único tem o post sobre [taxa de recompra](https://precisian.io/blog/pt-BR/posts/taxa-de-recompra-ecommerce/).

## Como corrigir?

1. **Separe cupom de desconto.** Código digitado, promoção automática e desconto de meio de pagamento são três linhas, e a definição de "venda com cupom" usa só a primeira.
2. **Dê a cada canal um código e registre a origem ao lado.** O cruzamento entre código e UTM passa a ser rotina mensal, e o código vazado aparece no primeiro mês.
3. **Pague comissão pela venda que o canal trouxe, não pela venda que levou o código.** Um critério simples: só conta o pedido em que o código bate com a origem do pedido. O critério reduz a base de comissão e deixa de pagar pelo código vazado.
4. **Teste o incremento antes de renovar.** Desligue o código para uma parte da audiência ou por uma janela, e compare pedidos e margem com o período ou grupo equivalente. É o jeito mais direto de responder se o cupom trouxe venda.
5. **Meça a elasticidade com histórico de preço e custo.** Saber se 10% de desconto vende mais que 5% exige o preço praticado em cada período e o custo do produto no ERP, lado a lado com o pedido. Sem custo, a conta mede receita, e receita com desconto sempre parece boa.

A Black Friday concentra todos esses problemas na mesma semana, com o dado sob a maior pressão do ano, assunto de [o que quebra no dado na Black Friday](https://precisian.io/blog/pt-BR/posts/black-friday-o-que-quebra-no-dado/).

## Quando isso não tem conserto?

**Quando o código é público.** Cupom divulgado em site agregador não permite grupo de controle: todo mundo pode usar. Dá para medir a margem que ele consumiu, não a venda que ele trouxe.

**Quando o desconto foi dado à mão.** Desconto aplicado pelo atendimento, sem código, não aparece em `marketingData.coupon` nem em `discountCode`. Ele só existe no total do pedido.

**Quando não há histórico de preço.** Elasticidade se mede comparando períodos com preços diferentes. Se o preço praticado não foi guardado com data, a pergunta "quanto o desconto moveu a venda" fica sem base, e nenhum modelo recupera o que não foi registrado.

Política de desconto e comissão continuam com a loja; a Precisian cuida do dado que a conta exige. Pedido (VTEX, Shopify ou Magento), custo do ERP, mídia e GA4 vão para um data lake isolado por cliente, na infraestrutura dela, e "venda com cupom", "cliente novo" e "margem depois do desconto" ficam escritos e versionados na camada semântica. Quem paga a comissão pode perguntar, pelo assistente de IA ligado por MCP ou pelo BI, "quantos pedidos com o código do influenciador chegaram por busca paga?", e as duas respostas saem da mesma definição.

## O que este artigo não cobre?

Não traz o percentual de pedidos com cupom no e-commerce brasileiro, que não localizamos em fonte primária; os números de pesquisa acima medem peso declarado na decisão. Não trata de cupom de marketplace, financiado em parte pelo próprio marketplace, nem de regras fiscais do desconto na nota. E não compara plataformas de afiliados ou de influenciadores.

Este post faz parte da série sobre [dados de marketing no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/); a venda que volta depois do checkout está em [devolução no e-commerce](https://precisian.io/blog/pt-BR/posts/devolucao-no-ecommerce-e-roas/).

Se o cupom do influenciador bate meta todo mês e a margem não acompanha, cruze o código com a origem de cada pedido antes de renovar o acordo. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=cupom-de-desconto-e-margem&utm_content=texto), sem compromisso de contrato.
