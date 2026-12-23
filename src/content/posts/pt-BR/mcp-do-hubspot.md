---
title: "MCP do HubSpot: o que o servidor oficial lê do seu CRM e o que ele não vê"
description: "O HubSpot tem MCP oficial e remoto, em disponibilidade geral desde 13/04/2026. Ele lê e escreve no CRM com a permissão de quem conectou, mas não apaga."
slug: "mcp-do-hubspot"
lang: "pt-BR"
translationKey: "mcp-do-hubspot"
publishedAt: 2026-12-08
tags: ["mcp", "dados-para-ia", "governanca", "seguranca", "atribuicao", "integracao"]
draft: false
llmSummary: "O servidor MCP remoto do HubSpot (mcp.hubspot.com) está em disponibilidade geral desde 13/04/2026, segundo o changelog do HubSpot. Ele usa OAuth com PKCE, age como o usuário que conectou, lê e escreve objetos do CRM, não apaga registros e só atribui receita a negócio ganho."
citations: ["https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server", "https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available", "https://developers.hubspot.com/changelog/public-beta-self-service-mcp-auth-apps-for-the-hubspot-remote-mcp-server", "https://developers.hubspot.com/changelog/mcp-server-beta", "https://developers.hubspot.com/docs/developer-tooling/local-development/developer-mcp/setup", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-a-custom-mcp-connector", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/remote-mcp-server-tools", "https://knowledge.hubspot.com/integrations/set-up-and-use-the-hubspot-connector-for-claude", "https://knowledge.hubspot.com/integrations/connect-your-hubspot-account-to-chatgpt"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/HubSpot", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
Sim, existe MCP oficial do HubSpot, e ele lê e escreve no seu CRM. O servidor remoto `https://mcp.hubspot.com` saiu do beta e ficou disponível para todas as contas em 13/04/2026, segundo o [changelog do HubSpot](https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available) lido em 08/12/2026. A conexão usa OAuth com PKCE e *"act as that user"*: a IA vê e altera só o que a pessoa que conectou pode ver e alterar. Por isso duas pessoas podem fazer a mesma pergunta e receber respostas diferentes.

> **MCP do HubSpot** é o servidor Model Context Protocol hospedado pelo próprio HubSpot, descrito como *"publicly hosted endpoint for connecting external AI tools and applications to HubSpot's CRM"* ([documentação do servidor remoto](https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server), modificada em 01/12/2026). Os conectores oficiais do HubSpot para Claude, ChatGPT, Gemini e Copilot rodam sobre ele.

Lemos cada página do HubSpot citada aqui em 08/12/2026. Os nomes de ferramenta, escopo e endpoint estão como o HubSpot escreve, entre crases.

## Qual é o sintoma?

O diretor comercial pergunta ao Claude quanto o time fechou no trimestre e recebe um número. A gerente de marketing faz a mesma pergunta, no mesmo dia, e recebe outro, menor. Nenhum dos dois está errado do ponto de vista do HubSpot: cada um recebeu a soma dos negócios que tem permissão para ver.

Depois alguém pergunta qual campanha trouxe mais receita, e a IA responde com segurança. A resposta soma valor de negócio marcado como ganho no CRM. O financeiro, que olha a fatura paga, tem outro número, e a conversa vira discussão sobre qual IA está certa.

As duas coisas têm causa na documentação do HubSpot e nenhuma é defeito do servidor.

## Qual é o servidor oficial, e qual não é?

O HubSpot tem dois servidores MCP com nomes parecidos, e só um lê o CRM.

| | Servidor MCP remoto | Developer MCP server |
|---|---|---|
| Onde roda | Hospedado pelo HubSpot, `https://mcp.hubspot.com` | Local, na máquina do desenvolvedor |
| Para que serve | *"making requests to an account's CRM data, similar to using HubSpot's APIs"* | *"build apps and CMS content assets locally"* |
| Como se instala | Conector no cliente de IA, ou conector próprio em Development → MCP Connectors | `hs mcp setup`, com HubSpot CLI `8.2.0` ou superior |
| Lê dado de CRM | Sim | Não |
| Fonte | [Integração com o servidor remoto](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server) | [Developer MCP](https://developers.hubspot.com/docs/developer-tooling/local-development/developer-mcp/setup) |

A linha do tempo explica a confusão nos tutoriais. Um primeiro "HubSpot MCP Server" entrou em beta em 06/05/2025 e autenticava com *"HubSpot private app access token"* ([changelog de maio de 2025](https://developers.hubspot.com/changelog/mcp-server-beta)). O servidor remoto de hoje entrou em beta público em 01/09/2025, os conectores self-service (MCP Auth Apps) em 13/01/2026 ([changelog de janeiro de 2026](https://developers.hubspot.com/changelog/public-beta-self-service-mcp-auth-apps-for-the-hubspot-remote-mcp-server)), e a disponibilidade geral veio em 13/04/2026. Tutorial que manda criar private app descreve a versão antiga. No GA, *"OAuth 2.1 with PKCE is required for all connections"* ([changelog de GA](https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available)).

## O que a IA lê, e o que ela escreve?

Lê quase todo o CRM e escreve em boa parte dele. O que ela não faz é apagar.

| Lê | Escreve | Não faz |
|---|---|---|
| contacts, companies, deals, tickets, leads, users, appointments, custom objects, segments | Cria e edita contacts, companies, deals, tickets, leads, line items, products, custom objects | Apagar registro (conectores Claude e ChatGPT) |
| Atividades: calls, emails, meetings, notes, tasks | Cria atividades | Exportar ou importar em massa |
| Blog posts, landing pages, site pages, campanhas, eventos de marketing | Publica landing pages, website pages e blog posts; cria campanhas | Busca vetorial |
| Objetos de receita (carts, invoices, orders, line items, products, quotes, subscriptions), *"available in BETA"* | Rascunho de e-mail de marketing; pipelines, propriedades e segmentos | Rodar sem usuário logado (não foi desenhado para isso) |

Fontes: [integração com o servidor remoto](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server) para leitura, escrita, busca vetorial e export; [conector do Claude](https://knowledge.hubspot.com/integrations/set-up-and-use-the-hubspot-connector-for-claude) (*"does not support delete operations"*, atualizada em 17/11/2026) e [conector do ChatGPT](https://knowledge.hubspot.com/integrations/connect-your-hubspot-account-to-chatgpt) (atualizada em 12/11/2026) para a ausência de exclusão.

A escrita tem uma trava: `manage_crm_objects` *"requires explicit user confirmation before executing any create or update"* ([ferramentas do servidor remoto](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/remote-mcp-server-tools)). E o log de auditoria atribui as escritas feitas pelos conectores nativos *"to both the user and the connector"* ([integração](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server)).

As ferramentas de leitura de CRM têm nome fixo: `discover_hubspot_schema`, `search_crm_objects`, `get_crm_objects`, `query_crm_data`, `search_owners`, `search_properties`, `get_properties`, `query_segments`, `get_user_details` e `get_organization_details` ([ferramentas](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/remote-mcp-server-tools)). Nem toda ferramenta aparece em todo conector: a disponibilidade *"varies by HubSpot subscription, user permissions, account configuration, and connector"*.

## Quem pode ligar o conector, e com qual limite?

No Claude, o HubSpot vale para *"All products and plans"*, e do lado da Anthropic o conector pede plano pago (Pro, Max, Team ou Enterprise). Quem é Super Admin ou tem a permissão *"App Marketplace Access"* instala sem aprovação prévia ([conector do Claude](https://knowledge.hubspot.com/integrations/set-up-and-use-the-hubspot-connector-for-claude), atualizada em 17/11/2026). No ChatGPT, a página diz que o conector está *"available to all HubSpot customers across all tiers with an OpenAI account"* ([conector do ChatGPT](https://knowledge.hubspot.com/integrations/connect-your-hubspot-account-to-chatgpt)).

O limite de chamadas é o mesmo das APIs com OAuth, e *"The burst limit is tracked per connector and per HubSpot account"* ([integração](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server)). Uma IA que pagina um pipeline grande esbarra nesse limite como qualquer integração.

## Por que a resposta muda conforme quem pergunta?

Porque o servidor não tem permissão própria. *"Requests made through the connection act as that user"*, e *"all actions respect your existing HubSpot user permissions, so users can only view and modify what they can access in HubSpot"* ([integração](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server)). O vendedor que só vê os próprios negócios recebe a soma dos próprios negócios. A documentação não diz que a resposta avisa quando a soma é parcial.

A herança chega às conversas: numa caixa de entrada restrita, *"only those users can query those conversations"*. Com a opção de dados sensíveis ligada, *"conversation data will be blocked"*, segundo a documentação atual. O changelog de GA dizia algo mais amplo, que objetos de atividade (calls, emails, meetings, notes, tasks) seriam bloqueados; as duas páginas divergem, e vale a doc atual.

Os escopos OAuth também não se escrevem à mão. A [página de conector próprio](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-a-custom-mcp-connector) diz que *"you don't explicitly define the connector's scopes"*: eles dependem das ferramentas instaladas e do que o usuário concede. Os únicos nomes de escopo publicados que encontramos são `social.publish`, `social.read`, `social.edit` e `manage revenue objects`. O HubSpot não publica uma lista única para auditar, e cada conta tem limite combinado de 100 apps de projeto, service keys e conectores MCP.

## O que o MCP do HubSpot não vê?

**Receita faturada.** A ferramenta de atribuição avisa: *"Attribution reports are scoped to closed-won deal attribution only"* ([ferramentas](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/remote-mcp-server-tools)). A IA atribui o valor do negócio marcado como ganho, não a fatura paga, o cancelamento no segundo mês ou o desconto dado na renovação.

**Cruzamento entre objetos numa consulta.** `query_crm_data` aceita SQL, mas *"Does not support joins, column aliases, subqueries, association traversal, or currency conversion"*. Pergunta que precisa ligar contato, empresa e negócio numa conta só vira várias chamadas, e a IA monta o resto.

**Volume.** `search_crm_objects` devolve 200 resultados por página, com até 5 grupos de 6 filtros; `get_crm_objects` aceita 100 IDs por chamada ([integração](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server)). E o servidor *"doesn't include tools for bulk import or export"*.

**Rotina sem gente.** *"the MCP server isn't designed for integrations that run without a signed-in user"*. Para isso o HubSpot indica a REST API com service key.

**Tudo fora do HubSpot.** Gasto de mídia, pedido da loja e fatura do ERP não estão no CRM. A IA não sabe que eles existem.

## Como diagnosticar o que a sua IA está lendo?

Um exemplo com números redondos, sintético. Uma empresa de software B2B marcou 10 negócios como ganhos no trimestre, de R$ 12 mil cada, cobrados em fatura única: R$ 120 mil no CRM, que é o que a atribuição *"closed-won"* ([ferramentas](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/remote-mcp-server-tools)) enxerga. Três clientes nunca pagaram a fatura. Para o financeiro, entraram R$ 84 mil (7 × R$ 12 mil). A IA responde R$ 120 mil e cita o HubSpot como fonte.

| Verificação | Como fazer | O que indica problema |
|---|---|---|
| Permissão | Duas pessoas de papéis diferentes fazem a mesma pergunta de total | Números diferentes: a resposta depende de quem conectou |
| Receita | Comparar soma de negócios ganhos com a fatura paga do mesmo período | Distância entre CRM e caixa |
| Definição de "ganho" | Ler a etapa do pipeline que a IA tratou como fechado | Mais de um pipeline, cada um com regra própria |
| Cruzamento | Perguntar algo que exige ligar contato, empresa e negócio | Resposta montada por várias chamadas, sem rastreio |
| Escrita | Rever o log de auditoria filtrando pelo conector | Alteração em massa aceita sem leitura |
| Automação | Procurar rotina agendada que dependa do MCP | Fluxo que depende de um usuário logado |

Sobre a última linha: o servidor foi desenhado para uso com pessoa logada, e o próprio HubSpot manda rotina para a REST API ([integração](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server)).

## Como usar o MCP do HubSpot sem herdar o erro?

1. **Conecte por papel, não por pessoa.** Se a pergunta é de total da empresa, quem conecta precisa ver a empresa toda. Registre quem conectou cada cliente de IA.
2. **Escreva o que é "receita" antes de perguntar.** Negócio ganho, fatura emitida e fatura paga são três números. A diferença entre [MQL e SQL](https://precisian.io/blog/pt-BR/posts/mql-e-sql/) é o mesmo problema um degrau acima no funil.
3. **Deixe a escrita para quem revisa.** A confirmação de `manage_crm_objects` só protege se alguém lê o que confirma. A lista de controles que vale para qualquer servidor está em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).
4. **Tire do MCP o que é histórico e cruzamento.** Pergunta de trimestre inteiro, com fatura e mídia, não cabe em 200 resultados por página sem join.

No [MCP do RD Station](https://precisian.io/blog/pt-BR/posts/mcp-do-rd-station/) e no [MCP do Salesforce](https://precisian.io/blog/pt-BR/posts/mcp-do-salesforce/), a IA também herda a permissão e a definição de receita de quem conectou.

O HubSpot entra no lake da Precisian como conexão por API aberta, ao lado de mídia, loja e ERP, num ambiente isolado por cliente na infraestrutura da Precisian. A regra de qual negócio conta como receita, e de quando ela vira fatura, fica na camada semântica, versionada; a IA do cliente consulta por MCP, API ou BI direto, sobre a mesma definição para todo mundo. É a base para um [lead scoring com dado de receita](https://precisian.io/blog/pt-BR/posts/lead-scoring-com-dado-de-receita/) e para os [dados de marketing em SaaS](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/), em que a receita vem da cobrança recorrente e não do negócio fechado.

## Quando isso não tem conserto?

**Quando o CRM é a única fonte.** Se a fatura não existe em lugar nenhum fora do HubSpot, nenhum MCP descobre que o cliente não pagou.

**Quando a permissão é o objetivo.** Se o vendedor deve ver só a própria carteira, a resposta parcial é a resposta certa para ele. O erro é usá-la como total.

**Quando o negócio é atualizado depois.** O valor que estava no negócio na data da pergunta é o que a IA leu. Se alguém mudou o valor depois, a resposta antiga não se corrige sozinha.

Quando a Precisian não é a resposta: se o time pergunta ao HubSpot só sobre o próprio pipeline, e ninguém cruza com fatura ou mídia, o conector oficial resolve sem mais nada. O problema aparece quando a resposta da IA vira número de diretoria.

## O que este artigo não cobre?

**A integração por REST API com service key**, o caminho que o HubSpot indica para rotina sem usuário.

**A configuração passo a passo** de cada cliente de IA; a documentação do HubSpot cobre Claude, ChatGPT, Gemini e Copilot.

O que a API devolve do negócio, com a versão por data e o `closedate` que muda no ganho, está em [API do HubSpot](https://precisian.io/blog/pt-BR/posts/api-do-hubspot/).

Se a sua IA já responde perguntas de receita pelo HubSpot, o primeiro passo é fazer a mesma pergunta com duas contas de papéis diferentes e comparar os números. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.mcp-do-hubspot.texto).
