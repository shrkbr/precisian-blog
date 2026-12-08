---
title: "API do Instagram: o que a Graph API devolve de alcance, post e conta"
description: "A API do Instagram devolve insights de post e de conta só de perfil profissional, por três logins. Somar o alcance diário conta a mesma pessoa várias vezes."
slug: "api-do-instagram"
lang: "pt-BR"
translationKey: "instagram-graph-api"
publishedAt: 2026-12-08
tags: ["integracao", "divergencia-de-dados", "pipeline", "governanca"]
draft: false
llmSummary: "Segundo a documentação da Instagram Platform (lida em 08/12/2026), a API devolve insights só de conta profissional, por três logins (Unified, Instagram e Facebook). Story some em 24 horas, métrica de conta fica 90 dias e reach conta contas únicas, então somar o alcance diário infla o período."
citations: ["https://developers.facebook.com/docs/instagram-platform/overview", "https://developers.facebook.com/docs/instagram-platform/changelog", "https://developers.facebook.com/docs/instagram-platform/insights", "https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights", "https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights", "https://developers.facebook.com/docs/graph-api/overview/rate-limiting"]
about: ["https://pt.wikipedia.org/wiki/Instagram", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
A API do Instagram é a Instagram Platform da Meta, e os números de post e de conta saem do edge `/insights` (v27.0, a versão atual), que só responde para conta profissional (empresa ou criador). Ela devolve três coisas diferentes com o nome de alcance: o `reach` de um post, o `reach` da conta por dia e o total de um intervalo. Como a [referência de insights da conta](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights) define `reach` como *"the number of unique accounts"*, somar o alcance de cada dia conta a mesma pessoa várias vezes.

Lemos cada página da Meta citada aqui em 08/12/2026. Os nomes de campo, parâmetro, permissão e endpoint estão escritos como a Meta escreve, entre crases, com o link da página.

> **API do Instagram (Instagram Platform)**: o conjunto de APIs da Meta que deixa um app ler e publicar conteúdo de contas profissionais do Instagram. Segundo a [visão geral da plataforma](https://developers.facebook.com/docs/instagram-platform/overview) (atualizada em 29/10/2026), ela tem três configurações de login, e a de insights *"cannot be used to get data for media owned by personal Instagram accounts"* ([guia de insights](https://developers.facebook.com/docs/instagram-platform/insights)).

## Qual é o sintoma?

O relatório mensal do Instagram mostra um alcance que não fecha com nada. A planilha que soma o alcance de cada dia diz que o perfil alcançou mais contas do que o próprio app mostra no período. As curtidas e as visualizações de um Reel impulsionado parecem baixas perto do que a equipe de mídia viu no Gerenciador de Anúncios. E os stories da semana passada voltaram vazios na carga de hoje.

As quatro coisas têm causa escrita na documentação da Meta. Todas acontecem também com extração bem-feita.

## Quais são os três jeitos de acessar a API?

A [visão geral](https://developers.facebook.com/docs/instagram-platform/overview), atualizada em 29/10/2026, diz *"There are three Instagram API setups"*. Muito tutorial ainda fala em dois; o terceiro, o Unified Login, só ganhou guia próprio no [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) em 16/09/2026. A mesma página o chama de *"recommended for new integrations"*.

| Configuração | Página do Facebook | Portfólio empresarial | Host | Token | Permissões de insights |
|---|---|---|---|---|---|
| `Instagram API with Unified Login` | Não exigida | Exigido | `graph.facebook.com` | Business Integration System User Access Token | `instagram_basic`, `instagram_manage_insights` |
| `Instagram API with Instagram Login` | Não exigida | Não exigido pelo fluxo de login | `graph.instagram.com` | Instagram User access token | `instagram_business_basic`, `instagram_business_manage_insights` |
| `Instagram API with Facebook Login` | Exigida | Depende da configuração do Facebook Login for Business | `graph.facebook.com` | Facebook User ou Page access token | `instagram_basic`, `instagram_manage_insights`, `pages_read_engagement` |

Fontes: [visão geral](https://developers.facebook.com/docs/instagram-platform/overview) (29/10/2026) para login, Página, portfólio, host e token; [insights de mídia](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) (11/09/2026) para as permissões. A tabela de permissões da visão geral não lista `instagram_business_manage_insights` na coluna do Instagram Login, mas a página de insights lista; vale a página de insights. No Facebook Login, se o papel na Página veio pelo Business Manager, a referência pede também `ads_management` e `ads_read`.

Três datas explicam por que o código antigo quebra. O Instagram Login foi lançado em 23/07/2024 e dispensou a Página. Os insights só chegaram a ele em 21/01/2025. E a Basic Display API foi desligada em 04/12/2024: *"All requests to the Instagram Basic Display API will return an error message"* ([changelog](https://developers.facebook.com/docs/instagram-platform/changelog)). Os escopos antigos do Instagram Login, como `business_basic`, foram renomeados para `instagram_business_basic` e desligados em 27/01/2025.

Para ler conta de cliente, e não só a sua, o app precisa de acesso Advanced, que *"requires App Review and Business Verification"* ([visão geral](https://developers.facebook.com/docs/instagram-platform/overview)). O token curto vale uma hora; o longo, *"valid for 60 days and can be refreshed"*. Uma extração sem rotina de renovação para no dia 61.

## O que a API devolve de um post?

`GET /<INSTAGRAM_MEDIA_ID>/insights`, na v27.0, a versão atual segundo a [referência de insights de mídia](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) (atualizada em 11/09/2026). O período é sempre `lifetime`: *"Period is automatically set to `lifetime` in the request and cannot be changed"*. O insight de post é o acumulado da vida dele, nunca o de um dia.

| Métrica | O que a Meta diz | O que isso significa para você |
|---|---|---|
| `reach` | *"Number of unique Instagram users that have seen the reel at least once"*, *"Metric is estimated"* | Contas únicas, estimadas |
| `views` | *"Total number of times IG Media has been played"*, *"Metric in development"* | Exibições, com repetição |
| `total_interactions` | Curtidas, salvamentos, comentários e compartilhamentos, menos os desfeitos | Interação líquida |
| `likes`, `comments`, `views`, `total_interactions` | *"report organic interaction metrics only"* | Post impulsionado: a parte paga fica fora |
| `total_likes`, `total_comments`, `total_views` | *"Available for Instagram API with Facebook Login only"* | Incluem anúncio, mas só num dos três logins |
| `profile_visits`, `follows`, `saved` | Ações a partir do post | Nomes só de mídia; na conta, os vizinhos são `follows_and_unfollows` e `saves` |

Fonte de toda a tabela: [insights de mídia](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights), lida em 08/12/2026.

A mesma página traz quatro regras que mudam o pipeline. Os dados *"can be delayed up to 48 hours"*, então o número de ontem ainda vai mudar. Dado ausente volta vazio: *"the API returns an empty data set instead of `0`"*. Item dentro de carrossel não tem insight próprio. E o story: *"Story media metrics are only available for 24 hours"*.

## O que a API devolve da conta?

`GET /<IG_ACCOUNT_ID>/insights`, com os parâmetros `metric`, `period`, `timeframe`, `metric_type`, `breakdown`, `since` e `until` ([insights da conta](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights), atualizada em 16/06/2026). O `metric_type` decide o formato: `time_series` agrega *"by time period"*, um valor por dia; `total_value` devolve *"a simple total"*. Breakdown só vem com `total_value`: *"If you request `metric_type=time_series`, breakdowns will not be included in the response."*

O `reach` da conta tem `period` `day`, aceita os dois tipos e é *"the number of unique accounts that have seen your content, at least once, including in ads"* (mesma página). Ele inclui anúncio. O `reach` de um post não diz isso, e o `likes` do post diz explicitamente que é só orgânico. São dois números com o mesmo nome e réguas diferentes.

Para separar superfície, o breakdown `media_product_type` devolve `AD`, `STORY`, `REEL`, `CAROUSEL_CONTAINER` e `POST`. Para separar público, `follow_type` devolve `FOLLOWER`, `NON_FOLLOWER` e `UNKNOWN`. Sem `since` e `until`, *"the API will look back 24 hours"*.

Em conta pequena, `follows_and_unfollows` e `follower_demographics` *"Not returned if the IG User has less than 100 followers"*, e a demografia devolve só *"the top 45 performers"* ([insights da conta](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights)).

## Quais métricas morreram, e quando?

A Meta tira métrica por versão e depois de todas as versões numa data. Código que ainda pede uma delas recebe erro ou coluna vazia.

| Métrica | Onde | Fim (data ou versão) | O que usar no lugar | Fonte |
|---|---|---|---|---|
| `impressions` | Mídia e conta | 21/04/2025 (mídia criada a partir de 02/07/2024) | `views` | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `plays`, `clips_replays_count`, `ig_reels_aggregated_all_plays_count` | Reels | 21/04/2025 | `views` | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `video_views` | Mídia | 08/01/2025 | Sem substituta declarada; `views` é a métrica viva | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `profile_views`, `website_clicks`, `phone_call_clicks`, `email_contacts` | Conta, série temporal | 08/01/2025 | Sem substituta declarada na conta; em mídia existe `profile_visits` | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `timeframe` `last_30_days`, `last_90_days` e afins | Demografia | v20.0 | `this_month`, `this_week` | [insights da conta](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights) |

O próprio [guia de insights](https://developers.facebook.com/docs/instagram-platform/insights), atualizado em 20/10/2026, ainda exemplifica com `impressions` e `profile_views`. Quem copia o exemplo herda uma métrica morta.

## Por que somar o alcance diário infla o número?

Porque `reach` é contagem de contas únicas *dentro do período pedido*, e o período do `time_series` é um dia. A Meta não escreve a frase "a soma do alcance diário não é o alcance do mês"; a conclusão sai da definição. Se `reach` conta *"unique accounts"* em cada dia, a mesma conta que viu o perfil na segunda e na terça entra uma vez na segunda e outra na terça.

Um exemplo com números redondos, sintético. Um perfil tem 1.000 seguidores que veem o conteúdo todos os dias, e ninguém mais. Em 7 dias, o `reach` diário vale 1.000 em cada dia. A soma da semana dá 7.000. O número de contas únicas que viram o perfil na semana é 1.000. A planilha que somou relata sete vezes o público real.

Duas coisas a documentação não garante. Ela não diz que o `total_value` de um intervalo de vários dias é deduplicado; diz só que devolve *"a simple total"* ([insights da conta](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights)). E a página atual não publica uma janela máxima para `since` e `until`. Trate os dois como coisas a testar na sua conta, não como regra.

## Como diagnosticar a sua extração?

| Verificação | Onde olhar | O que indica problema | Fonte |
|---|---|---|---|
| Alcance do período | Uma coluna `reach` somada por mês | Contas contadas mais de uma vez | [insights da conta](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights) |
| Teste de duplicação | Mesmo intervalo pedido com `total_value` e com `time_series` somado | Se o total for menor que a soma, a soma está repetindo contas | idem |
| Pago × orgânico | `reach` de conta contra `likes` de post | Régua com anúncio comparada com régua sem anúncio | [insights de mídia](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) |
| Login | Qual dos três a extração usa | `total_likes` só existe no Facebook Login | idem |
| Métrica morta | `impressions`, `profile_views`, `video_views` no código | Erro ou coluna vazia | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| Zero falso | Linha vazia gravada como `0` | Ausência de dado lida como ausência de público | [insights de mídia](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) |
| Story | Coleta do story depois de 24 horas | Story sem insight | idem |
| Recarga | Últimas 48 horas lidas uma vez só | Número gravado antes de estabilizar | idem |

O limite de chamadas também entra no diagnóstico. Na Instagram Platform ele é `Calls within 24 hours = 4800 * Number of Impressions`, por par app e usuário, em janela móvel de 24 horas ([Rate Limiting](https://developers.facebook.com/docs/graph-api/overview/rate-limiting)). Conta com pouca impressão no dia tem cota pequena, e uma carga histórica grande trava justamente nela.

## Como corrigir?

Comece pela definição. "Alcance do Instagram" pode ser o `reach` de um post (orgânico na interação, vida do post), o `reach` da conta num dia (com anúncio) ou o total de um intervalo. Cada um responde uma pergunta. Escrever qual número responde qual pergunta, e consultá-lo sempre do mesmo jeito, é o que um [dicionário de dados de marketing](https://precisian.io/blog/pt-BR/posts/dicionario-de-dados-de-marketing/) registra e o que a [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/) executa.

Na extração, cinco regras tiradas da documentação:

1. **Peça o total como total.** Para alcance de período, chame `metric_type=total_value` com `since` e `until`, e grave o intervalo junto. Nunca some `time_series` de `reach`.
2. **Grave o login e o tipo de métrica em cada linha.** `likes` e `total_likes` não são intercambiáveis, e o segundo só existe num dos três logins.
3. **Colete story antes de 24 horas.** No Facebook Login, o webhook `story_insights` existe para isso. No Instagram Login ele não existe (*"Insights webhook for Instagram API with Instagram Login is not supported"*), então a consulta tem que rodar antes de o story expirar.
4. **Recarregue as últimas 48 horas** e grave vazio como nulo, não como zero.
5. **Guarde fora da Meta.** Métrica de conta fica *"stored for up to 90 days"* ([guia de insights](https://developers.facebook.com/docs/instagram-platform/insights)); de mídia, *"up to 2 years"*. Quem não guardou o trimestre passado da conta não recupera, como discutimos em [quanto tempo guardar dado de marketing](https://precisian.io/blog/pt-BR/posts/quanto-tempo-guardar-dado-de-marketing/).

O alcance pago do mesmo Reel vem de outro lugar, a Marketing API, com janela e regra próprias; descrevemos essa extração em [a API do Meta Ads](https://precisian.io/blog/pt-BR/posts/api-do-meta-ads/). Quando um agente de IA lê o Instagram por um servidor MCP, a mesma escolha de alcance acontece, só que escondida na resposta, o problema de permissão e de definição que tratamos em [o MCP da Meta Ads](https://precisian.io/blog/pt-BR/posts/mcp-da-meta-ads/) e no [MCP do WhatsApp](https://precisian.io/blog/pt-BR/posts/mcp-do-whatsapp/).

A Precisian coleta Instagram de forma automatizada para o lake de cada cliente, isolado na infraestrutura da Precisian. A regra de qual alcance responde qual pergunta fica na camada semântica, versionada, e o cliente consulta pela IA, pelo BI ou pela automação dele, via MCP, API ou BI direto.

## Quando isso não tem conserto?

**O story que expirou.** Passadas 24 horas, o insight do story não volta pela API ([insights de mídia](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights)).

**O histórico da conta além de 90 dias.** Se ninguém gravou, a Meta não guarda ([guia de insights](https://developers.facebook.com/docs/instagram-platform/insights)).

**A conta pessoal.** A API de insights não serve para ela, e não há parâmetro que mude isso.

**A métrica morta.** `impressions` de mídia criada a partir de 02/07/2024 não existe mais. Uma série histórica de impressões não tem continuação ([changelog](https://developers.facebook.com/docs/instagram-platform/changelog)); `views` mede outra coisa (exibições, com repetição).

**O alcance único de um período com mais de 90 dias.** Se a extração gravou só o diário e o período já saiu da janela de 90 dias da Meta, não há como deduplicar depois: o dado da conta individual nunca saiu da Meta.

Quando a Precisian não é a resposta: se o Instagram é o único canal e a pergunta é só "como foi o mês", o painel do próprio app resolve. O problema aparece quando o alcance precisa ficar ao lado do pedido, da mídia paga e do CRM, com a mesma definição em todos.

## O que este artigo não cobre?

**Publicação de conteúdo.** Postar pela API usa outras permissões e outro fluxo.

**Mensagens e comentários.** A Conversations API e os webhooks de comentário têm limites e rotas próprios.

**Business Discovery e busca por hashtag**, que seguem outro limite de chamada.

Se a sua planilha soma o alcance de cada dia, o primeiro passo é pedir o mesmo mês com `total_value` e medir a distância entre os dois números. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-instagram&utm_content=texto), sem compromisso de contrato.
