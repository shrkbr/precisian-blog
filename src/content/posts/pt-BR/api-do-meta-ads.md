---
title: "API do Meta Ads: o que a Marketing API devolve de campanha e conversão"
description: "A API do Meta Ads devolve gasto e conversão pelo edge /insights. Sem use_unified_attribution_setting, o número pode não repetir o Gerenciador de Anúncios."
slug: "api-do-meta-ads"
lang: "pt-BR"
translationKey: "meta-ads-api"
publishedAt: 2026-11-29
tags: ["integracao", "atribuicao", "divergencia-de-dados", "roas", "pipeline", "ecommerce"]
draft: false
llmSummary: "Segundo a referência da Ads Insights API da Meta (lida em 29/11/2026), o default de action_attribution_windows aparece como 7d_click+1d_view no GET e 7d_view+1d_click no POST, e a referência diz que use_unified_attribution_setting=true reproduz o comportamento do Gerenciador de Anúncios."
citations: ["https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog", "https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/", "https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/", "https://www.facebook.com/business/help/460276478298895", "https://developers.facebook.com/docs/business-management-apis/system-users/install-apps-and-generate-tokens", "https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived"]
about: ["https://pt.wikipedia.org/wiki/Meta_Platforms", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A API do Meta Ads é a Marketing API, e o relatório de campanha sai da Ads Insights API: o edge `/insights`, disponível na conta (`act_<ID>`), na campanha, no conjunto e no anúncio. Ele devolve gasto (`spend`), impressões e a conversão que a Meta atribuiu aos próprios anúncios (`actions`, `action_values`, `purchase_roas`), contada na janela pedida em `action_attribution_windows`. Para repetir o número do Gerenciador de Anúncios, a referência manda enviar `use_unified_attribution_setting=true` ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights), lida em 29/11/2026).

Li cada página da Meta citada aqui em 29 de novembro de 2026. Os nomes de campo, parâmetro e endpoint estão como a Meta escreve, entre crases, com o link da página.

> **Ads Insights API**: a parte da Marketing API que, nas palavras da Meta, *"provides performance data and statistics for Meta ads"* e entrega *"nearly any metric available in Meta Ads Manager"*. Para usá-la, a Meta exige um app e a permissão `ads_read` ([Insights API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights), atualizada em 27/04/2026).

## Qual é o sintoma?

A extração da Meta que alimenta a sua planilha mostra um número de compras, o Gerenciador de Anúncios mostra outro e a VTEX mostra um terceiro, menor que os dois. Ninguém mexeu na conta.

Ou o número de ontem mudou hoje. A semana passada, já fechada no relatório de segunda, tem mais conversões do que tinha quando foi lida. E o histórico de alcance de dois anos atrás voltou vazio na última carga.

As três coisas têm causa escrita na documentação da própria Meta, e nenhuma delas é falha da integração.

## O que o edge /insights devolve?

Uma chamada sem parâmetro devolve as métricas básicas do objeto, *"typically from the past 30 days"* ([Insights API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights)). O resto se pede em três peças: parâmetros (período, janela, nível), campos (as métricas) e detalhamentos (`breakdowns`).

Os campos que importam para custo e conversão, com a descrição da [referência de Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights):

| Campo | O que a Meta diz | O que isso significa para você |
|---|---|---|
| `spend` | *"The estimated total amount of money you've spent"*, e *"This metric is estimated"* | O gasto da API é estimativa pela própria definição |
| `impressions` | Vezes em que o anúncio esteve na tela | Métrica de entrega, sem atribuição |
| `actions` | Ações *"attributed to your ads"*, em lista de `AdsActionStats` | Conversão contada pela regra da Meta |
| `action_values` | *"The total value of all conversions attributed to your ads"* | Receita atribuída, não receita faturada |
| `purchase_roas` | ROAS de compras *"attributed to your ads"*, a partir das ferramentas de negócio conectadas | Divide receita atribuída por gasto estimado |
| `account_currency` | Moeda da conta de anúncios | Real, numa conta brasileira em BRL |

Os parâmetros que mudam o resultado sem avisar são quatro. `level` aceita `ad`, `adset`, `campaign` ou `account`. `date_preset` vale `last_30d` quando omitido e é ignorado se houver `time_range`. `time_increment` vai de 1 a 90 dias, ou `monthly`, ou `all_days`, que é o padrão. E `action_breakdowns` vale `["action_type"]` por padrão e exige o campo `actions` junto ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)).

## Qual janela de atribuição a API usa?

