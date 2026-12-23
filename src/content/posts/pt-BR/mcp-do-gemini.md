---
title: "MCP no Gemini: como conectar um servidor MCP ao Gemini (e o que não conectar)"
description: "O Gemini aceita servidor MCP em seis lugares, cada um com transporte e confirmação próprios. No Gemini CLI, trust: true pula toda confirmação de ferramenta."
slug: "mcp-do-gemini"
lang: "pt-BR"
translationKey: "gemini-mcp"
publishedAt: 2026-12-10
tags: ["mcp", "dados-para-ia", "governanca", "seguranca", "integracao", "camada-semantica"]
draft: false
llmSummary: "Segundo a documentação do Gemini CLI lida em 10/12/2026, servidores MCP entram pela chave mcpServers do settings.json e trust: true pula todas as confirmações de chamada de ferramenta. O Gemini Enterprise aceita MCP próprio em GA desde 07/08/2026, só por Streamable HTTP."
citations: ["https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md", "https://geminicli.com/docs/tools/mcp-server/", "https://aistudio.google.com/docs/function-calling", "https://aistudio.google.com/docs/interactions-overview", "https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server", "https://docs.cloud.google.com/gemini/enterprise/docs/release-notes", "https://google.github.io/adk-docs/tools-custom/mcp-tools/", "https://support.google.com/gemini/answer/17209137?hl=en", "https://docs.cloud.google.com/mcp/supported-products", "https://cloud.google.com/blog/products/ai-machine-learning/google-managed-mcp-servers-are-available-for-everyone"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Gemini_(chatbot)", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
Pela documentação do Google lida em 10/12/2026, o Gemini aceita servidor MCP em seis lugares, e cada um tem transporte, dono da configuração e regra de confirmação diferentes. No Gemini CLI, o servidor entra pela chave `mcpServers` do `settings.json`, e um servidor marcado com `trust: true` "bypasses all tool call confirmations", segundo a [documentação oficial do CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md) lida em 10/12/2026. Conectar é fácil; o que decide o risco é qual dado o servidor devolve e quem aprova cada chamada.

> **MCP no Gemini** é o uso de um servidor Model Context Protocol como fonte de ferramentas para um modelo Gemini. O servidor expõe ferramentas (e, em alguns clientes, recursos e prompts); o cliente do Google (CLI, API, ADK, Gemini Enterprise ou app Gemini) descobre essas ferramentas e decide se pede confirmação antes de executá-las.

Todas as páginas citadas aqui foram lidas em 10/12/2026. O conceito de servidor MCP está em [o que é MCP](https://precisian.io/blog/pt-BR/posts/o-que-e-mcp/); a mesma pergunta para outros assistentes está em [MCP no Claude e no ChatGPT](https://precisian.io/blog/pt-BR/posts/mcp-no-claude-e-no-chatgpt/).

## Onde o Gemini aceita servidor MCP hoje?

Em seis superfícies, com status diferente em cada uma. A tabela resume o que as fontes do Google dizem, da [doc do CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md) à [ajuda do app Gemini](https://support.google.com/gemini/answer/17209137?hl=en), lidas em 10/12/2026:

| Onde | Transporte | Status em 10/12/2026 | Confirmação de ferramenta |
|---|---|---|---|
| Gemini CLI | stdio, SSE e Streamable HTTP | disponível; versão v0.73.0 de 08/12/2026 | pede a cada chamada, salvo `trust: true` ou "Always allow" |
| Gemini API, Interactions API | só Streamable HTTP, servidor remoto | Interactions API em GA desde junho de 2026 | o desenvolvedor controla; `allowed_tools` restringe |
| Gemini API, SDK com `generateContent` | o que a sessão do pacote `mcp` abrir | experimental, só Python e JS/TS | execução automática pelo SDK |
| ADK (Agent Development Kit) | stdio e HTTP, via `McpToolset` | disponível em Python, TypeScript, Go, Java e Kotlin | o desenvolvedor controla; `tool_filter` restringe |
| Gemini Enterprise | só Streamable HTTP, HTTPS, IPv4 | GA desde 07/08/2026, desligado por padrão | toda ação pede confirmação, salvo `readOnlyHint` |
| App Gemini | URL HTTPS do servidor, conectada na web | só EUA, maiores de 18, em inglês, conta pessoal | manual para qualquer ação de escrita |

Fontes: [CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md), [function calling na Gemini API](https://aistudio.google.com/docs/function-calling), [visão geral da Interactions API](https://aistudio.google.com/docs/interactions-overview), [ADK](https://google.github.io/adk-docs/tools-custom/mcp-tools/), [setup do Custom MCP Server](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server), [notas de versão do Gemini Enterprise](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes) e [ajuda do app Gemini](https://support.google.com/gemini/answer/17209137?hl=en).

Para quem opera no Brasil, a última linha já elimina uma rota: o app Gemini exige estar nos EUA, ter 18 anos ou mais, usar o app em inglês e entrar com conta Google pessoal ("this feature isn't available if you sign in with a work or school Google Account"). Um time de marketing numa conta Workspace corporativa fica com CLI, API, ADK ou Gemini Enterprise.

O Google também opera servidores MCP próprios, que são o outro lado da conexão. A [lista de produtos suportados](https://docs.cloud.google.com/mcp/supported-products) traz, por exemplo, o BigQuery em `https://bigquery.googleapis.com/mcp`. Esses servidores são remotos. A documentação não diz se cada cliente da tabela aceita cada um deles; teste antes de contar com a combinação.

## Como aparece o problema na operação?

Um exemplo numa loja brasileira: o analista de mídia instala o Gemini CLI, adiciona um servidor MCP da comunidade que lê o GA4 e outro que consulta o banco de pedidos, e pergunta "qual foi a receita de novembro por canal". O Gemini responde com uma tabela limpa. A receita não bate com a do ERP, e ninguém sabe dizer qual ferramenta o modelo chamou nem com que filtro.

Na semana seguinte, cansado de clicar em "Proceed once" a cada consulta, o analista marca o servidor do banco com `trust: true`. A partir daí, as chamadas desse servidor rodam sem pergunta, inclusive as de escrita, se o servidor tiver alguma.

A raiz é uma só: o Gemini consulta a fonte crua, e a confirmação que seguraria uma escrita foi desligada para poupar cliques. A discussão sobre o que o MCP do GA4 consegue ou não responder está em [MCP do Google Analytics](https://precisian.io/blog/pt-BR/posts/mcp-do-google-analytics/).

## Por que isso acontece no Gemini CLI?

Porque o CLI deixa a confiança inteira na mão do usuário, e a documentação descreve cada atalho. Cinco pontos pesam:

**O campo define o transporte.** Cada entrada de `mcpServers` precisa de um destes: `command` (stdio), `url` (SSE) ou `httpUrl` (Streamable HTTP). O escopo vem do arquivo: `~/.gemini/settings.json` vale para o usuário, `.gemini/settings.json` vale para o projeto, e `gemini mcp add` grava no projeto por padrão.

**`trust: true` remove a trava.** O padrão é `false`. Com `true`, o CLI pula todas as confirmações daquele servidor, e a própria doc recomenda usar só em servidor que você controla completamente. Sem `trust`, cada chamada pede uma de quatro respostas: "Proceed once", "Always allow this tool", "Always allow this server" ou "Cancel". As duas opções "Always" criam uma allowlist que vale por servidor (`serverName`) ou por ferramenta (`serverName.toolName`).

**O filtro de ferramentas existe, mas é opcional.** `includeTools` funciona como allowlist e `excludeTools` vence quando a mesma ferramenta está nas duas listas. Quem não preenche nada expõe ao modelo todas as ferramentas que o servidor anunciar.

**Nome com sublinhado quebra a política em silêncio.** O modelo vê cada ferramenta como `mcp_{serverName}_{toolName}`. A doc pede para não usar `_` no nome do servidor, porque o parser de política corta no primeiro `_` depois de `mcp_`, e as regras "falham em silêncio". Na Interactions API, o conselho é o oposto: nome de servidor em `snake_case`, sem hífen. Para reaproveitar a configuração entre os dois, use um nome sem `_` e sem `-` (por exemplo, `pedidos`), que atende às duas regras.

**Erro de conexão quase não aparece.** Por padrão, uma falha na inicialização gera só a dica "MCP issues detected. Run /mcp list for status." O analista pode estar perguntando a um servidor que nem subiu.

O CLI também traz uma proteção ligada por padrão. Ele não repassa ao servidor variáveis de ambiente como `GEMINI_API_KEY`, `GOOGLE_API_KEY` ou nomes com `TOKEN`, `SECRET`, `PASSWORD`, `KEY`, `AUTH` e `CREDENTIAL`, salvo se estiverem declaradas no `env` daquele servidor.

## E na Gemini API, no ADK e no Gemini Enterprise?

Cada um muda quem configura e onde a trava fica.

**Interactions API.** O servidor entra no campo `tools` como `{"type": "mcp_server", "name", "url", "headers", "allowed_tools"}`. A [página de function calling](https://aistudio.google.com/docs/function-calling) avisa que "SSE servers are not supported" e que o streaming de chamada de ferramenta devolve HTTP 400 quando há servidor MCP remoto. A [visão geral da Interactions API](https://aistudio.google.com/docs/interactions-overview) diz literalmente: "Gemini 3 does not support remote MCP, this is coming soon." A página não traz uma tabela de quais modelos aceitam MCP remoto; antes de escolher o modelo, teste.

**SDK com `generateContent`.** Uma `ClientSession` do pacote `mcp` passada em `tools` faz o SDK chamar as ferramentas sozinho. A mesma página marca o recurso como experimental: "Only tools are supported, not resources nor prompts", e "Breaking changes might occur". Como boa prática, recomenda manter "a maximum of 10-20" ferramentas ativas.

**ADK.** O `McpToolset`, com `tool_filter` para recortar ferramentas, conecta servidores por stdio ou HTTP ([ADK](https://google.github.io/adk-docs/tools-custom/mcp-tools/)). A confirmação é o que o desenvolvedor programar.

**Gemini Enterprise.** O servidor vira um data store "Custom MCP Server" dentro de um app, criado pelo administrador. O recurso entrou em prévia pública em 22/07/2026 e em GA em 07/08/2026, "turned off by default" ([notas de versão](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes)). Segundo a [página de setup](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server), ele aceita até 100 ações habilitadas ao mesmo tempo, todas desligadas por padrão, e trata qualquer operação como potencialmente destrutiva: toda ação pede confirmação, e só a anotação `readOnlyHint` dispensa. Há ainda um campo de política do Sensitive Data Protection para inspecionar e bloquear dado sensível que o data store recuperar.

## Como diagnosticar o que está conectado?

Rode estas verificações antes de confiar na resposta:

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Servidores ativos e status | `/mcp list` dentro do CLI, ou `gemini mcp list` | servidor `DISCONNECTED` ou ausente; servidor stdio que só conecta em pasta confiável (`gemini trust`) |
| Confiança concedida | `trust` em `~/.gemini/settings.json` e `.gemini/settings.json` | `true` em servidor de terceiro ou com ferramenta de escrita |
| Allowlist acumulada | respostas "Always allow" dadas nas sessões | servidor inteiro liberado quando bastava uma ferramenta |
| Ferramentas expostas | `/mcp` lista as ferramentas de cada servidor | ferramenta de escrita que ninguém pediu; falta de `includeTools` |
| Nome do servidor | chave em `mcpServers` | `_` no nome, que faz a regra de política falhar em silêncio |
| Escopo do arquivo | usuário (`~/.gemini`) ou projeto (`.gemini`) | servidor de projeto com credencial pessoal no `env` |
| Gemini Enterprise | ações habilitadas no data store | ação de escrita ligada sem `readOnlyHint` revisado |

Fontes: [doc do CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md) e [setup do Custom MCP Server](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server).

Depois, peça ao Gemini que mostre qual ferramenta chamou e com que argumentos chegou à receita (o `/mcp` lista as ferramentas de cada servidor). Se a consulta não tem filtro de status de pedido nem de data de faturamento, a definição de receita foi escolhida pelo modelo, não pelo time. O roteiro de teste de servidor antes de ir para produção está em [testar servidor MCP antes da produção](https://precisian.io/blog/pt-BR/posts/testar-servidor-mcp-antes-da-producao/).

## Como conectar sem abrir a porta errada?

**1. Escopo de projeto, filtro explícito.** Declare o servidor no `.gemini/settings.json` do projeto que precisa dele, com `includeTools` listando só as ferramentas de leitura. Nome do servidor sem `_` (e sem `-`, se a mesma configuração for para a Interactions API).

**2. `trust` só para o que é seu.** Servidor de terceiro fica com `trust: false`. Se o clique cansa, use "Always allow this tool" para a ferramenta de leitura específica, nunca "Always allow this server" num servidor que escreve.

**3. Credencial pelo `env`, nunca no arquivo versionado.** Use `${VAR}` no `settings.json` e lembre que variável inexistente vira string vazia. O OAuth de servidor remoto guarda tokens em `~/.gemini/mcp-oauth-tokens.json`; esse arquivo não vai para o repositório.

**4. No Gemini Enterprise, ação por ação.** Habilite só as ações de leitura, revise o `readOnlyHint` de cada uma no código do servidor e preencha a política de dado sensível.

**5. Entregue métrica pronta, não tabela crua.** Nenhuma configuração do Gemini resolve isto. Se o servidor devolve linhas de pedido e eventos do GA4, o Gemini decide o que é receita a cada pergunta. Os riscos de expor fonte crua estão em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

É nesse último ponto que a Precisian entra. Ela coleta de forma automatizada Google Analytics, Google Ads, Meta, VTEX, Magento e outras fontes para um data lake isolado por cliente, na infraestrutura da Precisian, com uma camada semântica onde "receita líquida" tem definição escrita e versionada. O acesso é pelo MCP da Precisian, pela API ou pelo BI do cliente. O Gemini pergunta à métrica definida, em vez de somar linhas de pedido do jeito que achar melhor. A Precisian não vende o assistente nem o painel: o Gemini, ou outra IA, continua sendo do cliente.

## Quando isso não tem conserto?

**Quando o servidor anota mal as próprias ferramentas.** O Gemini Enterprise confia no `readOnlyHint` para dispensar confirmação. Se o servidor marca como leitura uma ferramenta que grava, a confirmação deixa de aparecer, e a documentação do Gemini Enterprise não descreve nenhuma checagem que compare a anotação com o que a ferramenta faz.

**Quando o app Gemini é a única rota.** Fora dos EUA, ou com conta de trabalho, o recurso não está disponível. A rota é Gemini Enterprise, CLI ou API, todas com mais configuração.

**Quando o modelo escolhido não aceita MCP remoto.** A Interactions API diz que o Gemini 3 ainda não suporta MCP remoto. Enquanto essa frase estiver na doc, a página não diz que caminho atende o Gemini 3. O SDK experimental e o ADK conectam MCP do lado do cliente, mas a compatibilidade com cada modelo precisa ser testada.

**Quando a fonte não tem definição.** Se receita é calculada numa planilha que cada pessoa edita, conectar o Gemini não cria a definição. É trabalho de processo antes de ser trabalho de integração, e uma plataforma de dados não substitui essa decisão.

## O que este artigo não cobre?

Não é tutorial de instalação do CLI nem de criação de servidor MCP. Não avalia nem recomenda servidores da comunidade. Não detalha os mais de 50 servidores gerenciados que o Google [anunciou em 29/04/2026](https://cloud.google.com/blog/products/ai-machine-learning/google-managed-mcp-servers-are-available-for-everyone) nem o status de cada um. Não afirma quais modelos aceitam MCP remoto na Interactions API, porque a página não lista. Campos, comandos e status foram conferidos em 10/12/2026 e mudam a cada versão do CLI.

---

Se o seu time já pluga servidores no Gemini CLI, abra hoje o `settings.json` de cada máquina e procure `trust: true` antes de procurar qualquer outra coisa. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.mcp-do-gemini.texto).
