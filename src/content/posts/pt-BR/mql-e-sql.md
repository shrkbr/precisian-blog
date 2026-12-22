---
title: "MQL e SQL: por que a definição muda entre marketing e vendas e quebra o pipeline"
description: "MQL e SQL são regras internas, não fatos. Quando o critério muda sem registro de versão, o funil de janeiro deixa de ser comparável com o de junho."
slug: "mql-e-sql"
lang: "pt-BR"
translationKey: "mql-e-sql"
publishedAt: 2026-12-01
tags: ["segmento-saas", "contrato-de-dados", "governanca", "divergencia-de-dados"]
draft: false
llmSummary: "MQL e SQL são etapas do funil B2B definidas por regra interna. A Forrester revisou o próprio modelo de funil em 2017 e em 2021 e mostrou que contar leads em vez de oportunidades faz uma conversão de 25% parecer de 8%. Regra de MQL sem versão quebra o histórico do pipeline."
citations: ["https://www.forrester.com/blogs/why-we-have-a-new-waterfall-for-2021-and-why-you-should-care/", "https://www.forrester.com/press-newsroom/forrester-debuts-next-generation-b2b-revenue-waterfall-to-help-firms-accelerate-revenue-growth/", "https://www.rdstation.com/blog/marketing/o-que-e-lead-scoring/", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api", "https://www.iconiq.com/growth/reports/state-of-go-to-market-2026"]
about: ["https://en.wikipedia.org/wiki/Lead_generation", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: regua
---
MQL (lead qualificado pelo marketing) e SQL (lead qualificado por vendas) são duas etapas do funil B2B definidas por regra interna: o MQL é o lead que passou num critério do marketing, como pontuação ou perfil, e o SQL é o que vendas aceitou trabalhar como possível negócio. Por serem regras, mudam. Quando o critério muda e ninguém registra a versão, o funil de janeiro e o de junho medem coisas diferentes com o mesmo nome. O modelo de funil da SiriusDecisions, hoje mantido pela Forrester, foi revisto em 2017 e em 2021 ([Forrester, 27/04/2021](https://www.forrester.com/blogs/why-we-have-a-new-waterfall-for-2021-and-why-you-should-care/)).

> **MQL e SQL**: classificações de um lead ou de uma conta em etapas do funil, aplicadas por uma regra escrita (pontuação, perfil, ação, aceite de vendas). São resultado de uma definição, não um fato observado. Comparar períodos só faz sentido com a mesma versão da regra.

## Qual é a diferença entre MQL e SQL?

O MQL é decisão do marketing; o SQL é decisão de vendas. Os dois existem para organizar a passagem de bastão: o marketing diz "este vale a ligação", o SDR ou o executivo diz "este vale o meu tempo". Não encontramos uma definição oficial pública de MQL. O modelo de funil mais citado no B2B, o da SiriusDecisions, hoje mantido pela Forrester com outro nome ([Forrester, 04/05/2021](https://www.forrester.com/press-newsroom/forrester-debuts-next-generation-b2b-revenue-waterfall-to-help-firms-accelerate-revenue-growth/)), tem as definições detalhadas em relatórios restritos a clientes.

| Etapa | Quem decide | Critério típico | Onde fica registrada | O que muda o volume |
|---|---|---|---|---|
| Lead | Ninguém, é captura | Preencheu formulário, baixou material | Ferramenta de automação, CRM | Verba de mídia, oferta de conteúdo |
| MQL | Marketing | Pontuação ou perfil acima de um limiar | Ferramenta de automação, CRM | O limiar e os pesos da pontuação |
| SQL | Vendas | Aceite do SDR ou do executivo após contato | CRM | Capacidade do time, meta do trimestre |
| Oportunidade | Vendas | Negócio aberto com valor e etapa | CRM | Critério de abertura de negócio |
| Cliente | Financeiro | Contrato assinado e faturado | CRM e billing | Data de assinatura ou de primeiro pagamento |

Cada linha tem um dono diferente e um sistema diferente. A quinta é a única que vira receita, e só se confirma no billing, onde as quatro primeiras não estão. Como ligar as cinco à receita do SaaS é o assunto do guia de [dados de marketing em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

## Por que a definição de MQL muda?

Porque ela é um botão que alguém pode girar, e há motivo legítimo para girá-lo todo trimestre. O SDR reclama que recebe lead frio, e o limiar sobe. A meta de MQL do trimestre aperta, e o limiar desce. Entra uma campanha nova com formulário mais curto, e o peso do formulário muda.

Ferramentas de automação tornam isso trivial. O RD Marketing (antigo RD Station Marketing) atribui *"duas notas diferentes para um Lead: Perfil do Lead; Interesse"*, com o perfil em faixas de A a D e o interesse descrito como *"uma nota que não tem limites: o Lead ganha pontos em cada ação única"* ([RD Station, blog oficial, atualizado em 05/11/2026](https://www.rdstation.com/blog/marketing/o-que-e-lead-scoring/)). Os pesos e as faixas são configuráveis, e mudar um deles muda quem vira MQL a partir daquele dia. Como a pontuação pode ser treinada para prever receita em vez de prever aceite do SDR está em [lead scoring com dado de receita](https://precisian.io/blog/pt-BR/posts/lead-scoring-com-dado-de-receita/).

O que quebra o funil é a mudança sem registro.

## O que acontece com o histórico do funil quando o MQL muda?

Ele deixa de ser comparável, e o relatório não avisa. Um exemplo **sintético**, com números redondos, de um SaaS B2B que baixou o limiar de pontuação do MQL em abril. Nenhum número vem de cliente.

| Mês | Limiar de MQL | MQLs | SQLs | MQL → SQL |
|---|---|---|---|---|
| Janeiro | 60 pontos | 400 | 100 | 25% |
| Fevereiro | 60 pontos | 420 | 105 | 25% |
| Março | 60 pontos | 410 | 102 | 25% |
| Abril | 40 pontos | 650 | 104 | 16% |
| Maio | 40 pontos | 680 | 106 | 16% |
| Junho | 40 pontos | 660 | 103 | 16% |

Em junho, a reunião de pipeline ouve duas histórias. O marketing diz que gerou 60% mais MQL. Vendas diz que a qualidade do lead caiu, porque a conversão para SQL despencou de 25% para 16%. Os dois leem o mesmo relatório, e nenhum dos dois está descrevendo o que aconteceu: o volume de SQL ficou parado em torno de 100 por mês. A única coisa que mudou foi a régua.

Sem a data da mudança registrada junto da métrica, a série parece uma tendência. Uma IA que receba essa tabela e a pergunta "o que piorou no funil?" tende a responder que a qualidade do lead caiu em abril, porque é o que os números dizem quando a régua é invisível. É um caso de [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/): resposta coerente sobre uma definição que ninguém declarou.

## Por que contar leads distorce a conversão do funil?

Porque um negócio B2B tem várias pessoas, e cada uma pode virar lead. A Forrester descreve o caso num texto de 2021: com 12 leads para uma venda, a conversão parece de cerca de 8%, mas, contando oportunidades em vez de pessoas, *"the conversion rate on what marketing produced should really be 25%"*. No mesmo texto, afirma que *"buying groups may average five to seven individuals"* e que pelo menos dois deles viram lead ([Forrester, 27/04/2021](https://www.forrester.com/blogs/why-we-have-a-new-waterfall-for-2021-and-why-you-should-care/)).

Por isso o modelo foi trocado. Até 2017, os funis da SiriusDecisions, hoje mantidos pela Forrester, *"were organized to track leads at the top and opportunities at the bottom"*. Em 2021, o B2B Revenue Waterfall, *"formerly known as the SiriusDecisions Demand Unit Waterfall"*, passou a incluir renovação, cross-sell e upsell, com a orientação de *"not push leads through a funnel or pipeline"* ([Forrester, 04/05/2021](https://www.forrester.com/press-newsroom/forrester-debuts-next-generation-b2b-revenue-waterfall-to-help-firms-accelerate-revenue-growth/)). O mesmo release cita pesquisa da Forrester segundo a qual *"fewer than half of organizations are tracking customer retention opportunities in their Waterfall models"*.

Para quem mede MQL por pessoa, isso cria uma segunda fonte de quebra, independente do limiar: a mesma conta gera três MQLs num mês e um no outro, e a conversão oscila sem que nada tenha mudado no negócio.

## Como transformar MQL e SQL em contrato de métrica?

Escrevendo a regra como se escreve um contrato de dados: com campos fixos, dono e versão. O modelo geral está em [contrato de dados](https://precisian.io/blog/pt-BR/posts/contrato-de-dados/) e o formato de verbete em [dicionário de dados de marketing](https://precisian.io/blog/pt-BR/posts/dicionario-de-dados-de-marketing/). Para MQL e SQL, o mínimo é:

| Campo do contrato | Exemplo para MQL |
|---|---|
| Unidade | Pessoa ou conta (escolher uma e declarar) |
| Regra | Perfil A ou B e interesse ≥ 40 pontos |
| Fonte | Ferramenta de automação, campo de pontuação |
| Dono | Head de marketing |
| Versão e vigência | v3, vigente desde 01/04 |
| Regra anterior | v2, interesse ≥ 60 pontos, de 01/10 a 31/03 |
| Tratamento do histórico | Recalcular com a regra nova, ou marcar a quebra na série |

A última linha é a que mais falta. Recalcular o passado com a regra nova mantém a série comparável; marcar a quebra mantém a honestidade sobre o que foi decidido na época. As duas são aceitáveis, desde que a escolha esteja escrita.

## O que MQL e SQL não são?

**Não medem a qualidade do lead.** Medem quem passou numa regra. Se a regra muda, a "qualidade" muda junto, sem nenhum lead diferente ter entrado.

**Não são conversão neutra para a mídia otimizar.** A API de Conversões do LinkedIn aceita os tipos `MARKETING_QUALIFIED_LEAD` e `SALES_QUALIFIED_LEAD`, *"available starting with the `202608` version onwards"* ([LinkedIn, Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api), versão li-lms-2026-11, lida em 01/12/2026). Quem manda MQL para a plataforma e baixa o limiar em abril ensina o algoritmo a buscar outro tipo de pessoa, sem avisar o algoritmo. A integração com o LinkedIn está detalhada em [API do LinkedIn Ads](https://precisian.io/blog/pt-BR/posts/api-do-linkedin-ads/).

**Não são uma etapa única.** O ICONIQ, em pesquisa com mais de 150 líderes de GTM de software B2B, mostra que trial e prova de conceito convertem *"roughly 50% in 2026, up from about 36% in 2025"*, enquanto os caminhos de SQL e demo *"convert at 30–40%"* ([ICONIQ, State of Go-to-Market 2026](https://www.iconiq.com/growth/reports/state-of-go-to-market-2026)). Um SQL que veio de trial e um SQL que veio de formulário de demo não são a mesma etapa para efeito de previsão, mesmo com o mesmo rótulo no CRM.

## Quando isso passa a importar na sua operação?

Quando o pipeline vira meta. A partir do momento em que o marketing é cobrado por MQL e vendas por SQL, cada time tem incentivo para mexer na regra que controla, e a série histórica vira o campo de batalha. Também importa quando o ciclo é longo: se o contrato fecha meses depois do MQL, a regra que gerou o lead pode já ter mudado duas vezes, e só o registro de versão diz qual valia. O efeito disso sobre a atribuição está em [atribuição B2B com ciclo longo](https://precisian.io/blog/pt-BR/posts/atribuicao-b2b-ciclo-longo/).

E importa quando alguém pergunta à IA "qual campanha gera SQL que fecha?". A resposta exige o MQL do CRM, a campanha da plataforma de mídia e o contrato do billing, cada um com a definição da época, ligados pela mesma conta.

Na Precisian, mídia, analytics e RD Station (como descrito em [MCP do RD Station](https://precisian.io/blog/pt-BR/posts/mcp-do-rd-station/)) entram no lake isolado por cliente, na infraestrutura da Precisian; outro CRM e o billing entram como conexão adicional. A regra de MQL e SQL fica registrada na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/) com versão e data de vigência, e a IA, o BI ou a automação do próprio cliente consulta por MCP, API ou BI direto. A Precisian não entrega painel nem a leitura do funil.

## O que este artigo não cobre?

Não traz taxa média de conversão de MQL para SQL no Brasil, porque não encontramos pesquisa com metodologia publicada. Não reproduz a definição oficial da Forrester para cada etapa, que está em relatório fechado. E não trata de qualificação por conta (ABM) em profundidade, que muda a unidade do funil e merece texto próprio.

Quando o MQL mora no RD Station Marketing e o SQL no CRM, o que cada API devolve está em [API do RD Station](https://precisian.io/blog/pt-BR/posts/api-do-rd-station/).

Quando o funil mora no HubSpot, o que a API entrega de negócio e estágio está em [API do HubSpot](https://precisian.io/blog/pt-BR/posts/api-do-hubspot/).

Se a reunião de pipeline da sua empresa discute qualidade de lead sem saber quando a regra de MQL mudou pela última vez, o primeiro passo é escrever a regra atual com data e versão. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=mql-e-sql&utm_content=texto), sem compromisso de contrato.