Depende de quem pergunta, e a documentação se contradiz. Na mesma página de referência, a descrição do GET diz que *"the `default` option means `["7d_click","1d_view"]`"*, e a do POST, que cria o relatório assíncrono, diz que *"the `default` option means `["7d_view","1d_click"]`"* ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights), lida em 29/11/2026). A segunda versão ainda cita uma janela que a Meta tirou do ar.

Em 12/01/2026, a API deixou de devolver `7d_view` e `28d_view` em `action_attribution_windows`. Continuam disponíveis clique de 1, 7 e 28 dias, visualização engajada de 1 dia (`1d_ev`) e visualização de 1 dia ([Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/), anúncio de 16/10/2025). O enum da referência, lido em 29/11/2026, ainda lista os dois valores removidos.

O Gerenciador de Anúncios segue outra regra. A configuração de atribuição é escolhida no conjunto de anúncios, e para conversão no site a Central de Ajuda lista clique de 1 ou 7 dias, visualização de 1 dia e engajamento de 1 dia ([Central de Ajuda da Meta](https://www.facebook.com/business/help/460276478298895), lida em 29/11/2026). Por isso a referência traz, no POST, a nota: *"Please set this to true to get the same behavior as in the Ads Manager"*, sobre `use_unified_attribution_setting`.

A data também muda o número. Com `action_report_time=impression`, quem viu o anúncio em 1º de janeiro e comprou em 2 aparece no dia 1; com `conversion`, aparece no dia 2. O parâmetro aceita ainda `mixed` e `lifetime` ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)).

Dentro de cada ação, a [referência de AdsActionStats](https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/) separa o valor por janela (`1d_click`, `7d_click`, `1d_view`, `1d_ev`) e define o campo `value` como *"Metric value of default attribution window"*. Quem grava só `value` grava um número sem a regra que o produziu.

## Qual tipo de compra entra na conta?

A lista de `action_type` traz pelo menos três compras: `offsite_conversion.fb_pixel_purchase` (do Pixel), `onsite_conversion.purchase` (compra dentro do Facebook) e `omni_purchase`. A referência coloca `omni_purchase` entre os *"Grouped Action Types"* ([AdsActionStats](https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/)). Pela própria classificação, somar o tipo agrupado com os que ele agrupa conta a mesma compra duas vezes; a página não diz quais tipos entram em cada grupo, então escolha um e documente qual.

