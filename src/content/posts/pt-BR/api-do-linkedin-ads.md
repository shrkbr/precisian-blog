---
title: "API do LinkedIn Ads: o que dá para tirar de campanha, custo e lead"
description: "A API do LinkedIn Ads entrega custo e conversão pelo adAnalytics e o lead pelo leadFormResponses. Acesso, limites e por que a soma das campanhas não fecha."
slug: "api-do-linkedin-ads"
lang: "pt-BR"
translationKey: "linkedin-ads-api"
publishedAt: 2026-11-29
tags: ["integracao", "divergencia-de-dados", "atribuicao", "mcp", "lgpd"]
draft: false
llmSummary: "Segundo a documentação da LinkedIn Marketing API (lida em 29/11/2026), o adAnalytics só devolve impressions e clicks se o parâmetro fields não pedir outras métricas, aceita até 20 métricas e corta a resposta em 15.000 elementos. O lead sai do leadFormResponses, da Lead Sync API."
citations: ["https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking", "https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access", "https://learn.microsoft.com/en-us/linkedin/marketing/quick-start", "https://learn.microsoft.com/en-us/linkedin/marketing/versioning", "https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync", "https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/marketing-leads-integration-requirements", "https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens", "https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/rate-limits", "https://learn.microsoft.com/en-us/linkedin/marketing/data-storage-requirements", "https://learn.microsoft.com/en-us/linkedin/marketing/restricted-use-cases", "https://www.linkedin.com/legal/user-agreement"]
about: ["https://pt.wikipedia.org/wiki/LinkedIn", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
A API do LinkedIn Ads é a LinkedIn Marketing API: custo, clique e conversão saem do endpoint `adAnalytics`, e o lead do formulário sai do `leadFormResponses`, que pertence a outro produto, a Lead Sync API. O `adAnalytics` só devolve `impressions` e `clicks` se o parâmetro `fields` não pedir mais nada, aceita até 20 métricas por chamada e corta a resposta em 15.000 elementos, sem paginação ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting), atualizada em 11/11/2026 e lida em 29/11/2026). Em 29/11/2026, a documentação da Marketing API não mencionava servidor MCP oficial, e a organização `linkedin` no GitHub não tinha repositório de MCP.

Li todas as páginas da documentação oficial citadas aqui em 29 de novembro de 2026, na versão `202611` da API. Os nomes de campo, endpoint e permissão estão como o LinkedIn escreve, entre crases, com o link da página.

> **LinkedIn Marketing API**: o conjunto de APIs REST do LinkedIn para anúncio, relatório, lead, conversão e página de empresa. As chamadas vão para `https://api.linkedin.com/rest/` com o cabeçalho `Linkedin-Version` no formato `AAAAMM` ([Versioning](https://learn.microsoft.com/en-us/linkedin/marketing/versioning), atualizada em 16/11/2026).

## Qual é o sintoma?

A soma das campanhas no relatório passa do total de conversões da conta. Ou a integração traz impressão e clique, mas o custo vem vazio. Ou o Campaign Manager mostra mais leads no mês do que o CRM recebeu. Ou a carga que funcionava parou num dia qualquer, com erro de versão.

## O que o endpoint adAnalytics devolve?

O `adAnalytics` tem três *finders* ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)): `analytics`, para agrupar por um pivô; `statistics`, para até três pivôs; e `attributedRevenueMetrics`, para receita vinda do CRM. A leitura exige a permissão `r_ads_reporting`. A granularidade (`timeGranularity`) aceita `ALL`, `DAILY`, `MONTHLY` e `YEARLY`, e os pivôs vão de `ACCOUNT`, `CAMPAIGN_GROUP`, `CAMPAIGN` e `CREATIVE` até os demográficos, como `MEMBER_JOB_FUNCTION` e `MEMBER_SENIORITY` ([Metrics Available](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema), atualizada em 16/11/2026).

As métricas que respondem a "quanto gastei e o que voltou":

