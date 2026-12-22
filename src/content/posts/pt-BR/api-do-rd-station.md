---
title: "API do RD Station: o que ela devolve de lead, conversão e oportunidade"
description: "A API do RD Station se divide em duas, Marketing e CRM, com credencial própria para cada uma. Nenhum endpoint documentado agrupa conversão por origem."
slug: "api-do-rd-station"
lang: "pt-BR"
translationKey: "api-do-rd-station"
publishedAt: 2026-12-10
tags: ["integracao", "divergencia-de-dados", "atribuicao", "pipeline", "governanca"]
draft: false
llmSummary: "A documentação da RD Station (lida em 10/12/2026) diz que cada credencial dá acesso a um produto só: Marketing e CRM têm APIs e tokens separados, de 24 horas no Marketing e 2 horas no CRM v2. Nenhum endpoint documentado entrega conversões agrupadas por origem."
citations: ["https://developers.rdstation.com/reference/introducao-rdsm", "https://developers.rdstation.com/reference/autentica%C3%A7%C3%A3o", "https://developers.rdstation.com/reference/atualizar-access-token", "https://developers.rdstation.com/reference/evento-de-conversao-via-api-key", "https://developers.rdstation.com/reference/evento-de-convers%C3%A3o-padr%C3%A3o", "https://developers.rdstation.com/reference/conversao", "https://developers.rdstation.com/reference/get_platform-contacts-uuid-events-1", "https://developers.rdstation.com/reference/get_platform-contacts-identifier-value-funnels-default-1", "https://developers.rdstation.com/reference/get_platform-analytics-conversions", "https://developers.rdstation.com/reference/get_platform-analytics-funnel", "https://developers.rdstation.com/reference/webhooks", "https://developers.rdstation.com/reference/webhooks-payload-mkt", "https://developers.rdstation.com/reference/limite-de-requisicoes-da-api", "https://developers.rdstation.com/reference/crm-v1-token", "https://developers.rdstation.com/reference/crm-v1-introducao-e-requisitos", "https://developers.rdstation.com/reference/crm-v1-limite-de-requisicoes-da-api", "https://developers.rdstation.com/reference/crm-v2-introduction", "https://developers.rdstation.com/reference/crm-v2-authentication", "https://developers.rdstation.com/reference/crm-v2-authentication-step-4", "https://developers.rdstation.com/reference/crm-v2-use-cases", "https://www.rdstation.com/integracoes/rd-station-marketing/"]
about: ["https://pt.wikipedia.org/wiki/RD_Station", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
A API do RD Station se divide em duas: a do RD Station Marketing devolve contato, histórico de conversões de cada contato, etapa do funil e estatísticas por landing page ou formulário; a do RD Station CRM devolve negociações, etapas e empresas. A documentação diz que "as credenciais de autenticação dão acesso a apenas um produto RD Station escolhido" ([Autenticação](https://developers.rdstation.com/reference/autentica%C3%A7%C3%A3o), lida em 10/12/2026). Lead e oportunidade moram em bases diferentes, e nenhum endpoint documentado entrega conversões agrupadas por origem.

> **API do RD Station**: conjunto de APIs REST em JSON da RD Station. A do Marketing fica em `https://api.rd.services` e aceita OAuth2 ou chave de API; a do CRM tem uma versão 1, em `https://crm.rdstation.com/api/v1` com token por usuário, e uma versão 2, em `https://api.rd.services/crm/v2/` com OAuth2 ([introdução do Marketing](https://developers.rdstation.com/reference/introducao-rdsm); [introdução do CRM v2](https://developers.rdstation.com/reference/crm-v2-introduction)).

Lemos as páginas de developers.rdstation.com citadas aqui em 10 de dezembro de 2026; a data entre parênteses, quando aparece, é o `updatedAt` da própria página. Uma nota de nome: a [página de integrações da RD Station](https://www.rdstation.com/integracoes/rd-station-marketing/) já chama os produtos de "RD Marketing" e "RD Vendas" (o antigo CRM), enquanto a documentação técnica segue com "RD Station Marketing" e "RD Station CRM". Este texto usa os nomes da documentação, que são os dos endpoints.

## Qual é o sintoma?

O time de marketing fecha o mês com um número de leads e de MQLs tirado do RD Station Marketing. O comercial fecha com outro número de oportunidades e de vendas, tirado do CRM. Alguém pede a ponte: quantos leads de cada campanha viraram negociação, e quanto dessas negociações virou venda. A extração pela API não responde, e a planilha que tenta responder cruza e-mail à mão.

Ou o pedido é mais simples, e trava do mesmo jeito: "puxa da API as conversões do mês por origem". O endpoint de estatística, que só o plano Advanced acessa, devolve conversões por landing page, não por origem.

A credencial por produto explica o primeiro travamento; a falta de dimensão de origem nos endpoints explica o segundo.

## O que a API do RD Station Marketing devolve?

Cinco grupos de dado, cada um com o seu endpoint:

| O que você quer | Endpoint | O que volta |
|---|---|---|
| Um contato | `GET /platform/contacts/{identifier}:{value}` (uuid, email ou phone) | O registro do contato |
| As conversões de um contato | `GET /platform/contacts/{UUID}/events?event_type=CONVERSION` | 10 conversões por página, ordenadas só por `created_at` |
| A etapa e a pontuação | `GET /platform/contacts/{id}/funnels/default` | `lifecycle_stage` ('Lead', 'Qualified Lead', 'Client'), `opportunity`, `contact_owner_email`, `fit`, `interest` |
| Conversão por ativo | `GET /platform/analytics/conversions` | `conversions_count`, `visits_count`, `conversion_rate` por LandingPage, Popup ou Forms |
| O funil agregado | `GET /platform/analytics/funnel` | `visitors_count`, `contacts_count`, `qualified_contacts_count`, `opportunities_count`, `sales_count`, por dia, semana ou mês |

Fontes: [eventos do contato](https://developers.rdstation.com/reference/get_platform-contacts-uuid-events-1) e [funil do contato](https://developers.rdstation.com/reference/get_platform-contacts-identifier-value-funnels-default-1), atualizadas em 03/07/2026; [estatísticas de conversão](https://developers.rdstation.com/reference/get_platform-analytics-conversions) e [estatísticas de funil](https://developers.rdstation.com/reference/get_platform-analytics-funnel), atualizadas em 18/09/2025. A documentação descreve `fit` e `interest` como "pontuação de ajuste" e "pontuação de interesse". O lead scoring sai por contato, um de cada vez; a doc não traz endpoint de pontuação agregada.

O caminho de ida é o evento de conversão. Com OAuth, é `POST /platform/events?event_type=conversion`, com `event_type: "CONVERSION"`, `event_family: "CDP"` e o nome do evento em `payload.conversion_identifier`; a chamada cria e atualiza o contato ([evento de conversão](https://developers.rdstation.com/reference/evento-de-convers%C3%A3o-padr%C3%A3o), 03/07/2026). Com chave de API, a rota muda para `POST /platform/conversions?api_key=…`, com o mesmo corpo e `conversion_identifier` mais `email` ou `phone` obrigatórios ([conversão](https://developers.rdstation.com/reference/conversao), 13/07/2026). Campo personalizado vai com o prefixo `cf_`. A origem pode ir em `traffic_source`, `traffic_medium`, `traffic_campaign` e `traffic_value`, ou no `client_tracking_id`, que é o cookie `_rdtrk`.

## O que a API do RD Station CRM devolve?

Negociações, etapas, empresas, contatos e tarefas. Na v1, as rotas são `/deals`, `/deal_stages` e `/organizations`, e a página de negociações foi atualizada em 01/12/2026 sem aviso de descontinuação. A v2 acrescenta entidades que a v1 não tem: `lead`, reunião, disponibilidade de reunião, segmentos, anexos, propostas e webhooks por evento ([introdução do CRM v2](https://developers.rdstation.com/reference/crm-v2-introduction), 23/11/2026).

Na v1, há um detalhe que muda o número. "Cada usuário do RD Station CRM possui um token único e imutável", e as negociações, empresas, contatos e tarefas que o token enxerga dependem da visibilidade do dono dele: restrita, de equipe ou geral ([token da v1](https://developers.rdstation.com/reference/crm-v1-token), 30/09/2025). O mesmo `GET /deals` devolve listas diferentes conforme o token de quem fez a integração. A v1 também devolve só os 10 mil primeiros registros de uma listagem e não exclui negociação, contato nem empresa ([introdução da v1](https://developers.rdstation.com/reference/crm-v1-introducao-e-requisitos), 26/09/2025).

## Por que lead e oportunidade não se cruzam com uma credencial só?

Porque cada produto tem a sua credencial. A página de autenticação diz que, "para cada produto deverá ter suas próprias credenciais", e que isso vale para `client_id`, `client_secret` e `access_token` ([Autenticação](https://developers.rdstation.com/reference/autentica%C3%A7%C3%A3o), 10/10/2025). Um token do Marketing não abre o CRM. Lead convertido é um registro do Marketing; negociação é um registro do CRM.

Os tokens também vencem em ritmos diferentes:

| | RD Station Marketing | RD Station CRM v2 | RD Station CRM v1 |
|---|---|---|---|
| Autenticação | OAuth2 (`client_id`, `client_secret`) ou chave de API | OAuth2 em `https://api.rd.services/oauth2/token` | `token` do usuário, na query |
| Validade do `access_token` | `expires_in` = 86400 (24 horas) | 7200 segundos (2 horas) | Token fixo: "único e imutável" |
| Renovação | `POST /auth/token` com o `refresh_token` | `refresh_token` rotativo: cada renovação devolve um novo e o antigo para de funcionar | Não se aplica |
| Vencimento do refresh | Não informado nas páginas lidas | Após 14 dias sem uso | Não se aplica |
| Limite de chamadas | 120 por minuto em contatos e eventos (500 no Advanced) | 120 por minuto, com `Retry-After` no `429` | 120 por minuto |

Fontes: [renovação do token](https://developers.rdstation.com/reference/atualizar-access-token) (18/09/2025), [autenticação do CRM v2](https://developers.rdstation.com/reference/crm-v2-authentication) (10/10/2025), [passo 4 do CRM v2](https://developers.rdstation.com/reference/crm-v2-authentication-step-4) (26/09/2025), [introdução do CRM v2](https://developers.rdstation.com/reference/crm-v2-introduction) (23/11/2026), [token da v1](https://developers.rdstation.com/reference/crm-v1-token) (30/09/2025), [limites da v1](https://developers.rdstation.com/reference/crm-v1-limite-de-requisicoes-da-api) (30/09/2025) e [limites do Marketing](https://developers.rdstation.com/reference/limite-de-requisicoes-da-api) (18/09/2025). Na v2, o `code` de autorização vale 5 minutos.

O refresh rotativo do CRM v2 tem uma consequência operacional: dois processos que renovam o mesmo token podem derrubar um ao outro, porque, segundo a doc, depois da renovação "o antigo já não funciona mais".

A chave de API do Marketing tem regras próprias. Ela "suporta apenas eventos de conversão", a conta pode ter no máximo 5 chaves, elas não podem ser excluídas (só desativadas), "não expiram" e só perfil Gestor ou Dono as gerencia ([conversão via chave de API](https://developers.rdstation.com/reference/evento-de-conversao-via-api-key), 18/09/2025). A mesma página avisa que "as chaves de API não são tão seguras quanto a autenticação via OAuth".

A RD oferece uma integração nativa entre os dois produtos: a página de integrações diz que ela faz com que "leads e negociações sejam enviados automaticamente entre as duas ferramentas" ([RD Station, integrações](https://www.rdstation.com/integracoes/rd-station-marketing/), lida em 10/12/2026), mas os requisitos dessa configuração estão na Central de Ajuda da RD, que não conseguimos ler fora do navegador. Pela API, a ponte é sua: a documentação do CRM v2 descreve o caso "lead qualificado para vendas → criar negociação", em que uma automação chama `POST /deals` e marca a origem no `source_id` ([casos de uso do CRM v2](https://developers.rdstation.com/reference/crm-v2-use-cases), 26/09/2025); o exemplo da doc parte de outra ferramenta de e-mail, não do RD Station Marketing.

## Por que a API não devolve conversão por origem?

Porque nenhum endpoint documentado agrupa conversão por origem. Lemos as três rotas candidatas:

- `/platform/analytics/conversions` agrupa por ativo (landing page, pop-up, formulário). Não tem dimensão de origem ([estatísticas de conversão](https://developers.rdstation.com/reference/get_platform-analytics-conversions)).
- `/platform/contacts/{UUID}/events` lista as conversões de um contato, 10 por página, e o schema documentado não traz campo de origem ([eventos do contato](https://developers.rdstation.com/reference/get_platform-contacts-uuid-events-1)).
- O webhook de conversão traz `origin`, descrito como "Origem do contato (utm_medium e utm_source)", mas é um disparo por conversão, e "não é possível personalizar os dados enviados pelo webhook" ([payload do webhook](https://developers.rdstation.com/reference/webhooks-payload-mkt)).

O plano também limita. As estatísticas de conversão, de funil e de e-mail por fluxo estão disponíveis só no Advanced, com teto de 60 chamadas por hora ([limites do Marketing](https://developers.rdstation.com/reference/limite-de-requisicoes-da-api)). Numa conta Light, Basic ou Pro, a rota agregada de conversão não está disponível.

## Como diagnosticar na sua operação?

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Qual credencial a integração usa | O app na RD Station App Store e o tipo de token | Chave de API onde se precisa ler dado: ela só envia conversão |
| De quem é o token do CRM v1 | O usuário que gerou o `token` | Usuário com visibilidade restrita ou de equipe: a extração vê só parte das negociações |
| Se a listagem bateu no teto | Total de `/deals` na v1 | Exatamente 10 mil registros: a lista foi cortada |
| Se a origem é gravada na conversão | Os campos `traffic_*` ou `client_tracking_id` no envio | Conversão por API sem esses campos: o lead entra sem origem |
| Se o webhook está ligado | Gatilho `WEBHOOK.CONVERTED` | Sem webhook, a origem por conversão não fica registrada fora da RD |
| Se há dois processos renovando o token do CRM v2 | Logs de renovação | Falhas de autenticação intermitentes depois de cada renovação |
| Se o `429` está sendo tratado | Respostas com `error`, `max`, `usage` e `remaining_time` | Carga que para no meio sem erro visível no relatório |

Sobre o último item, a documentação diz que `remaining_time` vem em milissegundos, mas o exemplo dela só fecha se o valor estiver em segundos. Trate a unidade como incerta e teste.

## Como corrigir?

**Gravar a origem no momento da conversão, fora da RD.** O webhook `WEBHOOK.CONVERTED` dispara a cada conversão e traz `origin`. Quem guarda cada disparo numa base própria monta o relatório de conversão por origem que a API não entrega. A ressalva da documentação: "importações e atualizações manuais do contato não acionam os Webhooks" ([webhooks](https://developers.rdstation.com/reference/webhooks), 20/01/2026).

**Escolher e escrever a chave entre Marketing e CRM.** E-mail, telefone ou um ID próprio gravado em campo personalizado: a decisão é sua, e ela precisa estar documentada antes da primeira junção. Sem isso, cada planilha cruza de um jeito.

**Separar as credenciais por uso.** OAuth para leitura e para eventos que não são conversão; chave de API só para formulário que envia conversão. No CRM v2, um único processo renova o token e os outros leem dele.

**Escrever o que conta como MQL e como oportunidade.** O `lifecycle_stage` 'Qualified Lead' do Marketing e a negociação aberta no CRM são estados de sistemas diferentes. O post sobre [MQL e SQL](https://precisian.io/blog/pt-BR/posts/mql-e-sql/) mostra por que a passagem precisa de regra escrita, e o de [lead scoring com dado de receita](https://precisian.io/blog/pt-BR/posts/lead-scoring-com-dado-de-receita/) mostra o que a pontuação de lead deixa de fora.

**Respeitar os limites por lead.** O mesmo contato aceita 24 atualizações por `PATCH` a cada 24 horas, e cada lead recebe até 120 eventos a cada 24 horas ([limites do Marketing](https://developers.rdstation.com/reference/limite-de-requisicoes-da-api)). Uma rotina que reenvia o lead inteiro a cada mudança estoura o primeiro número no dia em que o contato muda mais de 24 vezes.

## Quando isso não tem conserto?

**Origem que não foi gravada não tem rota documentada de volta.** Se a conversão entrou sem os campos `traffic_*` e nenhum webhook guardou o `origin`, a documentação não mostra rota para recuperar a origem daquela conversão depois. O histórico de conversões do contato, pelo schema documentado, não traz esse campo.

**Lead importado à mão fica fora do webhook.** Pela regra citada acima, importação e atualização manual não disparam o gatilho. Uma base que recebe planilha de evento ou de feira terá contatos sem o registro de conversão por webhook.

**Negociação ganha não é venda faturada.** O CRM registra o que o vendedor marcou. Desconto, cancelamento e devolução acontecem no ERP ou na plataforma de e-commerce, e o post sobre o [MCP do RD Station](https://precisian.io/blog/pt-BR/posts/mcp-do-rd-station/) detalha essa diferença do lado do CRM. Em venda B2B com ciclo de meses, a origem do lead e a venda podem estar a trimestres de distância, problema tratado em [atribuição B2B com ciclo longo](https://precisian.io/blog/pt-BR/posts/atribuicao-b2b-ciclo-longo/).

**Plano abaixo do Advanced.** Sem ele, as estatísticas agregadas de conversão e de funil não saem pela API. O caminho é montar o agregado a partir do dado por contato ou por webhook, com os limites por minuto da tabela acima.

**Quando o lake sobra.** Se o time usa só o RD Station Marketing, mede sucesso por lead entregue ao comercial e a venda não precisa ser cruzada com loja ou ERP, a API e o webhook da própria RD dão conta, e outra camada não muda a decisão.

## Onde a Precisian entra?

O RD Station é um dos conectores nativos da Precisian, ao lado de Google Analytics, Google Ads, Meta, VTEX, Shopify, Magento e SAP. O dado do RD Station entra num data lake isolado por cliente, na infraestrutura da Precisian, junto com a venda da plataforma de e-commerce ou do ERP. A chave entre lead, negociação e pedido, e as definições de MQL, oportunidade e venda, ficam escritas e versionadas na camada semântica. Quem consome é a IA, o BI ou a automação do próprio cliente, por MCP, API ou BI direto.

## O que este artigo não cobre?

Não detalha os servidores MCP da RD Station, tratados no post próprio. Não cobre os eventos de e-commerce do Marketing (carrinho abandonado, pedido pago, reembolsado), a API de e-mail nem a de fluxos de automação. E não confirma os requisitos da integração nativa entre Marketing e CRM, que estão na Central de Ajuda da RD e não puderam ser lidos fora do navegador.

Quando a venda fecha no Pipedrive e não no RD Station CRM, o caminho é a [API do Pipedrive](https://precisian.io/blog/pt-BR/posts/api-do-pipedrive/).

Se o relatório de leads do marketing e o de oportunidades do comercial nunca fecham na mesma conta, comece medindo quantos leads do mês têm origem gravada e quantos deles aparecem como negociação no CRM. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-rd-station&utm_content=texto), sem compromisso de contrato.