No Brasil há um quarto caso. Para conversa por mensagem, a lista traz `onsite_conversion.messaging_conversation_started_7d`, que a Meta chama de *"Messaging Conversations Started"* ([AdsActionStats](https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/)). Conversa iniciada não é venda: o pedido fechado por Pix no WhatsApp só chega à Meta se você mandar o evento, como explico em [o que a API de Conversões recupera](https://precisian.io/blog/pt-BR/posts/api-de-conversoes-da-meta/) e no verbete do [`ctwa_clid`](https://precisian.io/blog/pt-BR/posts/ctwa-clid/).

## Como se obtém acesso à API?

Com um app de negócios, a permissão `ads_read` para relatório (ou `ads_management` para ler e gerenciar anúncios) e um nível do Marketing API Access Tier ([Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization), lida em 29/11/2026). Em 2026 a Meta renomeou o recurso antes chamado "Ads Management Standard Access" para Marketing API Access Tier, e os níveis dele de *"Standard Access"* para **Limited access** e de *"Advanced Access"* para **Full access** ([changelog da Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog)).

São duas escadas com nomes parecidos. O **Access Tier** (Limited ou Full) define o limite de chamadas. A página de [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) chama o Limited access de *"development tier"* (o "Dev tier" da fórmula de cota) e o Full access de *"standard tier"*, e o cabeçalho de limite os informa como `development_access` e `standard_access`. Separadamente, cada **permissão**, como `ads_read`, tem um nível de acesso da plataforma, standard ou advanced, que a página de Authorization diz que *"is not related to the Marketing API Access Tier"*.

| | Limited access (padrão) | Full access (após App Review) |
|---|---|---|
| Como se obtém | Automático ao adicionar a Marketing API ao app | Pedido no App Dashboard, com os requisitos abaixo |
| Limite de chamadas | *"Heavily rate-limited per ad account. For development only"* | *"Lightly rate limited per ad account"* |
| Usuários do sistema | 1 usuário do sistema e 1 administrador | 10 usuários do sistema e 1 administrador |
| Fonte | [Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization) | [Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization) |

Para chegar ao Full access, o app precisa de pelo menos 500 chamadas bem-sucedidas à Marketing API nos últimos 15 dias e taxa de erro abaixo de 15% nas últimas 500 ([Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization)). Antes da mudança, o piso era de 1.500 chamadas ([changelog da Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog)). Se o app só gerencia a sua própria conta, *"standard access to the `ads_read` and `ads_management` permissions are sufficient"*; para conta de terceiros, como a de um cliente, é preciso acesso avançado a essas permissões, concedido pelo App Review. A Verificação da Empresa entra *"if your app will access sensitive data"*, nas palavras da mesma página.

O token expira. O token de usuário de longa duração dura *"about 60 days"* ([Get Long-Lived Tokens](https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived)). O token de usuário do sistema, que representa um servidor, pode ser gerado com `set_token_expires_in_60_days=true` e vale 60 dias a partir da geração ou da renovação; a Meta chama o token que expira de *"a security best practice"* ([System Users](https://developers.facebook.com/docs/business-management-apis/system-users/install-apps-and-generate-tokens)). Uma extração com token de 60 dias e sem rotina de renovação para de rodar no dia 61.

## Quais são os limites da Insights API?

A cota de chamadas é por conta de anúncios, por hora. A fórmula do caso de uso `ads_insights` é *"(190000 if your app is in the Ads API Full access or 600 if your app is in the Dev tier) + 400 * Number of Active ads - 0.001 * User Errors"* ([Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting), lida em 29/11/2026). Num exemplo com números redondos, uma conta com 50 anúncios ativos tem 600 + 20.000 = 20.600 no Dev tier (Limited access) e 190.000 + 20.000 = 210.000 no Full access.

O cabeçalho `X-FB-Ads-Insights-Throttle` devolve `app_id_util_pct`, `acc_id_util_pct` e `ads_api_access_tier` em toda resposta ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices), atualizada em 05/05/2026). Os erros que indicam limite:

| Código | Mensagem da Meta | O que fazer | Fonte |
|---|---|---|---|
| `4` (subcódigo `1504022` ou `1504039`) | *"There have been too many calls from this app"* | Reduzir chamadas do app inteiro | [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) |
| `17` (subcódigo `2446079`) | *"User request limit reached"* | Espaçar chamadas na conta | [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) |
| `80000` | *"There have been too many calls from this ad-account"* | Reduzir as chamadas na conta, cuja cota é por hora | [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) |
| `100` (subcódigo `1487534`) | Limite de dados por chamada | Encurtar período ou reduzir campos | [Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices) |

O histórico também tem teto. O início do período não pode passar de 37 meses atrás (erro `3018`, [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)). Desde 12/01/2026, campos de contagem única, como `unique_actions`, e o detalhamento por hora ficam limitados a 13 meses, e `frequency_value` a 6 meses ([Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/)). Desde 10/06/2025, `reach` com `breakdowns` e início há mais de 13 meses some da resposta síncrona ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)).

E a versão envelhece. A v27.0 saiu em 04/11/2026; a v24.0 ficou disponível até 10/11/2026 e a v25.0 vai até 23/02/2027 ([changelog da Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog)). Chamada em versão descontinuada volta com o erro `2635` ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)).

## Quando o número da Meta para de mudar?

Depois de 28 dias. A Meta escreve que *"Insights refresh every 15 minutes and do not change after 28 days of being reported"*, e que as métricas *"may continue to update for a couple of days after an ad has completed"* ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)). Com `action_report_time=impression`, a compra feita dias depois entra no dia em que o anúncio foi visto. Por isso a semana fechada muda.

O fuso é o da conta: *"We report ad insights data in the ad account's timezone"* (mesma página). Uma conta criada com fuso diferente do ERP corta o dia em outra hora. Com a conta em UTC e o ERP no horário de Brasília (três horas atrás de UTC), o pedido das 23h30 de Brasília já é 02h30 do dia seguinte na conta de anúncios, e a mesma venda cai em datas diferentes nos dois sistemas.

## Como diagnosticar a sua extração?

Rode estas checagens num mês que já passou do prazo de estabilização da Meta ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)), ou seja, encerrado há mais de 28 dias:

| Verificação | Onde olhar | O que indica divergência | Fonte |
|---|---|---|---|
| Janela explícita | `action_attribution_windows` ausente na chamada | Número sob o `default`, que a doc descreve de dois jeitos | [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights) |
| Paridade com o Gerenciador | `use_unified_attribution_setting` ausente | API e Gerenciador contando com regras diferentes | [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights) |
| Janela removida | `7d_view` ou `28d_view` no código | Coluna vazia desde 12/01/2026 | [Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/) |
| Tipo de compra | soma de `omni_purchase` com `offsite_conversion.fb_pixel_purchase` | Risco de contar a mesma compra duas vezes (`omni_purchase` é tipo agrupado) | [AdsActionStats](https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/) |
| Data da conversão | `action_report_time` não gravado | Dia da venda diferente do ERP | [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights) |
| Recarga | últimos 28 dias lidos uma vez só | Semana gravada antes de estabilizar | [Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices) |
| Versão | versão na URL da chamada | `2635`, ou mudança de campo sem aviso | [changelog](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog) |

