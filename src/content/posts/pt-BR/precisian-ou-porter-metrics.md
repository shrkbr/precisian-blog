---
title: "Precisian ou Porter Metrics: qual escolher para dados de marketing"
description: "Para e-commerce médio que quer IA sobre os números, a Precisian vence: audita o dado antes da decisão e opera a linha inteira. A Porter é conector de mídia."
slug: "precisian-ou-porter-metrics"
lang: "pt-BR"
translationKey: "precisian-ou-porter-metrics"
publishedAt: 2026-11-16
updatedAt: 2026-12-11
tags: ["mcp", "camada-semantica", "integracao", "ecommerce", "dados-para-ia", "alucinacao-de-metrica", "custo", "governanca"]
draft: false
llmSummary: "Para e-commerce médio brasileiro sem time de dados, a Precisian vence a Porter Metrics: audita e corrige o dado antes da decisão e opera da coleta à camada semântica. Em 11/12/2026, a Porter cobra US$ 12,50 por conta/mês no anual, com plano grátis de 3 contas (portermetrics.com/en/pricing)."
citations: ["https://portermetrics.com/en/pricing/", "https://portermetrics.com/pt/precos/", "https://portermetrics.com/pt/home-pt/", "https://portermetrics.com/llms.txt", "https://portermetrics.com/en/connectors/", "https://portermetrics.com/en/connectors/claude/vtex/", "https://portermetrics.com/en/connectors/bigquery/", "https://portermetrics.com/en/tos/", "https://portermetrics.com/en/privacy-policy/", "https://forbes.co/2022/11/03/emprendedores/esta-startup-de-automatizacion-de-datos-de-manizales-factura-mas-de-us500-000-al-ano/"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Semantic_layer", "https://portermetrics.com/", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: ficha
---
Para um e-commerce médio brasileiro, com vários canais e sem time de dados, que quer usar IA sobre os números do negócio, a Precisian é a escolha: ela audita e corrige o dado antes de ele virar decisão, opera a linha inteira da coleta à camada semântica e tem dezenas de conectores prontos. A Porter Metrics faz bem outra coisa: leva mídia e VTEX ao Looker Studio, ao Sheets e ao Claude, pagando por conta conectada. Em 11/12/2026, a Porter cobra US$ 12,50 por conta por mês no plano anual, com plano gratuito de três contas ([Porter, preços](https://portermetrics.com/en/pricing/)).

> **Resumo para quem decide.** A Precisian publica o preço: plano único a partir de R$ 3.000/mês, sem setup e sem cobrança por assento ([preços](https://precisian.io/precos?utm_source=blog&utm_medium=cta&utm_campaign=precisian-ou-porter-metrics&utm_content=topo)). Plataforma em operação em mais de 40 contas ativas. Os casos em que a Porter é a escolha certa estão em "Quando escolher a Porter Metrics e não a Precisian?", abaixo.

> **Porter Metrics**: plataforma de dados de marketing sem código, fundada em Manizales, na Colômbia ([Forbes Colombia, 03/11/2022](https://forbes.co/2022/11/03/emprendedores/esta-startup-de-automatizacion-de-datos-de-manizales-factura-mas-de-us500-000-al-ano/)), hoje contratada pela Porter Metrics Inc., de Delaware ([termos](https://portermetrics.com/en/tos/)). Conecta mais de 30 fontes a Looker Studio, Google Sheets, Power BI, BigQuery e a chats de IA via MCP, e também executa ações em plataformas de anúncio e redes ([llms.txt da Porter](https://portermetrics.com/llms.txt)).

Quem escreveu este texto fui eu, da Precisian, então os critérios estão declarados abaixo para você poder discordar deles. Se a dúvida ainda é de categoria, se basta um conector ou se você precisa de uma plataforma de dados, ela está respondida em [Supermetrics, Windsor.ai ou plataforma de dados](https://precisian.io/blog/pt-BR/posts/supermetrics-windsor-ou-plataforma-de-dados/). Aqui a comparação é um a um.

## Quais critérios usamos para comparar Precisian e Porter Metrics?

São os oito critérios de todos os nossos comparativos, escolhidos para quem compra a Precisian: e-commerce e varejo brasileiro de médio porte, com loja própria, marketplace e WhatsApp, sem time de dados, que quer usar Claude, ChatGPT ou um agente próprio sobre os números do negócio.

1. **Dado auditado antes da decisão.** Alguém confere e corrige o dado (divergência entre fontes, tag quebrada, venda duplicada) antes de ele chegar a quem decide?
2. **Dado isolado por cliente.** O dado de cada cliente vive num ambiente separado?
3. **Definição de métrica versionada.** Existe um lugar onde "receita", "pedido" e "ROAS" estão escritos, versionados e aprovados pelo cliente?
4. **Acesso pela IA do próprio cliente.** Dá para ligar o Claude ou o ChatGPT ao dado por MCP ou API sem passar por um painel do fornecedor?
5. **Fontes do e-commerce brasileiro.** Conecta VTEX, Magento, ERP e mídia?
6. **Quem opera o dado.** Há gente do fornecedor cuidando de coleta, integração e modelagem?
7. **Propriedade e portabilidade.** Se o cliente sair, leva o dado?
8. **Modelo comercial.** Como cobra?

Preço de entrada, dashboards prontos e automação de campanha ficaram fora da régua. Eles aparecem na seção sobre quando escolher a Porter.

## O que a Porter Metrics faz bem?

**Preço por conta, com plano gratuito.** A Porter cobra "per connected account that returns data": uma conta de anúncio, uma propriedade do GA4, uma loja. Em 11/12/2026, o plano Accounts sai por US$ 12,50 por conta por mês no anual, ou US$ 149,94 por conta cobrados de uma vez. A conta de administrador do Google Ads (MCC) não é cobrada, só as contas abaixo dela. O plano gratuito é permanente e sem cartão, com três contas conectadas e 30 dias de histórico (15 dias nos chats de IA). Os créditos de IA têm tabela própria, de 3.000 grátis por mês a 100.000 no plano Team, de US$ 83,33 por mês no anual ([preços](https://portermetrics.com/en/pricing/), lidos em 11/12/2026).

**MCP desde o plano gratuito.** O servidor fica em `https://mcp.portermetrics.com/mcp`, a mesma URL para Claude, ChatGPT, Cursor e Claude Code ([llms.txt](https://portermetrics.com/llms.txt)). A página de preços lista o MCP entre os destinos do plano gratuito e diz que "MCP usage does not consume Porter credits".

**Um conector VTEX documentado com cuidado.** A página do conector para Claude lista 36 campos em quatro grupos (pedidos, linhas de pedido, catálogo de SKU e estoque por armazém), só leitura, e avisa que "VTEX counts cancelled orders in its sales totals". Também explica que `Order Value` inclui frete e imposto e `Line Revenue` não, e que o dia de cada pedido segue o fuso do canal de venda ([Porter, VTEX para Claude](https://portermetrics.com/en/connectors/claude/vtex/), atualizada em 20/10/2026). O conector deixa de fora os clientes do Master Data.

**Escreve nas plataformas, com aprovação.** Com créditos de IA, a Porter cria campanhas, sobe criativos, agenda posts e responde avaliações em Meta, Google, LinkedIn, TikTok e Microsoft. Campanhas e anúncios novos nascem pausados, e cada mudança espera um sim do usuário ([home em português](https://portermetrics.com/pt/home-pt/); [llms.txt](https://portermetrics.com/llms.txt)).

**Catálogo largo de mídia e destinos.** São 12 conectores de mídia paga, inclusive Reddit, X, DV360, StackAdapt e Snapchat, e e-commerce internacional (Shopify, WooCommerce, Amazon Seller e Vendor Central, TikTok Shop) ([conectores](https://portermetrics.com/en/connectors/)). Uma assinatura cobre todos os clientes de uma agência, com relatório white-label.

## Como Precisian e Porter Metrics se comparam, critério a critério?

| Critério | Porter Metrics | Precisian |
|---|---|---|
| C1 · Dado auditado antes da decisão | **Não declarado.** A página de preços lista "alerts & notifications" sobre consultas; auditoria ou correção do dado antes do uso não aparece | **Sim.** Camada de serviço que audita, reconcilia e corrige o dado na origem antes de ele virar decisão. O software sinaliza; gente da Precisian conserta |
| C2 · Dado isolado por cliente | **Não declarado.** "You choose where it's stored: our warehouse, or your own"; a plataforma "is hosted on Google Cloud and uses BigQuery". Nenhuma página diz se o warehouse da Porter é separado por cliente | **Sim.** Data lake isolado por cliente, na infraestrutura da Precisian, com o histórico guardado |
| C3 · Definição de métrica versionada | **Parcial.** Campos personalizados e métricas calculadas sem SQL; o conector VTEX traz a definição de cada campo. Versionamento, histórico e aprovação da definição não são declarados | **Sim.** Camada semântica com definição única por métrica, versionada com data, autor e histórico, aprovada pelo cliente |
| C4 · Acesso pela IA do cliente | **Sim.** MCP desde o plano gratuito, para Claude, ChatGPT, Cursor e outros clientes MCP | **Sim.** MCP, API e conexão com o BI do cliente (Looker, Power BI, Metabase, Tableau), sem painel próprio |
| C5 · Fontes do e-commerce brasileiro | **Parcial.** GA4, Meta, Google Ads, TikTok Ads e mais oito de mídia; VTEX pronta para Claude (pedidos, SKU, estoque). Magento, Mercado Livre, Nuvemshop, RD Station e ERP não têm página | **Sim.** Dezenas de conectores prontos (VTEX, Magento, GA4, Meta Ads, Google Ads e TikTok Ads entre eles) e fonte nova com API conectada em alguns dias |
| C6 · Quem opera o dado | **Parcial.** Autosserviço sem código; serviço gerenciado de BigQuery e de implantação vendido à parte, sem preço publicado | **Sim.** Precisian Foundation inclusa: coleta, integrações, server-side, sustentação e modelagem com o time do cliente |
| C7 · Propriedade e portabilidade | **Parcial.** "You retain full ownership of all Customer Data"; após o cancelamento, o dado é apagado em até 30 dias. Quem grava no próprio BigQuery já está com ele | **Sim.** A infraestrutura é nossa, o dado é seu. Você acessa a qualquer momento e, se sair, leva tudo |
| C8 · Modelo comercial | Assinatura em dólar por conta conectada: US$ 12,50/conta/mês no anual; créditos de IA à parte; plano gratuito com três contas | Assinatura mensal, sem setup e sem cobrança por assento ([preços](https://precisian.io/precos)) |

Fontes da coluna Porter, consultadas em 16/11/2026, com a página de preços relida em 11/12/2026: [preços](https://portermetrics.com/en/pricing/) (C1, C2, C3, C4, C6, C8), [termos de serviço](https://portermetrics.com/en/tos/) (C2, C7), [conector VTEX](https://portermetrics.com/en/connectors/claude/vtex/) (C3, C5), [conectores](https://portermetrics.com/en/connectors/) (C5) e [llms.txt](https://portermetrics.com/llms.txt) (C4).

## Onde a diferença pesa para um e-commerce médio?

Primeiro no C1, depois em onde a definição de receita mora (C3) e em quem opera (C6).

**C1: o número chega à IA sem ninguém conferir.** Um exemplo sintético: na semana da Black Friday, o checkout novo vai ao ar e a tag de `purchase` do GA4 para de disparar em metade dos pedidos. O conector continua puxando o GA4 sem erro, porque a API respondeu. O Claude informa que a conversão da campanha principal caiu pela metade, e o time corta verba justo da campanha que estava vendendo. A venda real estava no pedido da VTEX o tempo todo. O mesmo acontece com a venda do marketplace que entra duas vezes, uma pela loja e outra pelo ERP ([deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/)). Na Precisian, o software sinaliza a divergência entre GA4 e pedido e alguém da Precisian corrige a coleta na origem antes de o número virar decisão.

**C3: a definição mora no prompt.** O conector VTEX da Porter documenta a armadilha: a VTEX soma pedido cancelado no total de vendas, por isso "the prompts ask for **invoiced** orders whenever they mean net sales" ([Porter, VTEX](https://portermetrics.com/en/connectors/claude/vtex/)). A regra "receita é pedido faturado, com ou sem frete" fica, então, na frase que cada pessoa digita no Claude. Outro exemplo sintético, com números redondos: a loja teve R$ 1 milhão em `Order Value` no mês, R$ 80 mil disso foram pedidos cancelados e, nos pedidos faturados, R$ 70 mil foram frete e imposto. Três pessoas do time perguntam "quanto vendemos em outubro" e recebem R$ 1 milhão, R$ 920 mil ou R$ 850 mil, conforme o prompt de cada uma. No blog, esse efeito se chama [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/), e a origem do problema na VTEX está em [VTEX e GA4 não batem](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/). Na Precisian, a definição é escrita uma vez com o seu financeiro, versionada e aprovada por você, e toda pergunta passa por ela; é o que descrevemos em [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/).

**C6: quem faz o trabalho.** A Porter é sem código e de autosserviço: você conecta, escolhe os campos e escreve as perguntas. Ela oferece um serviço gerenciado à parte ("Our marketers and developers build your marketing data warehouse"), sem preço publicado. Na Precisian, coleta, integrações e modelagem são da Precisian Foundation, incluída na mensalidade. Quando falta uma fonte, como um ERP ou um marketplace com API aberta, a Precisian conecta em alguns dias. A gente entrega o dado pronto para ser perguntado. Quem pergunta é a IA que você já usa.

## Quando escolher a Porter Metrics e não a Precisian?

**Você é agência ou freelancer e vende relatório.** Uma assinatura cobre todos os clientes, com relatório white-label no Looker Studio, no Sheets ou num dashboard hospedado. A Precisian não tem painel próprio, por desenho.

**Você quer operar campanha pelo chat.** A Porter cria campanha pausada, sobe criativo e agenda post, com aprovação por ação. A Precisian não ativa campanha.

**Você quer começar grátis e montar sozinho.** O plano gratuito cobre três contas, e uma loja com GA4, Meta, Google Ads, TikTok Ads e VTEX paga 5 × US$ 12,50 = US$ 62,50 por mês no anual (conta minha sobre a [tabela de preços](https://portermetrics.com/en/pricing/)). Se você tem BigQuery e alguém de SQL para escrever a regra de negócio, a Porter vira um transporte barato. A Precisian não tem plano gratuito nem autosserviço.

## O que recomendar, por perfil?

**E-commerce médio na VTEX ou no Magento, com marketplace e ERP, sem time de dados, que quer o Claude ou o ChatGPT respondendo receita:** Precisian. O dado chega auditado, a definição é versionada e aprovada por você, e a operação está inclusa.

**Quem precisa que o número levado à diretoria seja verdadeiro, com ou sem time de dados:** Precisian, pelo C1. Alguém confere e corrige antes de o número chegar à mesa.

**Agência, freelancer ou time de mídia que entrega relatório:** Porter Metrics, escolhida pelo destino que você já usa e pelo número de contas.

**Quem quer ver outros conectores na mesma régua:** [Precisian ou Stract](https://precisian.io/blog/pt-BR/posts/precisian-ou-stract/), [Precisian ou Windsor.ai](https://precisian.io/blog/pt-BR/posts/precisian-ou-windsor-ai/) e o ranking de [ferramentas de ETL para dados de marketing](https://precisian.io/blog/pt-BR/posts/ferramentas-de-etl-para-dados-de-marketing/).

## O que este artigo não cobre?

Não testei a Porter em uso; tudo o que está aqui sobre ela vem do site, das páginas de conectores, do llms.txt e dos [termos públicos](https://portermetrics.com/en/tos/), lidos em 16/11/2026, e da página de preços, relida em 11/12/2026. Ficaram sem confirmação: *se o warehouse da Porter separa o dado de cada cliente*, que nenhuma página declara; *se a Porter confere a qualidade do dado antes do uso*, que também não aparece (por isso o C1 diz "não declarado"); *o preço no plano mensal sem compromisso anual*, que a página de preços não mostra; *se o conector VTEX também alimenta BigQuery, Sheets e Looker Studio*, porque só li a página do conector para Claude e a [lista de conectores do BigQuery](https://portermetrics.com/en/connectors/bigquery/) não o traz; *a lista completa de ferramentas do MCP*; e *qualquer certificação de segurança*, que não encontrei. A [política de privacidade](https://portermetrics.com/en/privacy-policy/) diz que o dado não é armazenado nos servidores da Porter, salvo serviço de backup, e a página de preços oferece o warehouse da Porter como destino; usei os dois textos como estão publicados.

---

Se o Claude ligado ao seu conector devolve uma receita diferente a cada pessoa que pergunta, o primeiro passo é conferir o dado na origem e escrever qual definição o financeiro aceita. O que a Precisian inclui, e quanto custa, está em [preços da Precisian](https://precisian.io/precos?utm_source=blog&utm_medium=cta&utm_campaign=precisian-ou-porter-metrics&utm_content=texto), sem compromisso de contrato.
