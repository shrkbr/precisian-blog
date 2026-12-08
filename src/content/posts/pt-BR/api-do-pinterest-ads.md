---
title: "API do Pinterest: o que dá para tirar de campanha, custo e conversão"
description: "A API v5 do Pinterest devolve gasto e checkout por conta, campanha e anúncio. O SPEND_IN_DOLLAR vem na moeda da conta, em real se a conta é em real."
slug: "api-do-pinterest-ads"
lang: "pt-BR"
translationKey: "api-do-pinterest-ads"
publishedAt: 2026-12-08
tags: ["integracao", "atribuicao", "divergencia-de-dados", "roas", "pipeline", "ecommerce"]
draft: false
llmSummary: "Segundo a especificação OpenAPI oficial da Pinterest API v5 (versão 5.32.0, lida em 08/12/2026), SPEND_IN_DOLLAR vem na moeda da conta de anúncios, a consulta direta alcança 90 dias e o relatório assíncrono 914 dias, e a janela de engajamento não gera dado novo."
citations: ["https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml", "https://developers.pinterest.com/docs/api-features/ads-reporting/", "https://developers.pinterest.com/docs/key-concepts/access-tiers/", "https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/", "https://developers.pinterest.com/docs/reference/rate-limits/", "https://developers.pinterest.com/docs/track-conversions/track-conversions-in-the-api/"]
about: ["https://pt.wikipedia.org/wiki/Pinterest", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A API do Pinterest para anúncios é a Pinterest API v5, e o relatório sai dos endpoints de analytics da conta, da campanha, do grupo e do anúncio. Ela devolve gasto, custo por clique e checkouts atribuídos, e o gasto vem em `SPEND_IN_DOLLAR`, que, apesar do nome, está na moeda da conta: numa conta em real, o número é em real ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml), versão 5.32.0, lida em 08/12/2026). A janela de atribuição é parâmetro da consulta.

Lemos a especificação OpenAPI que o próprio Pinterest publica no GitHub (`pinterest/api-description`, commit de 19/11/2026) e as páginas de developers.pinterest.com em 08/12/2026. Nomes de campo, parâmetro e endpoint estão como o Pinterest escreve, entre crases.

> **Pinterest API v5 (analytics de anúncios)**: o conjunto de endpoints em `https://api.pinterest.com/v5` que devolve métricas de anúncio por conta, campanha, grupo e anúncio, em consulta direta ou em relatório assíncrono. Exige app aprovado e o escopo `ads:read` ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

## Qual é o sintoma?

A extração do Pinterest mostra um número de checkouts, o Ads Manager mostra outro e a loja mostra um terceiro. Ou o custo do Pinterest na planilha sai maior que a fatura, na proporção do câmbio, porque alguém converteu como dólar um valor que já estava em real. Ou a série histórica para em três meses atrás, e a carga mais longa não passa dos 90 dias da consulta direta ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

Cada um deles tem causa escrita na especificação do Pinterest, e o do custo nasce no próprio pipeline, que leu o nome da coluna em vez da moeda da conta.

## O que os endpoints de analytics devolvem?

São quatro consultas diretas e um relatório assíncrono, todos sob `/ad_accounts/{ad_account_id}` ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)):

| Endpoint | Nível | Observação |
|---|---|---|
| `GET /ad_accounts/{ad_account_id}/analytics` | Conta | Métricas agregadas |
| `GET /ad_accounts/{ad_account_id}/campaigns/analytics` | Campanha | `campaign_ids` obrigatório, até 250 |
| `GET /ad_accounts/{ad_account_id}/ad_groups/analytics` | Grupo de anúncios | |
| `GET /ad_accounts/{ad_account_id}/ads/analytics` | Anúncio | |
| `POST /ad_accounts/{ad_account_id}/reports` | Relatório assíncrono | Devolve um token; o `GET` no mesmo caminho devolve a URL do arquivo |

