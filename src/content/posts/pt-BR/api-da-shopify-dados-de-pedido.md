---
title: "API da Shopify: o que ela devolve de pedido, pagamento e devolução"
description: "A Admin API GraphQL da Shopify dá ao menos quatro respostas para quanto a loja vendeu, e por padrão só enxerga os pedidos dos últimos 60 dias."
slug: "api-da-shopify-dados-de-pedido"
lang: "pt-BR"
translationKey: "api-da-shopify-dados-de-pedido"
publishedAt: 2026-12-08
tags: ["ecommerce", "divergencia-de-dados", "integracao", "pipeline"]
draft: false
llmSummary: "Segundo a documentação da Shopify lida em 08/12/2026, o objeto Order da Admin API GraphQL só dá acesso aos pedidos dos últimos 60 dias por padrão; histórico maior exige o escopo read_all_orders junto com read_orders. O REST Admin API é legado desde 01/10/2024."
citations: ["https://shopify.dev/docs/api/admin-rest", "https://shopify.dev/docs/api/admin-graphql/latest/objects/Order", "https://shopify.dev/docs/api/admin-graphql/latest/queries/orders", "https://shopify.dev/docs/api/admin-graphql/latest/enums/OrderDisplayFinancialStatus", "https://shopify.dev/docs/api/admin-graphql/latest/objects/MoneyBag", "https://shopify.dev/docs/api/usage/access-scopes", "https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits", "https://shopify.dev/docs/apps/build/apis/graphql-admin/bulk-operations/queries", "https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic", "https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates", "https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks", "https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem"]
about: ["https://pt.wikipedia.org/wiki/Shopify", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A API da Shopify para pedido é a Admin API GraphQL, e o objeto `Order` tem três campos de total para responder "quanto a loja vendeu": `totalPriceSet` (o valor na hora da compra), `currentTotalPriceSet` (depois da devolução) e `netPaymentSet` (o dinheiro que ficou), cada um em duas moedas. E, por padrão, ela só mostra os últimos 60 dias: *"Only the last 60 days' worth of orders from a store are accessible from the `Order` object by default"* ([objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), lido em 08/12/2026).

Lemos cada página da Shopify citada aqui em 08/12/2026, na versão `2026-10` da API. Nomes de campo, escopo e webhook estão como a Shopify escreve, entre crases, com o link da página.

> **Admin API GraphQL da Shopify**: a API que um app usa para ler e escrever os dados de administração da loja, incluindo pedidos, reembolsos e transações. Desde 01/10/2024, a Shopify trata o REST como legado, e desde 01/04/2025 exige o GraphQL em todo app público novo ([REST Admin API](https://shopify.dev/docs/api/admin-rest)).

## Qual é o sintoma?

A planilha do financeiro mostra uma receita de novembro. A extração da Shopify que alimenta o BI mostra outra, maior. E o agente de IA que lê a mesma loja responde um terceiro número, com a mesma segurança dos outros dois.

Ou o histórico some. A consulta que puxava o ano inteiro começa a voltar só com os pedidos dos últimos dois meses, e o comparativo com o ano anterior fica vazio.

A loja não está quebrada. Os dois sintomas saem de regras que a Shopify publica, explicadas nas seções abaixo.

## GraphQL ou REST: qual API usar?

GraphQL. A Shopify escreve que *"The REST Admin API is a legacy API as of October 1, 2024"* e que, *"Starting April 1, 2025, all new public apps must be built exclusively with the GraphQL Admin API"* ([REST Admin API](https://shopify.dev/docs/api/admin-rest), lida em 08/12/2026). O REST não foi desligado: ele é legado, e a proibição vale para app público novo. Mas a mesma página avisa que *"Some newer platform features may only be available in GraphQL"*, então um campo novo pode não existir no REST.

No GraphQL, os campos escalares antigos do pedido também estão deprecados: `totalPrice`, `subtotalPrice`, `totalDiscounts`, `totalReceived`, `totalRefunded`, `netPayment` e `totalCapturable` ([objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), seção "Deprecated fields"). Integração antiga pode ainda estar lendo um deles.

## Que campos de valor o objeto Order devolve?

Todos os campos `*Set` são do tipo `MoneyBag`. A tabela usa a definição literal da [página do objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), lida em 08/12/2026:

| Campo | O que a Shopify diz | Muda depois da devolução? |
|---|---|---|
| `totalPriceSet` | Total *"before returns"*, *"This includes taxes and discounts"* | Não |
| `currentTotalPriceSet` | Total *"after returns"*, com imposto e desconto | Sim |
| `subtotalPriceSet` | Itens *"after discounts and before returns"*; inclui imposto só se `taxesIncluded` for `true` | Não |
| `currentSubtotalPriceSet` | *"after returns and refunds"*, *"This includes taxes and discounts"* | Sim |
| `totalDiscountsSet` · `currentTotalDiscountsSet` | Desconto de pedido e de item, antes e depois da devolução | O segundo, sim |
| `totalTaxSet` · `currentTotalTaxSet` | Imposto antes e depois da devolução | O segundo, sim |
| `totalRefundedSet` | *"The total amount that was refunded"* | Cresce |
| `totalReceivedSet` | Valor recebido, *"before returns"* | Não |
| `netPaymentSet` | *"total amount received minus the total amount refunded"* | Sim |
| `totalOutstandingSet` | Valor ainda não transacionado | Pode mudar |

Num exemplo com números redondos, aplicando as definições do [objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order): um pedido de R$ 500 em que o cliente devolve um item de R$ 100 continua com `totalPriceSet` de R$ 500, passa a ter `currentTotalPriceSet` de R$ 400 e `totalRefundedSet` de R$ 100. Quem soma `totalPriceSet` mede o que foi vendido; quem soma `currentTotalPriceSet` mede o que ficou. Os dois estão certos, para perguntas diferentes.

## Como o frete entra no valor do pedido?

Pelo campo que você escolher, e um deles tem redação ambígua. A Shopify define `totalShippingPriceSet` como *"The total shipping costs returned to the customer […]. This includes fees and any related discounts that were refunded"* ([objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)). Para não depender dessa leitura, use os dois campos de definição clara: `currentShippingPriceSet`, *"The current shipping price after applying refunds and discounts"*, para o frete cobrado, e `totalRefundedShippingSet` para o frete devolvido ao cliente.

Frete cobrado do cliente não é venda de produto; usar um total que inclui frete como receita de produto faz essa receita parecer maior do que é.

## Que status financeiro conta como venda?

Nenhum valor sozinho define venda: `PAID`, `PARTIALLY_PAID` e `PARTIALLY_REFUNDED` já tiveram dinheiro recebido; `PENDING` e `AUTHORIZED` ainda não; `VOIDED` e `EXPIRED` não viraram dinheiro; `REFUNDED` voltou inteiro para o cliente. Qual entra na receita é uma definição sua, e ela precisa estar escrita.

O campo é `displayFinancialStatus`, que a Shopify descreve como *"An order's financial status for display in the Shopify admin"* ([objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)). O enum tem oito valores ([OrderDisplayFinancialStatus](https://shopify.dev/docs/api/admin-graphql/latest/enums/OrderDisplayFinancialStatus), lido em 08/12/2026):

| Valor | Leitura prática |
|---|---|
| `PAID` | Pago |
| `PARTIALLY_PAID` | Pago em parte |
| `PENDING` | Pagamento ainda não concluído |
| `AUTHORIZED` | Autorizado, ainda não capturado |
| `PARTIALLY_REFUNDED` | Pago, com reembolso parcial |
| `REFUNDED` | Reembolsado por inteiro |
| `VOIDED` | Autorização anulada |
| `EXPIRED` | Autorização expirada |

A mesma página avisa que *"an order can remain open even when its payment is voided"*. Status financeiro e status do pedido são coisas separadas, e um filtro só por pedido aberto conta venda que nunca foi paga. Filtre também `cancelledAt` e `test`, o campo que marca pedido de teste ([objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)).

## Onde ficam a devolução e o reembolso?

Em listas próprias dentro do pedido. `refunds` traz os reembolsos, que a Shopify define como *"money returned to customers for returned items, cancellations, or adjustments"*, e `transactions` traz *"A list of transactions associated with the order"* ([objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)). O valor original do pedido não muda quando o reembolso acontece; quem muda é o `current*`.

A devolução de dezembro de um pedido de novembro reduz o `currentTotalPriceSet` do pedido de novembro. Se novembro já foi extraído e fechado, a extração de dezembro mostra um novembro menor, e o relatório de novembro, gravado antes, não bate mais com a loja. O efeito disso no ROAS está em [devolução no e-commerce e o ROAS](https://precisian.io/blog/pt-BR/posts/devolucao-no-ecommerce-e-roas/).

## Em que moeda vem o valor?

Em duas. Cada `MoneyBag` tem `shopMoney`, *"Amount in shop currency"*, e `presentmentMoney`, *"Amount in presentment currency"* ([MoneyBag](https://shopify.dev/docs/api/admin-graphql/latest/objects/MoneyBag)). O pedido traz `currencyCode`, *"The shop currency when the order was placed"*, e `presentmentCurrencyCode`, a moeda em que o cliente pagou, que *"may differ from the shop's base currency"* ([objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)).

Uma loja brasileira que vende para fora em dólar tem pedido em real no `shopMoney` e em dólar no `presentmentMoney`. Somar `presentmentMoney` de pedidos em moedas diferentes produz um número sem unidade.

## Por que a API só mostra 60 dias de pedido?

Porque é o padrão do escopo. `read_orders` e `write_orders` cobrem, nas palavras da Shopify, *"orders created within the last 60 days"* ([access scopes](https://shopify.dev/docs/api/usage/access-scopes), lida em 08/12/2026). Para o histórico inteiro, o app precisa de `read_all_orders`, que *"Doesn't grant access on its own"*: tem de ser declarado junto com `read_orders` ou `write_orders`.

Quem precisa pedir aprovação depende do app. App de organização Partner pede em Dev Dashboard, Settings, Access requests, "Read all orders". App criado no Dev Dashboard sob a organização do próprio lojista, para as lojas dela, não precisa de aprovação (mesma página). E o escopo `read_marketplace_orders` não substitui nenhum dos dois: ele devolve *"only the orders attributed to your app, not every order on the store"*.

Um agente de IA ligado a um app sem `read_all_orders` responde sobre "o histórico da loja" olhando dois meses, sem avisar.

## Quais são os limites da Admin API?

O limite é por custo calculado da consulta, por combinação de app e loja, e não em requisições por segundo ([rate limits](https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits), lida em 08/12/2026):

| Plano da loja | Pontos restaurados por segundo |
|---|---|
| Standard | 100 |
| Advanced Shopify | 200 |
| Shopify Plus | 1.000 |
| Shopify for enterprise (Commerce Components) | 2.000 |

No plano standard, o balde tem `maximumAvailable: 2000` e `restoreRate: 100`, informados em `extensions.cost.throttleStatus`. E *"A single query may not exceed a cost of 1,000 points, regardless of plan limits"* (mesma página).

Para extrair volume, a Shopify indica o bulk: `bulkOperationRunQuery` gera um arquivo JSONL e as operações *"don't have the max cost limits or rate limits that single queries have"*. A partir da versão `2026-01`, a loja aceita até 5 consultas bulk simultâneas; a operação precisa terminar em 10 dias, a URL assinada do arquivo *"will expire after one week"* e o fim é avisado pelo webhook `bulk_operations/finish` ([bulk operations](https://shopify.dev/docs/apps/build/apis/graphql-admin/bulk-operations/queries)).

## O webhook de pedido basta?

Não sozinho. Os tópicos `orders/create`, `orders/updated`, `orders/paid` e `refunds/create` avisam o evento ([WebhookSubscriptionTopic](https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic)), mas a Shopify documenta duas falhas. A duplicata: *"your app might receive the same webhook more than once"*, e a deduplicação é pelo cabeçalho `X-Shopify-Webhook-Id` ([ignore duplicates](https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates)). E a perda: depois de até 8 novas tentativas em 4 horas sem sucesso, *"the subscription is removed"* ([troubleshooting webhooks](https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks)).

Uma integração que só escuta webhook pode perder a assinatura depois de uma queda longa e, a partir daí, deixa de receber pedido sem erro visível. A reconciliação periódica por bulk é o que garante que o número não envelhece em silêncio.

## Como diagnosticar a sua extração?

Rode num mês fechado há mais de 60 dias, o corte padrão dos [escopos de pedido](https://shopify.dev/docs/api/usage/access-scopes), para pegar devoluções e o efeito do escopo:

| Verificação | Onde olhar | O que indica divergência |
|---|---|---|
| Escopo | Escopos do app | `read_orders` sem `read_all_orders`: histórico cortado em 60 dias |
| Campo de receita | Coluna gravada | `totalPriceSet` comparado com relatório que desconta devolução |
| Campo deprecado | Consulta do app | `totalPrice` ou `netPayment` ainda em uso |
| Moeda | `shopMoney` ou `presentmentMoney` | Soma de moedas diferentes |
| Status | Filtro da extração | `PENDING`, `AUTHORIZED` ou `VOIDED` contados como venda |
| Limpeza | `test` e `cancelledAt` | Pedido de teste ou cancelado dentro da receita |
| Webhook | Assinaturas ativas | Assinatura removida, buraco de pedidos sem alerta |

Uma consulta mínima para conferir um mês já fechado (aqui, setembro de 2026), com os campos desta página, o filtro `created_at` e a paginação documentados na [consulta orders](https://shopify.dev/docs/api/admin-graphql/latest/queries/orders):

```graphql
query {
  orders(first: 50, query: "created_at:>=2026-09-01 created_at:<2026-10-01") {
    nodes {
      name
      test
      cancelledAt
      displayFinancialStatus
      totalPriceSet { shopMoney { amount currencyCode } }
      currentTotalPriceSet { shopMoney { amount currencyCode } }
      totalRefundedSet { shopMoney { amount } }
      currentShippingPriceSet { shopMoney { amount } }
    }
    pageInfo { hasNextPage endCursor }
  }
}
```

Cinquenta pedidos não fecham o mês: repita com `after: <endCursor>` até `hasNextPage` ser `false`, ou use bulk.

## Como corrigir?

Comece pela definição. "Receita da Shopify" pode ser `totalPriceSet` dos pedidos `PAID`, `currentTotalPriceSet` depois da devolução, `netPaymentSet` como caixa ou o subtotal sem frete. Escrever qual número responde a qual pergunta, e consultar sempre do mesmo jeito, é o que chamamos de camada semântica. Sem isso, cada consulta de um agente escolhe um campo, e o campo muda a resposta.

Na extração, cinco regras tiradas da documentação:

1. **Peça `read_all_orders` junto com `read_orders`** e confirme que o histórico passa de 60 dias ([access scopes](https://shopify.dev/docs/api/usage/access-scopes)).
2. **Grave os dois valores**, o original e o `current*`, e a data em que foram lidos.
3. **Grave em `shopMoney`**, com a moeda, e trate `presentmentMoney` como dado do cliente.
4. **Recarregue os pedidos com reembolso**, porque o valor atual do pedido antigo muda.
5. **Reconcilie por bulk** periodicamente, mesmo com webhook ativo.

O conector da Precisian para a Shopify está em liberação, sem data anunciada. Quando ele entra, o pedido vai para o lake de cada cliente, isolado na infraestrutura da Precisian, ao lado de Google Ads, Meta e as demais fontes. A definição de receita, com o campo, o status e a moeda de cada pergunta, fica na camada semântica, versionada, e a IA, o BI ou a automação do cliente consulta por MCP, API ou BI direto. Os mesmos problemas aparecem com outras plataformas, como mostramos em [a API da VTEX](https://precisian.io/blog/pt-BR/posts/api-da-vtex-dados-de-pedido/) e em [a API da Nuvemshop](https://precisian.io/blog/pt-BR/posts/api-da-nuvemshop-dados-de-pedido/). O que os servidores MCP das plataformas de loja respondem sobre venda está em [MCP de plataforma de e-commerce](https://precisian.io/blog/pt-BR/posts/mcp-de-plataforma-de-ecommerce/).

## Quando isso não tem conserto?

**Pedido apagado.** O que a loja apagou, ou que ninguém salvou antes de sair do alcance da API, não volta. O corte de 60 dias, ao contrário, tem conserto: conceder `read_all_orders` e ler o histórico de novo.

**Atribuição.** Os campos antigos de jornada, como `customerJourney`, `landingPageUrl` e `referrerUrl`, estão na lista de deprecados do [objeto Order](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order). O que o pedido ainda registra de origem é o `customerJourneySummary`, as visitas à loja antes da compra, e isso não é a venda que Google e Meta reivindicam. O cruzamento com mídia acontece fora da Shopify, como descrevemos em [dados de marketing no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/).

**Custo do produto e margem.** O objeto `Order` traz preço, desconto, frete e imposto, não o custo da mercadoria. Margem exige cruzar com o custo cadastrado no catálogo, o `unitCost` do [item de estoque](https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem), que pode exigir a permissão *"View product costs"*, ou com o ERP.

Quando a Precisian não é a resposta: se a loja vende só na Shopify, o time lê o relatório nativo e ninguém cruza com mídia, a pergunta já tem resposta dentro da própria Shopify.

## O que este artigo não cobre?

**Não cobre a escrita.** Criar pedido, editar e reembolsar usam mutações e `write_orders`.

**Não cobre outras APIs da Shopify**, como a Storefront API. Este texto trata só da Admin API GraphQL.

Se a receita da Shopify não bate entre o BI e o financeiro, o primeiro passo é comparar, no mesmo mês, `totalPriceSet` e `currentTotalPriceSet` dos pedidos pagos e ver quanto da distância é devolução. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.api-da-shopify-dados-de-pedido.texto#diagnostico), sem compromisso de contrato.
