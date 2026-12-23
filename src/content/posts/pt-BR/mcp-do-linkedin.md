---
title: "MCP do LinkedIn: existe servidor oficial, e o que a IA lê das suas campanhas"
description: "O LinkedIn não documenta servidor MCP; um funcionário anunciou um beta em 04/09/2026. Todo MCP de Ads herda a Marketing API: escopo, token e o que fica fora."
slug: "mcp-do-linkedin"
lang: "pt-BR"
translationKey: "linkedin-mcp-server"
publishedAt: 2026-12-10
tags: ["mcp", "integracao", "seguranca", "atribuicao", "dados-para-ia", "governanca"]
draft: false
llmSummary: "Em 10/12/2026, o LinkedIn não documenta servidor MCP no Microsoft Learn nem tem repositório MCP no GitHub. Um funcionário anunciou em post público, em 04/09/2026, um LinkedIn MCP Server Beta restrito a quem já tem app aprovado em APIs como Advertising e Conversions."
citations: ["https://www.linkedin.com/posts/manuel-kekeisen_linkedins-mcp-server-beta-activity-7501590303192072192-I7fb", "https://learn.microsoft.com/en-us/linkedin/marketing/", "https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access", "https://learn.microsoft.com/en-us/linkedin/marketing/quick-start", "https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting", "https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/rate-limits", "https://learn.microsoft.com/en-us/linkedin/marketing/versioning", "https://learn.microsoft.com/en-us/linkedin/marketing/data-storage-requirements", "https://www.linkedin.com/legal/l/marketing-api-terms", "https://learn.microsoft.com/en-us/linkedin/marketing/restricted-use-cases", "https://www.linkedin.com/legal/user-agreement", "https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema", "https://github.com/danielpopamd/linkedin-ads-mcp", "https://github.com/meshpilot-hq/linkedin-ads-mcp", "https://github.com/stickerdaniel/linkedin-mcp-server"]
about: ["https://pt.wikipedia.org/wiki/LinkedIn", "https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
Em 10/12/2026, o LinkedIn não documenta nenhum servidor MCP no Microsoft Learn, onde fica a documentação da Marketing API, e a organização `linkedin` no GitHub não tem repositório de MCP. O que existe é um anúncio: em 04/09/2026, um funcionário do LinkedIn escreveu em [post público](https://www.linkedin.com/posts/manuel-kekeisen_linkedins-mcp-server-beta-activity-7501590303192072192-I7fb) que a empresa lançou um *"LinkedIn MCP Server Beta"*, em beta inicial, sem documentação oficial até a data desta leitura. Os servidores de anúncios da comunidade, e o beta pelo que o anúncio descreve, leem o que a Marketing API entrega ao token de uma pessoa. A receita do CRM só entra por dois caminhos documentados: um CRM da lista do LinkedIn ligado ao Business Manager, ou a conversão enviada de volta pela Conversions API.

Lemos as páginas citadas aqui em 10/12/2026, exceto o Contrato do Usuário e a página da Lead Sync API, conferidos em 29/11/2026. Campo, escopo e endpoint aparecem entre crases, na grafia do LinkedIn.

> **MCP do LinkedIn** é um servidor Model Context Protocol que deixa um agente de IA (Claude, ChatGPT e outros clientes MCP) consultar e, conforme a permissão, alterar dados do LinkedIn. Os servidores de anúncios conversam com a LinkedIn Marketing API por OAuth, com o token e o papel de quem conectou a conta.

## Existe MCP oficial do LinkedIn?

Há um beta anunciado e nenhum servidor documentado. O post do funcionário diz *"We have just launched our LinkedIn MCP Server Beta!"* e *"LinkedIn's MCP Server is currently in early beta"*. Para usar, segundo o mesmo texto, *"you must have an approved LinkedIn developer application for one of the following APIs: Advertising, Matched Audiences, Audiences Insights, Conversions or Company Intelligence"*.

| O que o anúncio de 04/09/2026 declara | O que o LinkedIn não publicou até 10/12/2026 |
|---|---|
| *"Creating and updating campaigns, creatives and targeting"* | URL do servidor |
| *"Accessing campaign reporting and performance insights"* | Lista de ferramentas |
| *"Understanding audiences and account-level engagement"* | Escopos OAuth exigidos |
| Conexão *"to official LinkedIn Marketing APIs"* com OAuth e consentimento do usuário | Data de disponibilidade geral e forma de entrar no beta |

Fontes: [post do funcionário do LinkedIn](https://www.linkedin.com/posts/manuel-kekeisen_linkedins-mcp-server-beta-activity-7501590303192072192-I7fb) e a [visão geral da Marketing API](https://learn.microsoft.com/en-us/linkedin/marketing/), lidos em 10/12/2026.

Procuramos "MCP" e "Model Context" na visão geral da Marketing API, no changelog (até a versão `202611`), em Increasing Access, Versioning, Reporting, Conversions API e Data Storage: nenhuma menção. O endereço `learn.microsoft.com/en-us/linkedin/marketing/mcp` responde 404, e a busca `org:linkedin mcp` no [GitHub](https://github.com/search?q=org%3Alinkedin+mcp&type=repositories) devolve zero repositório. O anúncio descreve leitura **e** escrita: um agente nesse beta, se funcionar como descrito, cria e altera campanha. Dos cinco produtos que dão entrada, a [página de acesso](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access) (atualizada em 19/10/2026) marca o Company Intelligence como *"Not currently accepting new applications"* e o Audience Insights como restrito a desenvolvedor com critérios adicionais.

O post [API do LinkedIn Ads](https://precisian.io/blog/pt-BR/posts/api-do-linkedin-ads/), escrito em 29/11/2026, afirma que não há MCP oficial. A leitura de hoje acrescenta o beta anunciado por funcionário, ainda sem documentação.

## Qual é o sintoma quando a IA lê o LinkedIn?

Você pergunta ao agente quantos leads a campanha de outubro gerou, e ele responde com um número que não bate com o CRM. Pergunta qual campanha trouxe negócio fechado, e ele devolve conversões contadas dentro da janela da plataforma, quando o contrato foi assinado meses depois do clique. Ou o conector que funcionava parou um dia, com erro de versão ou de token. Em todos os casos, o agente não errou a conta: respondeu com o pedaço do dado que a API devolveu.

## Por que isso acontece, mecanicamente?

Porque o servidor MCP é uma camada fina sobre a API, e herda cada limite dela. Os servidores da comunidade dizem isso no próprio README. Separamos os que lemos pelo tipo de acesso, sem recomendar nenhum:

| Servidor | Acesso que usa, segundo o README | Leitura e escrita |
|---|---|---|
| [`danielpopamd/linkedin-ads-mcp`](https://github.com/danielpopamd/linkedin-ads-mcp) | Advertising API com `r_ads`, `r_ads_reporting`, `rw_ads`, `r_organization_social` | Lê e escreve: *"full campaign management (create, update, delete)"* |
| [`meshpilot-hq/linkedin-ads-mcp`](https://github.com/meshpilot-hq/linkedin-ads-mcp) | Advertising API com `r_ads`, `rw_ads`, `r_ads_reporting` | 7 ferramentas de leitura e 4 de escrita; *"All write tools default to `DRAFT`"* |
| [`stickerdaniel/linkedin-mcp-server`](https://github.com/stickerdaniel/linkedin-mcp-server) | Sessão logada no navegador, sem API oficial | Perfis, empresas, vagas e mensagens; não é de anúncios |

Leitura dos repositórios em 10/12/2026. A busca `linkedin ads mcp` no GitHub devolvia 126 repositórios nessa data, e existem também versões hospedadas por empresas de integração.

O grupo da sessão logada esbarra no [Contrato do Usuário](https://www.linkedin.com/legal/user-agreement), que no §8.2 proíbe *"software, devices, scripts, robots … to scrape or copy the Services, including profiles"*. Quem usa a API oficial carrega estes limites para dentro do agente:

1. **Escopo de pessoa.** `r_ads`, `r_ads_reporting` e `rw_ads` são *"Member Permission (3-legged)"*: o agente age como o membro que autorizou ([Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access), atualizada em 19/10/2026).
2. **Papel na conta.** `rw_ads` vale só onde esse membro tem `ACCOUNT_BILLING_ADMIN`, `ACCOUNT_MANAGER`, `CAMPAIGN_MANAGER` ou `CREATIVE_MANAGER`. No nível Development, edição em até 5 contas; acima disso, o Standard *"must be requested via a support ticket"*.
3. **Token com prazo.** O access token dura 60 dias e o refresh token, 365; o refresh programático é só para parceiros aprovados do Marketing Developer Platform ([Refresh Tokens](https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens), atualizada em 08/10/2025). Para esses parceiros, alguém refaz o login uma vez por ano, quando o refresh token vence. Para quem não é parceiro, o login volta a cada 60 dias, quando vence o access token.
4. **Versão com data de saída.** Toda chamada leva `Linkedin-Version: AAAAMM`; a mais recente é `202611`, e a `202601` *"will be sunset on January 15, 2027"* ([Versioning](https://learn.microsoft.com/en-us/linkedin/marketing/versioning), atualizada em 16/11/2026). Servidor preso a uma versão aposentada deixa de receber resposta.

E o desempenho sai do `adAnalytics`, que exige `r_ads_reporting`. Sem o parâmetro `fields`, *"only impressions and clicks are returned by default"*; uma chamada aceita até 20 métricas, e a resposta *"is limited to 15,000 elements"* ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting), atualizada em 11/11/2026). A cota diária não é pública: *"Standard rate limits are not published in documentation"*, ela zera *"at midnight UTC"*, e o alerta por e-mail chega aos 75% da cota com *"approximately 1–2 hours"* de atraso ([Rate Limits](https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/rate-limits), atualizada em 20/08/2025). Um agente que repete consultas pode bater no limite sem aviso a tempo.

## O que fica fora do que a IA lê?

Lead, qualificação e receita ficam fora do `adAnalytics`, por três motivos que a documentação descreve:

- **O lead mora em outro produto.** `oneClickLeads` no `adAnalytics` é contagem. A resposta do formulário sai do `leadFormResponses`, da Lead Sync API, com o escopo `r_marketing_leadgen_automation`; com `r_ads` ou `rw_ads`, a doc diz que não dá para buscar leads ([Lead Sync](https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync), atualizada em 04/11/2026, conferida em 29/11/2026). Um MCP só com escopo de Ads não lê o formulário.
- **A receita exige CRM ligado.** O finder `attributedRevenueMetrics` funciona com Salesforce, Dynamics 365 ou HubSpot conectados ao Business Manager, ou com um CRM já ligado ao Sales Navigator, e o período precisa estar *"between 30 and 366 days"* ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting)). RD Station não está na lista.
- **MQL e SQL só existem se alguém mandar.** Os tipos `QUALIFIED_LEAD`, `MARKETING_QUALIFIED_LEAD` e `SALES_QUALIFIED_LEAD` (os dois últimos desde a versão `202608`) aparecem no LinkedIn quando o anunciante os envia pela Conversions API ([Conversions API Schema](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema), atualizada em 16/11/2026).

A janela de atribuição é o ponto em que a própria documentação se contradiz. A página [Conversion Tracking](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking) (atualizada em 26/08/2026) diz que `postClickAttributionWindowSize` e `viewThroughAttributionWindowSize` aceitam *"1, 7, or 30"*. O [Conversions API Schema](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema) (atualizado em 16/11/2026) aceita 1, 7, 30 e 90 e, só para tipos como `LEAD` e `SALES_QUALIFIED_LEAD`, também 180 e 365. As duas páginas não dizem se a diferença é entre regra do Insight Tag e regra da Conversions API. Antes de perguntar ao agente sobre ciclo longo, confira na própria regra qual janela está gravada. O efeito de um ciclo de 3 a 9 meses sobre essas janelas está em [atribuição B2B em ciclo longo](https://precisian.io/blog/pt-BR/posts/atribuicao-b2b-ciclo-longo/).

## Como diagnosticar antes de ligar um MCP?

Responda a estas perguntas com o servidor que você pretende usar, oficial ou não:

| Verificação | Onde olhar | Sinal de problema |
|---|---|---|
| Que escopos o servidor pede | Tela de consentimento OAuth e README | `rw_ads` quando a ideia era só ler |
| Que papel tem quem conecta | Campaign Manager, acesso da conta | Gerente de conta autorizando o agente em nome de todos |
| Que `Linkedin-Version` ele envia | Código ou log do servidor | `202601` ou anterior |
| Onde o token fica guardado | README, seção de instalação | Arquivo local sem criptografia, refresh token de um ano |
| Se o servidor raspa o site | README, dependências de navegador | Cookie de sessão, Patchright, Playwright |
| Que métricas ele pede no `fields` | Código da ferramenta de relatório | Só `impressions` e `clicks`, ou custo ausente |
| Se lê lead e receita | Escopos e finders usados | Sem `r_marketing_leadgen_automation`, sem `attributedRevenueMetrics` |

Os riscos de entregar escrita a um agente, inclusive injeção de prompt vinda do próprio dado, estão em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

## Como corrigir?

1. **Separe leitura de escrita.** Para relatório, `r_ads` e `r_ads_reporting` bastam. O `rw_ads` entra num segundo servidor, com aprovação humana por ação. O mesmo raciocínio vale para o [MCP da Meta Ads](https://precisian.io/blog/pt-BR/posts/mcp-da-meta-ads/) e para o [MCP do Google Ads](https://precisian.io/blog/pt-BR/posts/mcp-do-google-ads/).
2. **Conecte com um usuário de serviço de papel mínimo.** O agente herda o papel; um `CAMPAIGN_MANAGER` em dez contas dá ao agente as dez.
3. **Fixe a versão e anote a troca.** Cada versão tem no mínimo 1 ano de suporte, então a migração entra no calendário.
4. **Guarde o relatório fora do LinkedIn.** Os [requisitos de armazenamento](https://learn.microsoft.com/en-us/linkedin/marketing/data-storage-requirements) (atualizados em 02/02/2026) permitem guardar *"Advertising Accounts' Admin and Reporting Data"* por um ano. Perfil de outros membros, só 24 horas.
5. **Mantenha o LinkedIn visível separado.** Os [Marketing API Terms](https://www.linkedin.com/legal/l/marketing-api-terms), §5.1, exigem que a aplicação deixe o cliente *"view Marketing Data separately from data relating to other non-LinkedIn platforms"*. Agente que mistura LinkedIn, Google e Meta numa resposta precisa conseguir mostrar a parte do LinkedIn sozinha.
6. **Não enriqueça CRM com perfil.** A página de [usos restritos](https://learn.microsoft.com/en-us/linkedin/marketing/restricted-use-cases) (atualizada em 29/08/2025) diz que dado de membro não serve para *"advertising, sales, or recruiting use cases (including … to enhance customer data in a CRM …)"*.

Os termos não têm cláusula sobre IA, LLM ou agente: buscamos "artificial", "machine learning", "train" e "generative" nos Marketing API Terms (revisão de 25/07/2025) e nos [API Terms of Use](https://www.linkedin.com/legal/l/api-terms-of-use) (13/12/2022) sem resultado. Valem as regras gerais acima.

## Onde a Precisian entra?

No lake de cada cliente, isolado na infraestrutura da Precisian, LinkedIn, Google Ads, Meta e RD Station chegam por ingestão automatizada e ficam guardados. A pergunta "quantos leads o LinkedIn trouxe" tem três respostas: `oneClickLeads`, resposta de formulário ou oportunidade no CRM. Cada uma vira uma definição versionada na camada semântica, com a janela de atribuição escrita ao lado. O agente do cliente consulta essa definição por MCP ou API, em vez de chamar a Marketing API ao vivo com o token de alguém.

## Quando isso não tem conserto?

**Venda fora da janela.** Se o contrato fecha depois da maior janela configurada na regra de conversão, o LinkedIn não atribui.

**Receita sem os CRMs da lista.** Com RD Station ou outro CRM fora da lista do [`attributedRevenueMetrics`](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) (Salesforce, Dynamics 365, HubSpot ou um CRM já ligado ao Sales Navigator), esse finder não devolve receita. Nesse caso, o caminho documentado para levar a venda do CRM ao LinkedIn é enviar a conversão, com `conversionValue`, pela Conversions API.

**O beta anunciado.** Enquanto o LinkedIn não publicar URL, ferramentas e escopos, não há como auditar o que o servidor faz antes de ligá-lo.

Quando a Precisian não é a resposta: se a única pergunta é sobre a própria campanha (custo por lead no formulário nativo, frequência, criativo que cansou), o Campaign Manager responde direto e um lake não muda a decisão. Ele passa a fazer diferença quando o comercial quer saber qual campanha virou contrato, e esse dado mora no CRM.

## O que este artigo não cobre?

**O MCP para perfil e publicação orgânica**, que usa outros escopos (`w_member_social`, Community Management API). **A Conversions API em detalhe.** **Comparação entre servidores da comunidade**, que não fazemos.

Se você está para entregar o LinkedIn a um agente, comece listando quais escopos ele pede e qual papel tem quem vai autorizar. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.mcp-do-linkedin.texto).
