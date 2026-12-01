---
title: "Frete no e-commerce: o custo que some da margem quando a mídia otimiza receita"
description: "Se a tag envia o total do pedido, o ROAS soma o frete cobrado como receita, e nunca vê o frete grátis que a loja paga. O melhor ROAS pode ser a pior margem."
slug: "frete-na-margem-do-ecommerce"
lang: "pt-BR"
translationKey: "frete-na-margem-do-ecommerce"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "ecommerce", "roas", "divergencia-de-dados", "camada-semantica"]
draft: false
llmSummary: "O ROAS trata o frete de dois jeitos errados: conta o frete cobrado como receita quando a tag envia o total do pedido, e ignora o frete grátis que a loja paga. O GA4 manda excluir o frete do value do purchase (Google, set/2026); 30% dos pedidos das lojas Nuvemshop saíram com frete grátis em out/2026."
citations: ["https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase", "https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema", "https://developers.vtex.com/docs/api-reference/orders-api", "https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/", "https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf", "https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/", "https://www.nuvemshop.com.br/radar-ecommerce-d2c/2026/outubro", "https://www.nuvemshop.com.br/radar-ecommerce-d2c/2026/setembro", "https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf", "https://confi.com.vc/neotrust"]
about: ["https://pt.wikipedia.org/wiki/Margem_de_contribui%C3%A7%C3%A3o", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
O frete some da margem do e-commerce por dois caminhos que o ROAS não enxerga: o frete cobrado entra como receita quando a tag envia o total do pedido, e o frete grátis que a loja paga à transportadora não entra em lugar nenhum. Em outubro de 2026, 30% dos pedidos das lojas Nuvemshop saíram com frete grátis ([Radar D2C](https://www.nuvemshop.com.br/radar-ecommerce-d2c/2026/outubro)). Por isso o pedido mais "rentável" na plataforma de mídia pode ser o de pior margem. Parece problema de logística; é de definição de receita.

> **Subsídio de frete**: a diferença entre o que a loja paga para entregar um pedido e o que cobrou do cliente por essa entrega. É zero quando o cliente paga o frete inteiro, igual ao custo da entrega quando o frete é grátis, e muda por pedido conforme o peso, a região e a transportadora.

## Qual é o sintoma?

A campanha com melhor ROAS é a que mais vende para longe, e o financeiro diz que a margem dessa região é a pior. A promoção de frete grátis "pagou a mídia" no relatório da plataforma e fechou o mês com menos dinheiro do que a semana sem promoção. E quando alguém pergunta quanto a loja gastou com frete subsidiado no trimestre, a resposta vem da fatura da transportadora, num total, sem ligação com pedido, campanha ou região.

Na pesquisa da NIQ sobre bens de consumo de giro online, o frete grátis responde por 23% das razões para escolher o e-commerce, dentro dos "68% das razões" ligadas a reduzir o custo final da compra ([NielsenIQ](https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/), 30/10/2026). Na Black Friday de 2025, foi fator de decisão para 44,3% dos compradores da loja online, contra 40,2% em 2024 ([NIQ, Sumário Executivo Pré-Black Friday 2026](https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf), p. 6). E a pesquisa CNDL/SPC Brasil aponta o frete grátis como "o principal critério de escolha de uma loja virtual, citado por 60% dos entrevistados" ([CNDL](https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/), 27/07/2026).

## Quanto pedido sai com frete grátis?

Não há número de mercado. A medida mais próxima é a da Nuvemshop sobre as próprias lojas, já citada na abertura: 30% dos pedidos das mais de 96 mil lojas ativas da Nuvemshop saíram com frete grátis em outubro de 2026 ([Radar do E-commerce D2C](https://www.nuvemshop.com.br/radar-ecommerce-d2c/2026/outubro)). A adoção depende do porte: "chega a 94% entre as lojas acima de R$ 100 mil por mês, contra 59% das menores" ([Radar de setembro](https://www.nuvemshop.com.br/radar-ecommerce-d2c/2026/setembro)).

A mesma fonte registra que as lojas com frete grátis faturaram, em média, 5,74 vezes mais, e faz a ressalva certa: "A relação não é só de causa e efeito, porque lojas maiores têm mais margem para absorver o frete." Do outro lado, o relatório NuvemCommerce 2026 cita uma pesquisa de consumidor de terceiro, a E-Consumidor, em que 57% apontam "frete muito caro" como motivo de desistência ([Nuvemshop](https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf), p. 26); a metodologia dessa pesquisa não está publicada no relatório. O frete grátis vende, e a loja paga por ele numa fatura que a conta de mídia não lê.

## Por que o ROAS erra o frete nos dois sentidos?

Porque o valor de conversão que a plataforma de mídia recebe é o que a implementação manda, e ele não carrega o custo da entrega.

**Primeiro erro: o frete cobrado vira receita.** A referência de eventos do GA4 é explícita sobre o `value` do `purchase`: "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax." O frete vai em outro parâmetro, `shipping`, "Shipping cost associated with a transaction" ([Google](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase)). A plataforma de loja guarda o total com frete: na VTEX, o array `totals` do pedido traz uma linha `"id": "Shipping"`, ao lado de `"id": "Discounts"`, e o valor do pedido soma as duas ([VTEX, Orders API](https://developers.vtex.com/docs/api-reference/orders-api)). Se a tag de conversão do Google Ads ou da Meta lê o total do pedido, cada real de frete cobrado entra no ROAS como se fosse receita da loja, quando ele é repasse à transportadora.

**Segundo erro: o frete grátis não aparece.** No pedido com frete grátis, o frete cobrado é zero, o valor de conversão é só o produto, e o custo da entrega aparece depois, em outra fatura, a da transportadora. A plataforma de mídia nunca recebe esse número.

O efeito combinado aparece quando a campanha otimiza por valor. Um lance por ROAS-alvo persegue os pedidos de maior valor de conversão. Se o valor inclui frete cobrado, ele favorece os pedidos de frete mais caro, como os de região mais distante ou de produto mais pesado. Se a loja oferece frete grátis acima de um valor, ele favorece os pedidos logo acima do limite, que são exatamente os que a loja subsidia. Nos dois casos, a otimização favorece os pedidos em que o frete come mais margem.

A diferença entre a receita do GA4, sem frete, e a da plataforma, com frete, é tratada em [VTEX e GA4 não batem](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/). Nenhuma das duas receitas desconta o frete que a loja pagou.

## Como fica a conta num exemplo?

Três pedidos inventados, com o mesmo produto, a mesma mídia e o mesmo custo de mercadoria; muda o destino e a política de frete:

| Exemplo sintético | Pedido 1: capital, frete cobrado | Pedido 2: interior distante, frete cobrado | Pedido 3: capital, frete grátis |
|---|---|---|---|
| Produto | R$ 200 | R$ 200 | R$ 200 |
| Frete cobrado do cliente | R$ 20 | R$ 60 | R$ 0 |
| Valor de conversão enviado (total do pedido) | R$ 220 | R$ 260 | R$ 200 |
| Mídia atribuída | R$ 40 | R$ 40 | R$ 40 |
| **ROAS na plataforma** | **5,5** | **6,5** | **5,0** |
| Frete pago à transportadora | R$ 20 | R$ 85 | R$ 20 |
| CMV, imposto e taxa de pagamento | R$ 120 | R$ 120 | R$ 120 |
| **Margem depois da mídia** | **R$ 40** | **R$ 15** | **R$ 20** |

Os valores são inventados para a conta; a estrutura da margem segue a [margem de contribuição por pedido](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/).

O pedido com o melhor ROAS, o do interior, deixa a pior margem dos três: o frete cobrado inflou o valor de conversão em R$ 60, e o frete pago passou do cobrado em R$ 25. O de frete grátis tem o pior ROAS e ainda deixa mais margem que o do interior. Um lance por ROAS-alvo, olhando só a coluna de ROAS, compraria mais pedidos como o segundo.

## Como diagnosticar isso na sua operação?

Quatro verificações, uma por sistema:

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| O valor de conversão inclui frete? | Valor de conversão de alguns pedidos no Google Ads e na Meta contra o subtotal de produtos do mesmo pedido | Valor igual ao total do pedido: o frete cobrado está no ROAS |
| O GA4 separa o frete? | Métrica `shippingAmount`, "Populated by the `shipping` event parameter" ([GA4 Data API](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)) | `shippingAmount` zerado: o frete não está sendo enviado à parte, ou está dentro do `value` |
| Quanto se cobrou de frete por pedido | `totals` com `"id": "Shipping"` no pedido da VTEX, ou o campo equivalente da sua plataforma | Pedidos com frete zero: são os subsidiados |
| Quanto se pagou de frete por pedido | Fatura ou relatório da transportadora, por número de pedido ou de nota | Fatura só em total mensal: o subsídio por pedido é rateio, não medida |

Com as duas últimas linhas, a conta do subsídio é uma subtração por pedido: frete pago menos frete cobrado. Agrupe por estado de destino, por faixa de valor do pedido e por campanha de origem. A conta mostra as regiões e as faixas de valor em que a mídia paga para vender com margem perto de zero.

O ticket menor agrava o efeito. No primeiro semestre de 2026, a Neotrust mediu 34,8% mais pedidos com ticket 13,3% menor ([Neotrust](https://confi.com.vc/neotrust)), o que faz o custo de entrega pesar mais sobre cada real vendido. O detalhe desses números está em [e-commerce no Brasil em números](https://precisian.io/blog/pt-BR/posts/ecommerce-no-brasil-numeros/), e o efeito do frete no próprio ticket médio, em [ticket médio](https://precisian.io/blog/pt-BR/posts/ticket-medio-ecommerce/).

## Como corrigir?

1. **Tire o frete do valor de conversão.** Mande para o Google Ads e para a Meta o mesmo que o GA4 recomenda: produto, líquido de desconto, sem frete e sem imposto. O ROAS cai no relatório e passa a medir o que a loja vendeu.
2. **Ligue a fatura da transportadora ao pedido.** Sem o número do pedido ou da nota na linha da fatura, o subsídio continua sendo um total mensal. É a correção de maior efeito e a que mais depende de fornecedor.
3. **Escreva a definição de receita para mídia.** "Receita para ROAS" e "receita para margem" podem ser números diferentes, desde que cada um esteja escrito e todo mundo saiba qual está usando. O desenho das duas receitas, a do marketing e a do financeiro, está em [marketing e financeiro nunca fecham o mesmo número de receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/).
4. **Leia a margem por região e por faixa de valor antes de mudar a política de frete.** O limite de frete grátis é uma decisão de preço; a margem por faixa diz onde ele está custando mais do que vende.

## Quando o frete não tem conserto na conta de mídia?

**Fatura sem pedido.** Se a transportadora cobra por volume mensal ou por contrato fixo, o frete por pedido é rateio, e qualquer margem por campanha herda a regra de rateio.

**Marketplace.** No pedido vendido em marketplace, o frete segue a regra e a tarifa do marketplace, e o vendedor recebe o repasse já líquido. A margem por canal existe; o frete por campanha dentro do marketplace, não.

**Devolução e frete reverso.** O pedido que volta paga frete duas vezes, e a devolução chega dias depois, em outro sistema. O ROAS não desconta essa venda sozinho, como mostra o post sobre [devolução no e-commerce](https://precisian.io/blog/pt-BR/posts/devolucao-no-ecommerce-e-roas/).

**Pedido com mais de uma entrega.** Quando o pedido sai em vários volumes ou de vários centros de distribuição, o frete pago vira várias linhas, e a junção com o pedido exige uma regra explícita.

Nem sempre isso pede um lake: se a loja cobra o frete inteiro do cliente, usa uma transportadora que fatura por pedido e manda para a mídia só o valor do produto, a conta já fecha com uma planilha. O problema começa quando há frete grátis por faixa, várias transportadoras e a fatura chega em total.

## Onde entra a Precisian?

Onde a fatura da transportadora encontra o pedido. A Precisian põe lado a lado, num data lake exclusivo de cada cliente e hospedado por ela, o pedido da plataforma de loja (VTEX, Shopify ou Magento), o gasto e o valor de conversão do Google Ads e da Meta, e a fatura de frete, que entra como conexão adicional. "Frete cobrado", "frete pago", "subsídio de frete" e "receita para ROAS" são modelados junto com o time do cliente na camada semântica, com versão e aprovação dele. Aí o diretor financeiro pode pedir à IA da empresa, por MCP, "quais estados vendem abaixo de R$ 20 de margem por pedido?", e o BI lê o mesmo número por API ou conexão direta. Ela não vende painel nem relatório, e não mexe na política de frete. O frete é um dos oito problemas de dado do [pilar de dados no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/).

## O que este artigo não cobre?

**Não compara tabelas de transportadora nem de marketplace**, que não conferimos em fonte oficial para este texto. **Não é orientação tributária** sobre frete na nota fiscal. **Não cobre retirada em loja nem entrega a partir da loja física**, que mudam o custo e o canal do pedido ao mesmo tempo.

Se a campanha com melhor ROAS da sua loja é a que mais vende para longe ou logo acima do limite de frete grátis, calcule, pedido a pedido, o frete pago menos o frete cobrado, e agrupe por campanha. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=frete-na-margem-do-ecommerce&utm_content=texto), sem compromisso de contrato.
