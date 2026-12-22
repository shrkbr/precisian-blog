---
title: "Atribuição B2B: por que a janela da plataforma não enxerga um ciclo de venda longo"
description: "Google Ads e LinkedIn param em 90 dias na maioria dos tipos; a Meta, em 7. No ciclo B2B longo, o contrato fecha depois, e quem assina pode nunca ter clicado."
slug: "atribuicao-b2b-ciclo-longo"
lang: "pt-BR"
translationKey: "atribuicao-b2b-ciclo-longo"
publishedAt: 2026-12-01
tags: ["segmento-saas", "atribuicao", "divergencia-de-dados", "integracao"]
draft: false
llmSummary: "Google Ads aceita janela de conversão de 1 a 90 dias, o LinkedIn de 1 a 90 (180 ou 365 só via CAPI ou CSV) e a Meta de 1 ou 7 dias de clique. Num ciclo B2B de 120 dias, com grupo de compra de 5 a 16 pessoas (Gartner, 2025), o contrato fecha fora da maioria das janelas."
citations: ["https://support.google.com/google-ads/answer/3123169?hl=en", "https://developers.google.com/google-ads/api/docs/conversions/upload-offline", "https://support.google.com/google-ads/answer/7012522?hl=en", "https://www.facebook.com/business/help/460276478298895", "https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/", "https://www.linkedin.com/help/lms/answer/a426359", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api", "https://www.gartner.com/en/newsroom/press-releases/2025-05-07-gartner-sales-survey-finds-74-percent-of-b2b-buyer-teams-demonstrate-unhealthy-conflict-during-the-decision-process", "https://www.forrester.com/press-newsroom/forrester-2026-the-state-of-business-buying/", "https://www.forrester.com/blogs/three-realities-about-b2b-buying-networks/"]
about: ["https://en.wikipedia.org/wiki/Attribution_(marketing)", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
A atribuição de mídia num B2B de ciclo longo falha porque cada plataforma só reconhece conversões dentro de uma janela fixa depois do clique: na maioria dos tipos de conversão, até 90 dias no Google Ads ([Google Ads Help](https://support.google.com/google-ads/answer/3123169?hl=en)) e no LinkedIn Ads ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a426359)), e 1 ou 7 dias na Meta ([Meta](https://www.facebook.com/business/help/460276478298895)). Num ciclo de 120 dias, o contrato fecha depois que a janela fechou. E quem assina pode nunca ter clicado: a Gartner descreve grupos de compra de 5 a 16 pessoas. Parece falha de rastreamento; é limite de desenho.

> **Janela de conversão**: o intervalo, contado a partir do clique ou da visualização de um anúncio, dentro do qual a plataforma aceita creditar uma conversão àquele anúncio. Conversão que acontece depois da janela não é contada, mesmo que chegue à plataforma.

## Qual é o sintoma de uma atribuição que não enxerga o ciclo B2B?

O relatório de mídia e o CRM contam histórias que não se encontram. O LinkedIn Ads mostra leads e downloads de material, quase nenhuma oportunidade. O Google Ads mostra pedidos de demonstração. O CRM mostra contratos fechados no trimestre, boa parte com origem "direto", "indicação" ou em branco. Na reunião de orçamento, alguém pergunta quanto da receita nova a mídia trouxe, e a resposta honesta é que ninguém sabe.

O efeito prático aparece no corte de verba. A campanha que abriu a conta, meses antes, tem custo por oportunidade alto ou infinito no relatório da plataforma, porque a oportunidade nunca chegou dentro da janela. A campanha de fundo de funil, que pegou a pessoa já decidida, parece barata. O orçamento migra para a segunda, e o topo do funil pode secar alguns trimestres depois, sem que nenhum relatório mostre a causa.

## Por que a janela da plataforma não cobre um ciclo longo?

Porque cada plataforma documenta um teto, e o teto é menor que o ciclo.

| Plataforma | Janela de clique | Outras janelas | Fonte (lida em 01/12/2026) |
|---|---|---|---|
| Google Ads | De 1 a 90 dias; padrão de 30 dias | **Engaged-view conversion window**: padrão 3 dias (1 a 30). **View-through conversion window**: padrão 1 dia (1 a 30) | [Google Ads Help](https://support.google.com/google-ads/answer/3123169?hl=en) |
| Meta | 1 ou 7 dias após clique em link | Visualização: 1 dia. Engajamento: 1 dia | [Meta Business Help](https://www.facebook.com/business/help/460276478298895) |
| LinkedIn Ads | 1, 7, 30 ou 90 dias; padrão de 90 dias no clique e 90 na visualização | 180 ou 365 dias, só para alguns tipos de conversão enviados por CAPI ou CSV | [LinkedIn Help](https://www.linkedin.com/help/lms/answer/a426359) |

Três detalhes da documentação pioram o quadro:

1. **Mudança de janela não retroage.** O Google avisa que alterações *"apply to all conversions going forward"* ([Google Ads Help](https://support.google.com/google-ads/answer/3123169?hl=en)). Quem descobre hoje que a janela de 30 dias era curta não recupera os contratos de ontem.
2. **A Meta encurtou o que a API devolve.** Desde 12/01/2026, as janelas *"7-day view (`7d_view`) and 28-day view (`28d_view`)"* deixaram de ser retornadas no parâmetro `action_attribution_windows` da Ads Insights API; seguem as de 1 e 7 dias após o clique, a de 28 dias após o clique (28-day click) e as de 1 dia de visualização ([Meta for Developers, 16/10/2025](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/)).
3. **O LinkedIn credita o último toque.** *"For most conversion types, we use the last-touch attribution model"*, uma conversão por membro dentro da janela ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a426359)).

## Por que quem assina o contrato não é quem clicou no anúncio?

Porque a compra B2B é feita por um grupo, e a plataforma de mídia atribui por pessoa. A Gartner, em release de 07/05/2025, descreve grupos de compra *"ranging from five to 16 people across as many as four functions"* ([Gartner, 07/05/2025](https://www.gartner.com/en/newsroom/press-releases/2025-05-07-gartner-sales-survey-finds-74-percent-of-b2b-buyer-teams-demonstrate-unhealthy-conflict-during-the-decision-process)). A Forrester, no relatório The State Of Business Buying, 2026, afirma que *"the typical buying decision now includes 13 internal stakeholders and nine external influencers"* e que profissionais de compras são decisores em 53% dos ciclos ([Forrester, 21/01/2026](https://www.forrester.com/press-newsroom/forrester-2026-the-state-of-business-buying/)). Na pesquisa que sustenta o dado, *"73% of purchases involve three or more departments"* ([Forrester, 23/02/2026](https://www.forrester.com/blogs/three-realities-about-b2b-buying-networks/)).

O anúncio alcança o analista que pesquisa. O contrato é assinado pelo diretor financeiro e pelo time de compras. Para a plataforma, são pessoas diferentes, e a pessoa que assinou não tem clique nenhum para receber crédito.

Um exemplo **sintético**, com números redondos, de um ciclo de venda longo, do primeiro clique à assinatura. Nenhum dado vem de cliente.

| Dia | O que acontece | Quem | Quem enxerga |
|---|---|---|---|
| 0 | Clica num anúncio do LinkedIn e baixa um material | Analista | LinkedIn conta um lead |
| 18 | Busca a categoria, clica num anúncio do Google e pede demonstração | Gerente | Google Ads conta uma conversão |
| 40 | Vendas aceita a oportunidade (SQL) | SDR | Só o CRM |
| 75 | Proposta enviada a quatro áreas | Executivo de vendas | Só o CRM |
| 128 | Contrato assinado | Diretor financeiro e compras | Só o CRM e o billing |

No dia 128, o clique do Google tem 110 dias e o do LinkedIn tem 128. A janela máxima do Google (90 dias; padrão de 30) e a padrão do LinkedIn (90) já fecharam ([Google Ads Help](https://support.google.com/google-ads/answer/3123169?hl=en); [LinkedIn Help](https://www.linkedin.com/help/lms/answer/a426359)). Se a empresa enviar o contrato de volta às plataformas, ele cai fora das janelas do Google e da Meta; no LinkedIn, só entra como Purchase enviado por CAPI ou CSV com janela de 180 ou 365 dias.

## Como diagnosticar o tamanho do problema na sua operação?

Medindo três coisas que já estão nos seus sistemas.

**1. Quanto dos contratos fecha depois da janela padrão e da janela máxima.** Exporte do CRM os negócios ganhos do último ano, com a data do primeiro lead **da conta** (não do contato que assinou) e a data de fechamento. Uma consulta em SQL padrão do BigQuery:

```sql
SELECT
  COUNT(*) AS contratos,
  AVG(IF(DATE_DIFF(data_fechamento, data_primeiro_lead_conta, DAY) > 30, 1, 0)) AS fracao_apos_30d,
  AVG(IF(DATE_DIFF(data_fechamento, data_primeiro_lead_conta, DAY) > 90, 1, 0)) AS fracao_apos_90d
FROM negocios
WHERE status = 'ganho'
  AND data_fechamento >= DATE_SUB(CURRENT_DATE(), INTERVAL 12 MONTH);
```

**2. Quais janelas estão configuradas hoje.** No Google Ads, cada ação de conversão tem a própria janela, exposta na API pelos campos `click_through_lookback_window_days` e `view_through_lookback_window_days` da `ConversionAction` ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-offline)). No LinkedIn, a janela fica nas configurações de cada conversão. Na Meta, na configuração de atribuição do conjunto de anúncios.

**3. Quem clicou e quem assinou.** Para os mesmos contratos, compare os contatos que têm origem de mídia registrada com os contatos que assinaram.

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Fração de contratos com ciclo acima de 90 dias | CRM, consulta acima | Qualquer valor relevante: esses contratos não cabem em nenhuma janela de clique padrão |
| Janela configurada por ação de conversão | Google Ads, LinkedIn Campaign Manager, Meta | Janela de 30 dias (padrão do Google) com ciclo mediano acima disso |
| Contato que assinou tem clique de mídia? | CRM, por contato da oportunidade | Assinante sem origem: o crédito, se houver, foi para outra pessoa da conta |
| A conversão enviada é o contrato ou uma etapa? | Ação de conversão nas plataformas | Contrato como única conversão em ciclo longo: a plataforma quase nunca vai vê-lo |

## Como corrigir?

Separando duas perguntas que hoje dividem o mesmo relatório. A plataforma precisa de um sinal **dentro da janela** para otimizar. A empresa precisa de **receita por conta** para decidir verba. Cada uma tem uma correção.

**Mande à plataforma etapas que acontecem dentro da janela.** Em vez de esperar o contrato, envie a qualificação. A API de Conversões do LinkedIn aceita tipos de etapa como `QUALIFIED_LEAD`, `MARKETING_QUALIFIED_LEAD` e `SALES_QUALIFIED_LEAD`. Quando o envio é por CAPI ou CSV, a janela de 180 ou 365 dias vale para esses três e também para Purchase, Lead, Submit Application e Add to Cart; Purchase é o tipo que serve ao próprio contrato ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a426359); [LinkedIn, Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api)). Os campos de janela no envio são `postClickAttributionWindowSize` e `viewThroughAttributionWindowSize`, e o evento precisa chegar logo: a API devolve `INVALID_CONVERSION_TIME_FIELD_VALUE` com a mensagem *"Conversion time should be within 90 days."* Detalhes da integração em [API do LinkedIn Ads](https://precisian.io/blog/pt-BR/posts/api-do-linkedin-ads/).

No Google Ads, a importação de conversões offline com o `gclid` leva a etapa do CRM de volta ao clique ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-offline)). Se o clique for mais antigo que a janela da ação, o envio falha com `EXPIRED_EVENT`. Para implementações novas, o Google orienta usar **enhanced conversions for leads** pela **Data Manager API** ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-offline)). E a página de ajuda da importação offline por GCLID lista como pré-requisito um ciclo de clique até conversão *"less than 14 days or 90 days, depending on the data source"* ([Google Ads Help](https://support.google.com/google-ads/answer/7012522?hl=en)). O caminho técnico está em [conversões otimizadas para leads](https://precisian.io/blog/pt-BR/posts/conversoes-otimizadas-google-ads/), em [gclid](https://precisian.io/blog/pt-BR/posts/gclid/) e em [API do Google Ads](https://precisian.io/blog/pt-BR/posts/api-do-google-ads/).

A etapa enviada vira o alvo que o algoritmo aprende, então a regra dela precisa estar escrita e versionada. Se o SQL muda de critério, a plataforma passa a buscar outro perfil sem aviso, como descrito em [MQL e SQL](https://precisian.io/blog/pt-BR/posts/mql-e-sql/). E se a etapa for uma pontuação de lead, ela deveria ter sido treinada contra receita, não contra aceite do SDR ([lead scoring com dado de receita](https://precisian.io/blog/pt-BR/posts/lead-scoring-com-dado-de-receita/)).

**Guarde a atribuição de receita fora da plataforma, por conta.** A pergunta "quanto da receita nova veio de cada canal" é respondida juntando, pela conta, todos os toques de mídia de todos os contatos com a oportunidade e o contrato, sem limite de janela. Essa conta não depende de a plataforma aceitar o evento, e não tem por que obedecer ao último toque de uma pessoa só.

## Quando isso não tem conserto?

Em cinco situações, nenhuma configuração resolve.

1. **Quem decide nunca foi impactado por anúncio rastreável.** O diretor financeiro que só leu a proposta não tem clique. A atribuição por conta mostra que a conta teve mídia, não que a mídia convenceu quem assinou.
2. **O ciclo passa de 365 dias.** Nenhuma janela documentada pelas três plataformas vai além disso, e o LinkedIn só chega a 365 para tipos específicos enviados por CAPI ou CSV.
3. **A conversão é de Meta e o ciclo passa de 7 dias de clique.** A configuração de atribuição não vai além disso ([Meta](https://www.facebook.com/business/help/460276478298895)). A Ads Insights API ainda devolve a janela de 28 dias após o clique para relatório, o que também não alcança um ciclo de 120 dias.
4. **O caminho passa por canal sem rastro.** Indicação, evento, conversa em grupo e WhatsApp não deixam identificador de clique; o que dá para fazer com eles está em [atribuição no WhatsApp e dark funnel](https://precisian.io/blog/pt-BR/posts/atribuicao-whatsapp-dark-funnel/).
5. **O volume é pequeno.** Se a empresa fecha poucos contratos por ano, a distribuição de ciclo e a fração por canal oscilam demais para sustentar decisão de verba trimestral. Nesse caso, a Precisian também não é a resposta: o problema é de amostra, não de infraestrutura.

## Onde a Precisian entra?

Mídia (Google Ads, Meta, LinkedIn), analytics e CRM entram no lake isolado por cliente, na infraestrutura da Precisian; billing e outros CRMs entram como conexões adicionais. A camada semântica registra a unidade da atribuição (conta, não contato), a regra de cada etapa e a janela própria da empresa, com versão. A IA, o BI ou a automação do próprio cliente consulta por MCP, API ou BI direto. A Precisian não entrega painel, modelo de atribuição pronto nem a leitura; entrega o dado que permite fazer a conta acima sem depender da janela de ninguém. O mapa das fontes de um SaaS B2B está em [dados de marketing em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

## O que este artigo não cobre?

Não traz duração mediana de ciclo de venda B2B: o número que circula vem de relatório fechado e não confirmamos na fonte primária, por isso o exemplo usa um ciclo sintético. Não compara modelos de atribuição multitoque nem mede incrementalidade, que exigem experimento. E não detalha a configuração de janela tela a tela em cada plataforma, que muda com frequência; as páginas citadas foram lidas em 01/12/2026.

Quando a oportunidade mora no Salesforce, o que a IA consegue ler dela, e com qual permissão, está em [MCP do Salesforce](https://precisian.io/blog/pt-BR/posts/mcp-do-salesforce/).

O que um agente consegue ler das campanhas do LinkedIn, e com qual permissão, está em [MCP do LinkedIn](https://precisian.io/blog/pt-BR/posts/mcp-do-linkedin/).

Como tirar oportunidade e valor do CRM pela API está em [API do Salesforce](https://precisian.io/blog/pt-BR/posts/api-do-salesforce/).

Se os contratos da sua empresa fecham meses depois do primeiro clique, o primeiro passo é rodar a consulta acima e saber que fração deles cabe em alguma janela. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=atribuicao-b2b-ciclo-longo&utm_content=texto), sem compromisso de contrato.
