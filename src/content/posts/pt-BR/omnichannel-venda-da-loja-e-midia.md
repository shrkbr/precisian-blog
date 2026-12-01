---
title: "Omnichannel: por que a venda da loja física não aparece na conta da mídia"
description: "A venda da loja só chega à mídia se o caixa identificar quem comprou. Sem isso, o Google modela visitas e a Meta não tem com quem casar o evento."
slug: "omnichannel-venda-da-loja-e-midia"
lang: "pt-BR"
translationKey: "omnichannel-venda-da-loja-e-midia"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "atribuicao", "divergencia-de-dados", "ecommerce", "privacidade"]
draft: false
llmSummary: "A Meta recebe venda de loja pela API de Conversões com action_source physical_store em até 62 dias; o Google Ads modela visitas e exige cerca de 300 mil visitas em 90 dias para vendas na loja. Sem cliente identificado no caixa, nenhuma liga a venda ao anúncio."
citations: ["https://support.google.com/google-ads/answer/6100636", "https://support.google.com/google-ads/answer/15885010", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events", "https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/", "https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf", "https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/", "https://develop.nielseniq.com/wp-content/uploads/sites/4/2025/04/NIQ-E-commerce-Webshoppers_Free_-Ed.51.pdf"]
about: ["https://pt.wikipedia.org/wiki/Omnichannel", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A venda da loja física não aparece na conta da mídia porque o anúncio é entregue a uma pessoa identificada, e a compra no caixa só entra na conta se alguém identificar quem comprou. Antes de ser atribuição, o problema é de cadastro no ponto de venda. A Meta aceita o evento de loja pela API de Conversões, com `action_source` igual a `physical_store` e envio em até 62 dias ([Meta for Developers, lido em 01/12/2026](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events)), mas precisa de dado de cliente, como e-mail, telefone ou um identificador próprio, para ligar o evento a uma pessoa.

O Google, do outro lado, modela visitas em vez de casar pedidos. Dos casos de medição do e-commerce, este é o menos confiável, e convém saber disso antes de qualquer configuração.

> **Venda omnichannel atribuível**: venda feita na loja física que pode ser ligada a um anúncio porque o cliente foi identificado no caixa (e-mail, telefone ou identificador próprio) e esse identificador também existe do lado da mídia. A venda sem identificação existe no PDV e não existe para nenhuma plataforma.

## Como o problema aparece na reunião de verba?

Na forma de duas planilhas que não conversam. O time de e-commerce mostra o ROAS das campanhas online, calculado sobre a venda do site. O time de varejo mostra a venda das lojas, que subiu ou caiu por motivos que ninguém liga à mídia. Quando o orçamento aperta, a campanha online com ROAS baixo é a primeira a ser cortada, e ninguém consegue dizer quanto da venda da loja ia junto.

O comportamento do comprador torna isso mais frequente a cada ano. A NielsenIQ registrou que *"32,1% dos compradores de atacarejos, supermercados e farmácias também realizam compras online, um avanço de 10,1 pontos percentuais em comparação a 2024"* ([NielsenIQ, Do Clique à Comodidade, 30/10/2026](https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/)), recorte de bens de consumo massivo. E a pesquisa da CNDL com o SPC Brasil, com 800 compradores online, lista *"impossibilidade de ver ou tocar o produto"* (49%) e *"não levar o produto na hora"* (37%) entre as barreiras declaradas à compra online ([CNDL/SPC Brasil, 27/07/2026](https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/)). As duas barreiras podem se resolver na loja, depois de uma pesquisa feita no celular.

Não existe número público confiável de quantos pedidos online no Brasil são atendidos pela loja (ship from store) ou retirados nela. O que existe é a retirada como fator declarado de decisão: *"Poder retirar na loja ou na região de coleta"* foi citado por 8,5% dos compradores online na Black Friday de 2025, contra 8,7% em 2024 ([NIQ, Sumário Executivo Pré-Black Friday 2026, p. 6](https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf)).

## Por que a venda da loja se perde, mecanicamente?

Porque "omnichannel" junta três fluxos diferentes, e cada um quebra num ponto distinto.

<table>
<thead><tr><th>Fluxo</th><th>Onde a venda é registrada</th><th>Onde a ligação com a mídia quebra</th></tr></thead>
<tbody>
<tr><td>Pesquisa online, compra na loja</td><td>PDV da loja</td><td>Cliente não identificado no caixa: não há chave para casar com o anúncio</td></tr>
<tr><td>Compra online, retirada na loja</td><td>Plataforma de e-commerce (pedido) e PDV (o que for comprado no balcão)</td><td>O pedido tem origem; a compra extra no balcão, feita na retirada, não</td></tr>
<tr><td>Compra online, envio a partir da loja</td><td>Plataforma de e-commerce, com estoque e às vezes nota da filial</td><td>Quando a nota sai pela filial, o mesmo pedido pode ser contado como venda online por um time e como venda da loja por outro</td></tr>
</tbody>
</table>

O primeiro fluxo é o que a mídia mais quer medir e o que menos dá para medir. O segundo e o terceiro são problemas de definição: a venda tem registro, mas ninguém escreveu em qual canal ela conta.

## O que o Google Ads e a Meta oferecem para a venda da loja?

Três mecanismos documentados, com exigências altas de volume e de cadastro.

**Visitas à loja, no Google Ads.** A documentação diz que *"store visits use anonymous, aggregated statistics which are then extrapolated"* e que *"Google Ads creates modeled numbers"* ([Google Ads Help, About store visit conversions, lido em 01/12/2026](https://support.google.com/google-ads/answer/6100636)). O Brasil está entre os países elegíveis. As exigências incluem lojas verificadas no Perfil da Empresa, uso de *"location assets or affiliate location assets"* e volume suficiente: *"enough ad clicks or impressions, and your business must have enough foot traffic, to pass our privacy thresholds"*. O número que sai é uma estimativa de visita, não de venda, e não dá para auditar pedido a pedido.

**Vendas na loja, no Google Ads.** Exigem liberação (allowlist) e, para contagem, *"approximately 300,000 store visits in the last 90 days"* e *"over 500,000 aggregate account-level ad interactions over the last 90 days"* ([Google Ads Help, About store sales availability and eligibility, lido em 01/12/2026](https://support.google.com/google-ads/answer/15885010)). A mesma página lista o Brasil entre os mercados com valor dinâmico automático. Os 300 mil em 90 dias dão cerca de 3.300 visitas à loja por dia, contadas pelo Google e somadas na rede inteira; numa rede de 30 lojas, são mais de 100 por loja, todo dia.

**Eventos de loja, na Meta.** *"The Conversions API is Meta's recommended integration method for sending offline and physical store events"*; o anunciante precisa enviar `action_source` como `physical_store`, deve enviar as transações *"within 62 days of the conversion"*, e a lista de parâmetros de cliente *"typically used for offline and store events"* traz e-mail e telefone com hash, nome, cidade, CEP e o `external_id`, entre outros ([Meta for Developers, Sending Offline Events Using the Conversions API, lido em 01/12/2026](https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events)). A deduplicação também tem regra própria: *"offline events can be deduplicated against other offline events only"*, por `order_id` ou, sem ele, por usuário, com janela máxima de 7 dias. A página não publica taxa de correspondência.

O Google resolve a falta de identificação modelando em escala, e a Meta resolve exigindo identificação. Nenhum dos dois inventa o cliente que o caixa não registrou.

## Quanto o dado que falta pesa na decisão?

Não existe benchmark público de quanto da venda de loja é influenciada por mídia online no Brasil, e quem publicar um número sem metodologia está vendendo a correção. Uma conta inventada mostra por que o corte de verba erra mesmo assim. A premissa está na tabela: a campanha influencia a mesma venda na loja nas duas linhas, e só a parte com cliente identificado pode ser ligada a ela.

| Cenário | Venda online atribuída | Venda na loja influenciada (premissa) | Venda na loja ligada à campanha | ROAS online | ROAS somando loja identificada |
|---|---|---|---|---|---|
| Gasto R$ 20.000, 10% das vendas da loja com cliente identificado | R$ 60.000 | R$ 80.000 | R$ 8.000 | 3,0 | 3,4 |
| Mesmo gasto, 60% das vendas da loja com cliente identificado | R$ 60.000 | R$ 80.000 | R$ 48.000 | 3,0 | 5,4 |

A campanha é a mesma nas duas linhas, e a única coisa que mudou foi a taxa de identificação no caixa. É por isso que o problema é de cadastro antes de ser de mídia: a parte invisível da venda cresce ou encolhe com uma decisão de operação de loja.

Tem também a mudança de peso dos canais. A Webshoppers 51 da NIQ Ebit registrou que, em 2024, as lojas que operam só online (*pure play*) ganharam 9,3 pontos percentuais de importância nas vendas, e as que operam loja física e online (*brick & click*) perderam 7,1 pontos ([NIQ Ebit, Webshoppers 51, p. 24, abr/2025](https://develop.nielseniq.com/wp-content/uploads/sites/4/2025/04/NIQ-E-commerce-Webshoppers_Free_-Ed.51.pdf)). Quem tem loja física disputa o online com quem não tem, e mede pior a parte em que deveria levar vantagem.

## Como diagnosticar isso na sua operação?

Cinco perguntas, nesta ordem.

| Verificação | Onde olhar | O que indica o problema |
|---|---|---|
| Quantas vendas da loja têm cliente identificado? | PDV ou ERP: vendas com e-mail, telefone ou cadastro preenchido sobre o total | Taxa baixa: a maior parte da loja é invisível para qualquer plataforma |
| O pedido online diz onde foi atendido? | Plataforma de e-commerce: campo de modalidade de entrega e de loja de origem do estoque | Pedido de retirada ou envio pela loja sem marcação própria |
| A nota do envio a partir da loja sai por qual CNPJ? | ERP | Nota pela filial e pedido no e-commerce: a mesma venda em dois relatórios |
| A conta está elegível a visitas à loja? | Google Ads: recursos de local vinculados e lojas verificadas | Sem recursos de local, a coluna de visitas nem aparece |
| Alguém envia eventos `physical_store` à Meta? | Gerenciador de Eventos, origem dos eventos | Nenhum evento de loja, ou evento enviado depois do prazo de 62 dias |

Nenhuma integração liga pedido a pedido uma parcela da venda da loja maior do que a parcela que tem cliente identificado, então a primeira verificação é o teto das outras quatro.

## Como corrigir?

1. **Escreva em que canal cada venda conta.** Separe canal de origem (onde o pedido nasceu), canal de atendimento (de onde saiu o estoque) e canal de pagamento (onde o dinheiro entrou). A meta da loja, a meta do e-commerce e o ROAS usam campos diferentes, e precisam saber disso.
2. **Aumente a identificação no caixa com motivo para o cliente.** Programa de fidelidade, troca facilitada, nota com cadastro. O uso desse dado para casar com anúncio pede base legal e transparência; o tema de dado de cliente e LGPD tem post próprio sobre [LGPD e IA](https://precisian.io/blog/pt-BR/posts/lgpd-ia-dados-de-cliente/).
3. **Mande a venda identificada à Meta** pela API de Conversões, com `physical_store`, `order_id` e os dados de cliente com hash, em até 62 dias. A configuração do lado online está no post sobre a [API de Conversões da Meta](https://precisian.io/blog/pt-BR/posts/api-de-conversoes-da-meta/).
4. **Ative visitas à loja no Google Ads se a conta for elegível**, sabendo que o número é modelado e serve para comparar campanhas entre si, não para somar com a venda.
5. **Guarde a venda da loja ao lado da venda online, com a mesma definição de cliente**, para poder perguntar depois quem comprou nos dois canais. É o que um [CDP](https://precisian.io/blog/pt-BR/posts/cdp-para-ecommerce/) promete ativar e o que um repositório de [dado próprio](https://precisian.io/blog/pt-BR/posts/dado-proprio-first-party-data/) guarda.

## Quando isso não tem conserto?

**Quando o cliente não se identifica.** A venda em dinheiro, sem cadastro, de quem viu o anúncio no celular, não tem chave. Ela pode ser estimada por comparação entre lojas ou regiões com e sem campanha, com a incerteza que esse desenho tem, mas não pode ser atribuída pedido a pedido.

**Quando a rede é pequena para o Google.** Abaixo dos limiares de privacidade e de volume, o Google não mostra visitas nem vendas na loja, e não há configuração que mude isso.

**Quando a conversa acontece no WhatsApp e a compra no balcão.** O identificador da conversa não conversa com o do caixa, pelo mesmo motivo descrito em [atribuição no WhatsApp](https://precisian.io/blog/pt-BR/posts/atribuicao-whatsapp-dark-funnel/).

A Precisian fica do lado da definição, não do caixa: ela não identifica cliente no PDV nem envia evento a plataforma. Pedido online (VTEX, Shopify ou Magento), venda do ERP (SAP, ou outro ERP como conexão adicional), mídia e GA4 ficam num lake próprio de cada cliente, mantido pela Precisian, e canal de origem, canal de atendimento e cliente ganham definição escrita e versionada na camada semântica, modelada junto com o time do cliente. A pergunta "quanto da venda das lojas teve cliente identificado no mês da campanha?" chega por MCP, API ou BI direto e recebe sempre a mesma conta.

## O que este artigo não cobre?

Não traz percentual de ship from store, de retirada em loja nem de venda influenciada por mídia no Brasil, porque não achamos nenhum em fonte primária. Não descreve a configuração passo a passo de visitas à loja no Google Ads nem o formato de arquivo de importação. E não é orientação jurídica sobre o uso de dado de cliente para publicidade.

A loja física aparece também no post sobre [ruptura de estoque e mídia](https://precisian.io/blog/pt-BR/posts/ruptura-de-estoque-e-midia/), quando o mesmo saldo atende site e loja, e o panorama do segmento está em [dados de marketing no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/).

Se a campanha online é cortada por ROAS baixo enquanto as lojas vendem, a primeira medida é quantas vendas do caixa têm cliente identificado. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=omnichannel-venda-da-loja-e-midia&utm_content=texto), sem compromisso de contrato.
