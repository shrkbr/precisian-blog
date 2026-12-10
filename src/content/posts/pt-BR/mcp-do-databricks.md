---
title: "MCP do Databricks: o que os servidores gerenciados expõem e com qual permissão"
description: "O Databricks hospeda servidores MCP no schema system.ai, liberados por grant do Unity Catalog. O Genie One é GA; o MCP de SQL, em Beta, permite escrita."
slug: "mcp-do-databricks"
lang: "pt-BR"
translationKey: "databricks-mcp-server"
publishedAt: 2026-12-10
tags: ["mcp", "camada-semantica", "data-lake", "text-to-sql", "dados-para-ia", "governanca"]
draft: false
llmSummary: "O Databricks hospeda servidores MCP gerenciados no schema system.ai, cada um um securable do Unity Catalog chamado pelo Unity Gateway. O Genie One MCP é GA; o Databricks SQL MCP, em Beta, permite leitura e escrita e não tem contexto semântico (docs do Databricks, 10/12/2026)."
citations: ["https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services", "https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp", "https://docs.databricks.com/aws/en/agents/mcp-tools/databricks-sql", "https://docs.databricks.com/aws/en/agents/mcp-tools/genie-agent", "https://docs.databricks.com/aws/en/agents/mcp-tools/ai-search", "https://docs.databricks.com/aws/en/agents/mcp-tools/authentication-networking", "https://docs.databricks.com/aws/en/ai-gateway/govern-mcp-service", "https://docs.databricks.com/aws/en/ai-gateway/register-mcp-service", "https://docs.databricks.com/aws/en/genie-one/chat", "https://docs.databricks.com/aws/en/genie-agents/best-practices", "https://docs.databricks.com/aws/en/uc-semantics/metric-views", "https://docs.databricks.com/aws/en/uc-semantics/metric-views/manage", "https://docs.databricks.com/aws/en/release-notes/product/2026/november"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Databricks", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: demo
---
O Databricks hospeda os próprios servidores MCP: os servidores gerenciados do gateway moram no schema `system.ai`, cada um como um securable do Unity Catalog, chamado pelo Unity Gateway, e o agente só alcança o que os grants de quem chama permitem ([Databricks](https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services), página de 04/12/2026, lida em 10/12/2026). Para pergunta de negócio, o recomendado é o `system.ai.genie_one_mcp`, em disponibilidade geral. O `system.ai.dbsql`, em Beta, roda leitura e escrita e não sabe o que "receita" quer dizer.

> **MCP gerenciado do Databricks**: endpoint Model Context Protocol que o Databricks roda dentro do workspace, em `https://<workspace-hostname>/ai-gateway/mcp-services/<mcp-name>`, e que expõe Genie, Databricks SQL ou conectores como ferramentas para clientes como Claude, ChatGPT e Cursor. O acesso é decidido por grant no Unity Catalog, não por servidor que o cliente hospede.

## Como o problema aparece?

Um cenário ilustrativo. O time de dados liga o Claude ao Databricks por MCP. A gerente de marketing pergunta a receita líquida por canal do mês passado e recebe uma tabela limpa. Nas semanas seguintes, aparecem três coisas.

Duas pessoas trazem dois números para a mesma pergunta. Uma conectou o Genie One, que encaminhou a pergunta a um Genie Agent com a receita definida. A outra conectou o servidor de SQL, e o modelo escreveu um `SUM()` por conta própria sobre a tabela crua de pedidos, com devolução dentro.

Uma tabela mudou sem que ninguém pedisse. A ferramenta `execute_sql` do servidor de SQL aceita comandos de escrita, e um pedido de "limpar os pedidos de teste duplicados" foi atendido ao pé da letra.

A receita do marketplace não aparece. A loja e as plataformas de mídia foram carregadas; o marketplace nunca foi. Grant nenhum resolve dado que não está no lake.

## Quais servidores MCP o Databricks oferece?

A [página de MCPs do Databricks](https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services), lida em 10/12/2026, separa os servidores que passam pelo Unity Gateway (que é GA) dos endpoints de workspace, que ficam fora dele. Os que tocam dado:

| Servidor | Status | O que o agente recebe | Governança |
|---|---|---|---|
| `system.ai.genie_one_mcp` | Disponibilidade geral | Pergunta em linguagem natural sobre o workspace, respondida pelo Genie One | Grants e policies do Unity Gateway, mais permissão nos recursos |
| `system.ai.dbsql` | Beta | Roda o SQL que recebe num SQL warehouse | Grants e policies do Unity Gateway, mais permissão nos recursos |
| Genie Agent, `/api/2.0/mcp/genie/{genie_agent_id}` | Public Preview | Perguntas restritas a um Genie Agent curado | Permissão no Genie Agent; fora do Unity Gateway |
| AI Search, `/api/2.0/mcp/ai-search/{catalog}/{schema}/{index_name}` | Public Preview | Busca vetorial num índice | Permissão no recurso; fora do gateway |
| Funções do Unity Catalog, `/api/2.0/mcp/functions/...` | Public Preview | Funções Python ou SQL registradas como ferramentas | Permissão no recurso; fora do gateway |
| SQL no workspace, `/api/2.0/mcp/sql` | Public Preview | A URL antiga das mesmas ferramentas de SQL | Sem tracing, grants, policies nem guardrails do gateway |

Dois nomes mudaram. O antigo Genie space virou **Genie Agent** ("ID (formerly the space ID)"), e o Vector Search virou **AI Search**, com o prefixo antigo `/api/2.0/mcp/vector-search/` ainda funcionando ([AI Search MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/ai-search)). Os endpoints fora do gateway exigem o preview **Managed MCP Servers** ligado no workspace.

O endpoint Beta do Genie, `https://<workspace-hostname>/api/2.0/mcp/genie`, parou de funcionar em 30/11/2026: a doc diz que depois dessa data "requests to the Beta endpoint fail" ([Genie One MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp)). Quem configurou o Genie antes disso precisa trocar a URL e o escopo OAuth (`genie` → `ai-gateway`).

## O que cada servidor consulta de fato?

**Genie One.** Cinco ferramentas: `genie_ask`, `genie_poll_response`, `genie_get_query_result`, `genie_cancel_response` e `view_ask`. A resposta é assíncrona: `genie_ask` devolve `conversation_id`, `response_id` e `status: in_progress`, e o cliente consulta até `completed`, `incomplete` ou `failed`. O resultado vem truncado; o completo sai por `genie_get_query_result`. A URL exige o ID do workspace no parâmetro `?o=` ([Databricks](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp), página de 25/11/2026). Pelo [chat do Genie One](https://docs.databricks.com/aws/en/genie-one/chat), a pergunta procura primeiro um Genie Agent relevante; se não acha, "searches for relevant data assets" por conta própria.

**Databricks SQL.** `execute_sql` (inclusive "statements that write data"), `execute_sql_read_only` e `poll_sql_result`. Segundo a doc, "The MCP permits reads and writes." E na seção de limitações: "No semantic context. The server runs the SQL it's given. It doesn't resolve business terms, metric definitions, or table relationships, so an agent must infer them from schemas alone" ([Databricks SQL MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/databricks-sql), página de 07/12/2026). Ele exige o preview **Enhanced Unity Gateway**; sem ele, a chamada volta "The MCP service is administratively suspended. (HTTP 400)".

**Genie Agent.** Um conjunto de até 50 tabelas, views ou metric views. O servidor é "Read-only", não guarda histórico (o cliente passa o `conversation_id`) e usa o preço do Databricks SQL ([Genie Agent MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-agent)). É o mais estreito dos três: só lê o conjunto curado.

O mesmo padrão de leitura e escrita aparece no Google, descrito em [MCP do BigQuery](https://precisian.io/blog/pt-BR/posts/mcp-do-bigquery/).

## Como a permissão do Unity Catalog chega ao agente?

Por duas camadas, e as duas precisam estar certas.

**Camada 1: quem pode chamar o servidor.** Para o `system.ai.genie_one_mcp`, quem chama precisa de `EXECUTE` no securable do tipo `mcp_service`, `USE CATALOG` em `system`, `USE SCHEMA` em `system.ai` e atribuição ao workspace. A conferência é `databricks grants get-effective mcp_service system.ai.genie_one_mcp --principal <usuário>` ([Databricks](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp)). A página de governança avisa que esses MCPs "can inherit a default `EXECUTE` grant on `system.ai`" ([Govern an MCP](https://docs.databricks.com/aws/en/ai-gateway/govern-mcp-service), 07/12/2026). Restringir começa por revisar esse grant amplo.

**Camada 2: o que quem chama consegue ler.** "Unity Catalog permissions are always enforced, so users and agents can only query data they're allowed to access." Com OAuth em nome do usuário (U2M), o agente consulta como a pessoa logada. Com service principal (M2M), como o principal. Com token pessoal, como "the token's owner" ([autenticação de MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/authentication-networking)). Uma automação montada sobre o token de um admin herda o alcance do admin.

Por cima das duas, há as service policies, em Beta, que avaliam a chamada (`ON CALL`) e o resultado (`ON RESULT`) com permitir, bloquear ou exigir aprovação, e um guardrail pronto de "Sensitive Data Detection" ([Govern an MCP](https://docs.databricks.com/aws/en/ai-gateway/govern-mcp-service)). A lista geral de controles para qualquer servidor está em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

## Por que o agente ainda erra o número?

Porque a permissão decide o que o agente pode tocar, e o significado de "receita" fica fora dela.

**1. A pergunta escapou da definição.** Se o cliente tem o Genie One e o `system.ai.dbsql`, o modelo escolhe. Quando escolhe SQL, volta a adivinhar join por nome de coluna, a limitação que a doc do SQL declara. O padrão está em [text-to-SQL em dado de marketing](https://precisian.io/blog/pt-BR/posts/text-to-sql-dado-de-marketing/).

**2. A definição é trabalho de curadoria, e ele é seu.** O guia de [boas práticas do Genie](https://docs.databricks.com/aws/en/genie-agents/best-practices) (página de 11/09/2026, lida em 10/12/2026) pede SQL expressions e exemplos de SQL antes de instrução em texto ("Use text instructions only as a last resort"), recomenda "five or fewer tables" e dá como exemplo usar SQL expressions para definir `revenue`, `active_customers` e `gross_margin`. A receita que o Genie responde é a que alguém do seu time escreveu.

**3. A metric view carrega uma definição, talvez não a do financeiro.** Metric views deixam "define the metric once" e consultar por qualquer dimensão ([metric views](https://docs.databricks.com/aws/en/uc-semantics/metric-views)). O mínimo para consultar é `GRANT SELECT ON orders_metric_view`; para editar a definição, "You must be the owner of a metric view" ([gerenciar metric views](https://docs.databricks.com/aws/en/uc-semantics/metric-views/manage)). Se a `net_revenue` desconta devolução pela data do pedido e o financeiro desconta pela data da devolução, o Genie responde de forma consistente e continua discordando do fechamento.

**4. O dado nunca entrou.** Genie One, SQL e Genie Agent consultam o que está no Unity Catalog; pedido que nunca foi carregado não aparece em nenhum dos três.

## Como diagnosticar o que o seu agente enxerga?

| Verificação | Comando ou caminho | O que indica problema |
|---|---|---|
| Quem pode chamar o Genie One | `databricks grants get-effective mcp_service system.ai.genie_one_mcp --principal <usuário>` | `EXECUTE` herdado do grant amplo em `system.ai` |
| Quais servidores o cliente vê | Configuração do cliente MCP | Genie One e `system.ai.dbsql` lado a lado para o mesmo usuário |
| Endpoint de workspace | URLs em `/api/2.0/mcp/` | Chamadas fora do tracing e das policies do gateway |
| Identidade da chamada | Tipo de autenticação | Token pessoal de admin numa automação |
| Chamadas recentes | `mcpCall` em `system.access.audit` | Escrita que ninguém pediu |
| Volume por servidor | `system.ai_gateway.usage` com `service_type = 'MCP_SERVICE'` | Uso concentrado no servidor de SQL |
| Dono da metric view | Owner da `orders_metric_view` | Definição de receita sem dono de negócio |

Fontes: [MCPs do Databricks](https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services), [governança](https://docs.databricks.com/aws/en/ai-gateway/govern-mcp-service) e [metric views](https://docs.databricks.com/aws/en/uc-semantics/metric-views/manage), lidas em 10/12/2026. A tabela de usage é atualizada em lotes; para chamada recente, a doc manda consultar o audit log.

## Como corrigir?

**1. Um servidor por público.** Quem pergunta de negócio recebe o Genie One ou um Genie Agent específico. O `system.ai.dbsql` fica com quem desenvolve, num grupo próprio. Revogue o `EXECUTE` herdado onde ele não faz sentido.

**2. Use o gateway onde ele existe.** O SQL tem as duas versões: troque `/api/2.0/mcp/sql` por `system.ai.dbsql`, que passa por tracing, grants e policies. Genie Agent, AI Search e funções do Unity Catalog só existem como endpoint de workspace, em Public Preview e fora do gateway; nesses, o controle é a permissão no recurso.

**3. Política em cima do SQL.** Use as service policies (Beta, que exigem o preview "Unity Gateway Service Policies" ligado por um admin do workspace) para bloquear ou pedir aprovação em chamada de escrita. Para MCP registrado no gateway, a doc também oferece seleção de ferramentas, que tira do agente o que ele não deve chamar.

**4. Escreva a receita uma vez, com dono.** Metric view com owner de negócio, SQL expressions no Genie Agent e a mesma regra que o fechamento usa.

**5. Para servidor de fora, Streamable HTTP.** O registro de um MCP externo no Unity Gateway aceita só esse transporte: "Servers that support only… SSE… or stdio don't work" ([registrar MCP](https://docs.databricks.com/aws/en/ai-gateway/register-mcp-service), 08/12/2026).

## Onde a Precisian entra?

A Precisian resolve a mesma pergunta fora do Databricks. Dado de Google Ads, Meta, Google Analytics, VTEX, Shopify, SAP e RD Station, fontes que ela conecta de forma automatizada, fica num ambiente separado para cada cliente, na infraestrutura da Precisian, e a definição de receita é versionada na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), acessível pelo servidor MCP ou pela API. Quem já tem Databricks, um time que cura metric views e um dono para a definição de receita tem esse caminho dentro da própria plataforma e não precisa contratar outro. A diferença entre as arquiteturas está em [o que é lakehouse](https://precisian.io/blog/pt-BR/posts/o-que-e-lakehouse/).

## Quando isso não tem conserto?

**Quando ninguém é dono da definição.** O Genie responde com a SQL expression que existe. Sem curadoria, ele responde com o que encontrar.

**Quando o agente precisa escrever.** Um agente de engenharia de dados que cria tabela precisa do `execute_sql`. Policy e aprovação reduzem o risco; não o eliminam.

**Quando a pergunta cruza fonte que não está no lake.** Venda de marketplace, pedido do ERP ou lead do CRM que nunca foi ingerido ficam fora do Genie One, do SQL e do Genie Agent.

**Quando o status muda.** Metric views têm partes em estágios diferentes: as notas de versão de [novembro de 2026](https://docs.databricks.com/aws/en/release-notes/product/2026/november) dão parâmetros de metric view como GA (com DBR 18.2 ou superior), enquanto a [página de metric views](https://docs.databricks.com/aws/en/uc-semantics/metric-views) (24/11/2026) marca relações e join entre metric views como Beta. O SQL MCP também está em Beta. Uma integração montada hoje pode mudar de comportamento na próxima versão.

## O que este artigo não cobre?

Não é guia de instalação por cliente, que está nas páginas citadas. Não cobre os conectores de app (`system.ai.slack`, `system.ai.github`, `system.ai.google_drive` e outros), que entram com a conta do próprio usuário no provedor. Não trata de preço além do modelo de cobrança citado. Nomes, status e prazos foram conferidos em 10/12/2026 na [documentação AWS do Databricks](https://docs.databricks.com/aws/en/agents/mcp-tools/built-in-mcp-services).

---

Se dois agentes no mesmo workspace devolvem duas receitas, rode `databricks grants get-effective mcp_service system.ai.dbsql --principal <usuário>`, o mesmo comando do Genie One apontado para outro securable, e veja quem, além do time de dados, consegue chamar o servidor de SQL. [Veja um MCP governado respondendo](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=mcp-do-databricks&utm_content=texto) sobre um lake isolado, sem compromisso de contrato.
