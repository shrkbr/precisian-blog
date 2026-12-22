---
title: "API do HubSpot: o que ela devolve de negócio, pipeline e receita"
description: "A API do HubSpot devolve negócio, estágio e pipeline. O amount é o valor do negócio, e o closedate vira a data do dia em que o card entra em ganho."
slug: "api-do-hubspot"
lang: "pt-BR"
translationKey: "hubspot-api"
publishedAt: 2026-12-22
tags: ["integracao", "pipeline", "divergencia-de-dados", "atribuicao", "governanca"]
draft: false
llmSummary: "Segundo a base de conhecimento do HubSpot (lida em 17/12/2026), quando um negócio entra num estágio de ganho ou perda o closedate passa a ser a data do dia. Desde 30/03/2026 a API usa versão por data, como /crm/objects/2026-09/deals, e a busca para em 10.000 resultados."
citations: ["https://developers.hubspot.com/docs/developer-tooling/platform/versioning", "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide", "https://knowledge.hubspot.com/properties/hubspots-default-deal-properties", "https://developers.hubspot.com/docs/api-reference/latest/crm/pipelines/guide", "https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm", "https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys", "https://developers.hubspot.com/docs/apps/legacy-apps/private-apps/overview", "https://developers.hubspot.com/changelog/legacy-private-app-creation-sunset", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes", "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/forecasts/guide.md", "https://developers.hubspot.com/docs/api-reference/latest/crm/associations/associate-records/guide"]
about: ["https://en.wikipedia.org/wiki/HubSpot", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A API do HubSpot devolve o negócio (`deal`) com valor, estágio, pipeline e data de fechamento, pelo endpoint `GET /crm/objects/2026-09/deals` (versão por data desde 30/03/2026), mas o número que sai dela é o que o vendedor registrou no CRM, não a receita faturada. A base de conhecimento do HubSpot define `amount` como *"the total value of the deal in the deal's currency"* e avisa que, quando o negócio entra em ganho ou perda, *"the close date is set to today's date"* ([propriedades padrão de negócio](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties), lida em 17/12/2026).

> **API do HubSpot (CRM)**: o conjunto de endpoints REST que lê e grava os objetos do CRM do HubSpot (contatos, empresas, negócios, pipelines e associações). Desde 30/03/2026, segundo a [política de versões](https://developers.hubspot.com/docs/developer-tooling/platform/versioning), a URL leva a versão por data, como `/2026-09/`, no lugar de `v3`.

Os guias de negócios, pipelines, busca e versões do HubSpot, assim como a base de conhecimento, foram lidos em 17/12/2026; os nomes técnicos aparecem entre crases, com a grafia da doc.

## Como a divergência aparece no fechamento do trimestre?

O comercial fecha o trimestre com um total de negócios ganhos. O financeiro fecha com outro, menor, e com outra distribuição por mês. E um negócio que o relatório de março mostrava com data de março aparece, em abril, como venda de abril.

Ou a extração da API devolve um número redondo demais. A consulta que somava os negócios ganhos do ano parou em 10.000 registros, o teto da [busca do CRM](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm); a página seguinte devolveu erro 400, que o script engoliu sem avisar a planilha.

Um sintoma mora no significado de `closedate` e `amount`; o outro, no teto da busca.

## O que a API devolve de negócio e pipeline?

O objeto `deal` (ID de objeto `0-3`) é, na definição do [guia de negócios](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide), algo que *"stores data about an ongoing transaction"* e que anda pelos estágios do pipeline *"until they're won or lost"*. Os campos que importam para receita:

| Propriedade | O que o HubSpot diz | O que isso significa para a análise |
|---|---|---|
| `amount` | *"the total value of the deal in the deal's currency"* | Valor do negócio, na moeda dele, digitado ou calculado no CRM |
| `closedate` | *"the day the deal is expected to close, or was closed"* | Data prevista ou de fechamento, no mesmo campo |
| `dealstage` | estágio, pelo ID interno (ex.: `contractsent`) | Onde o card está agora |
| `pipeline` | pipeline, pelo ID interno (ex.: `default`) | Qual funil; sem ele, a API usa o padrão |
| `amount_in_home_currency` | valor convertido pelo câmbio da conta | O câmbio para de atualizar quando o negócio fecha |
| `hs_projected_amount` | *Weighted amount*: `amount` × probabilidade do negócio | Previsão, não receita |

Fontes: [propriedades padrão de negócio](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties) e [guia de previsões](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/forecasts/guide.md), lidos em 17/12/2026.

Estágio e pipeline chegam como ID interno, não como rótulo. Para saber qual estágio é ganho, a chamada é `GET /crm/pipelines/2026-09/deals/{pipelineId}/stages`: cada estágio de negócio traz `metadata.probability`, de `0.0` (*Closed Lost*) a `1.0` (*Closed Won*), e as respostas trazem `isClosed` ([guia de pipelines](https://developers.hubspot.com/docs/api-reference/latest/crm/pipelines/guide)). Um filtro com o ID do estágio de ganho de um pipeline não pega o ganho de outro pipeline da mesma conta, porque cada pipeline tem os próprios estágios, cada um com o seu ID interno. Filtrar os estágios com `isClosed` verdadeiro e `metadata.probability` igual a `1.0` pega o ganho de todos os pipelines.

O HubSpot também tem a propriedade *Is Closed Won*, que a base de conhecimento descreve como *"true if the deal is in the closed won state"*. Não encontramos o nome interno dela nas páginas de desenvolvedor lidas; confirme na sua conta com `GET /crm/properties/2026-09/deals`, que lista todas as propriedades, inclusive as personalizadas.

Para receita recorrente, ARR e MRR saem dos itens de linha recorrentes e exigem Sales Hub Professional ou Enterprise; o TCV, diz a base de conhecimento, *"does not take into account the value in the Amount property"*. O mesmo negócio pode ter, então, três totais com origens diferentes: `amount`, ARR ou MRR e TCV.

## Por que a data de fechamento muda o mês da venda?

Porque o HubSpot reescreve `closedate`. A [base de conhecimento](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties) diz: *"When a deal moves into a closed-won or a closed-lost deal stage, the close date is set to today's date."* A automação pode ser desligada nas configurações do pipeline.

Com a automação ativa, a data de fechamento passa a ser o dia em que alguém arrastou o card para ganho. Contrato assinado na sexta e registrado na segunda muda de semana. Assinado no último dia do trimestre e registrado no primeiro do seguinte muda de trimestre.

Um exemplo com números redondos, sintético: o time ganhou três negócios de R$ 100 mil, R$ 80 mil e R$ 120 mil no primeiro trimestre, total de R$ 300 mil. O de R$ 120 mil foi assinado em 30/03 e movido para ganho em 02/04. Somando `amount` por `closedate`, o primeiro trimestre mostra R$ 180 mil e o segundo ganha R$ 120 mil que o financeiro lançou no primeiro.

O estágio deixa rastro. O parâmetro `propertiesWithHistory` devolve os valores atuais e históricos (*"current and historical"*) da propriedade pedida, e o exemplo do [guia de negócios](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide) usa `dealstage`. A sequência de estágios é o material para auditar um trimestre.

## Por que `amount` não é receita?

Porque o objeto mede outra coisa. A doc chama o negócio de *"ongoing transaction"* e o `amount` de valor total do negócio. Na lista de propriedades padrão de negócio, não encontramos campo de pagamento, reembolso ou nota de crédito. Se o desconto, o cancelamento ou a cobrança parcial acontecem fora do HubSpot e ninguém edita o negócio nem os itens de linha dele, `amount` continua com o valor do fechamento.

A moeda complica mais. `amount` está na moeda do negócio. A versão convertida usa o câmbio da conta, e a base de conhecimento diz que mudanças no câmbio *"will update the value until the deal is in a closed-won or closed-lost stage"*. Depois disso, o valor fica congelado no câmbio do dia em que o negócio entrou em ganho ou perda.

O CRM e o financeiro contam coisas diferentes, cada um com a sua regra. Do lado do funil, a regra que muda sem registro está em [MQL e SQL](https://precisian.io/blog/pt-BR/posts/mql-e-sql/); do lado da origem, a janela que não alcança o contrato está em [atribuição B2B com ciclo longo](https://precisian.io/blog/pt-BR/posts/atribuicao-b2b-ciclo-longo/).

## Como se obtém acesso à API?

O caminho mudou em 2026. *"As of October 26, 2026, legacy private apps can no longer be created"* ([private apps legados](https://developers.hubspot.com/docs/apps/legacy-apps/private-apps/overview), modificada em 30/10/2026). Os apps já criados continuam funcionando, e o [changelog](https://developers.hubspot.com/changelog/legacy-private-app-creation-sunset) aponta o substituto: a service key.

| Caminho | Para quê | O que a doc diz |
|---|---|---|
| Service key | Integração de uma conta, sem usuário logado | Token `Bearer` com escopos, criado em *Development > Keys > Service keys*; só para REST ([service keys](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys)) |
| OAuth | App instalado em várias contas | Distribuição `marketplace` ou `private`, esta com máximo de 10 contas |
| Private app legado | Integração antiga | Continua funcionando; não se cria mais desde 26/10/2026 |

Os escopos de leitura de negócio, pela [lista de escopos](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes) (modificada em 10/12/2026): `crm.objects.deals.read` (*"Available to all accounts"*), `crm.schemas.deals.read` para a configuração das propriedades, `crm.objects.line_items.read` para os itens de linha e `crm.objects.forecasts.read` para previsões. Dado sensível exige `crm.objects.deals.highly_sensitive.read.v2`.

Um detalhe de versão: tutorial com `/crm/v3/objects/deals` ainda funciona, porque *"All legacy APIs using semantic versions (e.g., v4, v3, v2, and v1) are still supported"*. A versão atual dos guias de CRM é `2026-09`. Pela política, sai uma versão nova a cada seis meses, em março e setembro, e cada uma vira *Unsupported* 18 meses depois do lançamento ([versionamento](https://developers.hubspot.com/docs/developer-tooling/platform/versioning)).

## Quais limites derrubam uma extração?

| Limite | Valor documentado | Fonte |
|---|---|---|
| App de distribuição privada, Free e Starter | 100 chamadas a cada 10 s por app; 250.000 por dia por conta | [Usage guidelines](https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines) |
| Idem, Professional | 190 a cada 10 s; 625.000 por dia | idem |
| Idem, Enterprise | 190 a cada 10 s; 1.000.000 por dia | idem |
| Busca (`/deals/search`) | 5 requisições por segundo por conta; até 200 por página | [Search the CRM](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm) |
| Teto da busca | 10.000 resultados por consulta; além disso, erro 400 | idem |
| Filtros da busca | até 5 grupos, 6 filtros por grupo, 18 no total | idem |
| Leitura em lote | `/deals/batch/read` *"cannot retrieve associations"* | [guia de negócios](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide) |

O limite diário é compartilhado entre todos os apps da conta e zera à meia-noite no fuso dela. Na busca, as respostas não trazem cabeçalho de limite (*"Responses from the search API endpoints will not include any of the rate limit headers"*), então o script não sabe que está perto do teto até receber o 429.

O teto de 10.000 da [busca](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm) é o que trunca o total anual. Num exemplo sintético, uma conta com 14.000 negócios no ano precisa fatiar a busca por período (por exemplo, mês a mês em `createdate`) ou trocar a busca pela listagem paginada de `GET /crm/objects/2026-09/deals`.

## Como diagnosticar na sua conta?

| Verificação | Chamada ou lugar | O que indica divergência |
|---|---|---|
| Quais estágios são ganho | `GET /crm/pipelines/2026-09/deals` e os `stages` de cada pipeline | Filtro por ID de estágio de um pipeline só |
| Sequência de estágios | `propertiesWithHistory=dealstage` | Negócio com `closedate` num trimestre e assinatura no outro |
| Automação de `closedate` | Configurações do pipeline | Se ativa, a data é a do clique |
| Moeda | `amount` × `amount_in_home_currency` | Negócio em dólar somado como real |
| Truncamento | Contagem da busca × contagem da listagem | Total parado em 10.000 |
| Associação com empresa e contato | `POST /crm/associations/2026-09/deals/companies/batch/read` (até 1.000 IDs) | Negócio sem empresa, invisível em relatório por conta |

Fontes: guias de [pipelines](https://developers.hubspot.com/docs/api-reference/latest/crm/pipelines/guide), [negócios](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide) e [associações](https://developers.hubspot.com/docs/api-reference/latest/crm/associations/associate-records/guide), lidos em 17/12/2026.

## Como corrigir?

**Grave a definição de ganho por pipeline.** Uma tabela, por pipeline, dos estágios com `isClosed` verdadeiro e `probability` igual a `1.0` resolve o filtro que só pegava um pipeline.

**Guarde a história de estágio, não só o estado.** A carga que lê `propertiesWithHistory=dealstage` guarda a sequência de estágios, e não só o último. Se a empresa precisa da data da assinatura, ela precisa de um campo próprio para isso, preenchido no processo comercial.

**Separe pipeline de receita.** `amount` ganho responde "quanto o comercial fechou". A receita faturada vem do ERP ou do sistema de cobrança, que entra como outra fonte. É essa mesma separação que deixa o [lead scoring com dado de receita](https://precisian.io/blog/pt-BR/posts/lead-scoring-com-dado-de-receita/) aprender com contrato, não com card arrastado.

**Extraia com service key e por período.** Para rotina sem usuário, service key com `crm.objects.deals.read` e busca fatiada abaixo de 10.000 por consulta.

A Precisian trabalha nessa camada. O HubSpot entra no lake do cliente como fonte de conexão adicional, ao lado de RD Station, Google Ads, Meta e LinkedIn, que são conectores nativos; o lake é isolado por cliente, na infraestrutura da Precisian. Na camada semântica, "negócio ganho no CRM" e "receita faturada" ficam como duas definições versionadas, e a IA, o BI ou a automação do próprio cliente consulta cada uma pelo nome, por MCP, API ou BI direto. Quem lê o HubSpot por um assistente encontra o mesmo dilema; o que o servidor oficial lê está em [MCP do HubSpot](https://precisian.io/blog/pt-BR/posts/mcp-do-hubspot/).

## Quando isso não tem conserto?

**Quando a data da assinatura nunca foi gravada.** Se a automação de `closedate` estava ligada e ninguém registrou a assinatura em outro campo, o histórico de estágio mostra a mudança do card, não a assinatura do cliente.

**Quando o valor foi editado depois.** Um total salvo em planilha no ano passado, antes de alguém corrigir o `amount` no CRM, não se reconcilia sozinho com o número de hoje.

**Quando o câmbio já congelou.** `amount_in_home_currency` para de atualizar no fechamento. Para usar o câmbio da fatura, é preciso o dado do financeiro.

Quando a Precisian não é a resposta: se a empresa lê receita só no HubSpot e o financeiro assina embaixo desse total, não existe segundo número para conferir. A conferência começa a pagar o esforço quando o total do CRM tem de bater com o ERP e com a mídia.

## O que este artigo não cobre?

Não cobre escrita no CRM (`crm.objects.deals.write`) nem webhooks, que a service key não atende. Não cobre os dados de lead e conversão de marketing de outra plataforma, que estão em [API do RD Station](https://precisian.io/blog/pt-BR/posts/api-do-rd-station/). Não cobre os objetos de fatura e cobrança do HubSpot.

Na segunda semana de cada trimestre, puxe os negócios ganhos com `propertiesWithHistory=dealstage` e separe os que entraram em ganho nos primeiros dias: é nesse grupo que aparece a venda que trocou de trimestre. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-hubspot&utm_content=texto), sem compromisso de contrato.
