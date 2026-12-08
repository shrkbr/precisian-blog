---
title: "API do Amazon Ads: o que ela devolve de campanha, custo e venda atribuída"
description: "A API do Amazon Ads devolve custo e venda atribuída ao clique, não o pedido faturado. O relatório v3 para de entregar dados em 30/06/2027."
slug: "api-do-amazon-ads"
lang: "pt-BR"
translationKey: "amazon-ads-api"
publishedAt: 2026-12-08
tags: ["integracao", "marketplace", "atribuicao", "divergencia-de-dados", "pipeline", "ecommerce"]
draft: false
llmSummary: "Segundo a documentação da Amazon Ads lida em 08/12/2026, o relatório v3 da Ads API para de entregar dados em 30/06/2027 e a Reporting API v1, em disponibilidade geral desde 30/09/2026, o substitui. A venda atribuída (sales7d) é registrada na data do clique e não é o pedido da SP-API."
citations: ["https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview", "https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api", "https://advertising.amazon.com/API/docs/en-us/reference/api-overview", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/get-started", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/report-types/campaign", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/faq", "https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations", "https://advertising.amazon.com/API/docs/en-us/release-notes/ads-api-v1", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/limits", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview", "https://advertising.amazon.com/help/GX7KDKHMWQYMJ385", "https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/profiles", "https://advertising.amazon.com/API/docs/en-us/guides/onboarding/apply-for-access", "https://advertising.amazon.com/API/docs/en-us/guides/get-started/retrieve-access-token", "https://advertising.amazon.com/API/docs/en-us/reference/concepts/rate-limiting", "https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview", "https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta", "https://developer-docs.amazon.com/sp-api/docs/sp-api-registration-overview"]
about: ["https://en.wikipedia.org/wiki/Amazon_Advertising", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A API do Amazon Ads devolve o que o anúncio reivindica, não o que a loja faturou: custo (`cost`) e venda atribuída ao clique (`sales7d`, `purchases7d`), registrada na data do anúncio. O pedido, o pagamento e o repasse ficam em outra API, a SP-API. E o relatório que a maioria dos tutoriais publicados ainda ensina, o v3, para de entregar dados em 30/06/2027 ([deprecações da Amazon Ads](https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations), lida em 08/12/2026); a Reporting API v1, que o substitui, está em disponibilidade geral desde 30/09/2026 ([release notes da v1](https://advertising.amazon.com/API/docs/en-us/release-notes/ads-api-v1)).

Lemos cada página da Amazon citada aqui em 08/12/2026. Nomes de campo, endpoint e cabeçalho estão como a Amazon escreve, entre crases, com o link da página.

> **Amazon Ads API**: nas palavras da Amazon, a API que *"enables you to manage the advertising resources associated with an Amazon advertiser using a REST API"* ([visão geral do onboarding](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview)). Cobre Sponsored Products, Sponsored Brands, Sponsored Display, Sponsored TV, Amazon DSP e Amazon Marketing Cloud.

## Qual é o sintoma?

O relatório de Sponsored Products diz que a campanha vendeu um valor. O Seller Central, no mesmo mês, mostra outro, e a conta de anúncios parece ter vendido mais do que a loja recebeu. Na semana seguinte, o mês já fechado no relatório tem mais vendas do que tinha.

E quem monta a integração agora segue um tutorial de `POST /reporting/reports`, que funciona hoje e tem data para parar.

Nenhum desses sintomas é bug da sua integração. A Amazon explica cada um na própria documentação.

## Qual é a diferença entre a Amazon Ads API e a SP-API?

São duas APIs, com dois cadastros e duas definições de venda. A Ads API fala de anúncio. A SP-API, segundo a Amazon, *"helps sellers and vendors access their data on orders, shipments, payments, inventory, and other business information"* ([What is the Selling Partner API](https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api), lida em 08/12/2026).

| | Amazon Ads API | Selling Partner API (SP-API) |
|---|---|---|
| Pergunta que responde | Quanto o anúncio custou e quanto ele reivindica de venda | Quanto a loja vendeu, recebeu e enviou |
| Unidade de venda | Venda atribuída a um clique ou visualização | Pedido |
| Data da venda | Data do clique ou da visualização | Data do pedido |
| Desconto e imposto | Fora da venda atribuída | No pedido e no repasse |
| Acesso | App Login with Amazon e candidatura à Ads API | Registro como desenvolvedor da SP-API ([registro](https://developer-docs.amazon.com/sp-api/docs/sp-api-registration-overview)) |
| Fonte | [Amazon Ads](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385) | [SP-API](https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api) |

O lado da SP-API, com status de pedido e repasse, está em [o que a API da Amazon devolve de pedido para o vendedor](https://precisian.io/blog/pt-BR/posts/api-da-amazon-dados-de-venda/).

## O que o relatório devolve de custo e venda atribuída?

No v3, o custo é `cost`, *"Total cost of ad clicks"* ([colunas do v3](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns)). A venda atribuída vem em colunas com a janela no nome, e os nomes mudam por tipo de anúncio:

| Tipo | Coluna de venda | Definição oficial (resumida) |
|---|---|---|
| Sponsored Products | `sales1d`, `sales7d`, `sales14d`, `sales30d` | `sales7d`: *"Total value of sales occurring within 7 days of an ad click"* |
| Sponsored Products | `purchases1d` a `purchases30d` | Eventos de conversão atribuídos no prazo da janela |
| Sponsored Products | `attributedSalesSameSku7d` e similares | Venda em que o SKU comprado é o mesmo anunciado |
| Sponsored Brands e Display | `sales`, `salesClicks`, `purchases` | `sales`: venda em até 14 dias de *"an ad click or view"* |

Fonte de todas as linhas: [colunas do v3](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns), lida em 08/12/2026. Não existe `sales7d` em Sponsored Brands nem em Sponsored Display.

A diferença entre `sales7d` e `attributedSalesSameSku7d` é o halo: a primeira inclui produto da mesma marca que não foi anunciado. Na Reporting API v1, o sufixo de janela some dos nomes (*"Conversion metrics no longer include a look-back interval in their names"*), e as métricas viram `metric.sales`, `metric.purchases`, `metric.roas` e `metric.totalCost`, com os qualificadores `metric.purchasesPromoted` e `metric.purchasesHalo` ([visão geral da Reporting v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview)).

O valor vem em moeda local da campanha, informada em `campaignBudgetCurrencyCode` ([colunas do v3](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns)).

## Qual janela de atribuição a API usa?

Depende de quem anuncia. No console, Sponsored Products de seller conta 7 dias de clique, último clique; Sponsored Products de vendor e de autor conta 14 dias ([Central de Ajuda da Amazon Ads](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385), lida em 08/12/2026). Para os demais tipos, *"The standard look-back is 14 days"*, com exceção da DSP ([Reporting v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview)).

O v3 entrega as quatro janelas de Sponsored Products para qualquer conta; a escolha é sua. A v1 escolhe por você: *"`metric.roas` now corresponds to `roas7d` (sellers) or `roas14d` (vendors)"* (mesma página). Uma série histórica montada em `sales14d` não continua em `metric.sales` de uma conta seller.

Três regras de atribuição explicam a maior parte da distância para o pedido ([Central de Ajuda](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385)):

1. **Data do anúncio.** *"sales are reported on the ad interaction date, which may differ from the actual sale date"*. O clique de 30 de novembro com compra em 3 de dezembro entra em novembro.
2. **Valor sem desconto do carrinho e sem imposto.** A venda atribuída pode incluir item vendido por outro seller, item usado e produto não anunciado da mesma marca.
3. **Uma interação por venda.** *"Amazon will attribute a conversion to no more than 1 ad interaction across all campaigns and all advertisers."* Dentro da Amazon não há dupla contagem; entre plataformas diferentes, ninguém deduplica, e cada uma reivindica a venda pela própria regra, como mostra [por que a soma do ROAS passa do faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

Pagamento falho e compra cancelada em até 72 horas saem da atribuição, e o ajuste leva até 7 dias (mesma página).

## O relatório v3 ainda serve?

Serve até 30/06/2027. A Amazon avisou em setembro de 2026 que o *"v3 reporting […] will stop delivering data on June 30, 2027"* e que *"The reporting API v1 replaces both v3 reporting and Sponsored Ads v2 reporting"* ([deprecações](https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations)). A Reporting API v1 e o Amazon Marketing Stream v2 entraram em disponibilidade geral em 30/09/2026 ([release notes da v1](https://advertising.amazon.com/API/docs/en-us/release-notes/ads-api-v1)).

O fluxo do v3 tem três chamadas: `POST /reporting/reports` com `Content-Type: application/vnd.createasyncreportrequest.v3+json`, `GET /reporting/reports/{reportId}` até o status sair de `PENDING` e `PROCESSING` para `COMPLETED`, e o download do `url` em `GZIP_JSON`. A Amazon avisa que *"report generation can take up to three hours"* ([v3 get started](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/get-started)). O pedido de campanha usa `reportTypeId` (`spCampaigns`, `sbCampaigns`, `sdCampaigns`, `stCampaigns`, `dspCampaign`), `groupBy` obrigatório e `timeUnit` `DAILY` ou `SUMMARY` ([relatório de campanha](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/report-types/campaign)).

Na v1, os endpoints são `POST /adsApi/v1/create/reports` e `POST /adsApi/v1/retrieve/reports`, e *"Report types are no longer available or required"* ([Reporting v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview)). O histórico disponível muda muito:

| Relatório de campanha | Histórico | Máximo por pedido | Fonte |
|---|---|---|---|
| v3, Sponsored Products | 95 dias | 31 dias | [v3, campanha](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/report-types/campaign) |
| v3, Sponsored Brands | 60 dias | 31 dias | idem |
| v3, Sponsored Display | 65 dias | 31 dias | idem |
| v3, Sponsored TV e DSP | 95 dias | 31 dias | idem |
| v1, por dia (`date.value`) | 24 meses | 120 dias | [datas na v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates) |
| v1, por mês (`month.value`) | 6 anos | 25 meses | idem |

A v1 agrega pelo fuso de cada campanha (`timeZone.value`); a normalização em UTC é descrita como *"future releases"* ([datas na v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates)).

## Como se obtém acesso à API?

Por candidatura: *"you must apply for access and be approved"*, e anunciantes diretos, parceiros e integradores podem se candidatar ([onboarding](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview)). São três passos: criar um app Login with Amazon, pedir acesso à API e atribuir o acesso a esse app. A aprovação *"may take up to 1 business day"*. O vínculo entre o app e a permissão *"cannot be changed once it is set"* ([apply for access](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/apply-for-access)).

O anunciante concede o escopo `advertising::campaign_management`. O código de autorização vale 5 minutos, o access token 60 minutos (`expires_in: 3600`) e o refresh token emitido a partir de 30/07/2026, 365 dias do consentimento ([retrieve access token](https://advertising.amazon.com/API/docs/en-us/guides/get-started/retrieve-access-token)). Sem rotina de reautorização, a extração para no dia 366.

Depois vem o perfil, que é a conta do anunciante em um marketplace. `GET /v2/profiles` lista os perfis, e toda chamada, exceto a própria listagem de perfis, leva `Amazon-Advertising-API-Scope` com o `profileId`, mesmo com um perfil só ([perfis](https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/profiles)). Conta brasileira tem uma pegadinha. O Brasil está na região da América do Norte, no host `https://advertising-api.amazon.com`, junto com EUA, Canadá e México ([API overview](https://advertising.amazon.com/API/docs/en-us/reference/api-overview)). Como a lista só devolve perfis *"whose marketplace falls within the region covered by the API host"*, consultar o host europeu devolve zero perfis brasileiros.

A documentação usa dois nomes para o cabeçalho do client id: `Amazon-Advertising-API-ClientId` (perfis, Reporting v1) e `Amazon-Ads-ClientId` (guia do v3, MCP). Confira o da página do endpoint que você chama.

## Quais são os limites da API?

O limite geral não tem número publicado. A Amazon escreve que *"Rate limiting will occur dynamically based on the overall system load"* e responde com `429` e o cabeçalho `Retry-After` ([rate limiting](https://advertising.amazon.com/API/docs/en-us/reference/concepts/rate-limiting), lida em 08/12/2026). No v3, o limite de relatório depende do tamanho da fila de geração da região, e a recomendação é de *"1-2 report requests, per advertiser, per day, for each report type"* ([FAQ do v3](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/faq)).

A Reporting v1 publica um teto: *"one concurrent report per client ID, not per advertiser account"*, o que, segundo a Amazon, *"allows approximately 100 reports per day"* ([overview de relatórios](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview)). O limite vale por app. Num exemplo com números redondos, uma ferramenta que atende 200 contas de anunciante divide esses cerca de 100 relatórios diários entre as 200: um relatório por conta a cada dois dias. Para volume, a Amazon indica o Marketing Stream v2, que entrega Parquet no S3 com backfill de até 70 dias e sem throttling (mesma página).

## Quando o número da Amazon para de mudar?

A página atual diz que *"Conversion data […] is subject to change for up to 60 days back from the current date"* e recomenda baixar de novo os relatórios todo mês ([overview de relatórios](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview)). O FAQ do v3, ainda publicado, descreve outra regra: conversão inicial em 24 horas, reprocessada 1, 7 e 28 dias depois, até 42 dias com janela de 14 ([FAQ do v3](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/faq)). Com as duas no ar, vale a mais longa. Clique inválido é monitorado por até 30 dias, e a Amazon pede ao menos 5 dias antes de avaliar o tráfego ([overview de relatórios](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview)).

## Existe MCP oficial da Amazon Ads?

Existe, em beta. A Amazon anunciou em 02/02/2026 que o servidor MCP está *"available globally in open beta to Amazon Ads partners with active API credentials"* ([Amazon Ads](https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta)), e a documentação diz que *"Amazon Ads builds, maintains, and updates the MCP Server"* ([MCP overview](https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview)). Ele exige as mesmas credenciais da API e escreve na conta: o exemplo oficial é *"Increase my campaign budget to $500"*, e há ferramentas de exclusão de campanha e de anúncio, que podem ser desligadas. Um agente que lê venda atribuída por ele herda a mesma definição.

## Como diagnosticar a sua extração?

Rode num mês encerrado há mais de 60 dias, o prazo de reprocessamento da [página de relatórios](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview):

| Verificação | Onde olhar | O que indica divergência |
|---|---|---|
| Versão | Chamada a `/reporting/reports` | Integração no v3, que para em 30/06/2027 |
| Janela | Coluna gravada (`sales7d`, `sales14d`, `sales`) | Seller e vendor, ou SP e SB, somados em janelas diferentes |
| Halo | `sales7d` contra `attributedSalesSameSku7d` | Venda de produto não anunciado dentro do número |
| Data | Data de referência da linha | Venda do clique comparada com pedido do dia da compra |
| Região | Host da chamada de perfis | Conta brasileira consultada fora do host NA |
| Recarga | Data da última leitura do mês | Mês lido uma vez, antes dos 60 dias |

Depois, cruze o total do mês com a SP-API pela soma de pedidos com o ASIN anunciado. A distância não fecha em zero, e as regras acima dizem por quê.

## Como corrigir?

Comece pela definição. "Venda da Amazon" pode ser `sales7d` de Sponsored Products, `metric.sales` da v1 numa conta vendor, o pedido da SP-API ou o repasse depois de taxas. São quatro números, cada um certo para uma pergunta. Escrever qual responde a qual pergunta, e consultar sempre do mesmo jeito, é o que chamamos de camada semântica.

Na extração, quatro regras:

1. **Migre para a v1 antes de 30/06/2027** ([deprecações](https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations)) e grave junto o tipo de conta, porque a janela padrão da v1 muda entre seller e vendor.
2. **Recarregue os últimos 60 dias** todo mês, não só o dia anterior.
3. **Guarde o histórico.** No v3, Sponsored Brands só volta 60 dias; a v1 alcança 24 meses por dia e 6 anos por mês. O que passou desse prazo e não foi salvo não volta.
4. **Nunca some venda atribuída com pedido.** Para o canal de marketplace, deduplicar venda entre site e Amazon é outro problema, discutido em [como deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/).

Na Precisian, a Amazon Ads é fonte que entra no lake como conexão adicional, ao lado das fontes nativas (Google Ads, Meta e as plataformas de loja), num lake isolado por cliente na infraestrutura da Precisian. A definição de qual janela e qual venda vale para cada pergunta fica na camada semântica, versionada, e a IA, o BI ou a automação do cliente consulta por MCP, API ou BI direto. A mesma disciplina vale para o Google, como descrevemos em [a API do Google Ads](https://precisian.io/blog/pt-BR/posts/api-do-google-ads/).

## Quando isso não tem conserto?

**A venda atribuída nunca vira pedido.** Data do clique, sem desconto, sem imposto, com halo: a [Central de Ajuda](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385) define assim. Nenhum parâmetro muda isso.

**O que passou de 24 meses não volta.** A v1 devolve 24 meses por dia e 6 anos por mês ([datas na v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates)); o dado diário mais antigo que isso, se ninguém salvou, não tem de onde vir.

**O marketplace esconde o cliente.** A Amazon não entrega quem comprou de forma que se cruze com o CRM, o limite que descrevemos em [marketplace como buraco negro de dados](https://precisian.io/blog/pt-BR/posts/marketplace-buraco-negro-de-dados/).

Quando a Precisian não é a resposta: se você vende só na Amazon, lê o console e não cruza com outro canal, o console já responde o que você pergunta, e um lake não acrescenta nada.

## O que este artigo não cobre?

**Não cobre a escrita.** Criar campanha e mudar lance usam outros endpoints da mesma API.

**Não cobre DSP e Amazon Marketing Cloud.** Os dois têm janelas e relatórios próprios.

Se o ROAS da Amazon Ads não bate com o que a loja recebeu, o primeiro passo é separar no mesmo mês a venda atribuída, por janela e por data do clique, do pedido da SP-API. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-amazon-ads&utm_content=texto), sem compromisso de contrato.