A quebra temporal sai de `granularity`: `TOTAL`, `DAY`, `HOUR`, `WEEK` ou `MONTH`. O parâmetro `start_date` é descrito como *"Metric report start date (UTC)"*. Já a página de [Ads reporting](https://developers.pinterest.com/docs/api-features/ads-reporting/) (lida em 08/12/2026) separa as campanhas Premiere Spotlight, cujo gasto é reportado em UTC, de modo que *"the spend for a single day in your local time might appear split between two different days"*. Grave o fuso usado em cada carga. Lê o relatório o dono da conta ou quem tem papel de *"Admin, Analyst, Campaign Manager"* pelo Business Access.

As colunas de custo e de conversão, com o nome exato do enum `ReportingColumnSync`:

| Coluna | O que é (pela composição do nome) |
|---|---|
| `SPEND_IN_DOLLAR`, `SPEND_IN_MICRO_DOLLAR` | Gasto, na moeda da conta |
| `CPC_IN_MICRO_DOLLAR`, `ECPC_IN_DOLLAR` | Custo por clique |
| `TOTAL_CHECKOUT`, `TOTAL_CHECKOUT_VALUE_IN_MICRO_DOLLAR`, `CHECKOUT_ROAS` | Checkouts atribuídos, valor e ROAS |
| `TOTAL_CLICK_CHECKOUT`, `TOTAL_VIEW_CHECKOUT`, `TOTAL_ENGAGEMENT_CHECKOUT` | Checkout por tipo de interação |
| `TOTAL_WEB_CHECKOUT`, `WEB_CHECKOUT_ROAS`, `TOTAL_OFFLINE_CHECKOUT` | Checkout por origem (site, offline) |
| `TOTAL_CONVERSIONS` | Todas as conversões |

A spec lista os nomes, mas não traz definição textual de cada coluna. Lemos `TOTAL_CHECKOUT` e `TOTAL_WEB_CHECKOUT` pela composição do nome, e uma extração séria documenta qual das duas usou. Outra regra da spec: *"If a column has no value, it may not be returned."* O código que espera a coluna sempre presente quebra no dia sem conversão.

## Por que o SPEND_IN_DOLLAR não está em dólar?

Porque a moeda é a da conta. A descrição do parâmetro `columns` diz que as métricas em MICRO_DOLLARS seguem *"the advertiser profile's currency field"* e, fora do dólar, vêm *"in microunits of the advertiser's currency"*; o exemplo da própria spec é uma conta em libra, com os campos em micro-libra ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)). O nome diz dólar; a unidade é a da conta.

Num exemplo com números redondos, uma conta brasileira em real que gastou R$ 1.500 num dia devolve `SPEND_IN_MICRO_DOLLAR` igual a 1.500.000.000 (micro = milionésimo da moeda da conta) e `SPEND_IN_DOLLAR` igual a 1.500, em real. Quem multiplica esse número pela cotação do dólar, porque acreditou no nome, multiplica o custo do Pinterest por um câmbio que não existia e derruba o ROAS do canal na planilha. Quem soma Pinterest com Meta e TikTok precisa ler a moeda de cada conta antes de somar.

## Quanto histórico cabe numa consulta?

Na consulta direta, 90 dias. A spec diz que, fora da granularidade `HOUR`, *"you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days"*. Por hora, o limite é de 8 dias para trás e, em campanhas, janela de 3 dias ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

Para série longa, só o assíncrono: até 914 dias para trás, com janela máxima de 186 dias por relatório, e a spec acrescenta que `start_date` *"Cannot be more than 2.5 years back from today"*. Por item de produto (`PRODUCT_ITEM`), são 92 dias para trás e 31 de janela. E o arquivo tem prazo curto: *"The link is valid for five minutes and the report is valid for one hour."*

| | Consulta direta | Relatório assíncrono |
|---|---|---|
| Até quantos dias atrás | 90 (8 por hora) | 914 |
| Janela máxima por pedido | 90 dias (3 por hora em campanha) | 186 dias |
| Entrega | Resposta JSON | Token, depois URL válida por 5 minutos |
| Fonte | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |

