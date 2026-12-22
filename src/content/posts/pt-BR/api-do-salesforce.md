---
title: "API do Salesforce: como tirar oportunidade e receita do CRM"
description: "A API REST do Salesforce (v68.0) devolve oportunidades por SOQL em lotes de 2.000. O Amount é valor estimado de venda, não receita reconhecida."
slug: "api-do-salesforce"
lang: "pt-BR"
translationKey: "salesforce-api"
publishedAt: 2026-12-22
tags: ["integracao", "pipeline", "divergencia-de-dados", "camada-semantica", "auditoria"]
draft: false
llmSummary: "A API REST do Salesforce, na versão v68.0 (Winter '27), devolve oportunidades por SOQL em GET /services/data/v68.0/query, até 2.000 registros por lote. O campo Amount é descrito pela Salesforce como 'Estimated total sale amount', segundo a doc lida em 17/12/2026."
citations: ["https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query.html", "https://developer.salesforce.com/docs/platform/api-rest/guide/intro-rest-compatible-editions.html", "https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html", "https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-bulkapi.html", "https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-intro.html", "https://developer.salesforce.com/docs/platform/api-asynch/guide/query-create-job.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html", "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-querying-currency-fields.html", "https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html", "https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available"]
about: ["https://pt.wikipedia.org/wiki/Salesforce", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
Para tirar oportunidade e receita do Salesforce, a via é a REST API, hoje na versão `v68.0` (Winter '27): uma consulta SOQL em `GET /services/data/v68.0/query?q=...` sobre o objeto `Opportunity` devolve `Amount`, `StageName`, `IsWon` e `CloseDate` em lotes de até 2.000 registros ([REST API, Query](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query.html), lida em 17/12/2026). Acima disso, a Salesforce indica a Bulk API 2.0. O que volta é a venda como o CRM a registra: a própria Salesforce descreve `Amount` como *"Estimated total sale amount"* ([OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)).

> **API do Salesforce**: o conjunto de interfaces da Salesforce Platform (REST, SOAP, Bulk API 2.0) que lê e grava registros de uma org por HTTP, com token OAuth 2.0 emitido para uma External Client App ou um app conectado ([REST API, OAuth](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html), lida em 17/12/2026).

A referência de objetos, a página de limites e o guia da REST API foram consultados em 17/12/2026; objeto, campo e mensagem de erro seguem a grafia da Salesforce.

## Como o problema aparece no fim do trimestre?

O comercial fecha o trimestre no Salesforce com um total de oportunidades ganhas. O financeiro fecha o mesmo trimestre com outro número, menor, e o marketing precisa decidir qual dos dois usar para calcular o custo por venda. A extração roda todo dia, ninguém mexeu nela, e a diferença muda de tamanho de um mês para o outro.

Há um segundo sintoma, mais discreto: a integração começa a falhar com `REQUEST_LIMIT_EXCEEDED` quando as requisições longas passam de [25 simultâneas](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html), e o ERP e a ferramenta de automação, que usam a mesma org, caem junto.

O primeiro nasce do que `Amount` significa; o segundo, de quantas integrações dividem a mesma org.

## O que a API devolve de oportunidade?

O objeto `Opportunity` é definido como *"a sale or pending deal"*, uma venda ou negociação pendente ([Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)). Em 17/12/2026 a página de referência do objeto lista tipo e propriedades de cada campo, mas sem descrição; os significados abaixo vêm das páginas dos objetos relacionados, que trazem texto.

| Campo | Tipo | O que a Salesforce diz | Fonte |
|---|---|---|---|
| `Amount` | currency | *"Estimated total sale amount"* | [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html) |
| `ExpectedRevenue` | currency, sem Create/Update | *"Calculated revenue based on the `Amount` and `Probability` fields"* | [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html) |
| `StageName` | picklist | O estágio; ganho e fechado derivam dele | [OpportunityStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html) |
| `IsWon`, `IsClosed` | boolean, sem Update | Preenchidos pelo estágio | [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html) |
| `CloseDate` | date | Data de fechamento | [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html) |
| `HasOpportunityLineItem` | boolean | Indica linha de produto | [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html) |

A consulta mínima de ganhos do trimestre fica assim:

```sql
SELECT Id, Name, Amount, StageName, CloseDate, HasOpportunityLineItem
FROM Opportunity
WHERE IsWon = true AND CloseDate = LAST_QUARTER
```

A resposta traz `totalSize`, `done`, `nextRecordsUrl` e `records`. Com `done: false`, a extração segue o `nextRecordsUrl` até o fim. Espaço na query vai como `+` ou `%20`, e query malformada devolve `MALFORMED_QUERY` ([Query](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query.html)).

Para histórico, a Salesforce escreve que *"Any data operation that includes more than 2,000 records is a good candidate for Bulk API 2.0"* ([Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-intro.html)). O job de consulta nasce em `POST /services/data/vXX.X/jobs/query`, com `operation` igual a `query` ou `queryAll` (que inclui registros excluídos), e devolve só CSV ([Create a Query Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/query-create-job.html)). A doc avisa: *"Salesforce doesn't guarantee a service level agreement."*

## Por que oportunidade ganha não é receita reconhecida?

A Salesforce não escreve essa frase. É a nossa leitura de três trechos da documentação: `Opportunity` é *"a sale or pending deal"*, `Amount` é *"Estimated total sale amount"*, e a data de reconhecimento de receita mora no item de produto, no campo `ServiceDate`, descrito como *"Date when the product revenue will be recognized and the product quantity will be shipped"* ([OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html)). O CRM registra a venda combinada. A nota emitida, o pagamento recebido e o cancelamento vivem em outro sistema.

Dentro do próprio Salesforce, três mecanismos mudam o que `Amount` quer dizer.

**Ganho é configuração da org.** `IsWon` vem do estágio, e a doc do `OpportunityStage` diz que *"Multiple opportunity stage values can represent a won opportunity"* ([OpportunityStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html)). Duas orgs com o mesmo `IsWon = true` podem estar contando coisas diferentes.

**Produto troca a origem do valor.** *"Creating an OpportunityLineItem increments the Opportunity `Amount` value by the `TotalPrice`"*, e *"The Opportunity `Amount` becomes a read-only field when the opportunity has line items. The API ignores any attempt to update this field… Update requests aren't rejected, but the updated value is ignored"* ([OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html)). Numa mesma extração convivem valores digitados pelo vendedor e valores calculados do catálogo, e a integração que tenta corrigir `Amount` recebe sucesso sem que nada mude.

**Moeda e split mudam a soma.** Com multimoeda, *"currency data returned by using an aggregate function, such as `SUM()` or `MAX()`, is in the org's default currency"*, e o resultado agregado não aceita `convertCurrency()`. Sem advanced currency management, *"the most recent conversion date entered is used"* ([Currency Fields](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-querying-currency-fields.html)). Já o `OpportunitySplit` *"credits one or more opportunity team members with a portion of the opportunity amount"* ([OpportunitySplit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html)): uma soma de splits responde quanto crédito cada membro do time recebeu, que é outra pergunta.

Um exemplo com números sintéticos: a org tem real como moeda padrão e fecha em março uma oportunidade de US$ 10.000. Sem advanced currency management, um `SUM(Amount)` agrupado converte pela última taxa cadastrada. Se a última taxa cadastrada equivale a R$ 5,00 por dólar, o relatório mostra R$ 50.000; se a taxa do mês do fechamento equivalia a R$ 5,40, o valor naquela data seria R$ 54.000. A diferença de R$ 4.000 não aparece em lugar nenhum da resposta.

## Como se obtém acesso à API do Salesforce?

Primeiro, a edição. *"API access is enabled by default in Enterprise, Performance, Unlimited, and Developer Edition orgs"*, e *"Professional Edition orgs can add API access as an add-on"* ([Editions](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-rest-compatible-editions.html)). Org sem API devolve `API_DISABLED_FOR_ORG`. O usuário da integração precisa da permissão **API Enabled**, e existe a licença **Salesforce Integration** para usuário só de API (mesma página).

Depois, o app. A doc da REST API manda usar *"either an external client app or a connected app and an OAuth 2.0 authorization flow"*, e avisa: *"Creating connected apps is restricted as of Spring '26. You can continue to use existing connected apps… However, we recommend using external client apps instead"* ([OAuth and Connected Apps](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html)). Para integração nova, a recomendação da Salesforce é a External Client App. A lista de fluxos OAuth fica na central de ajuda da Salesforce, que não renderizou na nossa leitura; por isso este post não detalha nenhum deles.

O token da API não é o do MCP. No anúncio do servidor MCP hospedado, a Salesforce escreve: *"A new OAuth scope provides access to MCP, but not our existing REST APIs"* ([anúncio do GA](https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available)). O que o servidor MCP lê, e com qual permissão, está em [MCP do Salesforce](https://precisian.io/blog/pt-BR/posts/mcp-do-salesforce/).

## Quantas chamadas a API aceita por dia?

A cota é da org, em 24 horas, e *"Limits and allocations are not on a per-user basis"* ([API Request Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html)). A fórmula para Enterprise, Unlimited e Performance é `100,000 + (number of licenses x calls per license type) + purchased API Call Add-Ons`.

| Edição | Chamadas por licença Salesforce (24 h) | Total |
|---|---|---|
| Developer Edition | N/A | 15.000 |
| Enterprise; Professional com API | 1.000 | 100.000 + licenças × valor por tipo |
| Unlimited; Performance | 5.000 | mesma fórmula |

O exemplo da própria doc: Enterprise com 15 licenças Salesforce tem 115.000 chamadas (100.000 + 15 × 1.000). Entram na conta REST, SOAP, Bulk API, Bulk API 2.0 e as chamadas de pacotes gerenciados instalados. Requisições de 20 segundos ou mais ficam limitadas a 25 simultâneas em produção ([API Request Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html)).

A Bulk API 2.0 tem teto próprio: 10.000 jobs de consulta e 1 TB de resultado em 24 horas, e *"In Bulk API 2.0, only ingest jobs consume batches. Query jobs don't."* O resultado fica disponível por 7 dias ([Bulk API Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-bulkapi.html)).

## Como diagnosticar a extração na sua org?

| Verificação | Consulta ou lugar | O que indica divergência |
|---|---|---|
| O que conta como ganho | `SELECT MasterLabel, ApiName, IsWon, IsClosed, DefaultProbability FROM OpportunityStage` | Mais de um estágio com `IsWon = true` |
| Valor digitado × catálogo | `SELECT HasOpportunityLineItem, COUNT(Id), SUM(Amount) FROM Opportunity WHERE IsWon = true AND CloseDate = LAST_QUARTER GROUP BY HasOpportunityLineItem` | As duas origens somadas no mesmo total |
| Moeda | `CurrencyIsoCode` na consulta e taxa usada | Agregado convertido pela última taxa, não pela do fechamento |
| Data de receita | `ServiceDate` em `OpportunityLineItem` | Receita prevista para outro mês que o `CloseDate` |
| Mudança depois do fechamento | `OpportunityHistory` (`Amount`, `StageName`, `CloseDate`) | Ganho reaberto ou valor alterado após a carga |
| Cota | cabeçalho `Sforce-Limit-Info` e recurso `/limits` | Extração disputando cota com outras integrações |

Fontes: [OpportunityStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html), [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html), [API Request Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html).

O `OpportunityHistory` é somente leitura e é apagado junto com a oportunidade; `PrevAmount` e `PrevCloseDate` existem desde a API 50.0 e vêm nulos em registros anteriores ao Winter '21 ([OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)).

## Como corrigir?

**Grave a regra junto com o número.** Guarde `StageName`, `IsWon`, `HasOpportunityLineItem`, `CurrencyIsoCode` e a data da extração em cada linha. Sem isso, um total de ganhos de março não diz se veio de catálogo, de digitação ou de conversão cambial.

**Defina ganho pela tabela de estágios da sua org.** A lista de estágios com `IsWon = true` é decisão do time de vendas, e muda. Quando muda, o histórico precisa saber qual lista valia em cada período.

**Separe três números.** Pipeline ponderado (`ExpectedRevenue`), venda fechada (`Amount` de oportunidade ganha) e receita reconhecida (nota ou ERP, com `ServiceDate` como ponte quando há produto). É a mesma separação entre o lead que o marketing aprova e o que vendas aceita, discutida em [MQL e SQL](https://precisian.io/blog/pt-BR/posts/mql-e-sql/), aplicada ao outro lado do funil.

**Respeite a cota da org.** Histórico vai por Bulk API 2.0, que não consome lote em job de consulta; a carga diária vai pela REST com filtro de `CloseDate`, lendo `Sforce-Limit-Info` a cada resposta.

Para valer igual no CRM, no ERP e na mídia, essas definições ficam fora do Salesforce, versionadas numa camada semântica. Na Precisian, o Salesforce entra no lake de cada cliente como conexão adicional, ao lado das fontes nativas de mídia e de pedido, num ambiente isolado na infraestrutura da Precisian. A definição de ganho, de venda fechada e de receita reconhecida fica versionada na camada semântica, e a IA, o BI ou a automação do próprio cliente consultam por MCP, API ou BI direto. O cruzamento com o custo de mídia de um ciclo de vendas longo está em [atribuição B2B em ciclo longo](https://precisian.io/blog/pt-BR/posts/atribuicao-b2b-ciclo-longo/).

## Quando isso não tem conserto?

**Histórico de estágio que não foi guardado.** Se a oportunidade foi excluída, o `OpportunityHistory` foi junto. E o valor anterior de registros anteriores ao Winter '21 vem nulo ([OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)).

**Valor digitado sem produto.** Quando o vendedor digita `Amount` à mão, não existe `ServiceDate` nem preço de catálogo para reconstruir a receita. A ponte com o financeiro precisa de outra chave, como o número do pedido ou do contrato.

**Câmbio de agregado.** Sem advanced currency management, a SOQL agregada converte pela taxa mais recente. Refazer o passado com a taxa da época exige ter guardado a taxa.

**Quando a Precisian não faz falta.** Se o Salesforce é o sistema que o financeiro também usa para fechar receita, e ninguém precisa cruzar o CRM com mídia nem com ERP, a reconciliação não tem com quem acontecer.

## O que este artigo não cobre?

Não cobre escrita pela API, os fluxos OAuth um a um nem o modelo de previsão (`ForecastCategory`). A pontuação de lead com receita fechada está em [lead scoring com dado de receita](https://precisian.io/blog/pt-BR/posts/lead-scoring-com-dado-de-receita/), e a mesma pergunta para outro CRM, em [API do HubSpot](https://precisian.io/blog/pt-BR/posts/api-do-hubspot/).

Rode hoje o agrupamento por `HasOpportunityLineItem` sobre os ganhos do último trimestre e anote quanto do total foi digitado e quanto veio do catálogo: é o primeiro número a levar para a reunião de receita. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-salesforce&utm_content=texto), sem compromisso de contrato.