| Campo | O que a doc diz | Armadilha | Fonte |
|---|---|---|---|
| `costInLocalCurrency` | "Cost in the account's local currency" | Em conta brasileira, real. Não é ajustado por entrega acima do contratado quando há pivô demográfico | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| `costInUsd` | "Cost in USD" | Mesma ressalva do pivô demográfico | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| `clicks` | "The count of chargeable clicks" | Não é visita ao site | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| `landingPageClicks` | "Clicks which take the user to the creative landing page" | É o que mais se aproxima de sessão no GA4 | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| `externalWebsiteConversions` | Ação "after clicking on or seeing your ad" | Soma pós-clique e pós-visualização; pode usar estimativa | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| `conversionValueInLocalCurrency` | Valor definido pelas regras do anunciante | Desaparece com pivô demográfico | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| `oneClickLeads` | "Leads generated through One Click Lead Gen" | É contagem, não o lead | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| `approximateMemberReach` | Membros únicos com ao menos uma impressão | Só para períodos de até 92 dias | [Metrics](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |

Para conversão, o `externalWebsiteConversions` se divide em `externalWebsitePostClickConversions` e `externalWebsitePostViewConversions`. A doc avisa, nos três campos: *"When conversions can't be attributed to individual users, group level attribution or estimation can be used"* ([Metrics Available](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema)).

## Por que os números do LinkedIn não fecham?

São cinco mecanismos, todos escritos na documentação.

**1. O `fields` decide o que vem.** Sem ele, a resposta traz só `impressions` e `clicks` ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)). É a causa do custo vazio: a integração nunca pediu `costInLocalCurrency`.

**2. A conversão é contada uma vez por campanha.** A regra de conversão, no recurso `/rest/conversions`, tem o campo `attributionType`, com padrão `LAST_TOUCH_BY_CAMPAIGN`: *"conversion actions are counted once for each campaign to which they can be attributed"* ([Conversion Tracking](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking), atualizada em 26/08/2026). Um exemplo com números redondos, sintético: a conta teve 10 conversões e 3 delas são atribuíveis a duas campanhas. Somadas as linhas por campanha, o relatório mostra 13. A alternativa é `LAST_TOUCH_BY_CONVERSION`, que conta uma vez por conversão.

**3. A janela conta a visualização.** `postClickAttributionWindowSize` tem padrão de 30 dias e `viewThroughAttributionWindowSize`, de 7; os dois aceitam 1, 7 ou 30 ([Conversion Tracking](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking)). Quem viu o anúncio e comprou dias depois, vindo da busca, pode entrar como conversão do LinkedIn e também do Google. É o mesmo pedido contado duas vezes que descrevi em [ligar Google Ads, Meta e GA4 no mesmo Claude](https://precisian.io/blog/pt-BR/posts/google-ads-meta-e-ga4-no-mesmo-claude/).

**4. O dado demográfico é aproximado.** A doc diz que *"professional demographic metrics are approximate"*, que valores com menos de 3 eventos são descartados e que só voltam os 100 valores com mais impressões por criativo por dia ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)). Por isso a soma dos dias não bate com o período, e a soma das campanhas não bate com a conta. Esse recorte também atrasa de 24 a 48 horas; o de desempenho é *"near real-time"*.

**5. Clique cobrado não é sessão.** `clicks` conta clique cobrável, e a doc dá como exemplo *"clicks to view the landing page or company page"* ([Metrics Available](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema)). A comparação justa com o GA4 é `landingPageClicks`, e mesmo assim sobra a diferença entre clique e sessão aberta.

## E o lead do formulário, de onde sai?

De outra API. O `oneClickLeads` do `adAnalytics` é só contagem. O lead, com as respostas, vem do `leadFormResponses`, da Lead Sync API, que exige a permissão `r_marketing_leadgen_automation`. A doc é explícita: com `r_ads` ou `rw_ads`, a integração *"cannot retrieve leads through `leadFormResponses`"* ([Lead Sync](https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync), atualizada em 04/11/2026).

A consulta usa `q=owner` com dois parâmetros obrigatórios: `owner` (a conta de anúncio ou a organização) e `leadType`, que aceita `SPONSORED`, `EVENT`, `COMPANY` e `ORGANIZATION_PRODUCT`. A resposta traz `submittedAt` em *epoch*, a campanha em `leadMetadata`, o criativo em `associatedEntity`, as respostas em `formResponse.answers` e os aceites de consentimento em `consentResponses`. O lead de teste vem com `testLead: true` e precisa ser filtrado antes de chegar ao CRM.

Para receber em tempo real, o `leadNotifications` cria assinatura de webhook. Desde 16/03/2026, só webhook validado recebe aviso, e o limite é de 1.500 assinaturas por dono e tipo de lead ([Lead Sync](https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync)). Os requisitos de integração dizem que o LinkedIn guarda o lead por 365 dias e recomendam puxar tudo a cada 24 horas como reserva do webhook ([Integration Requirements](https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/marketing-leads-integration-requirements), regras LGF-108 e LGF-201).