Passados os 914 dias, o dado não sai mais pela API, e a série longa só existe se a extração a guardou.

## Qual janela de atribuição a API usa?

A que você pedir. As três janelas são parâmetros de consulta dos endpoints de analytics (e campos do corpo no assíncrono), com valores permitidos `0`, `1`, `7`, `14`, `30` e `60` dias ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml), lida em 08/12/2026):

| Parâmetro | Default | O que conta |
|---|---|---|
| `click_window_days` | 30 | Conversão após clique no Pin |
| `engagement_window_days` | 30 | Conversão após engajamento: *"saves, closeups, link clicks, and carousel card swipes"* |
| `view_window_days` | 1 | Conversão após ver o anúncio |
| `conversion_report_time` | `TIME_OF_AD_ACTION` | Data da interação com o anúncio, ou `TIME_OF_CONVERSION`, data da compra |

Três ressalvas da própria [spec](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml). Os defaults valem só para a Tag: *"Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows"*. A janela de engajamento *"no longer returns new data. However, you can still access historic data through Sept 30, 2027"*; não encontramos a data em que ela parou. E a data da conversão muda o dia do número: com o default, a compra feita hoje por quem clicou há duas semanas entra no dia do clique.

Quem monta a chamada escolhe o número. A mesma campanha, consultada com `click_window_days=7` e com `click_window_days=30`, pode devolver `TOTAL_CHECKOUT` diferente, e as duas respostas estão certas.

## Como se obtém acesso à API?

Com um app aprovado, OAuth e o escopo `ads:read`, que a spec descreve como *"See all of your advertising data, including ads, ad groups, campaigns etc."*. Os endpoints de analytics aceitam token de usuário e `client_credentials` ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

