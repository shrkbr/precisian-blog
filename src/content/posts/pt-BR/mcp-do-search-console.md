---
title: "MCP do Search Console: o que a IA consegue ler do seu SEO"
description: "Não há MCP oficial do Google para o Search Console. Os servidores da comunidade usam a Search Analytics API: 50 mil linhas por dia e 16 meses de histórico."
slug: "mcp-do-search-console"
lang: "pt-BR"
translationKey: "google-search-console-mcp"
publishedAt: 2026-11-29
tags: ["mcp", "dados-para-ia", "governanca", "seguranca", "divergencia-de-dados", "camada-semantica", "ga4", "ecommerce"]
draft: false
llmSummary: "Não existe MCP oficial do Google para o Search Console (listas do Google lidas em 29/11/2026). Os servidores da comunidade usam a Search Console API, cujo searchAnalytics.query devolve até 50 mil linhas por dia, por site e tipo de busca, sem consultas anonimizadas e só dos últimos 16 meses."
citations: ["https://github.com/google/mcp", "https://docs.cloud.google.com/mcp/supported-products", "https://developers.google.com/webmaster-tools/v1/searchanalytics/query", "https://developers.google.com/webmaster-tools/v1/api_reference_index", "https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data", "https://developers.google.com/webmaster-tools/limits", "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive", "https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search", "https://developers.google.com/search/blog/2026/11/search-analytics-api-update", "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports", "https://support.google.com/webmasters/answer/17010575", "https://support.google.com/webmasters/answer/17011259", "https://support.google.com/webmasters/answer/7576553", "https://support.google.com/webmasters/answer/7687615", "https://support.google.com/webmasters/answer/12917675", "https://support.google.com/webmasters/answer/12917991", "https://support.google.com/analytics/answer/13682862", "https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp", "https://github.com/AminForou/mcp-gsc", "https://github.com/ahonn/mcp-server-gsc"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Google_Search_Console", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
Não existe MCP oficial do Google para o Search Console. A [lista de servidores MCP oficiais do Google](https://github.com/google/mcp) e a [página de produtos com MCP remoto do Google Cloud](https://docs.cloud.google.com/mcp/supported-products), lidas em 29/11/2026, trazem Google Analytics, BigQuery e Google Sheets, mas não o Search Console. Os servidores que existem são da comunidade e chamam a Search Console API, cujo método `searchAnalytics.query` devolve no máximo 50 mil linhas por dia, por site e por tipo de busca ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)), e só os últimos 16 meses ([Search Central](https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search)). É esse recorte que a IA lê.

> **MCP do Search Console**: nome dado aos servidores Model Context Protocol, hoje todos de terceiros, que envolvem a Google Search Console API (`searchAnalytics.query`, `sitemaps`, `sites` e `urlInspection.index.inspect`) e entregam a um modelo de linguagem os dados de desempenho e de indexação de uma propriedade.

## Existe MCP oficial do Google para o Search Console?

Não, em 29/11/2026. O repositório `google/mcp` se descreve como "a list of Google's official Model Context Protocol (MCP) servers" e lista 32 servidores entre remotos e locais ([GitHub](https://github.com/google/mcp)); o único de marketing nessa lista é o do Google Analytics; o do Google Ads é publicado à parte, no repositório `googleads/google-ads-mcp` ([MCP do Google Ads](https://precisian.io/blog/pt-BR/posts/mcp-do-google-ads/)). A página do Google Cloud lista 87 produtos com MCP remoto, inclusive BigQuery e os apps do Workspace, e nenhum deles é o Search Console ([Google Cloud](https://docs.cloud.google.com/mcp/supported-products)). O anúncio mais recente do time do Search Console sobre a API, de 16/11/2026, trata de filtros novos e não fala de MCP ([Search Central](https://developers.google.com/search/blog/2026/11/search-analytics-api-update)).

O que aparece na busca por "mcp google search console" são projetos da comunidade. Dois exemplos, descritos pela documentação deles, sem recomendação:

| Projeto | O que o README declara sobre acesso | Ferramentas de escrita |
|---|---|---|
| [`AminForou/mcp-gsc`](https://github.com/AminForou/mcp-gsc) | Escopo de leitura por padrão; OAuth ou conta de serviço; `GSC_DATA_STATE` vem como `"all"` | `add_site`, `delete_site` e `delete_sitemap` só com `GSC_ALLOW_DESTRUCTIVE=true` |
| [`ahonn/mcp-server-gsc`](https://github.com/ahonn/mcp-server-gsc) | Pede `webmasters.readonly` por padrão; para leitura, orienta dar à conta de serviço a permissão **Restrito** | `submit_sitemap`, `delete_sitemap`, `add_site` e `delete_site` só com `GSC_ALLOW_WRITE=true` |

READMEs lidos em 29/11/2026. Os dois usam a mesma API pública do Google, então os limites abaixo valem para qualquer um deles e para qualquer servidor que você mesmo escreva. A diferença entre MCP e uma API comum está em [o que é MCP](https://precisian.io/blog/pt-BR/posts/o-que-e-mcp/).

## O que a Search Console API entrega a um agente?

Quatro recursos, segundo a [referência da API](https://developers.google.com/webmaster-tools/v1/api_reference_index) e a página de [limites de uso](https://developers.google.com/webmaster-tools/limits), lidas em 29/11/2026:

| Método | Endpoint | Escopo OAuth | O que devolve | Limite documentado |
|---|---|---|---|---|
| `searchAnalytics.query` | `POST /webmasters/v3/sites/{siteUrl}/searchAnalytics/query` | `webmasters.readonly` ou `webmasters` | `clicks`, `impressions`, `ctr` e `position` por `query`, `page`, `country`, `device`, `searchAppearance`, `date` ou `hour` | `rowLimit` de 1 a 25.000; 1.200 consultas por minuto por site |
| `urlInspection.index.inspect` | `POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect` | `webmasters.readonly` ou `webmasters` | Status de indexação de uma URL | 2.000 por dia e 600 por minuto por site |
| `sitemaps` (`list`, `get`, `submit`, `delete`) | `/webmasters/v3/sites/{siteUrl}/sitemaps` | `submit` exige `webmasters` | Sitemaps enviados e seu estado | 20 por segundo por usuário |
| `sites` (`list`, `get`, `add`, `delete`) | `/webmasters/v3/sites` | `webmasters` para adicionar e remover | Propriedades do usuário | 20 por segundo por usuário |

Em 16/11/2026 o `searchAnalytics.query` ganhou três coisas: agrupar ou filtrar por `brandedClassification` (marca × não marca, só em propriedades elegíveis), `type: webMultimodal` (Google Lens, Circle to Search e envio de imagem) e o campo `filterLists`, que filtra vários países ou dispositivos numa chamada ([Search Central](https://developers.google.com/search/blog/2026/11/search-analytics-api-update)).

Os relatórios de IA generativa do Search Console, com impressões em AI Overviews e AI Mode, foram anunciados em 03/06/2026 ([Search Central](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)). A [referência do `searchAnalytics.query`](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), lida em 29/11/2026, não lista `type` nem dimensão para eles, e o anúncio não diz se vão para a API.

## Qual é o sintoma quando a IA lê o Search Console?

O agente responde com segurança um número menor que o do painel. Um exemplo com números redondos, sintético: uma loja VTEX pergunta ao Claude "quantos cliques orgânicos tivemos na Black Friday e de quais buscas".

| Como a pergunta virou chamada | O que o agente somou | Resultado (sintético) |
|---|---|---|
| Sem dimensão, só `date` | Total da propriedade | 10.000 cliques |
| `dimensions: ["query"]` | Soma das linhas de consulta | 6.800 cliques |
| Filtro "contém tênis" + filtro "não contém tênis" | Soma dos dois recortes | 6.800 cliques |
| `dimensions: ["page"]`, impressões | Soma das linhas de página | Mais impressões que o total da propriedade |

A conta do agente está certa. Ele soma linhas que a própria API avisa que não somam, e escreve o resultado no tom de quem contou um por um. Alguém abre o painel, vê o total maior, e a reunião vira uma discussão sobre qual dos dois vale.

O mesmo vale para a outra pergunta comum, "compare com o ano passado". O agente pede o período, recebe linhas, e não diz que a busca de cauda longa do ano anterior caiu no anonimato ou no corte de linha de um jeito diferente do deste ano. A queda que ele aponta pode ser só a diferença entre dois recortes.

## Por que a soma das linhas não fecha com o total?

Porque a API serve o mesmo dado do relatório, com as mesmas regras de privacidade e de corte. São seis mecanismos, todos documentados.

**Consultas anonimizadas.** São buscas que não foram feitas por "more than a few dozen users over a two-to-three month period"; elas ficam fora das linhas e dentro do total, e somem de vez quando há filtro de consulta ([Search Central](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)). Por isso "contém" + "não contém" não fecha com o total ([Google](https://support.google.com/webmasters/answer/17010575)).

**Limite diário de linhas.** A API "does not guarantee to return all data rows but rather top ones", ordenadas por clique ([referência](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)), até 50 mil linhas por dia, por site e por tipo de busca. Agrupar por página ou consulta faz o sistema "drop some data" para responder em tempo razoável ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)).

**Agregação por página × por propriedade.** Se dois resultados do mesmo site aparecem numa busca, o total conta uma impressão; agrupado por página, conta duas ([Google](https://support.google.com/webmasters/answer/7576553)). A resposta diz qual regra foi usada no campo `responseAggregationType`.

**Dado não finalizado.** Sem `dataState`, a API devolve só dado final, e o dado costuma chegar em 2 a 3 dias ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)). Com `dataState: "all"`, que é o padrão do `mcp-gsc`, entra dado ainda em processamento; o campo `metadata.first_incomplete_date` marca onde ele começa ([referência](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)).

**Fuso do Pacífico.** Datas da API estão em PT ([referência](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)). Em novembro, o "dia 27" do Search Console vai das 5h do dia 27 às 5h do dia 28 no horário de Brasília, e não casa com o dia do GA4 configurado em São Paulo.

**Dezesseis meses.** Quando ampliou a janela da API, o time do Search Console escreveu que a Search Analytics API "now returns 16 months of data, just like the Performance report" ([Search Central](https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search)); a ajuda do GA4 repete hoje que "Search Console keeps data for the last 16 months" ([Google](https://support.google.com/analytics/answer/13682862)). Comparar a Black Friday de 2026 com a de 2024 pela API devolve vazio para 2024.

Some a isso a escrita. Com o escopo `webmasters`, um servidor pode enviar e apagar sitemap e adicionar ou remover propriedade da lista do usuário ([referência da API](https://developers.google.com/webmaster-tools/v1/api_reference_index)). Na tabela de permissões do Search Console, enviar sitemap é ação de **Proprietário** (Owner) ou de usuário **Completo** (Full), não de **Restrito** (Restricted) ([Google](https://support.google.com/webmasters/answer/7687615)). Um agente que lê relatório não precisa disso.

E há a cota de inspeção. O `urlInspection.index.inspect` aceita 2.000 chamadas por dia por site ([Google](https://developers.google.com/webmaster-tools/limits)). Peça a um agente "audite a indexação das 5.000 páginas de produto" e ele para no meio do catálogo, com uma resposta que parece completa sobre a parte que conseguiu ler. O inventário de escopos por servidor está em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

## Como diagnosticar o que o agente leu?

Peça ao assistente a requisição e a resposta crua da última chamada, sem resumo, e confira sete pontos.

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Total contra soma | Uma chamada só com `date` e outra com `query` no mesmo período | Diferença grande: anonimização e corte de linha |
| Regra de agregação | `responseAggregationType` na resposta | `byPage` numa pergunta sobre o total do site |
| Corte | Número de linhas devolvidas | 25.000 numa página, ou soma de páginas perto de 50.000 |
| Dado parcial | `dataState` da requisição e `metadata.first_incomplete_date` | `"all"` sem aviso de dia incompleto na resposta do agente |
| Período | `startDate` | Data de mais de 16 meses atrás |
| Fuso | Datas comparadas com GA4 ou VTEX | Dia em PT comparado com dia em Brasília |
| Permissão | Escopo concedido no consentimento OAuth e papel do usuário em **Configurações > Usuários e permissões** | `webmasters` e papel **Completo** num agente que só lê |

Fontes: [referência do `searchAnalytics.query`](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), [Getting your performance data](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data) e [permissões do Search Console](https://support.google.com/webmasters/answer/7687615).

## Como corrigir?

**1. Escopo e papel só de leitura.** Use `webmasters.readonly` e, se for conta de serviço, adicione-a como usuário **Restrito** (Restricted), que tem "simple view rights on most data" ([Google](https://support.google.com/webmasters/answer/7687615)). Ferramenta de envio e remoção de sitemap fica desligada.

**2. Total sai de chamada sem dimensão.** Instrua o agente: total de cliques e impressões sai de chamada sem `query` nem `page`; soma de linhas é sempre "parcial", com a diferença declarada. O próprio Google recomenda omitir essas dimensões "for accurate counts" ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)).

**3. Exportação em massa para o BigQuery.** A exportação diária grava uma linha por consulta, com `is_anonymized_query` marcando as raras, e acumula para sempre se não houver expiração de partição ([Google](https://support.google.com/webmasters/answer/12917991)). Ela começa no dia da configuração e não traz o passado ([Google](https://support.google.com/webmasters/answer/12917675)). Daí o agente lê pelo servidor MCP remoto do BigQuery, que é oficial e devolve no máximo 3.000 linhas por consulta ([Google Cloud](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp)). Os outros limites dele estão em [MCP do BigQuery](https://precisian.io/blog/pt-BR/posts/mcp-do-bigquery/).

**4. Histórico antes de sumir.** Se a exportação não estava ligada, puxe pela API, dia a dia, o que ainda está dentro dos 16 meses. A conta de quanto guardar e por quanto tempo está em [quanto tempo guardar dado de marketing](https://precisian.io/blog/pt-BR/posts/quanto-tempo-guardar-dado-de-marketing/).

**5. Clique não é sessão, nem venda.** "Clique orgânico" (Search Console), "sessão orgânica" (GA4) e "receita orgânica" (pedido faturado) são três métricas, e um agente sem definição escrita pode tratá-las como uma só. Escreva cada uma com nome, fonte e regra numa [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/). Quando a definição é inventada a cada conversa, o resultado é [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/).

O lugar da Precisian é a parte de baixo dessa pilha: Google Analytics, Search Console, Google Ads, VTEX e Magento chegam a um data lake isolado por cliente, na infraestrutura da Precisian, com a camada semântica por cima. Quem consulta é a IA do próprio cliente, pelo MCP, pela API ou pelo BI dele. O agente que pergunta "quanto o orgânico vendeu" lê uma métrica definida, e o MCP da comunidade continua respondendo "qual página caiu de posição".

## Quando isso não tem conserto?

**Consulta anonimizada não volta.** Nem a exportação em massa mostra o texto: nela, a coluna `query` vem vazia quando `is_anonymized_query` é verdadeiro ([Google](https://support.google.com/webmasters/answer/12917991)).

**Histórico além de 16 meses que ninguém salvou.** A exportação não é retroativa, e a API não passa de 16 meses.

**Receita por busca.** O relatório de consultas do GA4 só se aprofunda "by Search Console dimensions (but not by Analytics dimensions)" ([Google](https://support.google.com/analytics/answer/13682862)). Não há chave que ligue a busca ao pedido; o mais próximo é a página de entrada, que é uma aproximação. O que o MCP do GA4 devolve nesse cruzamento está em [MCP do Google Analytics](https://precisian.io/blog/pt-BR/posts/mcp-do-google-analytics/).

**AI Overviews e AI Mode pela API.** Até 29/11/2026, a referência não expõe esses relatórios, então nenhum servidor que use a API consegue lê-los.

**Quando a pergunta é só de SEO.** Se o time quer saber que página perdeu posição ou que URL saiu do índice, um servidor da comunidade com escopo de leitura resolve, e uma camada semântica não acrescenta nada. Nesse caso a Precisian é a escolha errada.

## O que este artigo não cobre?

Não é tutorial de instalação nem avaliação de segurança ou manutenção dos servidores da comunidade. Não trata do Bing Webmaster Tools. Os nomes de campo, os limites e as listas do Google foram conferidos em 29/11/2026 e mudam: a API ganhou campos novos 13 dias antes desta leitura ([Search Central](https://developers.google.com/search/blog/2026/11/search-analytics-api-update)).

---

Se o seu agente já responde perguntas de SEO, o primeiro passo é pedir a ele a mesma conta duas vezes, com e sem a dimensão de consulta, e anotar a diferença. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.mcp-do-search-console.texto).
