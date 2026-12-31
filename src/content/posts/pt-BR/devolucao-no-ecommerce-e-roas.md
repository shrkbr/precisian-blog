---
title: "Devolução no e-commerce: como descontar do ROAS"
description: "O anúncio conta a venda no checkout e não vê o produto voltar. Veja como calcular o ROAS com devolução e o que Google Ads, GA4 e Meta deixam corrigir."
slug: "devolucao-no-ecommerce-e-roas"
lang: "pt-BR"
translationKey: "devolucao-no-ecommerce-e-roas"
publishedAt: 2026-12-01
updatedAt: 2026-12-31
tags: ["segmento-ecommerce", "roas", "divergencia-de-dados", "ecommerce", "atribuicao"]
draft: false
llmSummary: "O Google Ads permite corrigir ou retirar uma compra devolvida em até 54 dias, mas os lances automáticos só leem o ajuste feito em até 7 dias do registro. Para compra registrada no site, o ajuste exige o ID do pedido."
citations: ["https://support.google.com/google-ads/answer/7686280", "https://support.google.com/google-ads/answer/7686447", "https://support.google.com/google-ads/answer/7686449", "https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments", "https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#refund", "https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference", "https://developers.facebook.com/docs/meta-pixel/reference", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/value-optimization-for-profit/overview", "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm"]
about: ["https://pt.wikipedia.org/wiki/Retorno_sobre_investimento", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
O ROAS do painel não desconta a devolução sozinho: o anúncio registra a venda no checkout, e o produto volta dias depois, em outro sistema. Para descontar, calcule quanto cada categoria devolveu em um mês fechado, tire essa parte da receita da campanha e divida o que sobrou pelo gasto. O Google Ads também aceita a correção, mas os lances automáticos só leem o ajuste feito em [até 7 dias depois do registro da compra](https://support.google.com/google-ads/answer/7686280).

Quanto maior a devolução de uma categoria, mais o painel exagera o resultado dela. Sem o desconto, ela pode ganhar verba de outra que deixa mais dinheiro.

## Como calcular o ROAS com devolução?

Use um mês que terminou há pelo menos dois meses. Se você olhar o mês passado, parte dos produtos ainda está a caminho de volta.

1. **Exporte os pedidos pagos do mês,** com número, data, categoria e valor dos produtos já com desconto.
2. **Exporte as devoluções registradas até hoje** e ligue cada uma ao pedido de origem. O que vale é o mês da compra, e não o mês em que o produto voltou.
3. **Separe devolução de troca.** Se o cliente trocou o tamanho e ficou com o produto, a receita continua.
4. **Calcule a parte devolvida de cada categoria,** em reais. Contar pedidos engana quando o cliente devolve só um de três itens.
5. **Aplique essa parte à receita da campanha** que vende a categoria e divida pelo gasto. Se você já envia ajustes de devolução à plataforma, use o valor original da compra. Senão, a mesma devolução sai duas vezes.

> Exemplo sintético, com duas categorias inventadas e o mesmo gasto.

| | Calçados | Eletrônicos |
|---|---|---|
| Gasto | R$ 10.000 | R$ 10.000 |
| Receita declarada pela plataforma | R$ 80.000 | R$ 70.000 |
| **ROAS no painel** | **8,0** | **7,0** |
| Parte devolvida (hipótese) | 20% | 3% |
| Receita que ficou | R$ 64.000 | R$ 67.900 |
| **ROAS com devolução** | **6,4** | **6,8** |

O painel mandaria a verba para calçados. A receita que ficou aponta para eletrônicos.

A conta supõe que a campanha devolve na mesma proporção que a categoria. Isso falha quando a campanha traz um público diferente. Se a loja grava a origem no pedido, calcule a devolução direto por campanha.

Ela ainda para na receita. O frete de ida e o de volta entram na [margem de contribuição](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/).

## Por que a plataforma de anúncio não fica sabendo?

Porque ninguém avisa. A tag dispara quando a compra termina. A devolução nasce no atendimento, passa pelo estoque e vira nota no ERP e estorno no meio de pagamento. Nenhum desses passos abre a página do site onde a tag está.

O prazo legal também empurra a devolução para longe da venda. O consumidor pode desistir da compra feita fora da loja física em [7 dias a contar do recebimento](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm), segundo o artigo 49 do Código de Defesa do Consumidor. Imagine uma entrega em 4 dias, a desistência no sétimo dia e mais 4 dias de transporte. O produto chega de volta no 15º dia depois da compra.

## O que cada plataforma deixa corrigir?

| Plataforma | Dá para corrigir? | Limite |
|---|---|---|
| Google Ads | Sim, por planilha ou API | 54 dias no relatório; 7 dias para o lance automático |
| GA4 | Sim, com o evento `refund` | A data do evento recua no máximo 72 horas |
| Meta | Não achamos um caminho documentado para retirar a compra | Dá para informar o lucro junto com a compra |

Os prazos do Google Ads estão na [página de ajuste de conversões](https://support.google.com/google-ads/answer/7686280). As páginas de plataforma citadas neste guia foram lidas em 31 de dezembro de 2026.

## Como corrigir a venda devolvida no Google Ads?

Existem dois tipos de ajuste:

- **Redefinir (`RESTATE`)** muda o valor e mantém a contagem. É o caminho da devolução parcial.
- **Retirar (`RETRACT`)** apaga a conversão. É o caminho da devolução total, sem troca.

A retirada não tem volta para compra registrada no site. O Google informa que essas conversões [não podem ser adicionadas de novo aos relatórios](https://support.google.com/google-ads/answer/7686280). Redefinir o valor para zero tem o mesmo efeito. Se o cliente ainda pode trocar o produto, espere a troca se resolver.

**Confira o ID do pedido antes de tudo.** Para conversão registrada pela tag do site, o ajuste [exige o `order_id`](https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments). A alternativa com GCLID e horário vale para a conversão importada que foi criada [sem código de pedido](https://support.google.com/google-ads/answer/7686447). Se a sua tag nunca enviou esse número, o histórico não se corrige. Comece a enviar agora.

Depois, monte a rotina:

1. Baixe o modelo de "Ajustes de conversão" em Metas, Conversões, Uploads.
2. Liste os pedidos devolvidos com o mesmo número que a tag enviou, o nome exato da ação de conversão, a hora do ajuste, o tipo e, se for redefinir, o novo valor.
3. Espere pelo menos 24 horas depois da compra para enviar.
4. Inclua todas as devoluções do site já encerradas, mesmo as que não vieram de anúncio. Deixe fora a troca por produto de mesmo valor e o vale que a sua regra mantém como venda. Na troca por produto mais barato, redefina o valor. O Google recomenda enviar também os pedidos sem anúncio porque você não consegue saber quais ele atribuiu. Os outros voltam com o aviso de [conversão não encontrada](https://support.google.com/google-ads/answer/7686447), e isso é normal.
5. Confira o resultado pelo segmento ["Ajuste de conversão"](https://support.google.com/google-ads/answer/7686449), que mostra o valor original e o que mudou.

Teste com cinco devoluções já encerradas antes de mandar o mês inteiro. Pedido devolvido em duas etapas pede atenção: o valor ajustado é o novo total da compra, e não o valor do item que voltou.

Se a sua conta usa a compra importada do GA4, faça o teste com mais cuidado. As páginas que lemos não dizem se o `refund` do GA4 altera a conversão no Google Ads.

## E se a devolução chegar depois de 7 dias?

O relatório ainda pode ser corrigido [até o 54º dia](https://support.google.com/google-ads/answer/7686280). O lance automático não usa mais o ajuste.

Nesse caso, a correção vai para a meta.

> Exemplo: se a campanha precisa entregar ROAS 6 depois da devolução e a categoria devolve 20%, a meta no painel é 6 dividido por 0,8, ou seja, 7,5.

Não faça as duas coisas para as mesmas vendas. Se parte das devoluções chega na primeira semana e já é ajustada, embutir a taxa inteira na meta desconta essa parte duas vezes. Use na meta só a devolução que chega depois do prazo.

E mude aos poucos. Subir a meta de uma vez pode reduzir a entrega da campanha, até nos produtos que quase não voltam. Se a categoria tem vendas suficientes para sustentar uma campanha própria, separá-la evita subir a meta dos outros produtos. Com poucas conversões, a divisão pode atrapalhar o lance automático.

## Como registrar o reembolso no GA4?

Envie o evento [`refund`](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#refund) com o mesmo `transaction_id` da compra, o valor devolvido e a moeda. Na devolução parcial, inclua os itens que voltaram. O envio precisa sair do sistema que processa o reembolso, porque o cliente não volta ao site para isso.

A receita de compra do GA4 já é definida como [compras menos reembolsos](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema). Sem o evento, não há o que descontar.

No envio pelo servidor, o evento pode ser datado em [até 72 horas atrás](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference). Uma compra de 10 de novembro com reembolso enviado em 10 de dezembro fica com o reembolso datado de dezembro. Para analisar o mês da compra, use a planilha do começo deste guia.

## E na Meta?

A referência do pixel lista [17 eventos padrão](https://developers.facebook.com/docs/meta-pixel/reference), e nenhum é devolução, reembolso ou cancelamento. Também não encontramos, na documentação para desenvolvedores, uma forma de retirar uma compra já enviada. Há guias de terceiros que mandam enviar valor negativo ou evento próprio de reembolso. Eles se contradizem, e não achamos página da Meta que confirme o efeito.

Existe um caminho antes da venda. A Meta aceita o lucro do pedido no campo [`net_revenue`](https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/value-optimization-for-profit/overview), junto com o valor da compra, e permite otimizar a campanha por esse número. Ela pede ao menos três valores de lucro positivos e diferentes e 100 conversões em uma semana.

Uma aplicação possível é calcular esse lucro já descontando a devolução média da categoria. A ideia é nossa: a página da Meta não fala em devolução. Teste em uma campanha, e não na conta toda.

## Como tratar vale-compra e troca?

Decida antes de fazer a conta, porque os dois mudam o resultado.

| Situação | Receita da campanha original | Cuidado |
|---|---|---|
| Troca por outro tamanho | Mantém | Se a troca gerou pedido novo, não conte os dois |
| Troca por produto mais barato | Reduz pela diferença | Ajuste parcial, nunca retirada |
| Reembolso em dinheiro | Sai | Total ou parcial, conforme os itens |
| Vale-compra | Escolha uma regra | Se mantiver aqui, não conte de novo na compra feita com o vale |
| Produto que não chegou | Sai, se houve estorno | O motivo é logística; separe na análise |

O vale-compra é o que mais confunde. O cliente devolve, recebe o crédito e compra de novo clicando em outro anúncio. A plataforma vê duas vendas. O caixa recebeu uma.

## Que taxa de devolução devo esperar?

A da sua loja. Não encontramos uma taxa do e-commerce brasileiro publicada em fonte primária com a metodologia aberta. Circulam percentuais por categoria em reportagens, sem dizer se a base é pedido, item ou receita. Usar um deles na sua meta de ROAS troca um erro por outro.

Calcule a sua por categoria e escreva a base ao lado do número. Três meses fechados dão uma primeira ideia da variação. Separe a Black Friday e o Natal, que têm presente e compra por impulso.

## Como saber se a sua operação tem esse problema?

- **O `refundAmount` do GA4 está zerado** em um mês em que o ERP registrou devolução. O evento não está chegando.
- **A ação de compra do Google Ads não recebe o ID do pedido.** Sem ele, não há ajuste para a venda do site.
- **Metade das devoluções demora mais de 7 dias** entre a compra e o reembolso. O lance não enxerga essa metade, mesmo que você envie os ajustes, e a meta precisa compensar.
- **A campanha de maior ROAS vende a categoria que mais volta.** Refaça a conta antes de aumentar a verba.

Na VTEX, não procure devolução só pelo status do pedido. Pedido já faturado que volta aparece como nota de entrada, explicada em [API de pedidos da VTEX](https://precisian.io/blog/pt-BR/posts/api-da-vtex-dados-de-pedido/).

## Quando não dá para corrigir?

Quando o prazo de 54 dias passou, quando a compra foi registrada pela tag do site sem o ID do pedido ou quando a venda aconteceu em um marketplace, onde a sua tag não roda. Nesses casos, o ROAS com devolução existe só na sua planilha ou na sua base, cruzando pedido e devolução.

A devolução também não explica toda a distância entre o painel e o caixa. Outra parte vem de [plataformas que contam a mesma venda](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

## O que este artigo não cobre?

Não tratamos de como reduzir a devolução, com tabela de medidas, foto ou política de troca. Fraude e contestação no cartão ficam de fora. Os outros problemas de dado do setor estão em [dados de marketing no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/).

## Onde a Precisian entra?

A Precisian junta pedido, devolução, gasto de mídia e GA4 em um lake isolado por cliente e aplica a regra de receita com devolução escrita com o time do cliente. VTEX, Google Ads, Meta e GA4 têm conector pronto. O resultado sai por MCP, API ou no BI que a empresa já usa. Ela não envia ajustes às plataformas nem mexe em lance: isso continua com quem opera a mídia. A página [GA4, loja e ERP não batem](https://precisian.io/numeros-que-batem) mostra como os sistemas se encontram.

Meça primeiro quantos dias separam a compra do reembolso na categoria que mais volta. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.devolucao-no-ecommerce-e-roas.texto#diagnostico), sem compromisso de contrato.
