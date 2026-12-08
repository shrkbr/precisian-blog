---
title: "API do Google Ads: o que ela devolve de campanha, custo e conversão"
description: "A API do Google Ads devolve custo em cost_micros e conversão em conversions, por GAQL. Desde 09/09/2026 o acesso fica no projeto do Google Cloud."
slug: "api-do-google-ads"
lang: "pt-BR"
translationKey: "google-ads-api"
publishedAt: 2026-11-29
tags: ["integracao", "roas", "divergencia-de-dados", "atribuicao", "ecommerce", "pipeline"]
draft: false
llmSummary: "Segundo a documentação da Google Ads API (lida em 29/11/2026), o developer token saiu em 09/09/2026 e o acesso passou ao projeto do Google Cloud; o nível Explorer libera 2.880 operações por dia em conta real. Custo vem em cost_micros; conversions só soma ações primárias."
citations: ["https://developers.google.com/google-ads/api/docs/api-policy/access-levels", "https://developers.google.com/google-ads/api/docs/best-practices/quotas", "https://developers.google.com/google-ads/api/docs/reporting/streaming", "https://developers.google.com/google-ads/api/docs/concepts/call-structure", "https://developers.google.com/google-ads/api/docs/oauth/internals", "https://developers.google.com/google-ads/api/docs/sunset-dates", "https://developers.google.com/google-ads/api/docs/query/overview", "https://developers.google.com/google-ads/api/docs/query/date-ranges", "https://developers.google.com/google-ads/api/fields/v26/metrics", "https://developers.google.com/google-ads/api/fields/v26/campaign_budget", "https://developers.google.com/google-ads/api/fields/v26/customer", "https://developers.google.com/google-ads/api/fields/v26/conversion_action", "https://developers.google.com/google-ads/api/fields/v26/search_term_view", "https://developers.google.com/google-ads/api/fields/v26/click_view", "https://developers.google.com/google-ads/api/docs/reporting/zero-metrics", "https://developers.google.com/google-ads/api/docs/conversions/reporting", "https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments", "https://developers.google.com/google-ads/api/docs/conversions/upload-clicks", "https://support.google.com/google-ads/answer/2544985", "https://support.google.com/google-ads/answer/2472708"]
about: ["https://en.wikipedia.org/wiki/Google_Ads", "https://en.wikipedia.org/wiki/API", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A API do Google Ads devolve campanha, custo e conversão por consultas em GAQL enviadas ao `GoogleAdsService.SearchStream`. O custo vem em `metrics.cost_micros`, em milionésimos da moeda da conta, e a conversão em `metrics.conversions`, que só soma as ações marcadas como primárias. Desde 09/09/2026 não existe mais developer token: o nível de acesso fica no projeto do Google Cloud ([Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels), atualizada em 19/11/2026).

Li cada página da documentação citada aqui em 29/11/2026. Os nomes de recurso, campo e erro estão como o Google escreve, entre crases, com o link da página.

> **Google Ads API**: a interface do Google para ler e alterar contas do Google Ads por programa. É uma API gRPC com interface REST, na versão principal v26, lançada em 14/10/2026 ([Sunset dates](https://developers.google.com/google-ads/api/docs/sunset-dates)). Todo relatório sai de uma consulta em GAQL (Google Ads Query Language) sobre um recurso, como `campaign` ou `search_term_view`.

## Por que a receita da API do Google Ads não bate com o ERP?

Aparece de dois jeitos. No primeiro, o tutorial manda usar um developer token, e o Google já desativou esses tokens. No segundo, a integração funciona, o gasto bate centavo por centavo com a interface, e a receita que a API atribui ao Google Ads fica acima do que o ERP faturou de pedido com origem Google no mesmo mês.

Os dois têm causa documentada. O primeiro é a mudança de acesso descrita na seção seguinte. O segundo é a definição de conversão da própria API, que mede o que o Google Ads registrou, não o pedido faturado.

## Como se obtém acesso à API do Google Ads em 2026?

Pelo projeto do Google Cloud. A página de níveis de acesso diz: *"Developer tokens were sunset on September 9, 2026, and API access levels are now managed per Google Cloud project"* ([Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels)). Ativar a API no projeto dá o nível Test, e os pedidos de upgrade são feitos na página Google Ads API Overview do Cloud Console.

| Nível | Contas que alcança | Limite diário | Como obter | Fonte |
|---|---|---|---|---|
| Test | Só contas de teste | 15.000 operações | Automático ao ativar a API | [Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels) |
| Explorer | Teste e produção | 2.880 operações em produção | Pedido no Cloud Console; revisão automática *"in most cases"* | [Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels) |
| Basic | Teste e produção | 15.000 operações | Exige verificação de marca do projeto | [Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels) |
| Standard | Teste e produção | Ilimitado | Pedido com auditoria manual, cerca de 10 dias úteis | [Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels) |

O "dia" é uma janela móvel de 24 horas. O Explorer também bloqueia serviços: planejamento (`KeywordPlanIdeaService`, `ReachPlanService`), criação e vínculo de contas, gestão de usuários e faturamento. Quem quer puxar ideias de palavra-chave pela API precisa do Basic.

Três detalhes de autenticação que derrubam a primeira chamada ([Call structure](https://developers.google.com/google-ads/api/docs/concepts/call-structure), atualizada em 13/11/2026):

- **Escopo OAuth.** O escopo único é `https://www.googleapis.com/auth/adwords`, e o token de acesso vale 3.600 segundos ([OAuth internals](https://developers.google.com/google-ads/api/docs/oauth/internals)). A doc não lista variante só de leitura.
- **Conta gerenciadora.** Se o acesso passa por uma MCC, o cabeçalho `login-customer-id` é obrigatório, com o ID da gerenciadora sem hífen. Sem ele, o erro é `AuthorizationError.USER_PERMISSION_DENIED`.
- **Projeto só com Test.** Chamada a conta real devolve `AuthorizationError.CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION` na v25 e posteriores.

## O que a API devolve de campanha e custo?

Tudo sai do `GoogleAdsService`, com uma consulta que nomeia um recurso no `FROM` e os campos no `SELECT` ([Query overview](https://developers.google.com/google-ads/api/docs/query/overview)). Campos de recurso descrevem a entidade (`campaign.name`, `campaign.status`), `segments` quebram as linhas (`segments.date`, `segments.device`) e `metrics` trazem o número. Uma consulta de gasto diário por campanha:

```sql
SELECT campaign.id, campaign.name, segments.date,
       metrics.cost_micros, metrics.clicks, metrics.impressions
FROM campaign
WHERE segments.date DURING LAST_30_DAYS
```

A referência define `metrics.cost_micros` como *"the sum of your cost-per-click (CPC) and cost-per-thousand impressions (CPM) costs during this period"* ([Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics), atualizada em 17/11/2026). O valor em micros segue a regra que a doc escreve para orçamento: *"One million micros is equivalent to one currency unit"*, na moeda local da conta ([campaign_budget](https://developers.google.com/google-ads/api/fields/v26/campaign_budget)). Em números redondos e sintéticos, `cost_micros = 12500000000` numa conta em reais são R$ 12.500. A moeda está em `customer.currency_code` e o fuso em `customer.time_zone`, os dois imutáveis ([customer](https://developers.google.com/google-ads/api/fields/v26/customer)). Todo intervalo de datas é avaliado *"relative to the serving account's time zone (`customer.time_zone`)"*, e não em UTC ([Date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges), atualizada em 13/11/2026). Se o ERP fecha o dia em outro fuso, a virada não coincide.

Três comportamentos que mudam o resultado sem dar erro:

- **Linha zerada some.** Em relatório segmentado, linhas em que todas as métricas são zero não voltam. Numa consulta segmentada, campanha sem impressão no período é omitida mesmo quando o `SELECT` só pede campos de configuração; para ver a configuração de todas, tire os `segments` da consulta ([Zero metrics](https://developers.google.com/google-ads/api/docs/reporting/zero-metrics), atualizada em 13/11/2026).
- **Termo de busca da Performance Max fica de fora.** O `search_term_view` *"does not include Performance Max data"*; para isso existe o `campaign_search_term_view` ([search_term_view](https://developers.google.com/google-ads/api/fields/v26/search_term_view)).
- **Termo raro não aparece.** A Ajuda diz que termos *"that don't have enough query activity are omitted from the search terms report"* por privacidade ([Search terms report](https://support.google.com/google-ads/answer/2472708)).

No nível do clique, o `click_view` traz o `gclid`, mas a consulta precisa filtrar um único dia e só alcança 90 dias para trás ([click_view](https://developers.google.com/google-ads/api/fields/v26/click_view)). O que o `gclid` faz até virar venda está em [gclid: o que é e por que ele some antes de chegar à venda](https://precisian.io/blog/pt-BR/posts/gclid/).

## O que a API chama de conversão?

O que a conta de anúncios registrou, segundo a regra configurada em cada ação. A referência descreve `metrics.conversions` assim: *"This only includes conversion actions which include_in_conversions_metric attribute is set to true. If you use conversion-based bidding, your bid strategies will optimize for these conversions"* ([Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics)).

| Campo | O que soma | Data das linhas | Fonte |
|---|---|---|---|
| `metrics.conversions` | Só ações com `include_in_conversions_metric = true` | Data da interação com o anúncio | [Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics) |
| `metrics.all_conversions` | Todas as ações, primárias ou não | Data da interação | [Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics) |
| `metrics.conversions_by_conversion_date` | As mesmas de `conversions` | *"the values in date column means the conversion date"* | [Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics) |
| `metrics.conversions_value` | Valor das ações primárias | Data da interação | [Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics) |

Cada ação carrega a própria régua no recurso `conversion_action`: `counting_type` diz se conta uma ou várias conversões por clique (`ONE_PER_CLICK`, `MANY_PER_CLICK`) e `click_through_lookback_window_days` diz quantos dias podem separar o clique da conversão ([conversion_action](https://developers.google.com/google-ads/api/fields/v26/conversion_action)). Duas contas com o mesmo pedido podem devolver números diferentes só por essa configuração.

A doc de relatórios de conversão avisa ainda que *"Custom columns are not supported by the Google Ads API"* ([Conversion reporting](https://developers.google.com/google-ads/api/docs/conversions/reporting), atualizada em 13/11/2026). A coluna personalizada que o time criou na interface para "ROAS líquido" não volta pela API; a conta precisa ser refeita fora dela.

A alavanca disso na otimização está descrita em [AI Max no Google Ads](https://precisian.io/blog/pt-BR/posts/ai-max-google-ads/): o lance aprende com essa mesma conversão.

## Quanto tempo o dado leva para fechar?

Na maioria dos casos, custo, clique e impressão têm meta de atualização de uma hora. Na tabela que compara a importação do Google Analytics com o rastreamento do próprio Google Ads, a conversão do rastreamento fica pronta em 3 horas no modelo de último clique e em 15 horas nos outros modelos; a importada do Google Analytics, em 12 e 24 horas ([About data freshness](https://support.google.com/google-ads/answer/2544985), página sem data, lida em 29/11/2026). Pela mesma página, o relatório de termos de busca de um domingo fica pronto às 6h de segunda para quem está em São Francisco (PST).

O passado também muda. A mesma página diz que *"Google systems detect and remove invalid traffic, such as bot activity or accidental clicks retroactively"* e que conversões podem chegar dias depois do clique. Uma carga que grava o dia uma vez e nunca mais o relê congela o número antes de ele fechar.

A retenção depende da granularidade. Dado diário, semanal ou por hora só volta até 37 meses; além disso, a consulta falha com `DateRangeError.REQUESTED_DATE_GRANULARITY_NOT_SUPPORTED` na v24 e posteriores. Por mês, trimestre ou ano, o histórico vai a 11 anos ([Date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges)). O `click_view` fica nos seus 90 dias.

## Quais limites a extração precisa respeitar?

Cota, tamanho de resposta e versão ([API limits and quotas](https://developers.google.com/google-ads/api/docs/best-practices/quotas), atualizada em 13/11/2026):

1. **Uma consulta conta como uma operação.** *"One SearchStream request counts as one API operation irrespective of the number of batches."* Página seguinte com `next_page_token` válido não conta. Requisição rejeitada com `GoogleAdsFailure` conta.
2. **64 MB por resposta.** Acima disso, o erro é `RESOURCE_EXHAUSTED` (HTTP 429). Menos campos ou streaming resolvem.
3. **SearchStream para relatório grande.** O `Search` pagina em 10.000 linhas; um relatório de 100.000 linhas custa 10 requisições no `Search` e 1 no `SearchStream` ([Streaming](https://developers.google.com/google-ads/api/docs/reporting/streaming), atualizada em 13/11/2026).
4. **Versão com prazo.** O Google mantém no máximo cinco versões principais, cada uma com cerca de 12 meses de vida. A v23 sai do ar em fevereiro de 2027 e a v27 está prevista para janeiro de 2027 ([Sunset dates](https://developers.google.com/google-ads/api/docs/sunset-dates)). Integração esquecida numa versão antiga para de funcionar na data.

Como cada `SearchStream` conta uma vez, o que consome o limite é o número de consultas, não o de linhas: num exemplo sintético, 50 contas com 10 consultas cada gastam 500 operações por dia.

## Como diagnosticar a diferença entre a API e o faturado?

Rode num mês já fechado, depois que conversão atrasada e tráfego inválido tiverem assentado ([About data freshness](https://support.google.com/google-ads/answer/2544985)):

| Verificação | Consulta ou lugar | O que indica divergência | Fonte |
|---|---|---|---|
| Ações que entram em `conversions` | `conversion_action.name`, `include_in_conversions_metric`, `counting_type` | Ação de lead, clique em WhatsApp ou visita de página somada como venda | [conversion_action](https://developers.google.com/google-ads/api/fields/v26/conversion_action) |
| Conversão por ação | `segments.conversion_action` no `FROM campaign` | Uma ação secundária pesando no total | [Conversion reporting](https://developers.google.com/google-ads/api/docs/conversions/reporting) |
| Data do clique × data da conversão | `conversions` contra `conversions_by_conversion_date`, por `segments.date` | Venda do início do mês contada no mês anterior | [Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics) |
| Primárias × todas | `conversions` contra `all_conversions` | Diferença grande pede revisão do que é primário | [Metrics](https://developers.google.com/google-ads/api/fields/v26/metrics) |
| Releitura | mesmo dia extraído duas vezes, com uma semana de intervalo | Custo ou conversão mudou e a carga não pegou | [About data freshness](https://support.google.com/google-ads/answer/2544985) |
| Fuso | `customer.time_zone` contra o fuso do fechamento do ERP | Pedidos da virada do dia trocando de data | [customer](https://developers.google.com/google-ads/api/fields/v26/customer) |

Depois cruze com o ERP. Numa loja VTEX, o pedido pago (cartão, Pix ou boleto compensado), menos cancelamento e devolução, é o lado do caixa. Um exemplo sintético, com números redondos: a API devolve R$ 60.000 em `conversions_value` no mês; o ERP mostra R$ 50.000 faturados em pedidos com origem Google. Os R$ 10.000 de distância vêm de réguas diferentes, cada sistema certo pela sua, e a mesma conta somada com Meta e GA4 vira o problema de [por que a soma do ROAS passa do seu faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

## Como fazer a API do Google Ads fechar com o pedido faturado?

Comece pela definição. "Venda do Google Ads" pode ser `conversions_value` na data do clique, a mesma métrica na data da conversão ou o pedido faturado com origem Google no ERP. Cada uma responde a uma pergunta diferente. Escrever qual responde a qual, e consultá-la sempre do mesmo jeito, é o que chamamos de camada semântica.

Na extração, quatro regras tiradas da documentação:

1. **Releia uma janela móvel.** Recarregue pelo menos os últimos 30 dias a cada execução, porque tráfego inválido e conversão atrasada mudam o passado ([About data freshness](https://support.google.com/google-ads/answer/2544985)). Cada `SearchStream` custa uma operação, então reler não estoura a cota.
2. **Guarde as duas datas.** Extraia `conversions` e `conversions_by_conversion_date` lado a lado. O fechamento mensal com o financeiro usa a segunda.
3. **Guarde a configuração das ações.** Salve `conversion_action` a cada carga. Quando alguém muda uma ação de primária para secundária, o histórico mostra a quebra.
4. **Devolva o faturado ao Google.** Ajustes `RETRACTION` e `RESTATEMENT` corrigem conversão já registrada, de preferência pelo `order_id` ([Upload adjustments](https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments), atualizada em 13/11/2026). Para importação offline nova, a doc avisa que desde 15/06/2026 implementações novas *"must use the Data Manager API instead of the Google Ads API"* ([Upload clicks](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks)). O caminho do dado próprio com hash está em [conversões otimizadas do Google Ads](https://precisian.io/blog/pt-BR/posts/conversoes-otimizadas-google-ads/).

A Precisian coleta Google Ads, Meta e LinkedIn de forma automatizada para o data lake do cliente, isolado por cliente na infraestrutura da Precisian, ao lado do pedido da VTEX ou da Shopify. A regra de venda fica escrita uma vez na camada semântica, e o cliente consulta pela própria IA, por API ou pelo BI dele.

## Quando isso não tem conserto?

**Venda fora do seu site.** Quem clica no anúncio e compra no Mercado Livre não gera conversão na sua conta, e nenhum campo da API liga esse clique a essa venda.

**Termo de busca de baixo volume.** Ele é omitido por privacidade ([Search terms report](https://support.google.com/google-ads/answer/2472708)). Nenhuma consulta o traz de volta.

**Histórico antigo.** O `click_view` não passa de 90 dias, e a série diária não passa de 37 meses ([Date ranges](https://developers.google.com/google-ads/api/docs/query/date-ranges)). O `gclid` ou o dia que não foi salvo dentro dessas janelas não volta pela API; sobra o total mensal.

**Uma régua única entre plataformas.** A API do Google responde pela conta do Google. Juntar a régua dela com a da Meta é trabalho de definição fora da API, e o servidor oficial que lê essa mesma API tem o mesmo limite, como mostra [MCP do Google Ads: o que o servidor oficial responde e o que ele não enxerga](https://precisian.io/blog/pt-BR/posts/mcp-do-google-ads/).

Quando a Precisian não é a resposta: se você só compra Google Ads, vende só no próprio site e o `conversions_value` por data de conversão já fecha com o ERP dentro de uma margem que o financeiro aceita, uma plataforma de dados é custo sem problema para resolver. Um script com `SearchStream` e uma planilha resolvem.

## O que este artigo não cobre?

**Escrita.** Criar campanha, mudar lance e subir anúncio pela API usam `mutate` e têm limites próprios, como 10.000 operações por requisição ([API limits and quotas](https://developers.google.com/google-ads/api/docs/best-practices/quotas)). A Precisian não opera mídia, e este texto trata só de leitura.

**Bibliotecas e instalação.** O passo a passo por linguagem muda a cada versão e está nas bibliotecas oficiais.

A mesma leitura para o Pinterest, em que o gasto vem na moeda da conta, está em [API do Pinterest](https://precisian.io/blog/pt-BR/posts/api-do-pinterest-ads/).

Se a receita que a API atribui ao Google Ads não fecha com o pedido faturado, o primeiro passo é medir a distância entre `conversions_value_by_conversion_date` e o ERP no mesmo mês, no mesmo fuso. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-google-ads&utm_content=texto), sem compromisso de contrato.