O `consentResponses` registra o aceite que o formulário pediu. Que base legal da LGPD cobre o uso desse contato é pergunta para o seu jurídico; a API só entrega o registro.

## Como conseguir acesso à API?

O roteiro do [Quick Start](https://learn.microsoft.com/en-us/linkedin/marketing/quick-start) tem cinco passos: criar uma Página do LinkedIn, criar o aplicativo no Developer Portal, ler os casos de uso proibidos, pedir o produto na aba *Products* e preencher o formulário. Advertising API e Lead Sync API são pedidos separados ([Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access), atualizada em 19/10/2026).

| Item | O que a doc diz | Fonte |
|---|---|---|
| Nível Development | Leitura sem limite das contas que você administra; edição em até 5 contas de anúncio | [Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access) |
| Nível Standard | Edição sem limite; pedido por chamado no suporte, com vídeo da plataforma | [Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access) |
| Token de acesso | 60 dias | [Refresh Tokens](https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens) |
| Refresh token | 365 dias contados do primeiro login, sem renovar; só para parceiros aprovados do Marketing Developer Platform | [Refresh Tokens](https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens) |
| Versão | Nova a cada mês, suportada por no mínimo um ano; a `202601` sai do ar em 15/01/2027 | [Versioning](https://learn.microsoft.com/en-us/linkedin/marketing/versioning) |
| Cota diária | Não publicada; aparece na aba Analytics do app e zera à meia-noite UTC | [Rate Limiting](https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/rate-limits) |
| Cota do `adAnalytics` | 45 milhões de valores de métrica a cada 5 minutos; acima disso, erro 429 | [Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) |

A meia-noite UTC cai às 21h no horário de Brasília. E o cabeçalho de versão é obrigatório: a doc diz que *"the latest version is not applied by default"* e que *"an error response is returned when the version header is missing in the request"* ([Versioning](https://learn.microsoft.com/en-us/linkedin/marketing/versioning)).

## Existe MCP oficial do LinkedIn?

Não encontrei um. Em 29/11/2026, a documentação da Marketing API não mencionava MCP, e a [busca por "mcp" na organização `linkedin` do GitHub](https://github.com/search?q=org%3Alinkedin+mcp&type=repositories) não retornava nenhum repositório. Os servidores que existem são da comunidade e se dividem em dois grupos.

O primeiro chama a Marketing API com o token OAuth de quem conecta. O que ele lê e altera é o que o token permite: `r_ads_reporting` lê relatório, e `rw_ads` gerencia contas de anúncio onde o usuário tem um destes papéis: `ACCOUNT_BILLING_ADMIN`, `ACCOUNT_MANAGER`, `CAMPAIGN_MANAGER` ou `CREATIVE_MANAGER` ([Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access)). Um agente com `rw_ads` pode mudar campanha.

O segundo grupo automatiza uma sessão logada ou lê perfil pessoal, e fica fora deste texto. O [Contrato do Usuário](https://www.linkedin.com/legal/user-agreement) (vigente desde 03/11/2025, lido em 29/11/2026), na seção 8.2, proíbe *"software, devices, scripts, robots or any other means or processes (such as crawlers, browser plugins and add-ons or any other technology) to scrape or copy the Services, including profiles"*.

Com qualquer servidor, o agente recebe o número cru de cada plataforma. Ligado ao lado dos MCPs do Google Ads e da Meta, ele tende a somar as três versões da mesma venda, pelo mesmo mecanismo de janela descrito acima.

## Como diagnosticar na sua integração?

| Verificação | Onde olhar | O que indica divergência | Fonte |
|---|---|---|---|
| Métricas pedidas | parâmetro `fields` nas chamadas | Custo vazio: só `impressions` e `clicks` voltaram | [Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) |
| Corte de linhas | resposta com exatamente 15.000 elementos | Período ou pivô grande demais; linhas perdidas | [Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) |
| Regra de atribuição | `attributionType` em `/rest/conversions` | `LAST_TOUCH_BY_CAMPAIGN` infla a soma por campanha | [Conversion Tracking](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking) |
| Pós-visualização | `externalWebsitePostViewConversions` | Conversão que o GA4 dá a outro canal | [Metrics Available](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema) |
| Lead de teste | `testLead` | Lead falso no CRM | [Lead Sync](https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync) |
| Versão | cabeçalho `Linkedin-Version` | `202601` para de responder em 15/01/2027 | [Versioning](https://learn.microsoft.com/en-us/linkedin/marketing/versioning) |
| Token | data do último login OAuth | Refresh token vence 365 dias depois e exige novo login | [Refresh Tokens](https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens) |

## Como corrigir?

1. **Peça as métricas pelo nome.** Liste no `fields` tudo o que a integração grava, até o limite de 20 ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)), e guarde a moeda da conta junto com `costInLocalCurrency`.
2. **Tire o total da conta do pivô `ACCOUNT`.** Para conversão, não some campanhas. Guarde ao lado de cada número a regra que o produziu: `attributionType` e as duas janelas.
3. **Separe pós-clique de pós-visualização.** Quem compara com GA4 ou com o pedido faturado compara o pós-clique.
4. **Consulte o período inteiro no nível mais alto.** É a recomendação da própria doc para reduzir o efeito da aproximação demográfica ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)).
5. **Receba o lead por webhook e puxe todo dia.** Deduplique pelo `id` da resposta e ligue à campanha pelo URN de `leadMetadata`. Os [requisitos de armazenamento](https://learn.microsoft.com/en-us/linkedin/marketing/data-storage-requirements) não limitam por quanto tempo a resposta de formulário fica guardada.
6. **Fixe a versão e marque a data de troca.** Com versão mensal e suporte de um ano, a migração anual vai para o calendário.

Depois vem a definição. "Lead do LinkedIn" pode ser `oneClickLeads`, as respostas do `leadFormResponses` ou o contato qualificado no CRM: três números, cada um certo para uma pergunta. Escrever qual responde a qual, e consultá-lo sempre igual, é o que chamamos de camada semântica, e começa por um [dicionário de dados de marketing](https://precisian.io/blog/pt-BR/posts/dicionario-de-dados-de-marketing/). A Precisian coleta Google Ads, Meta e LinkedIn de forma automatizada para o lake de cada cliente, isolado na infraestrutura da Precisian, e a IA, o BI ou a automação do cliente consulta essas definições por MCP ou API.

## Quando isso não tem conserto?

**Conversão pós-visualização.** Ela acontece fora do clique e pode ser estimada pelo LinkedIn. Não existe registro no seu site que a confirme pessoa a pessoa.

**Demografia abaixo do limiar.** Valor com menos de 3 eventos some, e o que volta é aproximado ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)). Não há parâmetro que devolva o número exato.

**Receita atribuída sem os CRMs suportados.** O `attributedRevenueMetrics` só funciona com CRM ligado ao Business Manager, e a doc lista Salesforce, Dynamics 365 e HubSpot, além do CRM já ligado ao Sales Navigator. O RD Station, comum no Brasil, não está na lista. O período tem que ficar entre 30 e 366 dias, a receita vem em dólar (`revenueWonInUsd`), e o `returnOnAdSpend` é `revenueWonInUsd / costInUsd`, com crédito *"distributed at a business level across multiple ad accounts"* ([Metrics Available](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting-schema); [Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)). É um ROAS da própria plataforma, com os limites que expliquei em [o que é ROAS](https://precisian.io/blog/pt-BR/posts/o-que-e-roas/).

Quando a Precisian não é a resposta: se o LinkedIn é seu único canal pago e o relatório do Campaign Manager já responde ao comercial, uma plataforma de dados é custo sem problema para resolver. O problema aparece quando o LinkedIn precisa concordar com o Google Ads, a Meta e o CRM, como na [API do Google Ads](https://precisian.io/blog/pt-BR/posts/api-do-google-ads/).

## O que este artigo não cobre?

**A Conversions API do LinkedIn**, que envia conversão do servidor para o LinkedIn. **A Community Management API**, da página orgânica. **Matched Audiences**, de público. E nenhum dado de perfil pessoal.

Para quem vende software B2B, o lugar do LinkedIn ao lado do CRM e do billing, e por que o contrato fecha fora da janela da campanha, está no [panorama de dados em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

O que muda quando quem chama essa API é um agente de IA, e o que se sabe do beta anunciado pelo LinkedIn, está em [MCP do LinkedIn](https://precisian.io/blog/pt-BR/posts/mcp-do-linkedin/).

Se a soma das suas campanhas no LinkedIn passa do total da conta, o primeiro passo é ler o `attributionType` de cada regra de conversão e comparar o pivô `ACCOUNT` com a soma do pivô `CAMPAIGN` no mesmo período. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-linkedin-ads&utm_content=texto), sem compromisso de contrato.
