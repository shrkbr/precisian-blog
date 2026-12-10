---
title: "API do SAP: como tirar dado de pedido e faturamento do ERP"
description: "No S/4HANA, pedido e faturamento saem por APIs OData diferentes, com cenários de comunicação diferentes. O líquido da fatura exclui o imposto."
slug: "api-do-sap-dados-de-venda"
lang: "pt-BR"
translationKey: "api-do-sap-dados-de-venda"
publishedAt: 2026-12-10
tags: ["erp", "integracao", "divergencia-de-dados", "camada-semantica", "contrato-de-dados"]
draft: false
llmSummary: "No SAP S/4HANA Cloud, o pedido de venda sai pela API OData API_SALES_ORDER_SRV (cenário SAP_COM_0109) e o faturamento pela API_BILLING_DOCUMENT_SRV (cenário SAP_COM_0120). O TotalNetAmount da fatura exclui imposto sobre vendas, que fica em TaxAmount (help.sap.com, lido em 10/12/2026)."
citations: ["https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/00d244581efca007e10000000a441470.html?locale=en-US&version=2608.500", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/28d644581efca007e10000000a441470.html?locale=en-US&version=2608.500", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/a5550ea977b24a6eb6ce1ce832088567.html?locale=en-US", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/fe6f3eda2f914d81b512493fd79e9769.html?locale=en-US&version=2608.500", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/cb3caf09bd6749c59f0765981032b74e.html?locale=en-US&version=2608.500", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/69bd2e81cb394eb0b3d8eae85d6b4517.html?locale=en-US&version=2608.500", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/375d4067cd114126b7360761637b30f4.html?locale=en-US", "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/19d48293097f4a2589433856b034dfa5/00d244581efca007e10000000a441470.html?locale=en-US&version=2025.002", "https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/60c7a0b745bd486589f05a1da77041f3.html?locale=en-US", "https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/a0a1affa1e3046a282129f28de6b1bb9.html?locale=en-US", "https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/464e336342aa43dfac4f659c62fbdeb2.html?locale=en-US"]
about: ["https://en.wikipedia.org/wiki/SAP_S/4HANA", "https://en.wikipedia.org/wiki/Open_Data_Protocol", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: regua
---
No SAP S/4HANA, pedido e faturamento são duas APIs diferentes, liberadas por dois cenários de comunicação diferentes: o pedido de venda sai pela `API_SALES_ORDER_SRV` (cenário `SAP_COM_0109`) e o documento de faturamento pela `API_BILLING_DOCUMENT_SRV` (cenário `SAP_COM_0120`), segundo o [help.sap.com](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/fe6f3eda2f914d81b512493fd79e9769.html?locale=en-US&version=2608.500), lido em 10/12/2026. Uma integração que só ligou o primeiro arranjo lê pedido e não vê documento de faturamento. E o valor líquido da fatura exclui o imposto.

> **API do SAP para dado de venda**: conjunto de serviços OData que o SAP expõe para sistemas externos lerem documentos comerciais. No S/4HANA, pedido, faturamento e devolução têm serviço, entidade e cenário de comunicação próprios. No SAP Business One, o acesso é pelo Service Layer, sobre HTTP e OData.

## Como o problema aparece?

O time de marketing pede ao TI "a venda do SAP" para cruzar com a mídia. Chega uma extração com o total de pedidos do mês. O financeiro olha e diz que o número não é o faturamento. O comercial olha e diz que faltam as devoluções. Os três estão certos, porque cada um está falando de um documento diferente do mesmo ERP.

Um sintoma comum é um número de "receita" que fica acima do fechamento contábil, com uma diferença que muda de mês para mês e que ninguém consegue explicar linha a linha. A diferença vem da entidade que foi somada. Quando esse número alimenta o ROAS da mídia ou a resposta de um agente de IA, a sobra entra direto na decisão de orçamento.

## O que a API de pedido de venda devolve?

A `API_SALES_ORDER_SRV`, título "Sales Order (A2X, OData V2)", é um serviço síncrono para criar, ler, atualizar e apagar pedido de venda a partir de sistema externo ([help.sap.com](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/00d244581efca007e10000000a441470.html?locale=en-US&version=2608.500), versão 2608, lida em 10/12/2026). O esquema fica em `/sap/opu/odata/SAP/API_SALES_ORDER_SRV/$metadata`. O cabeçalho é a entidade `A_SalesOrder`, e os itens vêm em `A_SalesOrderItem`.

Os campos que importam para quem soma venda estão na [página do cabeçalho](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/28d644581efca007e10000000a441470.html?locale=en-US&version=2608.500):

| Campo | O que a doc diz | Por que importa |
|---|---|---|
| `TotalNetAmount` | "The total value of all items in the sales order, after any discounts and surcharges" | É o valor do pedido, na moeda do documento. A definição não menciona imposto |
| `TransactionCurrency` | Moeda do pedido | Pedido em moeda estrangeira não soma direto com o resto |
| `OverallOrdReltdBillgStatus` | Indica se o faturamento já aconteceu | Separa pedido faturado de pedido ainda em aberto |
| `OverallSDDocumentRejectionSts` | Status de rejeição | Pedido rejeitado continua existindo como registro |
| `HeaderBillingBlockReason` | Bloqueio de faturamento do pedido inteiro | Separa pedido com faturamento bloqueado do pedido liberado |
| `OverallDeliveryStatus` | Status de entrega | Mostra o andamento da entrega do pedido |

Existe também a versão OData V4, "Sales Order (A2X, OData V4)", no grupo de serviço `API_SalesOrder` ([help.sap.com](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/10ec8998a151440795e797cb098321bb.html?locale=en-US&version=2608.500)). O cenário `SAP_COM_0109` cobre as duas versões.

A doc lista restrições que mudam o que você enxerga: a API só processa o cenário "sell from stock", não processa pedido do tipo PBS nem da categoria I (pedido sem cobrança, que tem API própria). Se a sua operação usa pedido de terceiros, em que o fornecedor entrega direto ao cliente, parte da venda pode estar fora desse serviço.

## O que a API de faturamento devolve, e por que ela é outra?

O documento de faturamento sai pela `API_BILLING_DOCUMENT_SRV`, "Billing Document - Read, Cancel, GetPDF". Ela lê, cancela e baixa o PDF da fatura, e exige o cenário `SAP_COM_0120`, não o `SAP_COM_0109` do pedido ([help.sap.com](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/fe6f3eda2f914d81b512493fd79e9769.html?locale=en-US&version=2608.500)). A autenticação aceita "Basic Authentication or Authentication with Certificate, and Authentication with OAuth 2.0".

A regra de acesso está escrita na [página de cenários](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/a5550ea977b24a6eb6ce1ce832088567.html?locale=en-US): "APIs usually come with a predefined communication scenario. To use the APIs, you first need to create a communication arrangement based on the communication scenario." Pedido e faturamento exigem, portanto, dois arranjos.

O cabeçalho é `A_BillingDocument`, e é aqui que o imposto aparece ([help.sap.com](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/cb3caf09bd6749c59f0765981032b74e.html?locale=en-US&version=2608.500), lido em 10/12/2026):

| Campo | O que a doc diz |
|---|---|
| `TotalNetAmount` | "Net monetary value of the billing document (in document currency). Includes surcharges and discounts (if any), but doesn't include sales taxes." |
| `TaxAmount` | "The total sales taxes, expressed in the document currency" |
| `TotalGrossAmount` | "Total gross amount of the billing document" |
| `BillingDocumentIsCancelled` | Flag de cancelamento |
| `CancelledBillingDocument` | Número do documento cancelado |
| `BillingDocumentType` | Tipo; a doc cita "F2 invoice" e "G2 credit memo" |
| `BillingDocumentDate` | "The date on which the billing document is processed and booked for accounting purposes" |

O campo `TotalNetAmount` tem o mesmo nome no pedido e na fatura, com definições diferentes. Quem junta as duas tabelas por nome de coluna mistura um valor sem menção a imposto com um valor que exclui imposto de forma explícita.

## E devolução, crédito e cancelamento?

Cada um é outro documento. A devolução tem API própria, `API_CUSTOMER_RETURN_SRV` ([help.sap.com](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/69bd2e81cb394eb0b3d8eae85d6b4517.html?locale=en-US&version=2608.500), lida em 10/12/2026), com a entidade `A_CustomerReturnOverviewStatus` para status logístico e de reembolso. Os cenários também são outros: `SAP_COM_0157` (Customer Return Integration), `SAP_COM_0158` (Credit Memo Request Integration) e `SAP_COM_0159` (Debit Memo Request Integration), segundo a [lista oficial](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/375d4067cd114126b7360761637b30f4.html?locale=en-US).

A nota de crédito emitida volta como documento de faturamento, com tipo próprio (o "G2 credit memo" do exemplo da doc). Somar todos os `A_BillingDocument` do mês sem separar por `BillingDocumentType` e `SDDocumentCategory` mistura fatura e nota de crédito no mesmo total. Se a nota de crédito vier com valor positivo, a soma superestima a receita. A doc não diz o sinal, então confira na sua instância.

A própria SAP deixa um aviso no campo `InvoiceClearingStatus`, que vem errado ou vazio em casos como parcelamento e finance externo: "Do not base business decisions on this clearing status field." Uma conta de "faturado e recebido" montada sobre esse campo herda o erro.

## Como diagnosticar onde o número se perde?

Um exemplo com números redondos, sintético, para um mês de uma indústria que vende direto. Neste exemplo, o valor do pedido foi tratado como sem imposto para a conta fechar; a doc do pedido não diz se ele inclui imposto, então confira na sua instância.

| Leitura | Onde sai | Valor |
|---|---|---|
| Soma dos pedidos do mês | `A_SalesOrder.TotalNetAmount` | R$ 100.000 |
| Pedidos ainda não faturados | `OverallOrdReltdBillgStatus` em aberto | − R$ 12.000 |
| Faturas emitidas desses pedidos | `A_BillingDocument.TotalNetAmount`, tipo F2 | R$ 88.000 |
| Faturas canceladas | `BillingDocumentIsCancelled` | − R$ 3.000 |
| Notas de crédito por devolução | tipo G2 | − R$ 5.000 |
| Líquido faturado, sem imposto | | R$ 80.000 |

A conta fecha linha a linha, e a mesma operação passa a ter três números de "venda" (o pedido, o faturado e o faturado líquido), todos lidos da API, todos corretos para a pergunta de cada um. O imposto da fatura fica em `TaxAmount`, fora do líquido. No pedido, a doc não diz.

O roteiro para achar a sua diferença:

| Verificação | Onde olhar | O que indica divergência |
|---|---|---|
| Quais arranjos existem | Arranjos de comunicação da instância | Só `SAP_COM_0109` ativo: essa integração não tem acesso à API de faturamento |
| Qual entidade foi somada | A query da integração | `A_SalesOrder` chamado de "faturamento" |
| Pedido em aberto | `OverallOrdReltdBillgStatus` | Pedido somado como venda antes de faturar |
| Cancelamento | `BillingDocumentIsCancelled`, `CancelledBillingDocument` | Fatura cancelada somada junto com a válida |
| Crédito | `BillingDocumentType`, `SDDocumentCategory` | Nota de crédito somada como receita ou com sinal trocado |
| Imposto | `TaxAmount` × `TotalGrossAmount` | Comparação de bruto com líquido |
| Moeda | `TransactionCurrency` | Moedas diferentes somadas no mesmo total |
| Data | `BillingDocumentDate` × data do pedido | Fatura de pedido do mês anterior caindo no mês errado |

Antes de usar o roteiro, abra uma nota G2 conhecida e veja com que sinal o `TotalNetAmount` dela volta; a linha de crédito da soma depende disso.

Um detalhe de execução: a API de pedido usa o cabeçalho `sap-message` para avisar que um campo foi descartado mesmo com a requisição dando certo, e quem olha só o código de status perde esse aviso.

## Como corrigir?

**1. Peça os dois arranjos, e o de devolução se houver.** `SAP_COM_0109` para pedido, `SAP_COM_0120` para faturamento, `SAP_COM_0157` para devolução. Sem eles, a integração responde só a uma das três perguntas.

**2. Escreva qual documento é "venda" para cada área.** Marketing em geral pergunta pelo pedido, porque é o que a campanha gerou. O financeiro quer o faturado líquido. As duas definições são legítimas, desde que cada uma tenha nome próprio e nenhuma se chame só "receita". A regra de uma definição só por métrica está em [mesma definição de receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/).

**3. Monte o faturado líquido como fórmula explícita.** Faturas válidas (`BillingDocumentIsCancelled` falso), menos notas de crédito pelo tipo, em `TotalNetAmount`, por `BillingDocumentDate`, separado por `TransactionCurrency`. O imposto entra só se a pergunta for bruto.

**4. No on-premise, o caminho é outro.** O S/4HANA on-premise usa o mesmo serviço, mas ele é registrado e ativado no SAP Gateway, e a API exige objetos de autorização como `S_SERVICE`, `V_VBAK_AAT`, `V_VBAK_VKO` e `V_VBAK_APM` ([help.sap.com, 2025 FPS02](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/19d48293097f4a2589433856b034dfa5/00d244581efca007e10000000a441470.html?locale=en-US&version=2025.002)). O pedido ao TI muda de "crie o arranjo" para "ative o serviço e dê a autorização".

**5. No Business One, o acesso é por sessão.** O [Service Layer](https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/60c7a0b745bd486589f05a1da77041f3.html?locale=en-US) expõe OData v3 em `/b1s/v1` e v4 em `/b1s/v2`. O login é `POST /b1s/v1/Login` com `CompanyDB`, `UserName` e `Password`, que devolve o cookie `B1SESSION`; o exemplo da doc mostra `SessionTimeout: 30` ([login](https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/a0a1affa1e3046a282129f28de6b1bb9.html?locale=en-US)). Pedido, fatura, nota de crédito e devolução são entidades separadas: `Orders`, `Invoices`, `CreditNotes` e `Returns` ([lista de entidades](https://help.sap.com/docs/SAP_BUSINESS_ONE/f110a154dd0f4c20bf7f3ebca9eeb794/464e336342aa43dfac4f659c62fbdeb2.html?locale=en-US)). A mesma lógica de "pedido não é fatura" vale aqui. Os nomes dos campos de valor do Business One não estavam nas páginas que lemos; confira na API Reference antes de mapear.

A mesma armadilha em ERP brasileiro, com campo e tabela do Protheus, está em [API do TOTVS](https://precisian.io/blog/pt-BR/posts/api-do-totvs-dados-de-venda/), e o panorama de Bling, Omie e Olist em [o que o ERP devolve de dado de venda](https://precisian.io/blog/pt-BR/posts/o-que-o-erp-devolve-de-dado-de-venda/).

## Onde a Precisian entra?

O SAP está na lista de fontes que a Precisian conecta de forma automatizada, com Google Ads, Meta, LinkedIn, VTEX e RD Station. O dado que sai dele vai para um lake exclusivo do cliente, hospedado pela Precisian, sem dividir banco com outra empresa. "Pedido", "faturado líquido" e "receita com imposto" viram três definições com nome próprio na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), versionadas e auditáveis, e cada área consulta a sua sem renomear a da outra. A IA, o BI ou a automação do cliente lê essas definições pelo servidor MCP ou pela API. A Precisian não opera mídia nem entrega painel.

## Quando isso não tem conserto?

**Quando a venda não passa pelo SAP.** Na indústria que vende por distribuidor, o pedido do SAP é sell-in. O que o consumidor comprou mora no sistema do distribuidor ou do varejo, e o pedido do SAP não registra essa venda. O caminho está em [dados de sell-out](https://precisian.io/blog/pt-BR/posts/dados-de-sell-out/) e no [panorama de dados na indústria](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-industria/).

**Quando a pergunta é receita contábil.** Este artigo para no documento de faturamento. Receita reconhecida pela contabilidade é outra pergunta, e as páginas de API que lemos não tratam dela.

**Quando o contrato não cobre o acesso.** Licenciamento e uso indireto são questão contratual com a SAP. Nenhuma das páginas de API que lemos trata do assunto. Confirme com a SAP, antes de abrir a integração, o que o seu contrato prevê para sistemas externos que leem ou criam documentos.

**Quando o cenário não é suportado.** Pedido da categoria I ou do tipo PBS não passa pela `API_SALES_ORDER_SRV`. Pedido da categoria I (sem cobrança) tem API própria, segundo a doc. Para o tipo PBS, a página não indica alternativa.

## O que este artigo não cobre?

Não ensina a criar o arranjo de comunicação passo a passo, que muda por versão. Não cobre SAP ECC. As páginas do SAP Business Accelerator Hub (api.sap.com) não foram lidas para este artigo; tudo aqui vem do [help.sap.com](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/00d244581efca007e10000000a441470.html?locale=en-US&version=2608.500), conferido em 10/12/2026, nas versões indicadas em cada link. Não trata de preço nem de regra de licença.

---

Se o total de "venda do SAP" que chega ao marketing fica acima do fechamento, conte quantos pedidos do mês ainda estão com `OverallOrdReltdBillgStatus` em aberto e quantas notas G2 a soma ignorou. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-sap-dados-de-venda&utm_content=texto), sem compromisso de contrato.
