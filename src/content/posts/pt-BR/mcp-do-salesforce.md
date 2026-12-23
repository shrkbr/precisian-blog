---
title: "MCP do Salesforce: o que a IA consegue ler do seu CRM (e com qual permissão)"
description: "O Salesforce tem MCP oficial, os Hosted MCP Servers, em GA desde 29/04/2026. A IA lê o CRM com a permissão do usuário, mas não sabe o que o campo significa."
slug: "mcp-do-salesforce"
lang: "pt-BR"
translationKey: "mcp-do-salesforce"
publishedAt: 2026-12-08
tags: ["mcp", "dados-para-ia", "governanca", "seguranca", "camada-semantica", "integracao"]
draft: false
llmSummary: "Os Salesforce Hosted MCP Servers, servidor MCP oficial da Salesforce, estão em disponibilidade geral desde 29/04/2026 para orgs Enterprise Edition ou superior. O servidor sobject-reads só lê, e toda chamada respeita segurança de campo, permissão de objeto e regras de compartilhamento do usuário."
citations: ["https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-reads.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/salesforce-mcp-server.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.md", "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/chatgpt.md", "https://developer.salesforce.com/blogs/2025/10/salesforce-hosted-mcp-servers-are-in-beta-today", "https://github.com/salesforcecli/mcp", "https://developer.salesforce.com/blogs/2025/06/introducing-mcp-support-across-salesforce", "https://claude.com/docs/claude-tag/admins/connections/salesforce", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://pt.wikipedia.org/wiki/Salesforce", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: newsletter
---
Sim, o Salesforce tem MCP oficial: os Salesforce Hosted MCP Servers, hospedados pela própria Salesforce, em disponibilidade geral desde 29/04/2026 para *"every Enterprise Edition org and above"*, segundo o [anúncio do GA](https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available). A IA lê o CRM com a permissão de quem autenticou: segurança de campo, permissão de objeto e regras de compartilhamento valem em toda chamada. A escolha que importa é qual servidor ligar, e nenhum deles sabe, por conta própria, o que um campo como `Amount` significa para o seu negócio: isso só chega à IA se o admin escrever a orientação no esquema.

> **Salesforce Hosted MCP Servers**: servidores Model Context Protocol mantidos pela Salesforce em `api.salesforce.com`, autenticados por OAuth 2.0 por usuário, que deixam um agente de IA (Claude, ChatGPT, Cursor e outros clientes MCP) consultar e, conforme o servidor, alterar registros da org ([visão geral](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html), lida em 08/12/2026).

Lemos cada página da Salesforce citada aqui em 08/12/2026. Nomes de servidor, ferramenta, escopo e permission set estão como a Salesforce escreve, entre crases, com o link da página.

## Qual é o sintoma?

Alguém do comercial liga o Salesforce no Claude e pergunta quanto o time fechou no trimestre. A resposta chega rápida, com número redondo, e não bate com o que o financeiro faturou. Ninguém sabe dizer qual dos dois está errado.

Ou o diretor pede ao agente a receita por origem de lead e recebe uma tabela que soma oportunidades ganhas, inclusive as que foram canceladas depois, renovações e contratos plurianuais pelo valor cheio. O agente não errou a consulta. Ele somou o campo que encontrou.

## O MCP oficial do Salesforce existe mesmo, e em que estágio?

Existe, e passou por três fases públicas. O piloto foi anunciado em 23/06/2025 (*"currently in Pilot, and pricing is TBD"*, [blog de desenvolvedores](https://developer.salesforce.com/blogs/2025/06/introducing-mcp-support-across-salesforce)), o beta em 09/10/2025 ([blog de desenvolvedores](https://developer.salesforce.com/blogs/2025/10/salesforce-hosted-mcp-servers-are-in-beta-today)) e o GA em 29/04/2026 ([anúncio do GA](https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available)).

Três detalhes de operação, todos da [visão geral](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html) e da [referência de servidores](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md):

- **Vem desligado.** *"Standard servers are disabled by default and can be enabled by an administrator, but their tool sets cannot be modified."*
- **Tem custo em produção.** *"In a production org, Salesforce Hosted MCP Servers require usage-based billing, and you may be billed for server usage."* Sem cobrança só em sandbox ou org não produtiva. Não encontramos tabela de preço publicada.
- **Não é o servidor de desenvolvedor.** O Salesforce DX MCP Server (`@salesforce/mcp`) servia para deploy de metadado e testes no IDE, e o [repositório oficial](https://github.com/salesforcecli/mcp) informa que ele *"reaches end of life on November 2nd, 2026"*. Para ler CRM, o caminho é o servidor hospedado.

## Quais servidores existem e o que cada um deixa a IA fazer?

A família SObject tem quatro níveis de poder, e é na escolha entre eles que se decide se o agente pode alterar ou apagar registro ([referência de servidores](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md)):

| Servidor | O que a Salesforce diz | O que a IA consegue |
|---|---|---|
| `SObject Reads` | *"Read and query only, no mutations"* | Ler esquema, consultar e buscar |
| `SObject Mutations` | *"Create and update operations, no delete"* | Criar e atualizar registro |
| `SObject Deletes` | *"Delete operations only"* | Apagar registro |
| `SObject All` | CRUD mais consulta e busca | Tudo acima |

O servidor só leitura fica em `https://api.salesforce.com/platform/mcp/v1/platform/sobject-reads` (produção) e tem seis ferramentas: `getObjectSchema`, `soqlQuery`, `find`, `getUserInfo`, `listRecentSobjectRecords` e `getRelatedRecords` ([sobject-reads](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-reads.md)). Pela doc, o agente pode *"discover schema, query records, search across objects, and traverse relationships"*, mas não cria, não atualiza e não apaga nada.

O `SObject All` acrescenta `createSobjectRecord`, `updateSobjectRecord`, `updateRelatedRecord`, `deleteSobjectRecord` e `deleteRelatedRecord`. A busca `find` (SOSL) devolve no máximo 2.000 registros, e a própria doc instrui o agente a sempre usar `WHERE` e `LIMIT` no SOQL ([sobject-reads](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-reads.md)).

Há ainda o Salesforce MCP Server, um servidor único com seis ferramentas (Discover, Describe, Dispatch, Dispatch Read-Only, Display Widget e Salesforce) que dá acesso a *"over 28,000 Salesforce APIs"*, das quais mais de 10.000 só para clientes MCP ([salesforce-mcp](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.md)). Ele é a evolução do Headless 360 MCP Server (Beta), que *"retires on March 8, 2027"* ([guia do servidor](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/salesforce-mcp-server.md)).

## Com qual permissão a IA lê o CRM?

Com a do usuário que autenticou. A Salesforce escreve que *"field-level security, object permissions, and sharing rules apply to every tool call"* ([referência de servidores](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md)), e o anúncio do GA completa: *"Every transaction runs as the authenticated user, without anonymous service accounts"*; se o agente altera um registro, o nome da pessoa aparece na trilha de auditoria. O exemplo da doc: o agente *"cannot update a field the user cannot edit in Lightning"* ([sobject-all](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.md)).

A herança tem duas exceções documentadas pela própria Salesforce, ambas na página do [Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.md):

- **Modo de sistema.** *"Apex and flows that run in system mode can access data and perform actions that the connected user can't."* Uma ação customizada exposta como ferramenta pode passar da permissão do usuário.
- **Prompt injection.** O agente pode *"follow malicious instructions hidden in content it processes"*, e nesse caso *"it acts with the connected user's permissions"*. Um texto malicioso num caso ou num e-mail registrado no CRM pode virar instrução, como detalhamos em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

Nem todo conector de Salesforce segue a mesma regra. O conector do Claude Tag, por exemplo, *"connects with its own credential, not a person's"*, pelo fluxo de client credentials, com um usuário de integração ([doc do Claude Tag](https://claude.com/docs/claude-tag/admins/connections/salesforce)). Aí a permissão é a do usuário de integração, não a de quem pergunta.

## Como se configura o acesso hoje?

A autenticação é OAuth 2.0 por usuário com PKCE, e o escopo é próprio: *"A new OAuth scope provides access to MCP, but not our existing REST APIs"*, com os escopos `mcp_api` e `refresh_token` ([anúncio do GA](https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available)).

O caminho mudou depois do GA. Em abril, a instrução era criar uma External Client App com esses escopos. A [doc de configuração](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.md) lida em 08/12/2026 diz outra coisa: *"Register your agent in the Headless Toolkit App. You can't create a new External Client App with the MCP scope by hand."* Quem já tem uma ECA segue funcionando *"until December 8, 2027"*; depois, *"only registered agents can connect"*. Registrar agente exige o permission set `Manage Headless Toolkit`.

Os clientes testados pela Salesforce são Claude, ChatGPT, Cursor, Postman e Agentforce Vibes ([conexão de clientes](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.md)). O ChatGPT tem caminho próprio: *"You can't connect ChatGPT through the Headless Toolkit App at this time"*, e a Salesforce aponta para o guia *Set Up Salesforce in ChatGPT* ([guia do ChatGPT](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/chatgpt.md)).

## Como diagnosticar o risco da sua instalação?

Rode este checklist com o admin da org, usando a [doc de External Client App](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.md) e a [referência de servidores](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md). As linhas de autenticação e de refresh token valem para quem conecta por External Client App, o caminho que segue funcionando até 08/12/2027; para agente registrado no Headless Toolkit App, confira a política na [doc de configuração](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.md).

| Verificação | Onde olhar | O que indica risco | Fonte |
|---|---|---|---|
| Servidor ativo | Servidores habilitados na org | `SObject All` ou `SObject Deletes` ligados para uso de consulta | [servers-reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md) |
| Quem pode autenticar | Política da app | *"By default, any user in your org can authenticate"* | [create-external-client-app](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.md) |
| Validade do token | Política de refresh token | *"By default, refresh tokens remain valid indefinitely"* | [create-external-client-app](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.md) |
| Ações em modo de sistema | Apex e flows expostos como ferramenta | Acesso além do usuário | [salesforce-mcp](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.md) |
| Prazo da ECA | Se a conexão usa ECA ou agente registrado | Para de conectar depois de 08/12/2027 | [setup-overview](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.md) |
| Campo de receita | `getObjectSchema` em `Opportunity` | Nenhuma orientação do admin sobre qual campo usar | [sobject-all](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.md) |

## Por que a IA soma o campo errado mesmo com a permissão certa?

Porque permissão resolve quem pode ver, e não o que o número significa. A própria Salesforce reconhece o problema na descrição do `getObjectSchema`: a ferramenta inclui *"admin-authored guidance about data quality and business definitions alongside the standard schema"*, com o exemplo *"use `Calculated_ACV__c` instead of `Amount` for accurate forecasting"* ([sobject-all](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.md)).

Sem essa orientação, o agente que roda `soqlQuery` sobre `Opportunity.Amount` com `IsWon = true` (ou o estágio de ganho da sua org) devolve uma soma que ninguém definiu como receita. Oportunidade ganha não é contrato assinado, contrato não é nota emitida, e nota emitida não é dinheiro que ficou depois de cancelamento. No B2B de ciclo longo, a distância entre a oportunidade e o faturado é o problema central, como discutimos em [atribuição B2B de ciclo longo](https://precisian.io/blog/pt-BR/posts/atribuicao-b2b-ciclo-longo/). O mesmo vale para a pergunta "quantos leads viraram venda", que depende de uma definição de MQL e SQL que o CRM guarda como valor de lista, não como regra ([MQL e SQL](https://precisian.io/blog/pt-BR/posts/mql-e-sql/)).

## Como corrigir?

Na instalação, seis regras tiradas da documentação da Salesforce:

1. **Comece no sandbox com `SObject Reads`.** Não há cobrança fora de produção, e o servidor não escreve.
2. **Na ECA existente, restrinja quem autentica** por permission set, em vez do padrão em que qualquer usuário da org entra.
3. **Na ECA existente, encurte o refresh token** para *"30 days or less"*, com rotação, como recomenda a [doc de External Client App](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.md).
4. **Inventarie as ações em modo de sistema** antes de expor Apex ou flow como ferramenta.
5. **Escreva a orientação de negócio no esquema.** Se a sua receita mora em um campo customizado, diga isso onde o `getObjectSchema` lê.
6. **Planeje a migração da ECA** para agente registrado no Headless Toolkit App antes de 08/12/2027, prazo da [doc de configuração](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.md).

A quinta regra cobre um objeto por vez. Quando a pergunta cruza CRM, ERP e mídia, a definição de receita precisa morar fora do Salesforce, num lugar versionado e igual para todas as fontes. É isso que chamamos de camada semântica. Na Precisian, o Salesforce entra no lake de cada cliente como conexão por API aberta, ao lado das fontes de mídia e de pedido, num ambiente isolado na infraestrutura da Precisian; a camada semântica guarda a definição de receita, oportunidade e lead escrita com o cliente, e a IA, o BI ou a automação dele consultam por MCP, API ou BI direto. Ela não substitui o modelo de permissão do Salesforce, que continua valendo dentro do CRM.

## Quando isso não tem conserto?

**O dado que nunca foi registrado.** Se o motivo de perda não é preenchido ou o valor da oportunidade é chute do vendedor, nenhum servidor MCP melhora a resposta.

**A receita que não está no CRM.** Cancelamento, inadimplência e estorno vivem no financeiro. O agente que só lê o Salesforce não os vê.

**O risco de prompt injection.** A Salesforce documenta o risco e não o elimina; o que existe é reduzir o poder do servidor e o alcance do usuário.

Quando a Precisian não é a resposta: se a pergunta é operacional e mora inteira no CRM, como "quais oportunidades minhas estão paradas há 30 dias", o `SObject Reads` com um usuário bem configurado resolve, e montar um lake para isso seria pagar por uma pergunta que o próprio CRM já responde. O caso do RD Station, com servidor e regras próprias, está em [MCP do RD Station](https://precisian.io/blog/pt-BR/posts/mcp-do-rd-station/).

## O que este artigo não cobre?

**Não cobre o Agentforce**, a camada de agentes nativos da Salesforce, que tem documentação própria.

**Não cobre servidores da comunidade.** Existem implementações de terceiros; não avaliamos nem recomendamos nenhuma.

Por baixo do servidor está a REST API, com SOQL sobre `Opportunity` e cota diária por org: [API do Salesforce](https://precisian.io/blog/pt-BR/posts/api-do-salesforce/).

Se a sua equipe já pergunta ao Salesforce pela IA, o primeiro passo é rodar a mesma pergunta de receita no CRM e no financeiro e medir a distância entre as duas somas. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.mcp-do-salesforce.texto).
