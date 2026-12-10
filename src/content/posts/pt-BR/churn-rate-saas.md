---
title: "Churn rate em SaaS: logo churn, revenue churn, NRR e qual entra na conta do CAC"
description: "Churn rate em SaaS são pelo menos quatro números com o mesmo nome: clientes, receita, GRR e NRR. Cada um responde uma pergunta e entra numa conta."
slug: "churn-rate-saas"
lang: "pt-BR"
translationKey: "churn-rate-saas"
publishedAt: 2026-12-01
tags: ["segmento-saas", "divergencia-de-dados", "contrato-de-dados", "camada-semantica"]
draft: false
llmSummary: "Churn rate em SaaS cobre quatro métricas: churn de clientes, churn de receita, GRR e NRR. Na mesma base, a Bessemer mostra 8% de churn de clientes e 6% de receita. A mediana de NRR é 101% na SaaS Capital (2025) e 82% na ChartMogul (2025), com amostras diferentes."
citations: ["https://www.bvp.com/atlas/cloud-computing-metrics", "https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-private-saas-company/", "https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf", "https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/", "https://docs.stripe.com/billing/subscriptions/analytics", "https://developer.paddle.com/concepts/retain/metrics", "https://www.benchmarkit.ai/2026-saas-ai-native-metrics", "https://saasbenchmarks.highalpha.com/"]
about: ["https://en.wikipedia.org/wiki/Churn_rate", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 6
cta: regua
---
Churn rate em SaaS é a fração de clientes ou de receita que a base perde num período, e o mesmo nome cobre pelo menos quatro números: churn de clientes (logo churn), churn de receita, retenção bruta (GRR) e retenção líquida (NRR). Na mesma base de 500 clientes, a Bessemer Venture Partners calcula 8% de churn de clientes e 6% de churn de receita ([Bessemer](https://www.bvp.com/atlas/cloud-computing-metrics), lido em 01/12/2026). Cada número responde uma pergunta diferente, e o LTV que vai contra o CAC usa sempre churn bruto (de receita, ou de clientes na fórmula da Bessemer), nunca o líquido.

> **Churn rate**: perda de clientes ou de receita recorrente de uma base, num período declarado, dividida pelo tamanho da base no início do período. Sem dizer se é de clientes ou de receita, bruto ou líquido, mensal ou anual, o número não se compara com nada.

## Quais são os tipos de churn em SaaS?

Quatro, e as fontes que os definem não são as mesmas.

| Métrica | O que conta | Pergunta que responde | Definição publicada |
|---|---|---|---|
| Churn de clientes (logo churn) | Clientes perdidos ÷ clientes no início | Quantas contas foram embora? | [Bessemer](https://www.bvp.com/atlas/cloud-computing-metrics): 40 de 500 = 8% |
| Churn de receita (revenue churn) | Receita recorrente perdida ÷ receita no início | Quanto dinheiro recorrente saiu? | [Bessemer](https://www.bvp.com/atlas/cloud-computing-metrics): US$ 30 mil de US$ 500 mil = 6% ao ano |
| Retenção bruta (GRR) | Receita que ficou da mesma coorte, sem contar expansão | Quanto da receita de um ano atrás ainda está aqui? | [SaaS Capital](https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-private-saas-company/): cada cliente limitado ao valor que pagava antes |
| Retenção líquida (NRR) | Receita da mesma coorte, com expansão, downgrade e churn | A base cresce sozinha, sem cliente novo? | [SaaS Capital](https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-private-saas-company/): MRR de dezembro dos clientes de um ano antes ÷ MRR de um ano antes |

A SaaS Capital liga as duas pontas numa frase: *"churn is usually best described as (1 – 'gross retention')"*, com o exemplo de que *"95% gross retention… equals 5% churn"* ([SaaS Capital, 22/09/2025](https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-private-saas-company/)). O churn de receita e a GRR são a mesma informação vista de lados opostos. O churn de clientes é outra coisa.

## Quanto os quatro números divergem na mesma base?

Um exemplo **sintético**, com números redondos, de um SaaS B2B ao longo de um ano. Nenhum número vem de cliente.

| Movimento em 12 meses | Valor sintético |
|---|---|
| Base no início do ano | 100 clientes, R$ 1.000.000 de ARR |
| Clientes perdidos | 10, que pagavam R$ 50.000 de ARR |
| Downgrade de quem ficou | R$ 30.000 de ARR |
| Expansão de quem ficou (upgrade, assento, módulo) | R$ 120.000 de ARR |

| Métrica | Conta | Resultado |
|---|---|---|
| Churn de clientes | 10 ÷ 100 | 10% |
| Churn de receita bruto | (50.000 + 30.000) ÷ 1.000.000 | 8% |
| GRR | 1 − 8% | 92% |
| NRR | (1.000.000 − 80.000 + 120.000) ÷ 1.000.000 | 104% |

A mesma empresa, no mesmo ano, tem 10% de churn e 104% de retenção. As duas frases são verdadeiras, e um relatório que diga só uma delas, sem a definição, leva a conclusões opostas sobre a saúde da base. O método de olhar a mesma safra ao longo do tempo é o de [análise de coorte](https://precisian.io/blog/pt-BR/posts/analise-de-cohort-ecommerce/), que no e-commerce mede recompra e aqui mede receita retida.

## Por que o mesmo churn tem dois valores no mesmo mês?

Porque a ferramenta de billing decide quando o cliente foi perdido e como contar a base. O Stripe calcula o churn de assinantes como *"number of total churned subscribers in the past 30 days, divided by the number of active subscribers 30 days ago, plus the total new subscribers in the past 30 days"* e trata como perdida a assinatura *"canceled or marked as `unpaid`"* ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/analytics), lido em 01/12/2026). A Paddle conta o cliente como perdido *"when their paid period ends instead of the moment they click cancel"* ([Paddle Developer](https://developer.paddle.com/concepts/retain/metrics), lido em 01/12/2026).

Duas consequências práticas:

- **Data.** Um cliente de plano anual que cancela em março pode aparecer como churn em março numa ferramenta, conforme o modo de cancelamento, e só no fim do período pago, meses depois, na outra.
- **Denominador.** O Stripe soma à base os assinantes novos do mesmo período ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/analytics)). Num mês de muita aquisição, a taxa cai sem que ninguém tenha deixado de cancelar.

E a definição de churn do Stripe soma dois eventos de natureza diferente: `canceled`, que pode ser decisão do cliente, e `unpaid`, que é falha de cobrança. Quem trata os dois como o mesmo evento perde a diferença entre um problema de produto e um problema de cobrança.

## O que é NRR e quanto ela vale nos relatórios públicos?

NRR (*net revenue retention*) é a receita recorrente de hoje vinda dos clientes que já existiam há um ano, dividida pela receita recorrente que esses mesmos clientes pagavam naquela data. Acima de 100%, a expansão da base supera o que se perdeu. A Benchmarkit recomenda o método de coorte, com o mesmo grupo de clientes no início e no fim do período, incluindo cross-sell, upsell, downgrade e churn ([Benchmarkit, PDF de 2025](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf), p. 69–70).

As medianas publicadas não concordam entre si, porque as amostras não são as mesmas:

| Fonte | Amostra e ano | NRR mediana | GRR mediana |
|---|---|---|---|
| [SaaS Capital](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf) | Mais de 1.000 empresas privadas B2B SaaS com ARR acima de US$ 1 milhão, pesquisa de 2025 | 101% | 91% |
| [ChartMogul](https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/) | Cerca de 2.700 empresas B2B SaaS com ARR de pelo menos US$ 250 mil, retenção de 2025 | 82% (quartil superior: 97%) | não citada |
| [Benchmarkit 2026](https://www.benchmarkit.ai/2026-saas-ai-native-metrics) | Empresas B2B SaaS e IA-nativas (342, segundo a distribuidora [Aleph](https://www.getaleph.com/blog/2026-saas-benchmarks-takeaways)), dados de 2025 comparados com 2024 | não citada na página aberta | caiu de 88% para 84% |
| [High Alpha 2026](https://saasbenchmarks.highalpha.com/) | Mais de 500 respondentes, 75% nos EUA e 10% na Europa | 112% (preço por uso) e 103% (assinatura ou híbrido) | 90% e 92% |

A diferença entre 101% e 82% para "a mesma" métrica provavelmente vem de limiar de ARR, de quem respondeu e de como a base foi montada. Nenhum desses relatórios publica recorte brasileiro, e a High Alpha declara amostra majoritariamente americana. Não encontramos benchmark brasileiro de churn ou de NRR de SaaS com metodologia aberta; como ler cada relatório antes de usá-lo como meta está em [métricas de SaaS: benchmarks públicos](https://precisian.io/blog/pt-BR/posts/metricas-saas-benchmarks/).

## Qual churn entra na conta do CAC?

Depende da conta. Usar o churn de uma conta na fórmula da outra muda o resultado sem deixar rastro.

| Conta | Churn que entra | Por quê |
|---|---|---|
| LTV em receita ou margem (Benchmarkit, Stripe) | Churn bruto: de receita (1 − GRR), ou de assinantes no Stripe | O LTV mede dinheiro; com expansão no denominador, o churn líquido pode ficar negativo e o LTV, infinito |
| Vida esperada do cliente, base do LTV da Bessemer | Churn de clientes, também bruto | Conta quantas contas ficam, não quanto pagam |
| CAC payback com ARR líquido (Bessemer) | Churn, downgrade e expansão, já dentro do ARR líquido | A fórmula divide pelo *net new ARR* |
| CAC payback com ARR novo (Benchmarkit) | Nenhum | Só o ARR de clientes novos entra |

O detalhe de cada fórmula está em [LTV/CAC em SaaS](https://precisian.io/blog/pt-BR/posts/ltv-cac-saas/) e em [CAC payback em SaaS](https://precisian.io/blog/pt-BR/posts/cac-payback-saas/). Um mesmo time pode usar churn de clientes no conselho, churn de receita no LTV e NRR na conversa com investidor. Os três podem estar certos; o problema começa quando um deles entra na fórmula do outro sem que ninguém perceba.

## Qual é um churn bom em SaaS?

A Bessemer dá uma regra, não uma mediana: as empresas de cloud de melhor desempenho têm *"annual logo churn rates below 7 percent and CMRR churn rates below 5 percent"* ([Bessemer](https://www.bvp.com/atlas/cloud-computing-metrics)). É referência de investidor para o topo do mercado, sem amostra publicada.

Não encontramos mediana de churn de clientes em fonte primária aberta. O que existe são medianas de GRR, que pela definição da SaaS Capital equivalem a 1 menos o churn de receita: 91% na pesquisa de 2025 da SaaS Capital e 84% nos dados de 2025 da Benchmarkit, ou seja, churn de receita mediano entre 9% e 16% ao ano nessas amostras ([SaaS Capital](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf); [Benchmarkit](https://www.benchmarkit.ai/2026-saas-ai-native-metrics)). O tamanho do contrato pesa, e o recorte da SaaS Capital por faixa de ACV está em [métricas de SaaS: benchmarks públicos](https://precisian.io/blog/pt-BR/posts/metricas-saas-benchmarks/).

## O que churn rate não é?

**Não é uma métrica só de customer success.** O churn de uma safra depende de quem entrou nela, e quem entrou depende do canal, da campanha e da promessa da venda. A pergunta "qual canal traz cliente que cancela antes de completar um ano?" exige ligar o cancelamento no billing ao lead no CRM e à campanha na plataforma de mídia.

**Não é a mesma coisa que inadimplência.** Cartão recusado que vira `unpaid` no Stripe entra como churn pela definição da ferramenta, e às vezes volta no mês seguinte. Separar as duas exige uma regra escrita.

**Não é um número da empresa inteira.** Churn por faixa de preço, por segmento e por safra conta histórias diferentes, e a média esconde a safra que está piorando.

## Quando isso passa a importar na sua operação?

Quando o churn sai do relatório de CS e entra na decisão de verba. Se o LTV/CAC que justifica a mídia usa um churn e o relatório do conselho usa outro, a mesma empresa defende e corta orçamento com números que não conversam. E quando a pergunta chega à IA ("o churn piorou?"), ela responde com o número que encontrar primeiro, sem saber se é de clientes ou de receita. As outras métricas que dependem dessa escolha estão no guia de [dados de marketing em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

Na Precisian, mídia, analytics e CRM entram no lake isolado por cliente, na infraestrutura da Precisian, e o billing entra como conexão adicional. A definição de cada churn (unidade, momento da perda, denominador, período) fica registrada e versionada na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), e a IA, o BI ou a automação do próprio cliente consulta por MCP, API ou BI direto. A Precisian não entrega painel nem a leitura do churn.

## O que este artigo não cobre?

Não traz mediana de churn de clientes, porque não encontramos em fonte primária aberta, nem benchmark brasileiro de churn ou NRR. Não trata de previsão de churn com modelo estatístico nem de churn de produto B2C, que tem dinâmica mensal própria.

O churn que o Stripe calcula, e como um agente de IA o lê, está em [MCP do Stripe](https://precisian.io/blog/pt-BR/posts/mcp-do-stripe/).

Se o churn da sua empresa aparece com dois valores em duas reuniões, o primeiro passo é escrever qual é de clientes e qual é de receita, e de qual ferramenta cada um saiu. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=churn-rate-saas&utm_content=texto), sem compromisso de contrato.
