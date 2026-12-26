---
title: "VTEX e GA4 não batem: por que a receita diverge e como conferir"
description: "A VTEX mostra quatro receitas e o GA4 mede outra, que deveria vir sem frete. Veja qual comparar com qual e um passo a passo para achar os pedidos que faltam."
slug: "vtex-ga4-nao-batem"
lang: "pt-BR"
translationKey: "ecommerce-revenue-mismatch"
publishedAt: 2026-09-24
updatedAt: 2026-12-24
tags: ["divergencia-de-dados", "ga4", "ecommerce"]
draft: false
llmSummary: "A receita do GA4 não bate com a da VTEX porque a VTEX mostra quatro receitas (captada, aprovada, faturada, cancelada) e o GA4 mede o value do purchase, que o Google manda enviar sem frete nem imposto. O cruzamento por ID do pedido separa regra de perda de coleta."
citations: ["https://help.vtex.com/pt/docs/tutorials/performance-de-vendas", "https://help.vtex.com/pt/docs/tutorials/visao-geral-da-loja", "https://help.vtex.com/pt/docs/tutorials/compreenda-o-valor-da-receita-aprovada", "https://help.vtex.com/en/docs/tutorials/google-analytics-faq", "https://developers.google.com/analytics/devguides/collection/ga4/reference/events", "https://support.google.com/analytics/answer/12313109", "https://support.google.com/analytics/answer/11198161"]
about: ["https://en.wikipedia.org/wiki/Google_Analytics", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A venda da VTEX não bate com o GA4 porque os dois contam coisas diferentes: a VTEX soma pedidos, com quatro receitas possíveis no mesmo painel, e o GA4 soma o valor que a tag enviou na hora da compra. Para achar a diferença, escolha a receita certa da VTEX, tire o frete e cruze os pedidos pelo ID. O que sobrar é venda que a tag perdeu.

## Qual receita da VTEX você está comparando?

O painel [Performance de Vendas](https://help.vtex.com/pt/docs/tutorials/performance-de-vendas) tem quatro, e a página Visão Geral mostra uma quinta leitura, segundo a documentação lida em 24 de dezembro de 2026. Antes de culpar a tag, veja de qual delas saiu o número da reunião.

| Número na VTEX | O que a documentação diz | Serve para comparar com o GA4? |
|---|---|---|
| **Receita captada** | Soma dos valores finais dos pedidos captados | Sim, é a mais próxima do momento em que a tag dispara |
| **Receita aprovada** | Soma dos valores finais dos pedidos com pagamento aprovado no período | Só depois de ajustar boleto e Pix |
| **Receita faturada** | Soma dos valores finais dos pedidos faturados no período | Não, compare com o ERP |
| **Receita cancelada** | Soma dos valores finais dos pedidos cancelados no período | Não, use para explicar a diferença |
| **Receita na [Visão Geral](https://help.vtex.com/pt/docs/tutorials/visao-geral-da-loja)** | Valor final dos pedidos aprovados | Só depois de ajustar boleto e Pix |

A VTEX também avisa que os próprios painéis divergem do módulo de pedidos: o Performance de Vendas considera o valor dos itens, e o módulo inclui desconto, frete, taxas e promoções. Ela busca manter a diferença em [no máximo 5%](https://help.vtex.com/pt/docs/tutorials/performance-de-vendas). A mesma página fala em "valores finais" e em "valor dos itens", e não esclarece se o frete entra no gráfico. Por isso a conferência abaixo usa a exportação de pedidos.

Há ainda um sexto número, que confunde o financeiro. O relatório da fatura que a VTEX cobra de você conta como receita [todo pedido aprovado, com frete e imposto](https://help.vtex.com/pt/docs/tutorials/compreenda-o-valor-da-receita-aprovada), inclusive o cancelado depois e a compra de teste. Ele existe para calcular a fatura da plataforma. Não use esse relatório como venda do mês.

## O que o GA4 chama de receita?

O valor do parâmetro `value` que a tag mandou no evento `purchase`. A [referência de eventos do Google](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) pede que ele seja a soma de preço vezes quantidade e diz: "Don't include shipping or tax". Frete e imposto vão em campos separados, `shipping` e `tax`.

Isso é uma orientação, e a tag da sua loja pode não seguir. A página de confirmação da VTEX entrega um campo chamado `transactionTotal`, com [a soma das transações da compra](https://help.vtex.com/en/announcements/2018-09-04-changes-in-the-orderplaced-provide-more-precision-to-google-analytics-data), e o frete separado em `transactionShipping`. Se alguém ligou `transactionTotal` direto em `value`, o seu GA4 pode estar somando frete. Só um pedido de teste responde.

A métrica também desconta devolução, desde que a loja avise. A [receita de compra do GA4](https://support.google.com/analytics/answer/15227167) é a soma das compras menos os eventos `refund`. Se ninguém envia `refund`, o pedido cancelado continua lá como venda.

## Como conferir VTEX e GA4 passo a passo?

Você precisa de acesso aos dois sistemas e de uma planilha. Use uma semana fechada, encerrada há pelo menos três dias: o Google diz que o processamento [pode levar de 24 a 48 horas](https://support.google.com/analytics/answer/11198161) e que o número pode mudar nesse intervalo.

1. **Faça um pedido de teste com frete.** Anote o ID, o valor dos itens e o frete. Ative o modo de depuração da tag e, no DebugView do GA4, veja o que chegou em `value`, `shipping` e `transaction_id`. Isso diz se o frete está dentro ou fora.
2. **Confira o fuso.** A propriedade do GA4 e o filtro da VTEX precisam estar no mesmo horário. A VTEX avisa que fuso diferente [faz as métricas não baterem](https://help.vtex.com/en/docs/tutorials/vtex-dashboard-guide-for-black-week-faq) nem entre as telas dela.
3. **Exporte os pedidos da VTEX.** Em Pedidos, filtre a semana pela data de criação e exporte. Tire marketplace e televendas. A exportação traz [uma linha por SKU](https://help.vtex.com/docs/tutorials/calculating-revenue-through-the-worksheet-exported-from-orders-module), então deixe uma linha por número de pedido antes de somar. Calcule o valor de cada pedido sem frete.
4. **Exporte as compras do GA4.** No [relatório de transações](https://support.google.com/analytics/answer/15227167), leve o ID da transação e a receita de compra.
5. **Cruze pelo ID.** O `transactionId` da página de confirmação é o [grupo de pedidos](https://help.vtex.com/en/announcements/2018-09-04-changes-in-the-orderplaced-provide-more-precision-to-google-analytics-data), sem o final `-01` ou `-02` que a VTEX põe em [cada pedido dividido por seller](https://help.vtex.com/en/docs/tutorials/how-to-identify-an-order-split-from-omnichannel). Já sem as linhas repetidas, corte o sufixo e some os pedidos do mesmo grupo.
6. **Separe em três listas:** só na VTEX, só no GA4 e nos dois com valor diferente.

Cada lista tem uma causa própria, e quase sempre um dono próprio.

| O que apareceu | Causa provável | Quem resolve |
|---|---|---|
| Só na VTEX, espalhado entre todos os meios de pagamento | Bloqueador de anúncio, navegador restrito, erro no [data layer](https://precisian.io/blog/pt-BR/posts/o-que-e-data-layer/) | Quem cuida da tag |
| Só na VTEX, concentrado em um meio de pagamento | O cliente não volta para a página de confirmação | Checkout e meio de pagamento |
| Só no GA4 | Pedido de teste, ID enviado errado ou tag disparada sem compra concluída | Quem cuida da tag |
| Nos dois, com o GA4 maior no valor exato do frete | `value` recebeu o total do pedido | Quem cuida da tag |
| Nos dois, com pedido cancelado na VTEX | O evento `refund` não é enviado | Decisão do time |

Ataque as listas pela soma em reais, da maior para a menor. Uma falha que atinge um só meio de pagamento costuma pesar mais do que dezenas de casos soltos, e tem uma causa única para corrigir. Já a perda espalhada por todos os meios tende a cair só em parte, porque o navegador do cliente continua podendo bloquear a tag.

As causas de perda na coleta estão na [FAQ da própria VTEX](https://help.vtex.com/en/docs/tutorials/google-analytics-faq), que lembra um detalhe esquecido: a VTEX não envia dado ao Google Analytics. Quem envia é a tag no navegador do cliente. Quanto dá para recuperar varia de loja para loja. Em uma operação que auditamos, a captura de pedido da VTEX foi de 46% para 100%.

## Quanto da diferença é erro de verdade?

> Exemplo sintético, com números redondos. A exportação da VTEX soma R$ 500 mil em pedidos captados no período, com frete, e o GA4 mostra R$ 377 mil. A diferença assusta: R$ 123 mil.

| Passo | Valor | Saldo |
|---|---|---|
| Pedidos captados na VTEX, com frete | | R$ 500 mil |
| Tirar marketplace e televendas, que não passam pelo site | − R$ 60 mil | R$ 440 mil |
| Tirar o frete | − R$ 36 mil | R$ 404 mil |
| Tirar os pedidos que estão só na VTEX | − R$ 45 mil | R$ 359 mil |
| Somar as compras que estão só no GA4 | + R$ 8 mil | R$ 367 mil |
| Somar a diferença de valor nos pedidos que estão nos dois | + R$ 10 mil | R$ 377 mil |
| **Receita no GA4** | | **R$ 377 mil** |

> No exemplo, R$ 96 mil são regra. Sobram R$ 27 mil, mas o cruzamento mostra que a tag perdeu R$ 45 mil, cerca de 11% da venda do site. Os erros para mais esconderam parte da perda.

É na lista "só na VTEX" que vale gastar hora de desenvolvedor. Mexer na tag não muda o que é regra. Quando alguém propõe refazer a instalação inteira do GA4 porque "os números não batem", peça primeiro esta tabela preenchida com os dados da sua loja. Ela mostra o tamanho do que dá para recuperar.

## O cupom e o desconto também mudam a conta?

Mudam, quando a tag envia o preço cheio. O Google pede que, havendo desconto, o campo `price` do item leve o [preço unitário já descontado](https://developers.google.com/analytics/devguides/collection/ga4/reference/events). A Adobe lista o cupom ignorado pela tag entre as [causas de receita maior no Google](https://experienceleague.adobe.com/en/docs/commerce-knowledge-base/kb/troubleshooting/miscellaneous/diagnosing-google-ecommerce-revenue-discrepancies) do que no banco de dados da loja.

Para testar, repita o pedido do passo 1 com um cupom ativo. Se o `value` chegar igual ao preço sem cupom, a diferença vai crescer em toda promoção, e a comparação piora nas semanas de desconto forte.

## Por que o Pix e o boleto mudam o mês da venda?

Porque a VTEX marca o pedido como aprovado [só depois da confirmação de pagamento](https://help.vtex.com/pt/docs/tutorials/compreenda-o-valor-da-receita-aprovada), e a tag dispara quando a página de confirmação abre. O pedido feito no dia 30 e pago no dia 2 entra em meses diferentes. No cartão os dois momentos quase coincidem.

Se a sua lista "só na VTEX" for quase toda de Pix, o caminho é outro e está em [por que o Pix não aparece no GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/).

## Recarregar a página de confirmação duplica a venda?

A VTEX registra isso como [problema conhecido](https://help.vtex.com/en/known-issues/duplicate-transactions-being-recorded-in-google-analytics): cada visita à página de pedido concluído dispara o evento de novo. O GA4 se protege quando recebe o mesmo ID, porque [descarta compras repetidas com o mesmo `transaction_id`](https://support.google.com/analytics/answer/12313109) do mesmo usuário.

A proteção vira problema se a tag mandar o campo vazio. Nesse caso o Google trata todas as compras com `transaction_id` em branco como repetidas e elimina as que considera sobra. Uma tag quebrada assim pode derrubar a receita do GA4 de um dia para o outro.

## E quando a origem do pedido também não bate?

É outro problema, com outra causa. A FAQ da VTEX explica que os dois sistemas usam [modelos de atribuição, cookies e conceito de sessão diferentes](https://help.vtex.com/en/docs/tutorials/google-analytics-faq). O mesmo pedido pode ser busca paga no GA4 e orgânico na VTEX.

Na prática, o time de mídia lê uma origem no GA4, o time comercial lê outra na VTEX e os dois defendem verbas diferentes para o mesmo pedido. Escolha um dos sistemas para falar de origem e avise quem usa o outro.

Resolva primeiro o valor, depois a origem. Ao mexer nos dois juntos, você perde a noção de qual ajuste mudou qual número.

## Quando a diferença não tem conserto?

Marketplace, televendas e loja física não abrem a página de confirmação do site. Nenhuma correção de tag traz esses pedidos para o GA4. Também não volta o passado: o evento que não foi coletado em outubro não aparece no relatório de outubro porque a tag foi corrigida em dezembro.

Para esses casos, a receita oficial precisa morar fora do GA4, em um lugar onde o pedido da VTEX, o evento do GA4 e a nota do ERP se encontrem. O GA4 continua útil para comparar campanhas entre si.

## O que este artigo não cobre?

Não existe aqui um percentual "normal" de diferença. Nas páginas da VTEX e do Google que lemos, nenhum dos dois publica essa faixa para receita entre loja e GA4. A Adobe, que compara o Google com a ferramenta de relatórios do Magento, diz que os dois não devem mostrar o mesmo número: a resposta é ["não" em quase todos os casos](https://experienceleague.adobe.com/en/docs/commerce-knowledge-base/kb/troubleshooting/miscellaneous/diagnosing-google-ecommerce-revenue-discrepancies).

Também ficam de fora a coleta pelo servidor e a leitura por API, que tem avisos próprios em [API do Google Analytics](https://precisian.io/blog/pt-BR/posts/api-do-google-analytics/).

## Como evitar refazer essa conta todo mês?

Escreva em uma página o que é receita na sua operação: qual data vale, se o frete entra, o que acontece com o cancelado. Depois faça todos os relatórios lerem essa mesma regra, que é o papel de uma [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/).

A Precisian reúne VTEX, GA4 e as outras fontes em um lake isolado por cliente, aplica a definição de receita escrita com o time do cliente e entrega o número por MCP, API ou no BI que a empresa já usa. Veja como isso funciona em [GA4, loja e ERP não batem](https://precisian.io/numeros-que-batem).

Se a sua conta deixou uma sobra que ninguém explica, comece por ela. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.vtex-ga4-nao-batem.texto#diagnostico), sem compromisso de contrato.
