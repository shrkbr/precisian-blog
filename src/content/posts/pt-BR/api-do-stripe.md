---
title: "API do Stripe: o que ela devolve de cobrança, taxa e receita líquida"
description: "A API do Stripe registra cada cobrança em balance transactions, com amount, fee e net. A charge sozinha não desconta reembolso nem contestação."
slug: "api-do-stripe"
lang: "pt-BR"
translationKey: "api-do-stripe"
publishedAt: 2026-12-22
tags: ["integracao", "divergencia-de-dados", "pipeline", "contrato-de-dados", "custo"]
draft: false
llmSummary: "Segundo a referência da API do Stripe lida em 17/12/2026, cada balance transaction traz amount (bruto), fee (taxa) e net (amount - fee), na menor unidade da moeda, e o balance_transaction de uma charge não inclui reembolsos nem contestações. O MRR vem do Stripe Billing, não dos objetos de pagamento."
citations: ["https://docs.stripe.com/api/balance_transactions/object", "https://docs.stripe.com/reports/reporting-categories", "https://docs.stripe.com/api/payment_intents/object", "https://docs.stripe.com/api/charges/object", "https://docs.stripe.com/api/refunds/object", "https://docs.stripe.com/api/disputes/object", "https://docs.stripe.com/api/payouts/object", "https://docs.stripe.com/api/reporting/report_run/object", "https://docs.stripe.com/reports/report-types/balance", "https://docs.stripe.com/reports/report-types/payout-reconciliation", "https://docs.stripe.com/reports/api", "https://docs.stripe.com/data/metrics", "https://docs.stripe.com/keys/restricted-api-keys", "https://docs.stripe.com/rate-limits", "https://docs.stripe.com/api/versioning", "https://docs.stripe.com/billing/subscriptions/analytics", "https://docs.stripe.com/revenue-recognition", "https://docs.stripe.com/data/api/queries", "https://docs.stripe.com/api/v2/data/analytics/metric-query-results/create"]
about: ["https://en.wikipedia.org/wiki/Stripe%2C_Inc.", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
A API do Stripe devolve a cobrança no PaymentIntent e na Charge, mas o valor líquido de cada movimento está em outro objeto, a balance transaction: `amount` é o bruto, `fee` é a taxa e `net` é *"`amount` - `fee`"*, tudo na menor unidade da moeda ([Balance Transaction](https://docs.stripe.com/api/balance_transactions/object), lida em 17/12/2026). O `balance_transaction` de uma charge mostra o impacto dela no saldo *"not including refunds or disputes"* ([Charge](https://docs.stripe.com/api/charges/object)). O MRR não sai desses objetos de pagamento: vem do Stripe Billing, e a Metrics API, que o devolve por chamada, só existe em versões `.preview`; a receita reconhecida é outro produto, o Revenue Recognition.

A versão mais recente da API na leitura, em 17/12/2026, era a `2026-11-18.endive` ([Versionamento](https://docs.stripe.com/api/versioning)).

> **Balance transaction**: o registro de cada movimento que altera o saldo de uma conta Stripe (cobrança, reembolso, contestação, taxa, repasse). Traz o bruto (`amount`), a taxa (`fee`), o líquido (`net`), a data em que o dinheiro fica disponível (`available_on`), um `type` técnico e uma `reporting_category` contábil.

## Qual é o sintoma?

A soma das cobranças `succeeded` do mês dá um número. O saldo que caiu no banco dá outro, menor. O MRR do Dashboard dá um terceiro, que não se parece com nenhum dos dois. E o relatório que alguém montou em cima da API, puxando charges, diz que o mês foi melhor do que o financeiro acha que foi.

Os quatro números saem do mesmo Stripe e medem coisas diferentes: o que foi cobrado, o que ficou depois de taxa, reembolso e contestação, o que foi repassado ao banco e quanto vale a base de assinaturas normalizada por mês. A API separa cada um em objeto e campo próprios.

## O que cada objeto da API devolve?

| Objeto | Campos e status que importam | O que ele mede | Fonte |
|---|---|---|---|
| PaymentIntent | `status`: `requires_payment_method`, `requires_confirmation`, `requires_action`, `processing`, `requires_capture`, `canceled`, `succeeded`; `amount_received`; `latest_charge` | A intenção de cobrar e o que foi recebido | [PaymentIntent](https://docs.stripe.com/api/payment_intents/object) |
| Charge | `status`: `succeeded`, `pending`, `failed`; `amount_refunded`; `disputed`; `captured`; `balance_transaction` | Uma tentativa de cobrança no cartão ou meio de pagamento | [Charge](https://docs.stripe.com/api/charges/object) |
| Refund | `status`: `pending`, `requires_action`, `succeeded`, `failed`, `canceled`; `balance_transaction` próprio | O reembolso, com movimento de saldo separado | [Refund](https://docs.stripe.com/api/refunds/object) |
| Dispute | `status` de `warning_needs_response` a `won`, `lost` e `prevented`; `balance_transactions` (*"funds withdrawn and reinstated"*) | A contestação e o dinheiro retirado ou devolvido | [Dispute](https://docs.stripe.com/api/disputes/object) |
| Payout | `status`: `paid`, `pending`, `in_transit`, `canceled`, `failed` | O repasse para a conta bancária | [Payout](https://docs.stripe.com/api/payouts/object) |
| Balance transaction | `amount`, `fee`, `fee_details`, `net`, `available_on`, `status` (`available` ou `pending`), `type`, `reporting_category` | O efeito de cada movimento no saldo | [Balance Transaction](https://docs.stripe.com/api/balance_transactions/object) |

Os valores vêm na menor unidade da moeda, que no real é o centavo. A doc define `amount` como *"Gross amount of this transaction (in the smallest currency unit)"*. Um sistema que grava `10000` sem dividir por cem registra R$ 10.000 onde entraram R$ 100.

## Por que a charge não mostra a receita líquida?

Porque o reembolso e a contestação viram balance transactions próprias, e o `balance_transaction` da charge não as inclui. Segundo a doc da [Charge](https://docs.stripe.com/api/charges/object), o campo mostra *"the impact of this charge on your account balance (not including refunds or disputes)"*.

Agora uma conta hipotética, com valores e taxa inventados (não é a tabela de preços do Stripe). Uma cobrança de R$ 100,00 gera uma balance transaction com `amount` 10000, `fee` 400 e `net` 9600. Dias depois, o cliente recebe R$ 30,00 de volta. O reembolso gera outra balance transaction, que tira R$ 30,00 (3000 centavos) do saldo. Supondo que o reembolso não mexa na taxa, o líquido da venda passa a ser 9600 - 3000 = 6600 centavos, ou R$ 66,00. Quem lê só a charge continua vendo R$ 96,00 de líquido, e a diferença de R$ 30,00 fica fora do relatório.

A charge até mostra `amount_refunded` e `disputed`, mas como atributo da cobrança; o movimento de saldo do reembolso, com `available_on` própria, está na balance transaction do refund. Para fechar o mês, a unidade de conta é a balance transaction.

## Qual a diferença entre type e reporting_category?

O `type` é técnico e tem uma lista longa: `charge`, `payment`, `refund`, `payment_refund`, `adjustment`, `payout`, `stripe_fee`, `stripe_fx_fee`, `reserve_hold`, `reserve_release`, `application_fee` e outros ([Balance Transaction](https://docs.stripe.com/api/balance_transactions/object)). A `reporting_category` agrupa esses tipos *"ao fornecer um agrupamento mais útil para a maioria das finalidades financeiras"* ([categorias de relatório](https://docs.stripe.com/reports/reporting-categories)).

| `type` | `reporting_category` |
|---|---|
| `charge` e `payment` | `charge` |
| `refund` e `payment_refund` | `refund` |
| `stripe_fee` | `fee` |
| `application_fee` | `platform_earning` |
| `adjustment` | Separado em contestação, anulação de contestação e reembolso com falha |

Fonte da tabela: [categorias de relatório do Stripe](https://docs.stripe.com/reports/reporting-categories). Um relatório que filtra `type = charge` perde as cobranças que a API registra como `payment`, e um que soma todo `adjustment` como contestação mistura três coisas. A escolha entre as duas colunas precisa estar escrita, para que a extração, o BI e o agente de IA usem a mesma.

## Quais datas a API usa?

Três, e elas podem cair em dias diferentes. A data de criação da cobrança, a data em que o líquido fica disponível no saldo (`available_on`, *"the date that the transaction's net funds become available in the Stripe balance"*) e a data do repasse ao banco ([Balance Transaction](https://docs.stripe.com/api/balance_transactions/object)).

O repasse ainda pode mudar de status depois de pago. A doc do [Payout](https://docs.stripe.com/api/payouts/object) avisa: *"Some payouts that fail might initially show as `paid`, then change to `failed`"*. Um caixa conciliado no dia do repasse pode precisar ser reaberto.

Para contas brasileiras há um detalhe a mais. A coluna `regulatory_tag` dos relatórios de reconciliação *"is only populated for Brazilian accounts"*, e com repasse automático sai um payout separado por tag regulatória ([reconciliação de repasses](https://docs.stripe.com/reports/report-types/payout-reconciliation)). Um mesmo dia pode ter mais de um repasse, e somar um só deles dá um caixa menor que o real.

## Quais são os limites da API?

| Limite | Valor | Fonte |
|---|---|---|
| Global, produção | 100 solicitações por segundo | [Rate limits](https://docs.stripe.com/rate-limits) |
| Global, área restrita (sandbox) | 25 por segundo | [Rate limits](https://docs.stripe.com/rate-limits) |
| Por endpoint | 25 por segundo, salvo indicação | [Rate limits](https://docs.stripe.com/rate-limits) |
| Search API | 20 leituras por segundo | [Rate limits](https://docs.stripe.com/rate-limits) |
| Concorrência | 50 requisições em andamento | [Rate limits](https://docs.stripe.com/rate-limits) |
| Alocação de leitura | Média de 500 leituras por transação em 30 dias, mínimo de 10.000 por mês | [Rate limits](https://docs.stripe.com/rate-limits) |

Passar do limite devolve `429 Too Many Requests` com o header `Stripe-Rate-Limited-Reason`. A mesma página diz que os produtos de dados e de relatórios ficam fora da alocação de leitura e aponta Sigma ou Data Pipeline como opções *"mais eficientes para tarefas de análise com uso intensivo de dados"*.

## Como diagnosticar a sua extração?

| Verificação | Onde olhar | O que indica divergência | Fonte |
|---|---|---|---|
| Unidade de conta | O relatório soma charges ou balance transactions? | Receita líquida sem reembolso e contestação | [Charge](https://docs.stripe.com/api/charges/object) |
| Unidade monetária | `amount` gravado como está | R$ 10.000 registrado onde entraram R$ 100 | [Balance Transaction](https://docs.stripe.com/api/balance_transactions/object) |
| Coluna de agrupamento | Filtro por `type` ou por `reporting_category` | `payment` fora da conta, `adjustment` misturado | [categorias](https://docs.stripe.com/reports/reporting-categories) |
| Data do mês | Criação, `available_on` ou repasse | Mês de venda comparado com mês de caixa | [Balance Transaction](https://docs.stripe.com/api/balance_transactions/object) |
| Repasse | Payouts lidos uma vez só | `paid` que virou `failed` depois | [Payout](https://docs.stripe.com/api/payouts/object) |
| Versão | Header `Stripe-Version` ausente | A chamada segue a versão padrão da conta | [Versionamento](https://docs.stripe.com/api/versioning) |

Desde a `2024-09-30.acacia`, o Stripe lança versões mensais sem quebra e, duas vezes por ano, uma versão principal com mudanças que quebram. Curl, CLI e webhooks usam a versão padrão da conta, salvo o header `Stripe-Version` ([Versionamento](https://docs.stripe.com/api/versioning)).

## Como corrigir?

1. **Leia as balance transactions, não só as charges.** Grave `amount`, `fee`, `net`, `available_on`, `type` e `reporting_category` de cada uma, ligadas à cobrança de origem.
2. **Use o Report Run para histórico.** O relatório é assíncrono: o `reporting.report_run` nasce `pending` e termina `succeeded`, com um arquivo em `result`, ou `failed` ([Report Run](https://docs.stripe.com/api/reporting/report_run/object)). Tipos como `balance.summary.1`, `balance_change_from_activity.itemized.1` ([saldo](https://docs.stripe.com/reports/report-types/balance)) e `payout_reconciliation.itemized.1` ([reconciliação](https://docs.stripe.com/reports/report-types/payout-reconciliation)) cobrem o fechamento sem gastar a alocação de leitura.
3. **Dê à extração uma chave restrita.** A chave restrita começa com `rk_live_` ou `rk_test_` e define, por recurso, Nenhuma, Leitura ou Gravação; *"as permissões de escrita implicam permissões de leitura"* ([chaves restritas](https://docs.stripe.com/keys/restricted-api-keys)). Para extrair, Leitura basta.
4. **Fixe a versão.** Envie `Stripe-Version` em toda chamada, para que a mudança de versão da conta não troque o formato do dado sem aviso.

Com esses quatro passos, "quanto entrou" passa a fechar com o extrato do banco. A pergunta "quanto vendemos" ainda depende do que a empresa chama de venda: o mesmo problema, do lado do Mercado Pago, aparece em [a API do Mercado Pago](https://precisian.io/blog/pt-BR/posts/api-do-mercado-pago/).

## E o MRR, sai da API de pagamentos?

Não dos objetos de pagamento. O MRR vem do Stripe Billing e é definido como *"the sum of the monthly-normalized value of all your `active` and `past_due` subscriptions"*, sem impostos, planos sem cobrança e produtos medidos por uso ([análise de assinaturas](https://docs.stripe.com/billing/subscriptions/analytics)). A configuração dele fica em Billing overview › Configure, e mudanças levam de 24 a 48 horas. E o fuso muda o mês: relatório pronto sai em UTC, gráfico sai no fuso da conta, e a doc avisa que *"monthly totals might not match exactly"*.

A receita por competência é um terceiro produto, o [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition). E a Metrics API, que devolve métricas definidas pelo Stripe, só existe em versões `.preview`, de `2026-04-22.preview` a `2026-12-02.preview` ([referência da Metrics API](https://docs.stripe.com/api/v2/data/analytics/metric-query-results/create)).

O que cada escolha de configuração faz com o número está em [MRR e ARR](https://precisian.io/blog/pt-BR/posts/mrr-e-arr/), e a separação entre cancelamento e falha de cobrança em [churn rate em SaaS](https://precisian.io/blog/pt-BR/posts/churn-rate-saas/). Quem pergunta o MRR a um agente de IA pelo servidor oficial, pela ferramenta `stripe_analytics` (em Public preview na doc lida em 17/12/2026), recebe a definição do Stripe, como mostra [o MCP do Stripe](https://precisian.io/blog/pt-BR/posts/mcp-do-stripe/).

## Quando isso não tem conserto?

**Quando há receita fora da conta Stripe.** Contrato faturado por boleto ou transferência direta não gera balance transaction, e o MRR do Billing também não o enxerga.

**Quando o repasse falha depois de pago.** O payout que vai de `paid` a `failed` muda um caixa já fechado. Como a doc prevê essa troca, a conciliação precisa reler os repasses dos dias anteriores.

**Quando a definição de MRR do financeiro não existe na configuração.** O Billing oferece opções de tratamento de desconto. Uma regra que a configuração do Billing não oferece fica registrada fora do Stripe.

## Onde a Precisian entra?

O MRR do financeiro e o do Billing podem ser números diferentes; o problema é quando só um deles está escrito. A camada semântica da Precisian guarda os dois lado a lado, versionados, junto com a receita bruta em `amount`, a líquida em `net` e o agrupamento por `reporting_category`. O Stripe chega ao lake do cliente, isolado na infraestrutura da Precisian, como conexão adicional; a mídia que explica a venda vem dos conectores nativos de Google Ads, Meta e LinkedIn. Essas definições ficam abertas, pelo servidor MCP e pela API, para o agente de IA, o BI ou a automação do cliente. Quando a receita inteira passa pelo Stripe e o MRR do Billing é o que o financeiro usa, a reconciliação de repasses do Stripe já basta. Os indicadores de SaaS que juntam billing, mídia e CRM estão em [dados de marketing em SaaS](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

## O que este artigo não cobre?

**A escrita.** Criar cobrança, reembolso ou assinatura pede outras permissões e outra discussão de risco.

**O Stripe Connect.** Plataformas que repassam a vendedores têm taxas de aplicação e saldos por conta conectada, com regras próprias.

**A Queries API.** O SQL livre sobre os dados da conta é um terceiro produto de dados; a página da Stripe diz que ele não tem cobrança até 23/02/2027 e que a cobrança por uso começa em 24/02/2027 ([Queries API](https://docs.stripe.com/data/api/queries)).

Se o relatório do mês soma charges, refaça a mesma soma pelas balance transactions do período e anote quanto da diferença vem de `refund` e quanto de contestação. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-stripe&utm_content=texto), sem compromisso de contrato.
