---
title: "API do Google Analytics: o que a Data API do GA4 devolve (e por que o número muda)"
description: "A Data API do GA4 devolve um agregado que pode vir com avisos de limiar, linha (other) e amostragem. Cota: 200 mil tokens por dia na propriedade padrão."
slug: "api-do-google-analytics"
lang: "pt-BR"
translationKey: "ga4-data-api"
publishedAt: 2026-12-08
tags: ["ga4", "integracao", "divergencia-de-dados", "pipeline", "camada-semantica", "dados-para-ia"]
draft: false
llmSummary: "Segundo a documentação da Google Analytics Data API v1 (lida em 08/12/2026), o runReport devolve até 250.000 linhas por requisição e cada resposta pode trazer os avisos subjectToThresholding, dataLossFromOtherRow e samplingMetadatas; a propriedade padrão tem 200.000 tokens de cota Core por dia."
citations: ["https://developers.google.com/analytics/devguides/reporting/data/v1/rest", "https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport", "https://developers.google.com/analytics/devguides/reporting/data/v1/basics", "https://developers.google.com/analytics/devguides/reporting/data/v1/quotas", "https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData", "https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/checkCompatibility", "https://developers.google.com/analytics/devguides/reporting/data/v1/funnels", "https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart-client-libraries", "https://support.google.com/analytics/answer/13331684?hl=en", "https://support.google.com/analytics/answer/9383630?hl=en", "https://support.google.com/analytics/answer/13331292?hl=en", "https://support.google.com/analytics/answer/11161109?hl=en", "https://support.google.com/analytics/answer/9358801?hl=en", "https://support.google.com/analytics/answer/7667196?hl=en"]
about: ["https://pt.wikipedia.org/wiki/Google_Analytics", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A API do Google Analytics para o GA4 é a Google Analytics Data API v1, e o método que devolve relatório é o `runReport`, na versão estável `v1beta`. Ele devolve um agregado de dimensões e métricas, até 250.000 linhas por requisição, e cada resposta pode vir com avisos: `subjectToThresholding` (limiar de privacidade), `dataLossFromOtherRow` (linhas jogadas em "(other)") e `samplingMetadatas` (amostragem), segundo a [referência do `ResponseMetaData`](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData), lida em 08/12/2026. O número muda entre uma leitura e outra pelo que esses avisos sinalizam, e a extração que não grava os avisos não tem como explicar a diferença.

> **Google Analytics Data API v1**: a API do Google que, nas palavras da documentação, *"Returns a customized report of your Google Analytics event data"*. Ela responde com dado agregado da propriedade do GA4, não com o evento bruto; o evento bruto sai pelo BigQuery Export ([referência REST](https://developers.google.com/analytics/devguides/reporting/data/v1/rest), atualizada em 14/09/2026).

Lemos cada página do Google citada aqui em 08/12/2026. Nomes de método, campo e parâmetro estão como o Google escreve, entre crases, com o link da página.

## Qual é o sintoma?

O script que puxa o GA4 para a planilha mostra um total de usuários no mês. A interface mostra outro número para o mesmo período. A VTEX mostra uma receita que não bate com nenhum dos dois.

Ou a consulta por página de destino tem uma linha chamada "(other)" que concentra uma fatia grande das sessões. Ou o relatório por faixa etária volta com metade das linhas que a interface exibe. Ou, numa terça às 15h, todas as chamadas começam a falhar com `429 RESOURCE_EXHAUSTED` e voltam sozinhas depois.

Nenhum desses casos é defeito da integração. Cada um tem causa escrita na documentação do Google.

## O que o runReport devolve?

Linhas de dimensões com os valores das métricas pedidas, mais um bloco de metadados. Os métodos estáveis da propriedade, na versão `v1beta`, são `runReport`, `runPivotReport`, `batchRunReports`, `batchRunPivotReports`, `runRealtimeReport`, `checkCompatibility` e `getMetadata` ([referência REST](https://developers.google.com/analytics/devguides/reporting/data/v1/rest)). O relatório de funil (`runFunnelReport`) e o método de chat em linguagem natural (`properties.chat`) existem só em `v1alpha`, e o próprio Google avisa que o funil *"may have breaking changes before public release"* ([Funnel reporting](https://developers.google.com/analytics/devguides/reporting/data/v1/funnels)). Os dois são alfa, e não convém apoiar rotina de produção neles.

Os parâmetros do `runReport` que mudam o resultado sem avisar, segundo a [referência do método](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport) (atualizada em 23/04/2026):

| Parâmetro | O que a doc diz | O que isso significa para você |
|---|---|---|
| `limit` | *"If unspecified, 10,000 rows are returned"*; máximo de 250.000 por requisição | Consulta sem `limit` corta em 10 mil linhas |
| `offset` | Paginação junto com `limit` | Relatório acima de 250 mil linhas exige várias chamadas |
| `keepEmptyRows` | Falso por padrão: linha com todas as métricas iguais a 0 não volta | A contagem de linhas varia entre consultas |
| `currencyCode` | Código ISO 4217; vazio usa a moeda padrão da propriedade | A receita pode vir em moeda diferente da loja |
| `returnPropertyQuota` | Devolve o objeto `propertyQuota` com o consumo | Mostra o consumo na própria resposta; fora dela, só o `getPropertyQuotasSnapshot`, que está em `v1alpha` |

A paginação está no [guia básico](https://developers.google.com/analytics/devguides/reporting/data/v1/basics), atualizado em 03/12/2026, com o exemplo oficial de `"limit": 250000` e `"offset": 250000`.

A dimensão e a métrica precisam ser compatíveis. A doc do [`checkCompatibility`](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/checkCompatibility) diz que *"reports fail if they request incompatible dimensions and/or metrics"*: o par errado devolve erro, não zero. E o método só checa relatórios Core, porque *"The Realtime and Core reports have different compatibility rules"*.

## Por que o número da API não bate com a interface?

Porque cada resposta pode carregar quatro alterações, e todas vêm declaradas no `ResponseMetaData` ([referência](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData)):

| Aviso na resposta | O que o Google diz | Efeito no número |
|---|---|---|
| `subjectToThresholding` | *"only returns data that meets the minimum aggregation thresholds"* | Linhas com pouca gente somem |
| `dataLossFromOtherRow` | combinações de dimensão *"rolled into "(other)" row. This can happen for high cardinality reports"* | O detalhe vira uma linha só |
| `samplingMetadatas` | *"describes the percentage of events used in this report"* | O total é estimado sobre uma parte dos eventos |
| `timeZone` | fuso atual da propriedade | O dia pode cortar em outra hora que o ERP |

**O limiar.** Os limiares *"are system defined. You can't adjust them"*, e se aplicam a dado demográfico e a consulta de busca ([Central de Ajuda do Analytics](https://support.google.com/analytics/answer/9383630?hl=en)). Na API, as dimensões que podem disparar limiar são `userAgeBracket`, `userGender`, `brandingInterest`, `audienceId` e `audienceName`, e a propriedade tem um teto próprio: *"120 potentially thresholded requests per hour"* ([Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)). O `subjectToThresholding` pode vir verdadeiro mesmo sem dado faltando; ele avisa que o relatório está sujeito, não que algo foi cortado.

**A linha "(other)".** Ela aparece *"when the number of rows in a table exceeds the table's row limit"*, e isso vale também para a resposta da Data API ([Central de Ajuda](https://support.google.com/analytics/answer/13331684?hl=en)). O Google trata como de alta cardinalidade a dimensão com mais de 500 valores, mas escreve que esses 500 *"is not a limit, but a guidance"*; o limite de linhas varia por tipo de propriedade, relatório e complexidade da consulta. E filtrar não esconde o problema: o `dataLossFromOtherRow` *"will be accurately populated regardless of the filters and limits in the report"*.

**A amostragem.** Na Central de Ajuda, em consulta de evento, o teto é de *"10 million events for standard Google Analytics properties"*; no 360 vai até 1 bilhão ([Central de Ajuda](https://support.google.com/analytics/answer/13331292?hl=en)). A mesma página diz que usuários e sessões são contados por aproximação (HyperLogLog++), com discrepância *"less than 1%"* na maioria dos casos, *"but they can be higher"*. Não encontramos na documentação uma regra explícita sobre quando a API amostra; o que existe é o campo que avisa quando amostrou.

**O dado modelado.** Com Consent Mode avançado e volume mínimo (*"at least 1,000 events per day with analytics_storage='denied' for at least 7 days"*), o GA4 estima o comportamento de quem recusou cookie, e isso aparece com a identidade de relatório Blended ([Central de Ajuda](https://support.google.com/analytics/answer/11161109?hl=en)). A modelagem age sobre usuários, sessões e novos usuários; *"modeling is not applied to event counts such as `page_view`"*. É por isso que usuário muda entre duas leituras e evento não, como detalhamos em [dado modelado do Consent Mode](https://precisian.io/blog/pt-BR/posts/consent-mode-dado-modelado/). A doc não diz como a API trata a identidade de relatório, então não presuma que o número modelado da tela vem igual pela API.

## Quanto da cota cada chamada gasta?

A cota é em tokens, por propriedade, e o Google não diz o custo antes: *"The exact token cost for a request is determined at the time of execution"*. A maioria das chamadas custa 10 tokens ou menos ([Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas), lida em 08/12/2026). Os tetos da categoria Core:

| Cota Core | Propriedade padrão | Analytics 360 |
|---|---|---|
| Tokens por propriedade por dia | 200.000 | 2.000.000 |
| Tokens por propriedade por hora | 40.000 | 400.000 |
| Tokens por projeto por propriedade por hora | 14.000 | 140.000 |
| Requisições simultâneas por propriedade | 10 | 50 |
| Erros de servidor por projeto por propriedade por hora | 10 | 50 |

Fonte: [Quotas da Data API](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas). Realtime e Funnel têm cotas separadas com os mesmos números; o Chat tem 3.750.000 tokens por dia.

O custo sobe com o número de linhas, de dimensões e métricas, com o tamanho do período, a cardinalidade (o exemplo do Google é `pagePath`) e o volume de eventos da propriedade. A mesma consulta custa mais numa loja grande. O lote não economiza: em `batchRunReports`, que aceita até 5 relatórios, *"each report in a batch still counts individually toward token and `concurrentRequests` quotas"*.

A cota é da propriedade, e todo projeto do Google Cloud que lê a mesma propriedade disputa os 40.000 tokens por hora. O conector do BI, o script da agência e o [MCP do Google Analytics](https://precisian.io/blog/pt-BR/posts/mcp-do-google-analytics/) que alguém ligou no Claude comem do mesmo saldo. Ao estourar, a resposta é `429 RESOURCE_EXHAUSTED`; a cota diária volta à meia-noite do horário do Pacífico, e a horária, *"within an hour"*. Estourar os erros de servidor é pior: *"all requests to the property from the project are blocked"*.

## Como se obtém acesso?

Com um projeto do Google Cloud (*"All requests to the Google Analytics Data API v1 require a Google Cloud project"*, [Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)), a API ativada e uma credencial com um destes escopos: `https://www.googleapis.com/auth/analytics.readonly` ou `https://www.googleapis.com/auth/analytics` ([runReport](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport)). O [quickstart](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart-client-libraries) diz que *"You can authenticate with a user account or service account"* e mostra o caminho com conta de usuário, que precisa ter acesso à propriedade:

```
gcloud auth application-default login --scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/analytics.readonly"
```

Para extração contínua, prefira o escopo `analytics.readonly`: ler relatório não exige permissão de escrita.

## Como diagnosticar a sua extração?

Rode estas checagens numa consulta que já está em produção:

| Verificação | Onde olhar | O que indica problema | Fonte |
|---|---|---|---|
| Limite de linhas | `limit` ausente | Corte silencioso em 10.000 linhas | [runReport](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport) |
| Linha "(other)" | `dataLossFromOtherRow` = `true` | Dimensão de alta cardinalidade agregada | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |
| Limiar | `subjectToThresholding` = `true` | Linhas pequenas podem ter sumido | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |
| Amostragem | `samplingMetadatas` presente | Total estimado sobre parte dos eventos | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |
| Cota | `returnPropertyQuota` = `true`, campo `tokensPerHour.remaining` | Saldo dividido com outras ferramentas | [Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas) |
| Fuso e moeda | `timeZone` e `currencyCode` da resposta | Dia ou receita em base diferente do ERP | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |

Se o problema é a receita que não bate com a plataforma, a causa costuma estar antes da API, no evento `purchase`; o passo a passo está em [por que VTEX e GA4 não batem](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/).

## Como corrigir?

Comece pela definição. "Usuários do mês" pode ser o número da tela com dado modelado, o da API com limiar ou a contagem exata do BigQuery. São três números, e cada um responde a uma pergunta diferente. Escrever qual responde a qual, e consultá-lo sempre do mesmo jeito, é o que chamamos de camada semântica.

Na extração, cinco regras tiradas da documentação:

1. **Grave os avisos junto com o número.** `subjectToThresholding`, `dataLossFromOtherRow`, `samplingMetadatas`, `timeZone` e `currencyCode` vão para colunas da tabela.
2. **Peça `limit` e pagine.** Nunca dependa do padrão de 10.000 linhas da [referência do `runReport`](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport).
3. **Quebre a cardinalidade.** Em vez de um mês de `pagePath`, consulte por dia ou por grupo de página, e confira de novo o `dataLossFromOtherRow`.
4. **Peça `returnPropertyQuota`** e recue antes do teto horário. Inventarie quantos projetos leem a propriedade.
5. **Use o BigQuery quando a pergunta é de evento.** O export traz *"all of your raw events"*, sem modelagem (*"Last click observed, no modeling"*), com teto de *"1 million events"* por dia na propriedade padrão ([Central de Ajuda](https://support.google.com/analytics/answer/9358801?hl=en)). A tabela diária é reescrita por até 2 dias, então o dado de ontem ainda muda.

A Precisian coleta o Google Analytics de forma automatizada para o lake de cada cliente, isolado na infraestrutura da Precisian. A definição de usuário, sessão ou receita que vale para cada pergunta fica na camada semântica, versionada e auditável, e a IA, o BI ou a automação do cliente consulta essa definição via MCP ou API. Limiar e amostragem continuam acontecendo no Google.

## Quando isso não tem conserto?

**O limiar não se desliga.** O Google diz que não é ajustável. Dado demográfico com pouca gente não volta pela API.

**O que foi para "(other)" na API não se recupera na API.** O detalhe só existe no evento bruto, e o evento bruto só fica acessível se o BigQuery Export estava ligado no dia.

**O passado fora da retenção.** A retenção de dado de usuário é de 2 ou 14 meses, e propriedades Large e XL ficam limitadas a 2 meses ([Central de Ajuda](https://support.google.com/analytics/answer/7667196?hl=en)). A página diz que a configuração afeta explorações e funis; sobre a Data API ela não diz nada, e não encontramos outra fonte oficial. Histórico guardado é o histórico que você salvou, como discutimos em [quanto tempo guardar dado de marketing](https://precisian.io/blog/pt-BR/posts/quanto-tempo-guardar-dado-de-marketing/).

**O evento que nunca chegou.** A API só agrega o que a tag mandou. Compra perdida no checkout não volta por consulta nenhuma.

Quando a Precisian não é a resposta: se você lê o GA4 na própria interface, não cruza com pedido e não tem outra ferramenta consumindo a cota, a Data API resolve sozinha e uma plataforma de dados é custo sem problema para resolver.

## O que este artigo não cobre?

**Não cobre a Admin API.** Criar propriedade, stream ou evento-chave usa outra API.

**Não cobre o envio de evento.** O Measurement Protocol é o caminho de ida e tem regras próprias.

A Data API lê o que já entrou; para enviar evento do servidor, o caminho é o [Measurement Protocol do GA4](https://precisian.io/blog/pt-BR/posts/measurement-protocol-ga4/).

Se o número da sua extração do GA4 não bate com a interface, o primeiro passo é rodar a mesma consulta lendo o `ResponseMetaData` inteiro e ver quais avisos vieram ligados e em que fuso e moeda. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-google-analytics&utm_content=texto), sem compromisso de contrato.
