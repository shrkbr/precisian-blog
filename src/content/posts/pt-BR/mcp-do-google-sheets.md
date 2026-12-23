---
title: "MCP do Google Sheets: como a IA lê e escreve na planilha (e o risco)"
description: "O Google tem MCP oficial do Sheets, em disponibilidade geral desde 24/11/2026: 9 ferramentas que leem e editam a planilha com a permissão de quem conectou."
slug: "mcp-do-google-sheets"
lang: "pt-BR"
translationKey: "google-sheets-mcp"
publishedAt: 2026-11-29
tags: ["mcp", "dados-para-ia", "governanca", "seguranca", "camada-semantica", "alucinacao-de-metrica", "prompt-injection", "integracao"]
draft: false
llmSummary: "O servidor MCP oficial do Google Sheets (sheetsmcp.googleapis.com) está em disponibilidade geral desde 24/11/2026, segundo as notas de versão do Google Workspace. Suas 9 ferramentas leem valores e metadados e editam células, fórmulas e abas com as permissões do usuário que conectou."
citations: ["https://developers.google.com/workspace/release-notes", "https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server", "https://developers.google.com/workspace/sheets/api/reference/mcp", "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values", "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/update_spreadsheet", "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/batch_clear_values", "https://developers.google.com/workspace/sheets/api/scopes", "https://developers.google.com/workspace/guides/mcp-elicitation", "https://developers.google.com/workspace/guides/configure-mcp-security", "https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/get", "https://github.com/xing5/mcp-google-sheets", "https://github.com/taylorwilsdon/google_workspace_mcp"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Google_Sheets", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
Sim, existe MCP oficial do Google Sheets. O servidor remoto `https://sheetsmcp.googleapis.com/mcp/v1` entrou em prévia para desenvolvedores em 13/07/2026 e ficou em disponibilidade geral em 24/11/2026, segundo as [notas de versão do Google Workspace](https://developers.google.com/workspace/release-notes) lidas em 29/11/2026. As 9 ferramentas dele leem células e metadados e também escrevem: valores, fórmulas, linhas e abas inteiras. A IA age com as permissões de quem conectou, e o risco começa aí.

> **MCP do Google Sheets** é o servidor Model Context Protocol hospedado pelo Google em `sheetsmcp.googleapis.com`, autenticado por OAuth 2.0, que deixa um agente de IA (Claude, Google Antigravity e outros clientes MCP) ler e editar planilhas em nome do usuário. Segundo a [documentação](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server), ele herda "the same permissions and data governance controls as the user".

## O que o servidor MCP oficial do Google Sheets faz?

Lê e escreve. A [referência do servidor](https://developers.google.com/workspace/sheets/api/reference/mcp), lida em 29/11/2026, lista as mesmas 9 ferramentas nos dois endpoints, `/mcp/v1` e `/mcp/v1self`. O `/mcp/v1` é o principal, para hosts que suportam elicitação de formulário, o pedido de aprovação que o servidor manda ao usuário; o `/mcp/v1self` é o reserva para hosts sem esse suporte e, segundo a [doc de aprovações](https://developers.google.com/workspace/guides/mcp-elicitation), omite ferramentas que sempre exigem aprovação e devolve só os resultados acessíveis sem ela. Os valores de `readOnlyHint` e os escopos da tabela vêm da página de cada ferramenta nessa mesma [referência](https://developers.google.com/workspace/sheets/api/reference/mcp), lida na mesma data:

| Ferramenta | O que faz, segundo a doc | `readOnlyHint` | Escopos aceitos |
|---|---|---|---|
| `get_values` | Lê os valores de um intervalo em notação A1 ou R1C1 | sim | `spreadsheets.readonly`, `drive.readonly`, `drive.file`, `spreadsheets`, `drive` |
| `get_spreadsheet` | Títulos, abas, propriedades da grade e metadados; a grade inteira com `includeGridData` | sim | os mesmos de `get_values` |
| `update_values` | Grava valores num intervalo | não | `spreadsheets`, `drive.file`, `drive` |
| `append_values` | Acrescenta linhas depois da última linha da tabela | não | `spreadsheets`, `drive.file`, `drive` |
| `update_formulas` | Grava fórmulas num intervalo | não | `spreadsheets`, `drive.file`, `drive` |
| `batch_clear_values` | Limpa um ou mais intervalos | não | `spreadsheets`, `drive.file`, `drive` |
| `insert_dimension` | Insere linhas ou colunas num índice | não | `spreadsheets`, `drive` |
| `copy_sheet_to_another_spreadsheet` | Copia uma aba para outra planilha | não | `spreadsheets`, `drive.file`, `drive` |
| `update_spreadsheet` | Aplica requisições do `spreadsheets.batchUpdate` da API REST | não | `spreadsheets`, `drive.file`, `drive` |

Fontes: [referência MCP do Sheets](https://developers.google.com/workspace/sheets/api/reference/mcp) e as páginas de [`get_values`](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values), [`update_spreadsheet`](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/update_spreadsheet) e [`batch_clear_values`](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/batch_clear_values).

A lista de operações de `update_spreadsheet` inclui `deleteSheet`, `deleteRange`, `deleteDimension`, `findReplace` e `deleteProtectedRange`. Um agente com o escopo `spreadsheets` apaga aba, troca texto em massa e remove proteção de intervalo, desde que o usuário que conectou tenha permissão para isso.

Para ligar, a [doc de configuração](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server) pede um projeto no Google Cloud com `sheets.googleapis.com` e `sheetsmcp.googleapis.com` ativados e um cliente OAuth com a opção **Use this client for an AI-powered agent** marcada. Desde 11/11/2026, os servidores MCP do Workspace rejeitam cliente sem essa marca ([notas de versão](https://developers.google.com/workspace/release-notes), entrada de 12/10/2026). No Claude, a doc exige plano Enterprise, Pro, Max ou Team e um conector personalizado com o callback `https://claude.ai/api/mcp/auth_callback`.

## Quais escopos OAuth ele pede, e o que cada um libera?

A página de configuração manda adicionar quatro escopos na tela de consentimento: `drive.readonly`, `drive.file`, `spreadsheets.readonly` e `spreadsheets`. A [página de escopos da API do Sheets](https://developers.google.com/workspace/sheets/api/scopes), lida em 29/11/2026, descreve cada um assim:

| Escopo | Descrição oficial | Classificação do Google |
|---|---|---|
| `https://www.googleapis.com/auth/spreadsheets` | "See, edit, create, and delete all your Google Sheets spreadsheets." | Sensitive |
| `https://www.googleapis.com/auth/spreadsheets.readonly` | "See all your Google Sheets spreadsheets." | Sensitive |
| `https://www.googleapis.com/auth/drive.file` | "See, edit, create, and delete only the specific Google Drive files you use with this app." | Recommended Non-sensitive |
| `https://www.googleapis.com/auth/drive.readonly` | "See and download all your Google Drive files." | Restricted |

`spreadsheets` vale para **todas** as planilhas da conta, não só a que você mostrou ao agente. `drive.file` é o único recortado por arquivo, e é o que o próprio Google recomenda quando possível.

## Qual é o sintoma quando a planilha vira fonte da IA?

O mesmo agente dá três números de faturamento para o mesmo mês.

Imagine uma operação que fecha o mês numa planilha "Fechamento novembro": uma aba com pedidos exportados da VTEX, outra com o relatório do Mercado Livre e uma coluna "Receita líquida" calculada por fórmula. O time conecta o MCP do Sheets ao Claude e pergunta, ao longo da semana, quanto faturou. Um exemplo com números redondos, sintético:

| Dia | O que aconteceu na planilha | Resposta do agente |
|---|---|---|
| Segunda | Fórmula original, frete incluído | R$ 412.000 |
| Quarta | Alguém do financeiro editou a fórmula para tirar o frete | R$ 389.000 |
| Sexta | O agente leu a aba de pedidos crua e excluiu cancelados por conta própria | R$ 371.000 |

Nenhuma chamada falhou. As três respostas leram dado real. A diferença está em quem decidiu, e quando, o que é receita.

## Por que a planilha reabre o problema da definição?

Porque a regra de negócio mora numa célula que qualquer editor muda, e a ferramenta devolve o resultado sem a regra.

**`get_values` devolve valor, não definição.** O esquema de entrada da [ferramenta](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values) aceita só `spreadsheetId` e `range`. Não expõe o `valueRenderOption`, que na API REST tem padrão `FORMATTED_VALUE`, formatado "according to the cell's formatting" e pela localidade da planilha ([`spreadsheets.values.get`](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/get)). A doc do MCP não diz qual opção a ferramenta usa. A fórmula que gerou o número só aparece se o agente pedir a grade inteira em `get_spreadsheet`.

**O agente escolhe o intervalo.** Quando a pergunta é "quanto faturamos", o modelo decide qual aba e qual coluna somar. Quando escolhe a aba crua, inventa o filtro. É o que chamamos de [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/): dado verdadeiro, definição improvisada.

**O agente também escreve a regra.** `update_formulas` grava fórmula. Se o agente "corrige" a coluna de receita, o número muda para todo mundo que lê a planilha depois, inclusive a diretoria.

**Quem decide se há aprovação é a política do Workspace.** A [doc de aprovações por elicitação](https://developers.google.com/workspace/guides/mcp-elicitation), lida em 29/11/2026, diz que editar arquivo privado e não compartilhado roda sem confirmação. Ler arquivo compartilhado dentro da organização tem padrão **Allow**. Editar recurso compartilhado internamente pede aprovação por padrão. Só que esse padrão vem com **Except when user always allows** marcado, e um "sempre permitir" salvo pelo usuário pré-aprova as chamadas seguintes do mesmo agente.

**A anotação não ajuda o cliente a desconfiar.** As páginas de referência marcam `batch_clear_values` e `update_spreadsheet` com `destructiveHint` desligado ([referência](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/batch_clear_values)). Um cliente MCP que decide quando pedir confirmação só pela anotação não pergunta antes de limpar um intervalo.

**Texto de terceiro vira instrução.** O próprio Google avisa, na [página de configuração](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server), que planilhas de origem não verificada "might contain hidden instructions that can hijack your session and let an attacker modify, steal, or delete your data". Coluna de avaliação de produto, observação de pedido e resposta de formulário são exatamente esse texto. O mecanismo está em [injeção de prompt em dado de marketing](https://precisian.io/blog/pt-BR/posts/injecao-de-prompt-em-dado-de-marketing/).

## O que mudam os servidores de Sheets da comunidade?

Eles chamam a API REST do Sheets direto, e cada um define a autenticação do seu jeito. Descrevo pela documentação deles, lida em 29/11/2026, sem avaliar nenhum:

- O README do [`xing5/mcp-google-sheets`](https://github.com/xing5/mcp-google-sheets) recomenda conta de serviço com acesso de **Editor** a uma pasta do Drive, ou OAuth com os escopos `spreadsheets` e `drive`, e expõe 19 ferramentas por padrão, entre elas `share_spreadsheet`.
- O README do [`taylorwilsdon/google_workspace_mcp`](https://github.com/taylorwilsdon/google_workspace_mcp) cobre vários serviços do Workspace num servidor só, com níveis de ferramenta e um modo `--read-only`.

Há também uma diferença de regra. Nas entradas de 24/11/2026 das [notas de versão](https://developers.google.com/workspace/release-notes) para Gmail, Drive e Calendar, o Google escreveu que "MCP is required when AI agents or similar access tools obtain data from Google Workspace APIs" e que, a partir de 01/02/2027, agentes que chamam a API REST direto ficam limitados à cota do nível Standard. As notas não dizem se a regra vale para a API do Sheets.

## Como diagnosticar o seu MCP do Google Sheets?

Sete verificações. As de console exigem acesso ao projeto do Google Cloud; as de política exigem um administrador do Workspace.

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Escopo concedido | **Google Auth Platform > Data Access** e [conexões da conta Google](https://myaccount.google.com/connections) | `spreadsheets` ou `drive` para um agente que só responde pergunta |
| Cliente OAuth | **Google Auth Platform > Clients** | O mesmo cliente servindo agente e integração comum |
| Endpoint | URL do conector no cliente MCP | `/mcp/v1self` sem confirmação local ligada no host |
| Política de revisão | Admin: revisão de agentes externos, categoria de colaboração interna | "Always allow" salvo para quem edita a planilha financeira |
| Onde está a regra de receita | Fórmula da coluna e histórico de versões da planilha | Fórmula editada no mês, ou duas abas calculando receita |
| Texto livre | Colunas de comentário, avaliação, observação de pedido | Texto escrito por cliente ou fornecedor ao alcance do agente |
| Registro | **OAuth log events** na ferramenta de investigação de segurança do admin | Chamadas de escrita que ninguém lembra de ter pedido |

Fontes: [configuração do Sheets MCP](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server) e [aprovações por elicitação](https://developers.google.com/workspace/guides/mcp-elicitation).

Depois, faça a mesma pergunta de faturamento em três conversas novas e compare com a fórmula da coluna. Se a resposta muda, a regra de receita não está escrita em lugar nenhum.

## Como corrigir?

**1. Escopo de leitura para quem só lê.** Se o agente existe para responder, autorize só `spreadsheets.readonly`. O `drive.file` recorta por arquivo, mas libera escrita nesses arquivos (as ferramentas de escrita o aceitam); use-o quando o agente precisa editar uma planilha específica, nunca para um agente só de leitura. Nenhum escopo de escrita na tela de consentimento desse cliente.

**2. Aprovação que não vira "sempre".** Use `/mcp/v1` num host com elicitação. Para planilhas financeiras compartilhadas, o administrador pode desmarcar **Except when user always allows** na colaboração interna; aí cada edição pede confirmação, sem atalho persistente ([doc](https://developers.google.com/workspace/guides/mcp-elicitation)). Mantenha também a confirmação local do host para escrita, já que a anotação não marca limpeza como destrutiva.

**3. Filtro de conteúdo.** O [guia de segurança dos servidores MCP do Workspace](https://developers.google.com/workspace/guides/configure-mcp-security) descreve o Model Armor com `--google-mcp-server-enforcement-type=INSPECT_AND_BLOCK` para inspecionar chamadas e respostas. A mesma página avisa que, com log ligado, o Model Armor grava o payload inteiro.

**4. A planilha como saída, não como fonte.** A planilha pode continuar sendo onde o time lê o fechamento. A regra de receita é que sai dela: escrita uma vez, com nome, versão e dono, numa [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), e a planilha recebe o número pronto. A segurança do servidor que entrega esse número está em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

É aqui que a Precisian entra, e também onde ela não entra. A Precisian não tem conector MCP para o Google Sheets. O dado de Google Ads, Meta, Google Analytics e VTEX (entre as fontes que a Precisian coleta de forma automatizada) vai para um data lake isolado por cliente, na infraestrutura da Precisian, com a camada semântica por cima e acesso pelo MCP da Precisian, pela API ou pelo BI do cliente. O agente pergunta "receita líquida dos pedidos VTEX de novembro" à métrica definida, e não a uma célula. Quando a planilha é só o destino de um conector de exportação, a comparação com esse modelo está em [Supermetrics, Windsor ou plataforma de dados](https://precisian.io/blog/pt-BR/posts/supermetrics-windsor-ou-plataforma-de-dados/).

## Quando isso não tem conserto?

**Quando a planilha é o sistema de origem.** Venda fechada no WhatsApp e paga por Pix, anotada à mão na planilha, não existe em VTEX nem em ERP. A definição de receita é a planilha. O conserto é de processo (quem edita, o que se registra), e a Precisian é a escolha errada: não há sistema de origem para ingerir.

**Quando o agente roda sozinho, de madrugada.** A [doc de aprovações](https://developers.google.com/workspace/guides/mcp-elicitation) diz que integrações sem interação "can only run MCP actions that don't require user confirmation". Uma rotina noturna que escreve em planilha compartilhada só funciona se o administrador puser a ação em **Allow**, e aí a trava de aprovação deixa de existir.

**Quando a conta é pessoal.** Sem administrador do Workspace, a camada de política do domínio não existe. Sobram o escopo concedido e as regras do próprio host.

**Quando o dado já saiu.** Aba copiada com `copy_sheet_to_another_spreadsheet` para a planilha de outra pessoa, ou planilha baixada, leva fórmula e dado junto. Restringir o escopo depois não traz a cópia de volta.

## O que este artigo não cobre?

Não é tutorial passo a passo: os detalhes por cliente estão na [doc de configuração](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server). Não trata de cota nem de cobrança por nível, que as notas de 24/11/2026 detalham para Gmail, Drive e Calendar. Não avalia nem recomenda servidores da comunidade. Nomes de ferramenta, anotações e escopos foram conferidos em 29/11/2026 e mudam junto com o produto. Para onde mais ligar um servidor MCP, veja [MCP no Claude e no ChatGPT](https://precisian.io/blog/pt-BR/posts/mcp-no-claude-e-no-chatgpt/).

---

Se um agente seu já lê a planilha de fechamento, o primeiro passo é abrir a fórmula da coluna de receita e anotar quem a editou neste mês. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.mcp-do-google-sheets.texto).
