---
title: "API do Mercado Pago: o que ela devolve de pagamento, taxa e estorno"
description: "A API do Mercado Pago devolve o pagamento em GET /v1/payments/{id}: valor do produto, total pago, valor líquido e data de liberação, em campos separados."
slug: "api-do-mercado-pago"
lang: "pt-BR"
translationKey: "api-do-mercado-pago"
publishedAt: 2026-12-22
tags: ["integracao", "divergencia-de-dados", "ecommerce", "pipeline", "contrato-de-dados"]
draft: false
llmSummary: "Segundo a referência do Mercado Pago lida em 17/12/2026, GET /v1/payments/{id} separa transaction_amount (custo do produto), total_paid_amount (total pago) e net_received_amount (líquido); money_release_date marca a liberação. Para integração nova, a doc recomenda a Orders API."
citations: ["https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get", "https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/overview.md", "https://www.mercadopago.com.br/developers/pt/docs/your-integrations/notifications/webhooks", "https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/create-payment/post", "https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/search-payments/get", "https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/create-refund/post", "https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/chargebacks/get-chargeback/get", "https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/additional-content/reports/released-money/introduction.md", "https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/additional-content/reports/released-money/report-fields.md", "https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/additional-content/reports/account-money/introduction.md", "https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/integration-configuration/integrate-pix.md", "https://www.mercadopago.com.br/developers/pt/docs/your-integrations/credentials.md", "https://www.mercadopago.com.br/developers/pt/docs/mcp-server/overview", "https://www.mercadopago.com.br/developers/pt/docs/mcp-server/tools.md"]
about: ["https://pt.wikipedia.org/wiki/Mercado_Pago", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A API do Mercado Pago devolve cada pagamento em `GET /v1/payments/{id}`, e o mesmo pagamento traz três valores diferentes: `transaction_amount` (custo do produto), `transaction_details.total_paid_amount` (o que o comprador pagou) e `transaction_details.net_received_amount` (o valor líquido que fica para o vendedor). O status `approved` diz que o pagamento foi aprovado; a data em que o dinheiro fica disponível é outro campo, `money_release_date` ([referência "Obter pagamento"](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get), lida em 17/12/2026).

> **API de pagamentos do Mercado Pago**: o conjunto de endpoints sob `https://api.mercadopago.com/v1/payments` que cria, consulta, busca e reembolsa pagamentos, autenticado com o Access Token da aplicação no header `Authorization: Bearer`. Para integração nova da Checkout Transparente, a própria documentação recomenda a Orders API.

Para quem começa agora, isso muda o projeto. A página da Checkout Transparente diz que *"Mercado Pago now offers a new API for Checkout Transparente integrations"* e que, *"if you are starting a new integration, we recommend using the Orders API"* ([visão geral](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/overview.md)). Na tabela de webhooks, o tópico `payment` aparece marcado como **(legacy)**, e o tópico novo é `orders` ([Webhooks](https://www.mercadopago.com.br/developers/pt/docs/your-integrations/notifications/webhooks)). A Payments API segue documentada, e é dela que este post trata.

## Qual é o sintoma?

A loja fechou o mês com um número de pedidos. O GA4 contou outro número de compras. O relatório do Mercado Pago mostra um total aprovado, e o financeiro, olhando o saldo disponível, chega a um quarto valor.

As quatro contas estão certas. Cada número mede uma etapa diferente do mesmo dinheiro: o pedido criado, o pagamento aprovado, o valor líquido depois das taxas e o dinheiro liberado para saque. A API entrega as três últimas etapas em campos e datas separados, e o pedido fica do lado da loja, ligado pelo `external_reference`; quem extrai só um desses números chama esse um de "receita".

## O que o endpoint de pagamento devolve?

A [referência "Obter pagamento"](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get) descreve os campos abaixo. A tabela junta os que mudam o número de receita.

| Campo | Descrição na doc | O que ele mede |
|---|---|---|
| `transaction_amount` | "Custo do produto" | O valor da venda |
| `transaction_details.total_paid_amount` | "Valor total cobrado ao pagador" | O que saiu do bolso do comprador, com o que ele pagou a mais |
| `transaction_details.net_received_amount` | "Valor líquido recebido" | O que fica para o vendedor |
| `transaction_amount_refunded` | Valor reembolsado | O que já voltou ao comprador |
| `date_approved` | Data de aprovação | Quando o pagamento foi aprovado |
| `money_release_date` | "Data em que o pagamento é liquidado e o dinheiro é disponibilizado na conta Mercado Pago do Collector" | Quando vira saldo disponível |
| `money_release_schema` | Identifica o "PNF (pagamento no fluxo)" | Venda parcelada liberada mês a mês |
| `external_reference` | "referência externa do pagamento" | A chave que liga o pagamento ao pedido da loja |
| `operation_type` | `regular_payment`, `recurring_payment`, `money_transfer`, `pos_payment`, `account_fund` e outros | Separa venda de transferência e recarga |

Sobre datas, a doc avisa que *"um pagamento pode ser gerado em um estado intermediário e depois aprovado, portanto, a data de criação nem sempre coincidirá com a data de aprovação"* ([Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get)). E sobre o comprador, que *"por razões de segurança, os dados pessoais do pagador são retornados como null na resposta"*.

As taxas ficam em `fee_details`, uma lista com `type`, `amount` e `fee_payer`. Os tipos incluem `mercadopago_fee` ("Taxa pelo uso do Mercado Pago"), `financing_fee` ("Custo do financiamento"), `shipping_fee`, `application_fee` ("Comissão do marketplace"), `coupon_fee` e `discount_fee`; `fee_payer` diz se quem assumiu a taxa foi o vendedor (`collector`) ou o comprador (`payer`). Esse objeto está documentado na resposta de [criar pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/create-payment/post); a lista de respostas da página "Obter pagamento" não o mostra, então confira na sua própria chamada se ele volta.

## Quais status um pagamento pode ter?

O campo `status` tem nove valores na [referência](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get), e `status_detail` detalha cada um:

| `status` | Definição da doc |
|---|---|
| `pending` | O usuário ainda não concluiu o pagamento |
| `approved` | "aprovado e creditado com sucesso" |
| `authorized` | "autorizado, mas ainda não foi capturado" |
| `in_process` | "em análise" |
| `in_mediation` | "o usuário iniciou uma disputa" |
| `rejected` | Rejeitado |
| `cancelled` | "cancelado por uma das partes ou expirou" |
| `refunded` | Reembolsado |
| `charged_back` | "um chargeback foi aplicado no cartão" |

Entre os valores de `status_detail` que a referência lista estão `accredited`, `partially_refunded`, `pending_capture`, `pending_waiting_transfer`, `pending_waiting_payment`, `pending_review_manual`, `expired`, `by_collector`, `by_payer`, `bpp_refunded`, `cc_rejected_insufficient_amount` e `cc_rejected_high_risk`. Para alguns, a descrição já diz a que `status` pertencem: `by_collector`, `by_payer` e `expired` trazem a condição *"caso o status seja"* `cancelled`, e `expired` é o pagamento *"cancelado após ficar com status pendente por 30 dias"* ([Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get)). Para `charged_back`, o `status_detail` dá o desfecho: `in_process`, `settled` ou `reimbursed`.

O reembolso parcial tem `status_detail` próprio, `partially_refunded`, e o valor devolvido fica em `transaction_amount_refunded`: quem soma `transaction_amount` sem descontar esse campo conta o valor cheio. No chargeback, `settled` vale quando *"o dinheiro foi retido após um processo de estorno"* e `reimbursed` quando *"o dinheiro foi devolvido após um processo de estorno"*.

## Por que o pagamento aprovado não é o dinheiro na conta?

Porque aprovação e liberação são eventos diferentes, com datas diferentes. `date_approved` marca a aprovação; `money_release_date` marca quando o dinheiro fica disponível, e numa venda no fluxo (`money_release_schema`), *"as parcelas recebidas por um vendedor são liberadas com o passar dos meses"* ([Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get)). Uma venda parcelada pode virar saldo meses depois da aprovação.

O próprio relatório de liberações avisa que *"the total amount indicated in the report may not always coincide with your total balance or the total amount in billing reports"*. Em reclamação ou disputa, o valor fica retido até a mediação e aparece com o prefixo `reserve-` ([Relatório de Liberações](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/additional-content/reports/released-money/introduction.md)).

O Pix acrescenta a etapa anterior. A cobrança Pix expira em **24 horas** por padrão, ajustável por `date_of_expiration` entre 30 minutos e 30 dias ([integração Pix](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/integration-configuration/integrate-pix.md)). Um QR Code gerado e não pago dentro do prazo não chega a `approved`; a referência define `cancelled` como *"cancelado por uma das partes ou expirou"*. Se o GA4 registrou a compra na geração do QR, contou uma venda que não existiu, o mecanismo descrito em [o Pix quebra o purchase do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/).

Para ver as etapas se separarem, um caso hipotético, com números inventados. A loja cria 100 pedidos no mês. Dez QR Codes de Pix expiram sem pagamento e não chegam a `approved`, e restam 90 pagamentos `approved`. Dois deles recebem reembolso integral e passam a `refunded`, e restam 88. Desses 88, parte tem `money_release_date` no mês seguinte. Pedidos (100), aprovados no dia (90), aprovados no fechamento (88) e dinheiro liberado no mês (menos de 88) são quatro totais do mesmo mês, cada um com sua data de corte.

## Como buscar pagamentos de um período?

Com `GET /v1/payments/search` ([Buscar pagamentos](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/search-payments/get)). A escolha que define o número é o `range`: ele aceita `date_created` (o padrão), `date_last_updated`, `date_approved` e `money_release_date`, com `begin_date` e `end_date` em ISO 8601 ou relativos, como `NOW-30DAYS`. O mesmo mês buscado por `date_created` e por `money_release_date` pode devolver conjuntos diferentes de pagamentos.

A busca filtra por `external_reference`, `collector.id`, `payer.id`, `store_id` e `pos_id`, ordena por `sort` e pagina por `paging.limit` e `paging.offset` (o exemplo de resposta usa `"limit": 30`). Dois erros documentados limitam a extração: o `9062`, *"Invalid range interval - Must be less than 365 days"*, e o `1000`, *"Number of rows exceeded the limits"*, sem que a página diga qual é o limite. Também não encontramos, nas páginas lidas, o limite de taxa da API de pagamentos.

## Como o reembolso e o chargeback aparecem?

O reembolso é criado em `POST /v1/payments/{id}/refunds`, com o header obrigatório `X-Idempotency-Key`. Sem `amount` no corpo, *"criará um reembolso integral"* ([Criar reembolso](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/create-refund/post)). A resposta traz `id`, `payment_id`, `amount` e `source`, que diz quem originou o reembolso.

O chargeback tem endpoint próprio, `GET /v1/chargebacks/{id}` ([Obter chargeback](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/chargebacks/get-chargeback/get)). O campo `payments` pode listar vários pagamentos, em *"compras de um carrinho ou um pacote"*, e `amount` é o *"valor total disputado"*. Outros campos: `coverage_applied` (com cobertura, *"o dinheiro não é congelado e o vendedor está protegido"*), `documentation_status` e `date_documentation_deadline`. Como um chargeback pode cobrir vários pagamentos, somar o `amount` do chargeback a cada pagamento conta a disputa mais de uma vez.

## Como diagnosticar a sua extração?

| Verificação | Onde olhar | O que indica divergência | Fonte |
|---|---|---|---|
| Qual valor virou "receita" | Coluna gravada: `transaction_amount`, `total_paid_amount` ou `net_received_amount` | Bruto, pago e líquido misturados no mesmo relatório | [Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get) |
| Janela da busca | `range` da chamada de busca | Mês por criação comparado com mês por liberação | [Buscar pagamentos](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/search-payments/get) |
| Reembolso parcial | `partially_refunded` e `transaction_amount_refunded` | Venda somada pelo valor cheio | [Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get) |
| Desfecho do chargeback | `status_detail` de `charged_back` | `settled` e `reimbursed` tratados como iguais | [Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get) |
| Tipo de operação | `operation_type` | Transferência ou recarga contada como venda | [Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get) |
| Ligação com o pedido | `external_reference` vazio | Pagamento que não cruza com pedido nenhum | [Obter pagamento](https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-api-payments/get-payment/get) |
| Tópico do webhook | `payment` ou `orders` | Integração nova escutando o tópico legado | [Webhooks](https://www.mercadopago.com.br/developers/pt/docs/your-integrations/notifications/webhooks) |

O webhook só avisa: o corpo traz `type`, `action` e `data.id`, e os dados completos vêm de uma chamada ao endpoint do recurso. O Mercado Pago espera confirmação em 22 segundos e, sem ela, reenvia *"a cada 15 minutos"* ([Webhooks](https://www.mercadopago.com.br/developers/pt/docs/your-integrations/notifications/webhooks)). Por isso a notificação serve de gatilho, e a busca periódica serve de conferência.

## Como corrigir?

1. **Grave os três valores e as duas datas.** `transaction_amount`, `total_paid_amount`, `net_received_amount`, `date_approved` e `money_release_date` em cada linha. Escolher qual deles é "receita" vem depois, e por escrito.
2. **Recarregue pelo `date_last_updated`.** Reembolso e chargeback mudam o status de pagamentos antigos. Uma busca com `range=date_last_updated` traz o que mudou desde a última carga, respeitando a janela abaixo de 365 dias.
3. **Cruze com o pedido pelo `external_reference`.** É o campo que a doc oferece para ligar pagamento e pedido. A mesma ligação do lado da loja está em [a API da Shopify e os dados de pedido](https://precisian.io/blog/pt-BR/posts/api-da-shopify-dados-de-pedido/), e do lado do marketplace em [a API do Mercado Livre](https://precisian.io/blog/pt-BR/posts/api-do-mercado-livre-dados-de-venda/).
4. **Feche o caixa pelo relatório de liberações.** O endpoint `/v1/account/release_report` gera o relatório com `GROSS_AMOUNT`, `MP_FEE_AMOUNT`, `FINANCING_FEE_AMOUNT`, `NET_CREDIT_AMOUNT` e `DATE`, este definido como o *"moment when this transaction impacts the available balance"* ([campos do relatório](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/additional-content/reports/released-money/report-fields.md)). Configurar `frequency` *"does not mean that the report will be generated automatically"*: o agendamento precisa ser ativado.

Cada área da empresa usa um desses números, e o problema começa quando duas delas usam o mesmo nome para valores diferentes. Como fixar qual campo responde a "faturamento", "receita líquida" e "caixa" está em [uma só definição de receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/). Quando o pagamento é dividido entre vendedores, a `application_fee` entra na conta, como mostra [split de pagamento no e-commerce](https://precisian.io/blog/pt-BR/posts/split-payment-ecommerce/).

## O MCP do Mercado Pago responde quanto a loja vendeu?

Não, pelas 13 ferramentas listadas na doc em 17/12/2026. O Mercado Pago tem um MCP oficial, o "Mercado Pago MCP Server", remoto, para Cursor, VS Code, Windsurf, Cline, Claude e ChatGPT ([visão geral do MCP](https://www.mercadopago.com.br/developers/pt/docs/mcp-server/overview)). A lista tem 13 ferramentas, todas de integração e teste: `search-documentation`, `quality_checklist`, `quality_evaluation`, `save_webhook`, `notifications_history_diagnostics`, `create_test_user`, `add_money_test_user`, `get_credentials`, `create_application`, `application_list`, `list_test_orders`, `simulate_test_order_status` e `search_order_logs` ([ferramentas](https://www.mercadopago.com.br/developers/pt/docs/mcp-server/tools.md)).

Nenhuma delas lê pagamento de produção, taxa ou liberação. `list_test_orders` lê só orders de teste, e `search_order_logs` devolve metadados e *"never shows bodies or headers"*. O MCP serve para construir a integração; a pergunta de receita continua indo para a API de pagamentos e para os relatórios. Não encontramos a data de lançamento do servidor.

## Quando isso não tem conserto?

**Quando a busca bate no limite sem dizer qual é.** O erro `1000` não traz o número de linhas permitido. Uma conta com muito volume precisa fatiar a janela até a busca voltar, e o relatório de liberações passa a ser a fonte do fechamento.

**Quando a credencial é renovada sem aviso ao time de dados.** Renovar troca o par inteiro de credenciais e quebra a integração até a troca no código ([Credenciais](https://www.mercadopago.com.br/developers/pt/docs/your-integrations/credentials.md)).

**Quando a loja aceita mais de um meio de pagamento.** O boleto de outro emissor ou o cartão de outra maquininha não aparecem em `/v1/payments`, e o total do mês depende de juntar essas fontes.

**Em conta de teste.** Os relatórios saem sem dados em conta de teste ([Account money](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-payments/additional-content/reports/account-money/introduction.md)), então a conferência do fechamento só acontece em produção.

## Onde a Precisian entra?

No cruzamento entre o pagamento e o pedido. VTEX e Magento têm conector pronto na Precisian; o Mercado Pago não está no catálogo e pode ser conectado pela API, depois de validação técnica, no lake próprio de cada cliente, isolado na infraestrutura da Precisian. Ali, faturamento, receita líquida e caixa ficam como três definições versionadas na camada semântica, presas a `transaction_amount`, `net_received_amount` e `money_release_date`, e a IA, o BI ou a automação da empresa lê essas definições pelo servidor MCP ou pela API. Se todo o recebimento passa pelo Mercado Pago e o relatório de liberações já fecha o caixa, o próprio painel responde.

## O que este artigo não cobre?

**A Orders API em detalhe.** É a recomendação da doc para integração nova e tem objeto, status e webhook próprios.

**Assinaturas.** Os tópicos `subscription_authorized_payment` e `subscription_preapproval` têm regras próprias. A cobrança e o estorno vistos pelo lado do Stripe estão em [a API do Stripe](https://precisian.io/blog/pt-BR/posts/api-do-stripe/), e a venda de infoproduto com garantia em [a API da Hotmart](https://precisian.io/blog/pt-BR/posts/api-da-hotmart/).

Rode a busca do mesmo mês duas vezes, uma com `range=date_approved` e outra com `range=money_release_date`, e anote a distância entre as duas somas de `net_received_amount`. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.api-do-mercado-pago.texto#diagnostico), sem compromisso de contrato.