O acesso tem duas camadas. *"If approved for API use, your app receives Trial access"*, e o Standard é o recomendado para produção; nas duas, *"Reading ads"* é permitido ([Access tiers](https://developers.pinterest.com/docs/key-concepts/access-tiers/), lida em 08/12/2026). Para subir ao Standard, o Pinterest pede um vídeo do app *"completing an action using the Pinterest API"*, mesmo se *"you are the only intended user"*. A página não dá prazo em dias para essa revisão.

O token de acesso vale 30 dias (`expires_in: 2592000`) e o de renovação, 365 dias (`refresh_token_expires_in: 31536000`), enviados como `Authorization: Bearer` ([autenticação](https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/)). Uma extração sem rotina de renovação para no dia 31.

Os limites, pela página de [rate limits](https://developers.pinterest.com/docs/reference/rate-limits/):

| Categoria | Trial | Standard |
|---|---|---|
| Universal | 1.000 chamadas por dia | 100 por segundo por usuário por app |
| `ads_analytics` (analytics síncrono e assíncrono) | 1.000 por dia por app | 300 por minuto por usuário por app |

Os cabeçalhos `x-ratelimit-limit`, `x-ratelimit-remaining` e `x-ratelimit-reset` mostram quanto resta, e o Pinterest avisa que *"All rate limits are subject to change without notice."*

## Como diagnosticar a sua extração?

| Verificação | Onde olhar | O que indica divergência | Fonte |
|---|---|---|---|
| Moeda | conversão de `SPEND_IN_DOLLAR` por cotação no pipeline | Custo multiplicado por câmbio que não existia | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Janela explícita | `click_window_days` e `view_window_days` ausentes | Número no default, que só vale para conversão da Tag | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Engajamento | `engagement_window_days` na chamada | Parâmetro sem dado novo, histórico até 30/09/2027 | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Data da conversão | `conversion_report_time` não gravado | Dia da venda diferente da loja | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Prontidão | `GET /resources/metrics_ready_state` | Dia lido antes de as métricas fecharem | [Ads reporting](https://developers.pinterest.com/docs/api-features/ads-reporting/) |
| Histórico | carga de mais de 90 dias pela consulta direta | Erro ou buraco na série | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Fuso | `start_date` em UTC e campanha Premiere Spotlight | Gasto de um dia local dividido entre dois dias | [Ads reporting](https://developers.pinterest.com/docs/api-features/ads-reporting/) |

## Como corrigir?

"Checkouts do Pinterest" muda com os parâmetros: `TOTAL_CHECKOUT` com clique de 30 dias, `TOTAL_CLICK_CHECKOUT` com clique de 7, ou o pedido aprovado na loja que veio de um Pin. Fixar por escrito os parâmetros de cada pergunta é trabalho da [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/).

O que a especificação pede da extração:

1. **Grave a moeda junto do gasto** e nunca converta `SPEND_IN_DOLLAR` por câmbio sem conferir a moeda da conta.
2. **Peça as janelas e o `conversion_report_time` por escrito** e grave os valores em cada linha.
3. **Consulte `metrics_ready_state`** antes de fechar o dia, que a spec descreve como o jeito de saber se as métricas *"are finalized and ready to query"*.
4. **Use o assíncrono para histórico** e baixe o arquivo dentro dos 5 minutos do link.
5. **Mande o número do pedido como `event_id`.** A API de Conversões (`POST /ad_accounts/{ad_account_id}/events`, até *"5,000 calls per minute per ad account"*) deduplica Tag e servidor quando o `eventID` do navegador casa com o `event_id` do servidor, e a doc sugere o número do pedido em compras distintas ([Track conversions in the API](https://developers.pinterest.com/docs/track-conversions/track-conversions-in-the-api/)). É a mesma lógica da [API de Conversões da Meta](https://precisian.io/blog/pt-BR/posts/api-de-conversoes-da-meta/): evita contar duas vezes a mesma compra entre Tag e servidor. As colunas de analytics que lemos são agregadas e não trazem o `event_id` de cada checkout, então o cruzamento com o pedido da loja continua sendo por dia, campanha e valor.

A Precisian coleta Pinterest, Meta e TikTok de forma automatizada para o lake de cada cliente, isolado na infraestrutura da Precisian, ao lado do pedido da VTEX, da Shopify ou do Magento. A moeda, a janela e a regra de qual checkout responde a cada pergunta ficam na camada semântica, versionada, e o acesso é pela IA, pelo BI ou pela automação do próprio cliente. É o mesmo raciocínio da [API do Meta Ads](https://precisian.io/blog/pt-BR/posts/api-do-meta-ads/) e da [API do TikTok Ads](https://precisian.io/blog/pt-BR/posts/api-do-tiktok-ads/), com uma diferença: no TikTok a janela mora no grupo de anúncios; no Pinterest, na consulta.

## Quando o número do Pinterest não tem conserto?

**O checkout é do Pinterest.** `TOTAL_CHECKOUT` e `CHECKOUT_ROAS` são a conversão que o Pinterest atribuiu aos próprios anúncios. Nenhum parâmetro transforma isso em pedido pago, e nada na API do Pinterest desconta a compra que Meta e Google também contaram, o mecanismo de [por que a soma do ROAS passa do seu faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

**O engajamento parou.** Uma série que usava `engagement_window_days` não tem continuação, e o histórico dela some da API depois de 30/09/2027.

**O passado além de 914 dias.** Período com mais de 914 dias não sai nem pelo assíncrono ([especificação OpenAPI v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)); só existe se alguém guardou.

**O evento offline duplicado.** A spec avisa que *"events that took place offline cannot be deduplicated"*.

Quando a Precisian não é a resposta: se o Pinterest pesa pouco na verba e ninguém compara o checkout dele com o pedido, não há divergência para resolver, e o lake não se paga.

## O que este artigo não cobre?

**A escrita.** Criar e editar campanha usa outros endpoints e outra permissão.

**A API de Conversões em detalhe.** O envio de evento tem regras próprias de token, formato e deduplicação, que aqui aparecem só no que afetam o relatório.

Se o custo do Pinterest na sua planilha parece fora de escala, o primeiro passo é conferir a moeda da conta de anúncios antes de qualquer cotação. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-pinterest-ads&utm_content=texto), sem compromisso de contrato.
