---
title: "Taxa de recompra no e-commerce: como medir e o que ela faz com o CAC"
description: "Taxa de recompra é a parcela de clientes que voltam a comprar numa janela definida. Ela decide quanto CAC a loja aguenta, e a mídia otimiza a 1ª compra."
slug: "taxa-de-recompra-ecommerce"
lang: "pt-BR"
translationKey: "taxa-de-recompra-ecommerce"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "ecommerce", "ga4", "camada-semantica", "divergencia-de-dados"]
draft: false
llmSummary: "Taxa de recompra é a parcela de clientes que compram de novo numa janela definida, por cliente único e sem pedido cancelado. Não há taxa de mercado com janela no Brasil; o GA4 recomenda 540 dias para separar cliente novo de recorrente no parâmetro customer_type (Google, set/2026)."
citations: ["https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase", "https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema", "https://support.google.com/google-ads/answer/12080169", "https://support.google.com/google-ads/answer/14005876", "https://confi.com.vc/neotrust", "https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/", "https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/"]
about: ["https://en.wikipedia.org/wiki/Customer_retention", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: regua
---
Taxa de recompra é a parcela dos clientes que voltam a comprar dentro de uma janela definida, de 90, 180 ou 365 dias, contada por cliente único e só com pedidos pagos e não cancelados. Ela decide o CAC que a loja aguenta: com recompra, o custo de aquisição se paga na segunda ou na terceira compra; sem ela, tem de se pagar na primeira. A mídia otimiza a primeira compra, e o GA4 recomenda uma janela de 540 dias para separar cliente novo de recorrente, mas depende da loja para informar quem é quem ([Google](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase), set/2026). Taxa de recompra do e-commerce brasileiro com janela publicada em fonte primária, não encontramos.

> **Taxa de recompra**: clientes de um grupo que fizeram ao menos uma nova compra paga dentro de N dias depois da primeira, divididos pelo total de clientes do grupo. Sem a janela (N), a chave de cliente e a regra de cancelamento declaradas, o percentual não se compara nem com o do mês anterior.

## Como se calcula a taxa de recompra?

Com três decisões tomadas antes da divisão, e cada uma muda o resultado.

**1. A janela.** Recompra em 90 dias, em 180 ou em 365 são três métricas. Uma loja de cosmético e uma de colchão não usam a mesma: a janela tem de caber no ciclo natural de reposição da categoria. O GA4 sugere uma referência para separar cliente novo de recorrente: no evento `purchase`, o parâmetro `customer_type` aceita `new` para o cliente "who hasn't purchased within a given time period (540-day window recommended and set at default, but not required)" ([Google, Recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase), atualizada em 16/09/2026).

**2. O cliente único.** A mesma pessoa com dois e-mails vira dois clientes, e a segunda compra dela conta como aquisição, não como recompra. A chave tem de ser a mesma em todos os canais: documento, ID de cliente da plataforma ou uma regra declarada de junção. Os defeitos de cadastro que trocam o cliente de grupo estão detalhados em [análise de cohort no e-commerce](https://precisian.io/blog/pt-BR/posts/analise-de-cohort-ecommerce/).

**3. O cancelado.** A primeira compra cancelada não pode abrir a contagem, e a recompra cancelada não pode fechá-la. Sem esse filtro, um Pix gerado e não pago em janeiro, seguido da compra de verdade em fevereiro, vira "cliente que recomprou em 30 dias".

Com as três decisões escritas, a fórmula é: clientes do grupo com ao menos uma segunda compra paga dentro de N dias ÷ clientes do grupo. Fazer isso por safra de primeira compra é o cohort; a taxa de recompra é a leitura de uma coluna dele.

## Por que existem três definições de "cliente novo" na mesma operação?

Porque a loja, o analytics e a plataforma de mídia identificam o cliente de jeitos diferentes, e cada um documenta o seu.

| Quem decide | Como define cliente novo | Onde falha |
|---|---|---|
| Base de pedidos da loja (ERP ou plataforma) | Primeira compra paga do documento ou do ID de cliente | Cliente com dois cadastros; compra em marketplace sem chave comum com o site |
| GA4, parâmetro `customer_type` | `new` pela janela recomendada acima; a doc pede para não preencher em caso de dúvida, "if the user checked out as a guest" | Só existe se a loja enviar o parâmetro, com a regra dela |
| Google Ads, meta de aquisição de clientes | Lista automática "based on up to the last 540 days of campaign activity and tracked purchases", ou lista enviada pelo anunciante | A própria doc diz que a detecção automática "is less comprehensive because users can remove cookies and opt out" |

Fontes: [GA4, Recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase); [Google Ads Help, detecção de segmentos de cliente](https://support.google.com/google-ads/answer/14005876), lida em 01/12/2026.

O Google Ads deixa a campanha "bid higher for new customers than existing ones" ou "bid exclusively for new customers" ([Google Ads Help, metas de ciclo de vida do cliente](https://support.google.com/google-ads/answer/12080169), lida em 01/12/2026). É uma configuração útil, e ela paga a mais por um cliente que é "novo" segundo cookie e lista do Google, não segundo o cadastro da loja. Quem volta por outro navegador entra como novo.

## O que a taxa de recompra faz com o CAC?

Define o teto dele. Numa conta inventada, de números redondos: margem de contribuição de R$ 60 por pedido (a conta está em [margem de contribuição no e-commerce](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/)), e quem recompra faz, em média, 1,5 pedido a mais em 12 meses.

| Exemplo sintético | Loja A | Loja B |
|---|---|---|
| Margem por pedido | R$ 60 | R$ 60 |
| Taxa de recompra em 365 dias | 15% | 35% |
| Pedidos extras médios de quem recompra | 1,5 | 1,5 |
| Margem esperada por cliente em 12 meses | 60 × (1 + 0,15 × 1,5) = R$ 73,50 | 60 × (1 + 0,35 × 1,5) = R$ 91,50 |
| CAC de R$ 80 | Perde R$ 6,50 por cliente | Ganha R$ 11,50 por cliente |

Os valores são inventados para a conta e as fórmulas seguem a [definição de LTV/CAC](https://precisian.io/blog/pt-BR/posts/ltv-cac-ecommerce/) que usamos no blog.

A mesma campanha, com o mesmo CAC e o mesmo ROAS de primeira compra, dá prejuízo numa loja e lucro na outra. A plataforma de mídia não vê a diferença, porque a recompra que acontece fora da janela de conversão dela, ou sem um novo clique, não volta para a campanha. E quando o CAC sobe, a pergunta certa passa a ser "a recompra cobre esse CAC?", e ela só tem resposta com a taxa medida, na janela certa.

Se a taxa de recompra cair porque a mídia passou a trazer um cliente diferente, de cupom ou de categoria de compra única, o ROAS da campanha não acusa nada: a primeira compra continua igual. A queda só aparece meses depois, na base de pedidos.

## O que o mercado brasileiro publica sobre recompra?

Frequência e intenção, não taxa com janela. Três fontes primárias, cada uma com o próprio perímetro:

| Fonte | O que publica | O que mede |
|---|---|---|
| Neotrust, 1º semestre de 2026 | "o crescimento de 2026 vem de frequência de compra" | Transações observadas em mais de 7.000 lojas, varejo B2C e indústria D2C |
| NIQ, FMCG online, dois anos até jun/2026 | "A principal alavanca vem da entrada de novos consumidores no canal" | Lares que compram bens de consumo de giro online |
| CNDL/SPC Brasil, jul/2026 | "95% dos compradores já adquiriram novamente no mesmo site ou aplicativo"; média mensal de 4,6 para 5,1 pedidos | Pesquisa declaratória, 800 casos, margem de 3,2 a 3,5 p.p. |

Fontes: [Neotrust](https://confi.com.vc/neotrust) (apurado em 15/07/2026), [NielsenIQ](https://nielseniq.com/global/pt/insights/analysis/2026/do-clique-a-comodidade-presente-e-futuro-do-ecommerce/) (30/10/2026), [CNDL](https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/) (27/07/2026).

A Neotrust diz que o e-commerce cresce por frequência; a NIQ diz que, em bens de consumo de giro, cresce por comprador novo. As duas são fontes primárias, e a contradição desaparece quando se lê o perímetro: o varejo online B2C de um lado, só os bens de consumo de giro do outro. O "95%" da CNDL/SPC não é taxa de recompra: é a parcela de entrevistados que declararam ter comprado de novo, alguma vez, no mesmo site, sem janela e sem verificação em pedido.

Circulam também percentuais de recompra trimestral atribuídos a medidores de mercado. Não os encontramos no original de quem supostamente os publicou, e por isso não entram aqui.

## O que a taxa de recompra não é?

**Não é o percentual de pedidos de clientes recorrentes.** "40% dos pedidos do mês vieram de quem já comprou" mede a composição do mês. Uma loja que parou de adquirir cliente tem essa proporção subindo enquanto encolhe.

**Não é frequência.** Pedidos por cliente no ano misturam quem compra uma vez com quem compra dez. A recompra separa quem voltou de quem não voltou; a frequência mede quanto voltou quem voltou. A [análise RFM](https://precisian.io/blog/pt-BR/posts/analise-rfm-ecommerce/) usa as duas, por cliente.

**Não é retenção de assinatura.** Em assinatura, o cliente sai por um evento explícito, o cancelamento. No e-commerce de compra avulsa, ninguém avisa que não volta; a janela é que decide quando ele conta como perdido.

**Não é o `firstTimePurchaserRate` do GA4.** Essa métrica é "the percentage of active users who made their first purchase" ([Google, Data API](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)): usuários do analytics, não clientes da base de pedidos.

## Quando a taxa de recompra passa a importar na operação?

Quando o CAC sobe e alguém precisa decidir se ainda vale pagar. Três situações em que ela muda a decisão:

1. **Verba por canal.** Dois canais com o mesmo CAC e taxas de recompra diferentes não valem o mesmo. A comparação exige a recompra por canal de aquisição, que depende de ligar o primeiro pedido à campanha que o trouxe.
2. **Marketplace.** O cliente que volta pelo marketplace pode chegar sem chave comum com o histórico da loja: a Amazon anonimiza o e-mail do comprador, e onde há CPF, como no Magalu, o cruzamento depende de base legal declarada, como mostra o post sobre [deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/). A recompra da loja própria cai sem que o cliente tenha ido embora. O efeito no LTV está em [LTV/CAC com marketplace](https://precisian.io/blog/pt-BR/posts/ltv-cac-ecommerce/).
3. **Promoção de aquisição.** Cupom de primeira compra traz cliente barato; se ele não recompra, o CAC baixo foi caro. O teste é a taxa de recompra da safra da promoção contra a das safras vizinhas.

Os números do setor que dão contexto a essa leitura estão em [e-commerce no Brasil em números](https://precisian.io/blog/pt-BR/posts/ecommerce-no-brasil-numeros/), e a recompra volta, ao lado de margem, frete e devolução, entre as perguntas do [pilar de dados no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/).

## Onde entra a Precisian?

Recompra só se mede com histórico, e é aí que a Precisian entra. Plataforma de loja, ERP e plataformas de mídia ficam no mesmo data lake, isolado por cliente e operado pela Precisian, que guarda o histórico do contrato inteiro, além do que as plataformas de origem oferecem. Na camada semântica, "cliente", "primeira compra", "recompra" e a janela de cada categoria têm definição única, versionada e aprovada pelo cliente. O agente de IA do time de CRM que pergunta por MCP "a safra de março recomprou mais que a de fevereiro?" recebe a mesma conta que o BI recebe por API ou conexão direta. Ela não vende painel nem relatório de retenção.

## O que este artigo não cobre?

**Não traz taxa de recompra média do e-commerce brasileiro**, porque não encontramos nenhuma com janela e metodologia publicadas. **Não cobre modelos preditivos de recompra** nem LTV probabilístico. **Não trata de marketplace como canal próprio**, em que a recompra é do marketplace, não da loja.

Se o CAC da sua operação subiu e ninguém sabe dizer se a recompra ainda o cobre, escreva a janela, a chave de cliente e a regra de cancelamento antes de qualquer conta, e meça com elas a recompra da última safra. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=taxa-de-recompra-ecommerce&utm_content=texto), sem compromisso de contrato.