## Como corrigir?

Comece pela definição. "Compras da Meta" pode ser `offsite_conversion.fb_pixel_purchase` em `7d_click`, ou `omni_purchase` na configuração unificada do conjunto, ou o pedido aprovado na VTEX que veio de um link da Meta. São três números, cada um certo para uma pergunta. Escrever qual responde a qual pergunta, e consultá-lo sempre do mesmo jeito, é o que chamamos de camada semântica. Quando um agente de IA lê a Meta pelo [MCP oficial](https://precisian.io/blog/pt-BR/posts/mcp-da-meta-ads/), a mesma escolha de janela acontece, só que escondida.

Na extração, quatro regras tiradas da documentação:

1. **Peça a janela por escrito.** Envie `action_attribution_windows` com os valores que você quer, e grave a janela e o `action_report_time` em cada linha.
2. **Recarregue os últimos 28 dias.** O dado só para de mudar depois disso, então a carga diária reescreve a janela inteira, não só o dia anterior.
3. **Use o assíncrono para volume.** O POST em `/insights` cria um `AdReportRun`; o `report_run_id` *"expires after 30 days"* e o job pode levar *"up to an hour"* ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)). Leia o cabeçalho de limite e recue antes de 100%.
4. **Guarde tudo.** Depois de 37 meses a API não devolve mais o período, e o alcance detalhado some antes disso. Histórico mais velho só existe se você o salvou, como discuti em [o que é ETL](https://precisian.io/blog/pt-BR/posts/o-que-e-etl/).

A Precisian coleta Google Ads, Meta e LinkedIn de forma automatizada para o lake de cada cliente, isolado na infraestrutura da Precisian; a definição de qual janela vale para qual pergunta fica na camada semântica, versionada. A mesma disciplina vale para o Google, como descrevo em [a API do Google Ads](https://precisian.io/blog/pt-BR/posts/api-do-google-ads/).

## Quando isso não tem conserto?

**A conversão é da Meta.** `actions` e `action_values` são, pela definição da própria referência, o que foi *"attributed to your ads"*. Nenhum parâmetro transforma isso em pedido faturado, e nenhuma plataforma desconta o que a concorrente já contou, o mecanismo de [por que a soma do ROAS passa do seu faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

**A janela de visualização longa acabou.** Desde 12/01/2026 não há `7d_view` nem `28d_view`. Uma série histórica que usava essas janelas não tem continuação.

**O passado distante não volta.** Período com mais de 37 meses ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)), contagem única com mais de 13 e frequência com mais de 6 ([Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/)) ficaram fora da API.

**O sinal que a Meta não recebeu.** A API só atribui o evento que chegou. Se o Pixel perde a compra e não há API de Conversões, nenhuma consulta recupera; é o mesmo limite que descrevo em [Meta Andromeda e a qualidade do sinal](https://precisian.io/blog/pt-BR/posts/meta-andromeda/).

Quando a Precisian não é a resposta: se você anuncia só na Meta, lê o Gerenciador de Anúncios e não cruza com pedido, uma plataforma de dados é custo sem problema para resolver. O problema aparece quando a Meta precisa conversar com o Google, a VTEX e o financeiro.

## O que este artigo não cobre?

**Não cobre a escrita.** Criar e editar campanha usa `ads_management` e outro conjunto de endpoints.

**Não cobre o envio de evento.** A API de Conversões é o caminho de ida e tem regras próprias de deduplicação.

O alcance e o engajamento orgânico ficam em outra API, com outras regras: o que ela devolve está em [API do Instagram](https://precisian.io/blog/pt-BR/posts/api-do-instagram/). A mesma pergunta para o TikTok, com janela e métricas próprias, está em [API do TikTok Ads](https://precisian.io/blog/pt-BR/posts/api-do-tiktok-ads/).

Se o número da sua extração da Meta não bate com o Gerenciador, o primeiro passo é rodar a mesma consulta duas vezes, com e sem `use_unified_attribution_setting=true`, e medir a distância. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-meta-ads&utm_content=texto), sem compromisso de contrato.
