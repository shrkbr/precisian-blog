---
title: "API do TikTok Ads: o que a Marketing API devolve de campanha e conversão"
description: "A API do TikTok Ads devolve gasto e conversão pelo /report/integrated/get/. A conversão é evento atribuído pelo TikTok, não pedido faturado."
slug: "api-do-tiktok-ads"
lang: "pt-BR"
translationKey: "tiktok-ads-api"
publishedAt: 2026-12-08
tags: ["integracao", "atribuicao", "divergencia-de-dados", "roas", "pipeline", "ecommerce"]
draft: false
llmSummary: "Segundo a documentação da TikTok API for Business (lida em 08/12/2026), o relatório sai de /report/integrated/get/ nas versões v1.3 e v2.0 (lançada em 23/10/2026), a janela de clique vai até 28 dias no grupo de anúncios e o dado real-time é ajustado no dia seguinte."
citations: ["https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3", "https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0", "https://business-api.tiktok.com/portal/docs/changelog/v2.0", "https://business-api.tiktok.com/portal/docs/about-the-guide/v2.0", "https://business-api.tiktok.com/portal/docs/about-the-guide/v1.3", "https://business-api.tiktok.com/portal/docs/create-an-asynchronous-report-task/v1.3", "https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3", "https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3", "https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3", "https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3", "https://business-api.tiktok.com/portal/docs/register-as-a-developer/v1.3", "https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3", "https://business-api.tiktok.com/portal/docs/obtain-an-advertiser-access-token/v2.0", "https://business-api.tiktok.com/portal/docs/rate-limits/v1.3", "https://business-api.tiktok.com/portal/docs/events-api-2.0/v1.3", "https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-for-business-mcp-server/v1.3"]
about: ["https://pt.wikipedia.org/wiki/TikTok", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A API do TikTok Ads é a TikTok API for Business, e o relatório de campanha sai do endpoint `/report/integrated/get/`. Ele devolve gasto (`spend`, `billed_cost`), impressões e a conversão que o TikTok atribuiu aos próprios anúncios (`conversion`, `complete_payment`, `complete_payment_roas`), contada pela janela configurada em cada grupo de anúncios. Desde 23/10/2026 existem duas versões do relatório, v1.3 e v2.0 ([changelog v2.0](https://business-api.tiktok.com/portal/docs/changelog/v2.0), lido em 08/12/2026).

Lemos cada página do TikTok citada aqui em 08/12/2026. Os nomes de campo, parâmetro e endpoint aparecem como o TikTok escreve, entre crases, com o link da página.

> **Reporting API do TikTok**: a parte da TikTok API for Business que devolve métricas de anúncio por conta, campanha, grupo e anúncio, em relatório síncrono (`/report/integrated/get/`) ou assíncrono (`/report/task/create/`). Exige app de desenvolvedor aprovado e token do anunciante ([Create a developer app](https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3)).

## Qual é o sintoma?

A extração do TikTok que alimenta a planilha mostra um número de compras, o Ads Manager mostra outro e a loja mostra um terceiro, menor que os dois. Ou o gasto de ontem subiu hoje sem ninguém mexer na conta. Ou a soma das campanhas não fecha com o total da conta.

As três vêm de regras escritas na documentação do TikTok, e uma delas não se resolve do lado da API.

## O que o /report/integrated/get/ devolve?

O endpoint síncrono da v1.3 é `https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/`, chamado com `GET` e o token no cabeçalho `Access-Token` ([Run a synchronous report v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3)). Os parâmetros que definem o resultado:

- `report_type`: `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, `CATALOG`, `BC` e `TT_SHOP`.
- `data_level`: `AUCTION_AD`, `AUCTION_ADGROUP`, `AUCTION_CAMPAIGN` ou `AUCTION_ADVERTISER`.
- `dimensions`: obrigatório, por exemplo `["campaign_id", "stat_time_day"]`.
- `metrics`: sem nada, volta `["spend", "impressions"]`.

As datas seguem o fuso da conta de anúncios, nas palavras da doc *"The date is based on the ad account time zone"* (mesma página).

Os campos de custo e de conversão do relatório Basic, com a descrição da [lista de métricas suportadas](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3):

| Campo | O que o TikTok diz | O que isso significa para você |
|---|---|---|
| `spend` | *"Sum of your total ad spend."* | Gasto bruto, com crédito e cupom de anúncio |
| `billed_cost` | *"Sum of your total ad spend, excluding ad credit or coupons used."* | Custo líquido |
| `cash_spend` | Pode ter atraso *"from 24h to 48h"*; só no nível de anunciante | O que saiu do caixa, com defasagem |
| `conversion` | *"Number of times your ad resulted in the optimization event you selected."* | Conta o evento de otimização do grupo, seja ele qual for |
| `real_time_conversion` | *"Conversions by conversion time"* | A mesma conversão na data em que aconteceu |
| `complete_payment` | *"Number of website purchase actions attributed to your ads."* | Compra atribuída pelo TikTok |
| `total_complete_payment_rate` | *"Total value of website purchase actions attributed to your ads."* | Valor de compra, apesar do *rate* no nome |
| `complete_payment_roas` | *"Purchase ROAS (website)"* | ROAS calculado pelo TikTok sobre a compra que ele atribuiu |

Num exemplo com números redondos, uma conta que gastou R$ 10.000 no mês e usou R$ 1.000 de crédito de anúncio mostra `spend` de R$ 10.000 e `billed_cost` de R$ 9.000. Os dois estão certos pela definição da [lista de métricas](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3). O ROAS muda de acordo com o que você colocar no denominador.

## O que muda na Reporting API v2.0?

O TikTok lançou a Reporting API v2.0 em 23/10/2026, e a doc da v2.0 avisa que *"exclusively documents Reporting endpoints"*; o resto da API continua na v1.3 ([About the guide v2.0](https://business-api.tiktok.com/portal/docs/about-the-guide/v2.0)). As mudanças que afetam quem extrai dado, pelo [changelog](https://business-api.tiktok.com/portal/docs/changelog/v2.0) e pela [página do relatório síncrono v2.0](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0):

| | v1.3 | v2.0 |
|---|---|---|
| Tipos de relatório | `BASIC`, `AUDIENCE`, `CATALOG` separados | *"merged into a single Ad Report"* |
| Contas por chamada | até 5 em `advertiser_ids` | até 20 |
| Dimensão semanal e mensal | não existe | `stat_time_week`, `stat_time_month` |
| Ordenação | `order_field` / `order_type` | `sort_field` / `sort_type` |
| Parâmetros descontinuados | n.a. | `advertiser_id`, `service_type`, `report_type`, `data_level`, `query_mode` |
| Método HTTP | `GET` | a página traz `POST` no cabeçalho e `GET` no exemplo de cURL |

Não encontramos data de desligamento da v1.3. Quem tem extração em produção na v1.3 não tem prazo publicado para migrar. Mesmo assim, trocar só o número da versão na URL não basta: a v2.0 descontinua `report_type` e `data_level` e renomeia `order_field` para `sort_field`, e a doc não diz se o nome antigo dá erro ou é ignorado.

## Quanto tempo de dado cabe numa chamada?

Pouco, no síncrono. Na v1.3, com `stat_time_day`, o período máximo por chamada é de 30 dias; com `stat_time_hour`, 1 dia; sem dimensão de dia, 365 dias ([Run a synchronous report v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3)). A v2.0 acrescenta 180 dias para `stat_time_week` ([v2.0](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0)). Na v2.0, o síncrono devolve até 20.000 anúncios por consulta ([v2.0](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0)); na v1.3, `page_size` vai de 1 a 1.000.

O histórico em si não acaba. O FAQ diz que *"Report data is retained forever, and there is no query lookback range restriction"* ([Reporting FAQs](https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3)). Para série longa, o caminho é o assíncrono: `/report/task/create/`, `/report/task/check/` e `/report/task/download/`, sem limite de data de início e fim, com tarefa válida por 30 dias ([Create an asynchronous report task](https://business-api.tiktok.com/portal/docs/create-an-asynchronous-report-task/v1.3)).

## Qual janela de atribuição a API usa?

A do grupo de anúncios. A janela não é parâmetro da consulta: ela é configurada *"at the ad group level"*, e a API só reporta o que foi contado sob ela ([Attribution window and event count](https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3), lida em 08/12/2026). Os tetos documentados:

| Janela | Campo | Máximo |
|---|---|---|
| Clique | `click_attribution_window` | 28 dias |
| Visualização engajada (6 segundos ou mais de vídeo) | `engaged_view_attribution_window` | 7 dias |
| Visualização | `view_attribution_window` | 7 dias |

A forma de contar a ação fica em `attribution_event_count`. Os valores e os defaults variam por objetivo, e a doc manda consultá-los em `/tool/attribution_window/`. Por isso dois grupos da mesma campanha podem contar compra com regras diferentes, e a soma deles mistura as duas.

A quebra por tipo de atribuição vem pronta: `cta_conversion` (*"attributed to a click"*), `vta_conversion` (*"attributed to an ad impression"*) e `engaged_view_through_conversions` ([métricas suportadas](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3)). Para compra, `vta_complete_payment` conta *"Website purchase events attributed to someone only viewing your ad"*: gente que viu o vídeo, não clicou e comprou depois.

## Por que o número de ontem muda hoje?

Porque o TikTok tem dois dados. O *"Real-time Data"* chega com atraso típico de 30 minutos, que, *"in extreme cases"*, pode chegar a duas horas ou passar disso, e *"will be adjusted the following day to align with Offline Data"* ([Data latency for reports](https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3), lida em 08/12/2026). Alcance, frequência, `voucher_spend` e `cash_spend` atrasam 16 horas. E `reach` é estimado.

A hora do ajuste está escrita de dois jeitos. A página de latência fala de um script de correção diário às 12:00 UTC; o [FAQ de relatórios](https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3) manda puxar o dado depois das 8:00 UTC, porque o script roda às 8:00 UTC. Como a documentação traz os dois horários, a carga de D-1 segura é a que roda depois do mais tardio.

Há um terceiro motivo para o Ads Manager não bater: o relatório baixado no painel *"should be compared with its counterpart, an asynchronous report, rather than a synchronous report"* ([Run a synchronous report v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3)).

## Como se obtém acesso à API?

Com cadastro de desenvolvedor, app aprovado e token do anunciante. O cadastro exige e-mail *"verified company domain"*, e o TikTok escreve que *"we are unable to onboard personal accounts or individual developers"* ([Register as a developer](https://business-api.tiktok.com/portal/docs/register-as-a-developer/v1.3)). O app declara até 10 URLs de redirecionamento e o escopo de permissão; a revisão *"may take 2 to 3 business days"*, e cada desenvolvedor tem até cinco apps ([Create a developer app](https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3)).

Quando o anunciante autoriza o app, o redirecionamento devolve um `auth_code`, que vale uma hora e só pode ser usado uma vez. Ele vira token em `/oauth2/access_token/`. O token pode ser *"long-term … with no expiration"* (o default, `is_long_term=true`) ou curto, de 24 horas, com `refresh_token` de 365 dias ([Obtain an advertiser access token](https://business-api.tiktok.com/portal/docs/obtain-an-advertiser-access-token/v2.0)).

Os limites de taxa são por app. Todo app começa no nível Basic, de 10 QPS, 600 QPM e 864.000 chamadas por dia, e sobe um nível por vez; o erro de excesso é o `40100` ([Rate limits](https://business-api.tiktok.com/portal/docs/rate-limits/v1.3)). Para o assíncrono, a documentação traz dois valores: a tabela de limites diz 2 QPS para `/report/task/create/`, e a página do endpoint diz 1 QPS por app, mais 500 tarefas por conta de anúncio por hora ([Create an asynchronous report task](https://business-api.tiktok.com/portal/docs/create-an-asynchronous-report-task/v1.3)).

O TikTok também tem um servidor MCP oficial. A doc diz que o *"TikTok for Business MCP Server includes approximately 400 tools"*, entre elas `report_integrated_get`, que chama o mesmo `/v1.3/report/integrated/get/` ([Available tools](https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-for-business-mcp-server/v1.3)). Um agente de IA que lê o TikTok por ele herda as mesmas janelas, o mesmo ajuste diário e a mesma conversão atribuída.

## Como diagnosticar a sua extração?

Rode estas checagens num mês fechado:

| Verificação | Onde olhar | O que indica divergência | Fonte |
|---|---|---|---|
| Campanhas apagadas | `campaign_status` ausente no filtro | O default `STATUS_NOT_DELETE` esconde o gasto de campanha apagada; peça `STATUS_ALL` | [Reporting FAQs](https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3) |
| Definição de custo | `spend` × `billed_cost` | Diferença = crédito ou cupom de anúncio | [métricas](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) |
| Data da conversão | `conversion` × `real_time_conversion` no mesmo dia | `real_time_conversion` data pela hora da conversão; a doc não escreve a regra de `conversion` | [métricas](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) |
| Compra só por visualização | `vta_complete_payment` sobre `complete_payment` | Peso da compra sem clique no número | [métricas](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) |
| Janela por grupo | janelas dos grupos da mesma campanha | Grupos contando com regras diferentes | [atribuição](https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3) |
| Recarga | D-1 lido antes do ajuste diário | Dia gravado com dado real-time | [latência](https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3) |
| Multi-conta | `advertiser_ids` sem dimensão de ID | Custo volta como `-` e moedas diferentes por conta | [v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3) |

## Como corrigir?

"Compras do TikTok" tem três leituras legítimas: `complete_payment` com clique e visualização, `cta_conversion` só de clique, ou o pedido aprovado na loja que chegou com [`ttclid`](https://precisian.io/blog/pt-BR/posts/ttclid/) na URL. Fixar por escrito qual delas responde a cada pergunta, e consultar sempre do mesmo jeito, é trabalho da [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/).

O que a documentação do TikTok pede da extração:

1. **Grave o custo duas vezes.** `spend` e `billed_cost` em colunas separadas, com o nome do campo.
2. **Grave a quebra de atribuição.** `cta_conversion`, `vta_conversion` e `engaged_view_through_conversions` em vez de só `conversion`.
3. **Recarregue o dia anterior depois do ajuste diário.** Feche alcance depois das 16 horas de atraso que a [página de latência](https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3) declara, e `cash_spend` só depois de 48 horas, o teto que a [lista de métricas](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) dá entre a cobrança e o dado aparecer na API.
4. **Use o assíncrono para série longa** e para comparar com o Ads Manager.

O pedido, a receita e a devolução vêm da loja. A conversão do TikTok chega por Pixel ou pela Events API (`/event/track/`, com `event_id` para deduplicar) ([Events API 2.0](https://business-api.tiktok.com/portal/docs/events-api-2.0/v1.3)), e sem esse envio o TikTok não tem o que atribuir.

A Precisian coleta TikTok, Meta e Google Ads de forma automatizada para o lake de cada cliente, isolado na infraestrutura da Precisian, ao lado do pedido da VTEX, da Shopify ou do Magento. A regra de qual custo e qual conversão respondem a cada pergunta fica na camada semântica, versionada, e o acesso é pela IA, pelo BI ou pela automação do próprio cliente. É a mesma disciplina da [API do Meta Ads](https://precisian.io/blog/pt-BR/posts/api-do-meta-ads/) e da [API do Google Ads](https://precisian.io/blog/pt-BR/posts/api-do-google-ads/).

## Quando o número do TikTok não tem conserto?

**A conversão é do TikTok.** Toda métrica de compra é *"attributed to your ads"*. Nenhum parâmetro transforma `complete_payment` em pedido pago, e nada na API do TikTok desconta a compra que a Meta e o Google também contaram, o mecanismo de [por que a soma do ROAS passa do seu faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

**A compra por visualização não se prova no pedido.** Quem viu o vídeo e comprou sem clicar não leva `ttclid` à loja. `vta_complete_payment` só existe na régua do TikTok.

**O evento que não chegou.** Se o Pixel perdeu a compra e a Events API não mandou, nenhuma consulta recupera.

Quando a Precisian não é a resposta: se o TikTok é seu único canal pago e o Ads Manager já basta para decidir verba, não há cruzamento para fazer, e o lake não paga a si mesmo.

## O que este artigo não cobre?

**A escrita.** Criar campanha usa outros endpoints, e o TikTok anunciou mudanças em `/campaign/create/` a partir de 01/01/2027 ([About the guide v1.3](https://business-api.tiktok.com/portal/docs/about-the-guide/v1.3)).

**TikTok Shop e GMV Max.** O `TT_SHOP` está marcado como *to-be-deprecated* e tem regras próprias.

Se o ROAS que a sua extração calcula para o TikTok não bate com a receita da loja, o primeiro passo é separar `cta_conversion` de `vta_conversion` no mesmo mês e ver quanto do número é compra sem clique. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-tiktok-ads&utm_content=texto), sem compromisso de contrato.
