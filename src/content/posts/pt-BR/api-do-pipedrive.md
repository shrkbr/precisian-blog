---
title: "API do Pipedrive: o que ela devolve de negócio ganho e funil"
description: "A API do Pipedrive devolve o negócio ganho com value, status e won_time. É o valor que o vendedor declarou, não a receita faturada."
slug: "api-do-pipedrive"
lang: "pt-BR"
translationKey: "pipedrive-api"
publishedAt: 2026-12-22
tags: ["integracao", "divergencia-de-dados", "pipeline", "atribuicao", "mcp", "governanca"]
draft: false
llmSummary: "Segundo a documentação do Pipedrive lida em 17/12/2026, GET /api/v2/deals devolve value, status e won_time de cada negócio, e os endpoints v1 de deals estão fora de suporte desde 01/08/2026. O Pipedrive define ganho como venda feita ou meta de marketing atingida, sem campo de pagamento."
citations: ["https://developers.pipedrive.com/docs/api/v1/Deals", "https://pipedrive.readme.io/docs/pipedrive-api-v2", "https://pipedrive.readme.io/docs/pipedrive-api-v2-migration-guide", "https://developers.pipedrive.com/changelog/post/deprecation-of-selected-api-v1-endpoints", "https://developers.pipedrive.com/changelog/post/deprecated-apiv1-endpoints-become-out-of-support", "https://pipedrive.readme.io/docs/core-api-concepts-authentication", "https://pipedrive.readme.io/docs/marketplace-scopes-and-permissions-explanations", "https://pipedrive.readme.io/docs/core-api-concepts-rate-limiting", "https://pipedrive.readme.io/docs/guide-for-optimizing-api-usage", "https://pipedrive.readme.io/docs/guide-for-webhooks-v2", "https://developers.pipedrive.com/docs/api/v1/Stages", "https://developers.pipedrive.com/docs/api/v1/DealProducts", "https://support.pipedrive.com/en/article/how-can-i-edit-the-deal-won-time", "https://www.pipedrive.com/en/newsroom/pipedrive-launches-native-mcp-server-bringing-crm-workflows-directly-into-ai-assistants", "https://support.pipedrive.com/en/article/mcp-tools", "https://support.pipedrive.com/en/article/mcp-claude"]
about: ["https://en.wikipedia.org/wiki/Pipedrive", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A API do Pipedrive devolve cada negócio pelo endpoint `GET /api/v2/deals`, com `value`, `currency`, `status` (`open`, `won`, `lost` ou `deleted`), `won_time`, `stage_id` e `pipeline_id` ([referência de Deals](https://developers.pipedrive.com/docs/api/v1/Deals), lida em 17/12/2026). O negócio ganho é o que o vendedor marcou como ganho: o próprio Pipedrive define *won* como venda feita "or the intended marketing goal was met". Em 30/06/2026 o Pipedrive anunciou também um servidor MCP oficial, disponível em todos os planos.

> **API do Pipedrive**: API REST do CRM Pipedrive, servida no domínio de cada empresa (`https://companydomain.pipedrive.com/api/v2/...`), autenticada por token de API ou por OAuth 2.0. A versão 2 cobre negócios, funis, etapas, produtos, pessoas e organizações; parte da versão 1 segue no ar para o que ainda não migrou ([API v2](https://pipedrive.readme.io/docs/pipedrive-api-v2)).

## Qual é o sintoma?

Na reunião de fechamento do trimestre, o diretor comercial mostra o total ganho no Pipedrive, e o controller mostra o faturado no ERP, que é menor. O marketing pergunta quais campanhas trouxeram aqueles negócios e ninguém sabe onde fica a ligação. Quem abre a API para tirar a dúvida descobre que a planilha antiga, montada sobre `GET /v1/deals`, devolve o mesmo negócio num formato diferente do da integração nova.

Cada atrito tem endereço: o que o campo `value` mede, a troca da v1 pela v2 e a distância entre a etapa do funil de vendas e a do marketing.

## O que o endpoint de negócios devolve?

O recurso é descrito assim: "Deals represent ongoing, lost or won sales... Each deal has a monetary value and must be placed in a stage." Para receita e funil, estes são os campos a olhar, com a definição da [referência de Deals](https://developers.pipedrive.com/docs/api/v1/Deals):

| Campo | O que o Pipedrive diz | O que isso significa |
|---|---|---|
| `value` | "The value of the deal" | Valor declarado no negócio, não valor cobrado |
| `currency` | "The currency associated with the deal" | Moeda do negócio, que pode variar entre negócios |
| `status` | `open`, `won`, `lost`, `deleted` | Sem filtro, vêm todos os não apagados |
| `won_time` | "The date and time of changing the deal status as won" | Hora em que o status mudou, não hora do pagamento |
| `close_time` | Só pode ser definido se o status for `won` ou `lost` | Vale para ganho e para perdido |
| `expected_close_date` | "The expected close date of the deal" | Previsão do vendedor |
| `probability` | "The success probability percentage of the deal" | Percentual inteiro |
| `stage_id`, `pipeline_id` | ID da etapa e do funil | Funil de vendas, não de marketing |

A listagem aceita até 500 negócios por página (padrão 100) e filtra por `status`, `pipeline_id`, `stage_id`, `owner_id`, `updated_since` e `updated_until`, entre outros. O `updated_since` filtra por `update_time`, não pela data de ganho. Negócio arquivado não aparece: a referência diz que o endpoint "Returns data about all not archived deals", e os arquivados têm rota própria, `GET /api/v2/deals/archived`.

Para os itens de cada negócio, `GET /api/v2/deals/{id}/products` devolve `item_price`, `quantity`, `discount`, `tax` e `billing_frequency` ([Deal Products](https://developers.pipedrive.com/docs/api/v1/DealProducts)). As etapas saem de `GET /api/v2/stages`, com `deal_probability` e `days_to_rotten`, o número de dias sem atualização até o negócio ficar "podre" ([Stages](https://developers.pipedrive.com/docs/api/v1/Stages)).

## O que mudou da v1 para a v2?

A v2 está estável desde 13/03/2025. A doc geral da v2 promete carência de pelo menos um ano para a v1 ([API v2](https://pipedrive.readme.io/docs/pipedrive-api-v2)); para negócios, funis e etapas, o changelog deu menos que isso, como mostra a tabela:

| Data | O que aconteceu | Fonte |
|---|---|---|
| 14/04/2025 | Anúncio da descontinuação de endpoints selecionados da v1, inclusive `GET /v1/deals`, `/v1/pipelines` e `/v1/stages` | [changelog](https://developers.pipedrive.com/changelog/post/deprecation-of-selected-api-v1-endpoints) |
| 31/12/2025 | Fim do acesso garantido: depois disso, "availability and functionality will no longer be guaranteed" | mesma página |
| 01/08/2026 | Endpoints descontinuados ficam fora de suporte: "may remain functional", mas "may be changed or removed without further notice" | [changelog](https://developers.pipedrive.com/changelog/post/deprecated-apiv1-endpoints-become-out-of-support) |

O formato também mudou, e por isso duas integrações leem o mesmo negócio de dois jeitos. Segundo o [guia de migração](https://pipedrive.readme.io/docs/pipedrive-api-v2-migration-guide), na v2 as datas seguem RFC 3339, a paginação troca `start` por `cursor`, os campos customizados descem para o objeto `custom_fields` (o monetário vira `{ "value": 2300, "currency": "EUR" }`), `user_id` passa a se chamar `owner_id` e `person_name`, `org_name` e `owner_name` saem da resposta. O `weighted_value` foi removido: o guia diz que ele "can be derived as `value * probability/100`".

Nem tudo migrou. O resumo de valor por status (`/api/v1/deals/summary`), a linha do tempo (`/api/v1/deals/timeline`) e o histórico de um negócio (`/api/v1/deals/{id}/flow` e `/changelog`) continuam na v1, segundo a referência.

## Como se obtém acesso à API do Pipedrive?

Por dois caminhos. Integração própria usa o token de API, enviado no cabeçalho `x-api-token`; app distribuído usa OAuth 2.0 ([autenticação](https://pipedrive.readme.io/docs/core-api-concepts-authentication)). O token "is tied to a specific user and company, giving access to all user's data", e a doc avisa: "You can only have one active API token at any time". Trocar o token derruba todas as integrações que usavam o anterior.

Para quem extrai dado, isso significa que o token dá acesso aos dados do usuário dono dele. Uma extração feita com o token de um vendedor pode não trazer os mesmos negócios que a feita com o token de um administrador, conforme a visibilidade configurada.

No OAuth, o escopo de leitura de negócios é `deals:read`, que cobre "most of the data about deals and related entities", inclusive funis, etapas e estatísticas, mas "does not include access to activities" além da última e da próxima ([escopos](https://pipedrive.readme.io/docs/marketplace-scopes-and-permissions-explanations)). O `deals:full` cria, edita e apaga.

## Quais são os limites de chamada?

Desde 31/05/2025 (rollout completo; contas novas desde 02/12/2024), o limite é um orçamento diário de tokens por empresa: 30.000 tokens × multiplicador do plano × número de assentos (*seats*), compartilhado por todas as integrações ([rate limiting](https://pipedrive.readme.io/docs/core-api-concepts-rate-limiting), lida em 17/12/2026). Os multiplicadores são Lite 1, Growth 2, Premium 5 e Ultimate 7. O orçamento zera à meia-noite no fuso do servidor, e quem estoura recebe `429` até lá.

Num exemplo sintético, com números redondos: uma conta Growth com 10 usuários tem 30.000 × 2 × 10 = 600.000 tokens por dia. A referência mostra custo 10 ao lado de `GET /api/v2/deals`; ler 20.000 negócios em páginas de 500 são 40 páginas, ou 400 tokens. O custo pesa quando a mesma leitura se repete a cada pergunta de um agente, porque o orçamento é um só para o CRM inteiro.

Além do orçamento diário há o limite de rajada, numa janela de 2 segundos por token ([rate limiting](https://pipedrive.readme.io/docs/core-api-concepts-rate-limiting)): com token de API, 20 (Lite), 40 (Growth), 100 (Premium) e 120 (Ultimate) requisições; com OAuth, 80, 160, 400 e 480. A busca tem teto de 10 requisições a cada 2 segundos em todos os planos, e `GET /api/v2/deals/search` com filtro de `status` devolve no máximo 2.000 negócios. Os cabeçalhos `x-ratelimit-remaining` e `x-daily-requests-left` mostram quanto resta.

## Existe MCP do Pipedrive?

Sim. O Pipedrive anunciou em 30/06/2026 um servidor MCP nativo, "available to customers on all Pipedrive plans", com OAuth e "full audit trail" ([newsroom do Pipedrive](https://www.pipedrive.com/en/newsroom/pipedrive-launches-native-mcp-server-bringing-crm-workflows-directly-into-ai-assistants), lido em 17/12/2026). O endereço é `https://mcp.pipedrive.ai/mcp`, e "permissions are inherited from your existing Pipedrive role and visibility settings" ([artigo de suporte do Claude](https://support.pipedrive.com/en/article/mcp-claude), atualizado em 03/11/2026). Esse artigo, lido em 17/12/2026, não traz rótulo de beta ou preview.

A [lista de ferramentas](https://support.pipedrive.com/en/article/mcp-tools) traz `getDeals`, `getDeal`, `searchDeals`, `getStages` e `getAccountContext` para leitura, e `addDeal` e `updateDeal` para escrita. Na lista que lemos não há ferramenta de resumo de valor ganho: a pergunta "quanto ganhamos no trimestre" tende a virar paginação e soma feitas pelo modelo, sobre o mesmo `value` declarado.

## Por que negócio ganho não é receita?

Porque nenhum campo do negócio registra nota, cobrança ou recebimento. Essa conclusão é nossa leitura da referência, e ela se apoia em três fatos da documentação:

1. **Ganho é uma marcação.** "A deal is marked as WON when it's closed and a sale was made, or the intended marketing goal was met" ([suporte do Pipedrive](https://support.pipedrive.com/en/article/how-can-i-edit-the-deal-won-time)). Meta de marketing atingida também conta como ganho.
2. **A data é editável.** Usuários com permissão de administrador de negócios mudam o *won time* na tela, e o artigo trata do caso de quem marcou como ganho antes da hora.
3. **O valor é declarado.** `value` é "the value of the deal". Se o desconto foi dado fora do Pipedrive e ninguém atualizou o negócio nem os produtos dele, `value` continua com o valor anterior.

Num exemplo sintético, com números redondos: quatro negócios ganhos em novembro somam R$ 100.000 em `value`. O negócio A, de R$ 30.000, só começa a faturar em janeiro. O B, de R$ 20.000, fechou com 10% de desconto que ninguém atualizou e faturou R$ 18.000 em novembro. C e D, somando R$ 50.000, faturaram em novembro. O CRM mostra R$ 100.000 ganhos em novembro; o faturamento de novembro desses negócios é R$ 68.000.

O funil tem o mesmo descompasso. `stage_id` aponta para uma etapa do funil de vendas; a etapa de marketing (lead, MQL) é definida em outra ferramenta, com outra regra. A passagem de um lado para o outro precisa de regra escrita, como em [MQL e SQL](https://precisian.io/blog/pt-BR/posts/mql-e-sql/); e a pontuação que aprende com venda faturada, em vez de negócio marcado, aparece em [lead scoring com dado de receita](https://precisian.io/blog/pt-BR/posts/lead-scoring-com-dado-de-receita/).

## Como conferir a extração na sua operação?

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Versão da API | URL das chamadas (`/v1/deals` ou `/api/v2/deals`) | v1 de negócios sem suporte desde 01/08/2026 |
| Dono do token | Usuário que gerou o `x-api-token` | Token de vendedor: a extração pode ver só o que ele vê |
| Filtro de data | Uso de `updated_since` como "data de ganho" | Negócio ganho em outubro e editado em novembro cai em novembro |
| Arquivados | Total de `GET /api/v2/deals` contra o total na tela | Arquivados saem da listagem comum |
| Moeda | Distribuição de `currency` entre negócios ganhos | Soma de `value` em moedas diferentes |
| Pipeline ponderado | Código que lia `weighted_value` | Campo removido na v2 |
| Orçamento | `x-daily-requests-left` ao longo do dia | Carga que para em `429` antes de terminar |

## Como corrigir?

**Migrar para a v2 toda leitura que já tem rota v2** (negócios, funis, etapas e produtos), e isolar as chamadas que só existem na v1 (`/summary`, `/timeline`, `/flow`, `/changelog`). Misturar v1 e v2 no mesmo relatório produz o mesmo negócio com `user_id` num lado e `owner_id` no outro, e campo customizado em lugares diferentes.

**Gravar a mudança de status quando ela acontece.** Os webhooks v2 disparam em `create`, `change` e `delete` de `deal` e trazem o bloco `previous` com os campos que mudaram ([webhooks v2](https://pipedrive.readme.io/docs/guide-for-webhooks-v2)). Quem guarda cada disparo tem o histórico de `status`, `value` e `won_time` mesmo que alguém edite depois. Atenção ao limite: sem entrega com sucesso por 3 dias seguidos, o Pipedrive apaga o webhook.

**Usar um usuário técnico para a extração**, com visibilidade de todos os negócios, e não o token de quem montou a integração.

**Escrever a definição de receita.** O comercial soma `value` por `won_time`; o financeiro soma nota emitida; a tesouraria soma o que entrou. A chave entre o negócio e a nota fiscal (ID do negócio gravado no ERP, ou o contrário) precisa existir antes da primeira junção. Quando a venda leva meses, o lead nasce num trimestre e a nota sai em outro; [atribuição B2B com ciclo longo](https://precisian.io/blog/pt-BR/posts/atribuicao-b2b-ciclo-longo/) trata dessa distância.

## Quando isso não tem conserto?

**Histórico que não foi gravado.** Se o `won_time` foi editado e nenhum webhook guardou o valor anterior, o que a referência traz para o histórico do negócio são os endpoints `/flow` e `/changelog`, que seguem na v1, e não lemos neles a garantia de que toda edição de data apareça.

**Negócio apagado há mais de 30 dias.** O [guia de migração](https://pipedrive.readme.io/docs/pipedrive-api-v2-migration-guide) diz que o negócio com `is_deleted = true` é "fully deleted after 30 days of last activity". Depois disso, o filtro `status=deleted` não o devolve.

**Valor que nunca foi atualizado.** Se o desconto ou o cancelamento só existem no ERP, o Pipedrive não tem o valor real para devolver. O número certo está fora do CRM.

**Quando o CRM já é o livro-caixa.** Se a empresa vende só pelo Pipedrive, fatura o mesmo valor que fecha e não cruza o funil com mídia nem com ERP, a API e um relatório do próprio CRM resolvem.

## Onde a Precisian entra?

O Pipedrive não está entre os conectores nativos da Precisian: entra no lake como conexão adicional, ao lado do RD Station, do Google Ads e da Meta, que são nativos. Tudo cai num data lake isolado por cliente, na infraestrutura da Precisian. As definições de negócio ganho, faturado e recebido, e a chave entre negócio e nota, são registradas na camada semântica, com versão. A IA, o BI ou a automação do próprio cliente lê essas definições por MCP, API ou BI direto.

## O que este artigo não cobre?

Ficam de fora a escrita pela API (criar e editar negócios), os leads, as atividades e os e-mails do Pipedrive. O mesmo recorte para outro CRM está em [API do HubSpot](https://precisian.io/blog/pt-BR/posts/api-do-hubspot/), e o lado do lead que nasce no marketing está em [API do RD Station](https://precisian.io/blog/pt-BR/posts/api-do-rd-station/).

Separe, no último trimestre fechado, quantos negócios ganhos têm nota emitida no mesmo mês e quanto o `value` deles difere do valor faturado. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-do-pipedrive&utm_content=texto), sem compromisso de contrato.
