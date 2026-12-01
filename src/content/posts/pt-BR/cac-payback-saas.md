---
title: "CAC payback: como calcular em SaaS, e por que a mídia sozinha não fecha a conta"
description: "CAC payback são os meses que a margem bruta do ARR novo leva para pagar vendas e marketing. Dois dos três insumos não estão na plataforma de mídia."
slug: "cac-payback-saas"
lang: "pt-BR"
translationKey: "cac-payback-saas"
publishedAt: 2026-12-01
tags: ["segmento-saas", "custo", "camada-semantica", "divergencia-de-dados"]
draft: false
llmSummary: "CAC payback é a despesa de vendas e marketing dividida pelo ARR de clientes novos vezes a margem bruta, vezes 12 (Benchmarkit, 2025). A Bessemer usa o ARR líquido de churn no denominador. Mídia é só parte do numerador; ARR e margem vivem no billing e no financeiro."
citations: ["https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf", "https://www.benchmarkit.ai/2025benchmarks", "https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business", "https://www.bvp.com/atlas/cloud-computing-metrics", "https://www.benchmarkit.ai/2026-saas-ai-native-metrics", "https://info.sapphireventures.com/2025-keybanc-capital-markets-sapphire-ventures-saas-survey", "https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf"]
about: ["https://en.wikipedia.org/wiki/Customer_acquisition_cost", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: regua
---
CAC payback é o número de meses que a margem bruta da receita recorrente nova leva para devolver o que a empresa gastou em vendas e marketing para conquistá-la. Parece conta de marketing e é conta de três sistemas. Na fórmula que a Benchmarkit publica no relatório de 2025, com 563 empresas B2B SaaS ([Benchmarkit](https://www.benchmarkit.ai/2025benchmarks)), a mídia é só uma parcela do numerador: a folha do time comercial está no financeiro, e o ARR novo e a margem bruta vivem no billing e na DRE. No exemplo sintético abaixo, só a mídia na planilha deixa o payback três a quatro vezes menor.

> **CAC payback**: despesa total de vendas e marketing de um período dividida pelo lucro bruto mensal da receita recorrente que esse período trouxe. O resultado é em meses. Sem margem bruta e sem o custo do time comercial, o número mede outra coisa.

## Como calcular o CAC payback em SaaS?

A Benchmarkit, no relatório de 2025 com 563 empresas B2B SaaS e dados de 2024, publica a fórmula no glossário ([Benchmarkit, PDF de 08/08/2025](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf), lido em 01/12/2026):

`CAC PAYBACK PERIOD = Sales and Marketing Expenses / (ARR from New Customers x Gross Subscription Margin) x 12`

Em texto, a mesma empresa define a métrica como os meses necessários para recuperar *"the Sales and Marketing Expenses for new customers - on a Gross Margin adjusted basis"* ([Benchmarkit, 2025](https://www.benchmarkit.ai/2025benchmarks)). Três insumos, então:

1. **Despesa de vendas e marketing** do período, cheia. O glossário da Benchmarkit usa *"Fully Loaded Sales and Marketing Expenses"* na métrica vizinha de S&M sobre receita ([Benchmarkit, PDF de 2025](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf)).
2. **ARR de clientes novos** fechado no mesmo período.
3. **Margem bruta da assinatura**, a receita depois dos custos variáveis de servir o cliente. A Bessemer descreve o payback como os meses para recuperar o custo de aquisição *"after accounting for the variable expenses"* ([Bessemer, "The five accounting metrics for cloud companies"](https://www.bvp.com/atlas/cloud-computing-metrics), lido em 01/12/2026).

A Bessemer Venture Partners usa a mesma lógica e diz o que entra no numerador: o cálculo é *"based on total sales and marketing spend, including go-to-market employee salaries"*, e a margem bruta é deliberada: *"We like to calculate this metric on a 'gross margin'-adjusted basis"* ([Bessemer, "The ABCs of health tech"](https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business), página sem data, lida em 01/12/2026).

## Por que duas fórmulas publicadas dão paybacks diferentes?

Porque o denominador muda. A Benchmarkit divide pelo ARR **de clientes novos**. A Bessemer divide por `(Net new ARR/12 months) * gross margin`, ou seja, pelo ARR líquido: novo, mais expansão, menos churn e contração ([Bessemer, "The ABCs of health tech"](https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business)).

A própria Benchmarkit avisa do problema quando compara empresa privada com empresa de capital aberto: a pública é calculada com *"NET NEW IMPLIED ARR"*, e a comparação *"is NOT an apples to apples comparison"* ([Benchmarkit, PDF de 2025](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf), p. 23).

Nenhuma das duas está errada. Elas respondem perguntas diferentes. A primeira mede a eficiência da aquisição. A segunda mede a eficiência do crescimento, já descontado o que vazou da base. Uma empresa com churn alto parece eficiente na primeira e ineficiente na segunda, e isso é informação, desde que alguém tenha escrito qual das duas está no relatório. O churn que separa as duas contas tem quatro definições, descritas em [churn rate em SaaS](https://precisian.io/blog/pt-BR/posts/churn-rate-saas/).

## Quanto muda o número conforme o que entra na conta?

Um exemplo **sintético**, com números redondos, de um SaaS B2B num trimestre. Nenhum número vem de cliente.

| Item do trimestre | Valor sintético | Onde o dado vive |
|---|---|---|
| Mídia (Google Ads, Meta, LinkedIn) | R$ 250.000 | Plataformas de mídia |
| Salários, comissões e encargos de SDR, AE e marketing | R$ 550.000 | Folha e financeiro |
| Ferramentas, eventos e agência | R$ 100.000 | Contas a pagar |
| ARR de clientes novos | R$ 1.200.000 | Billing |
| Expansão menos churn e contração | − R$ 200.000 | Billing |
| Margem bruta de assinatura | 80% | DRE |
| Lucro bruto mensal do ARR novo (1.200.000 × 80% ÷ 12) | R$ 80.000 | Cálculo |

| Como o payback foi calculado | Numerador | Denominador mensal | Payback |
|---|---|---|---|
| Só mídia, com margem | R$ 250.000 | R$ 80.000 | 3,1 meses |
| S&M cheio, sem margem bruta | R$ 900.000 | R$ 100.000 | 9,0 meses |
| S&M cheio, com margem (Benchmarkit) | R$ 900.000 | R$ 80.000 | 11,3 meses |
| S&M cheio, ARR líquido com margem (Bessemer) | R$ 900.000 | R$ 66.667 | 13,5 meses |

O mesmo trimestre produz um payback entre 3 e 13,5 meses, e só as duas últimas linhas seguem uma fórmula publicada ([Benchmarkit](https://www.benchmarkit.ai/2025benchmarks); [Bessemer](https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business)). A linha de 3,1 é a que sai de uma planilha montada com o export das plataformas de mídia, e é a única que parece excelente. Nela, o time que transformou o lead em contrato não custa nada.

## Onde mora cada insumo do CAC payback?

Em lugares que raramente estão na mesma linha. O gasto em mídia está em três ou quatro plataformas, cada uma com sua moeda de conta e seu fuso. O salário do SDR e a comissão do AE estão na folha, que o marketing não vê e não deveria ver por linha. O ARR novo está no billing, e o valor dele depende de alguém decidir se upgrade, anual pago à vista e desconto de entrada contam como receita recorrente; essas decisões mudam o número e estão em [MRR e ARR](https://precisian.io/blog/pt-BR/posts/mrr-e-arr/). A margem bruta está na DRE, fechada mês a mês pelo financeiro.

Isso explica por que o payback costuma ter dois donos e dois valores. O marketing calcula com o que tem acesso. O financeiro calcula com a folha e a margem, mas sem saber de qual campanha veio o cliente. É o mesmo problema que o e-commerce enfrenta com [margem de contribuição](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/): o custo que decide está num sistema que a mídia não lê. A saída é a mesma: [uma só definição de receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/), escrita antes do primeiro cálculo.

## Qual é um bom CAC payback?

A referência que circula é 12 meses, e a Benchmarkit a trata como senso comum, não como regra: *"Common wisdom often says ~12 months CAC Payback Period is good"*, com a ressalva de que a métrica *"is highly correlated to ACV"* ([Benchmarkit, 2025](https://www.benchmarkit.ai/2025benchmarks)). Contrato de ticket alto tolera payback mais longo porque o cliente tende a ficar mais: na [SaaS Capital](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf), a retenção bruta mediana sobe na faixa de ACV acima de US$ 250 mil (os números por faixa estão em [métricas de SaaS: benchmarks públicos](https://precisian.io/blog/pt-BR/posts/metricas-saas-benchmarks/)).

O que os relatórios publicam sobre a tendência:

| Fonte | O que mede | Número |
|---|---|---|
| [Benchmarkit 2025](https://www.benchmarkit.ai/2025benchmarks) | Mediana de CAC payback, 148 empresas respondentes nessa métrica, dados de 2024 | Subiu 12,5% desde 2022 (o valor em meses está só em gráfico) |
| [Benchmarkit 2025](https://www.benchmarkit.ai/2025benchmarks) | New CAC Ratio mediano, dados de 2024 | US$ 2,00 de S&M para cada US$ 1,00 de ARR de cliente novo |
| [Benchmarkit 2026](https://www.benchmarkit.ai/2026-saas-ai-native-metrics) | Variação do CAC payback mediano, dados de 2025 | Melhora de 11% |

*A distribuidora do relatório de 2026 traduz essa melhora como queda de 18 para 16 meses ([Aleph, 22/06/2026](https://www.getaleph.com/blog/2026-saas-benchmarks-takeaways)); não encontramos os meses na página da própria Benchmarkit, então trate o número como não confirmado no original.*

Nenhum desses relatórios publica um recorte brasileiro, e não encontramos benchmark de CAC payback de SaaS no Brasil com metodologia aberta. Antes de usar a mediana estrangeira como meta, compare o próprio payback com ele mesmo, trimestre a trimestre, com a definição fixa. Os relatórios e como lê-los estão no mesmo post de benchmarks.

## O que o CAC payback não é?

**Não é o payback do vendedor.** A pesquisa da KeyBanc com a Sapphire Ventures projeta *"account executive payback periods expected to shorten to 18 months by 2026"* ([Sapphire Ventures, 13/11/2025](https://info.sapphireventures.com/2025-keybanc-capital-markets-sapphire-ventures-saas-survey)). É o tempo para um AE contratado se pagar, outra métrica, com outro numerador. Citar esse 18 como CAC payback mistura as duas.

**ROAS invertido também não serve de atalho.** ROAS olha receita atribuída pela plataforma numa janela curta. O payback olha lucro bruto recorrente contra o custo total de aquisição, sem pedir à plataforma que diga quem trouxe o cliente.

**LTV/CAC é a métrica vizinha, com outra pergunta.** O payback diz quando o dinheiro volta; o LTV/CAC diz quantas vezes ele volta, e depende de uma estimativa de churn que tem três versões publicadas, comparadas em [LTV/CAC em SaaS](https://precisian.io/blog/pt-BR/posts/ltv-cac-saas/).

**Caixa fica de fora.** Contrato anual pago à vista pode devolver o caixa de uma vez e não muda o payback, que é calculado em margem bruta recorrente. Se a diretoria quer saber o caixa, a métrica tem outro nome.

## Quando isso passa a importar na sua operação?

Quando a folha comercial passa a pesar mais do que a mídia no S&M. A partir daí, o payback calculado só com mídia descreve uma fração cada vez menor do custo, e a decisão de contratar mais um SDR ou mais uma rodada de LinkedIn Ads é tomada com um número que exclui o SDR.

Também importa quando o marketing defende verba com payback e o financeiro corta com outro. Os dois estão certos dentro da definição que usaram. A conversa só anda quando a definição está escrita num lugar que ambos leem, com data e dono, e quando a pergunta "qual canal traz cliente com payback mais curto?" consegue ligar o contrato no billing à campanha que trouxe o lead. Os outros números que dependem dessa ligação estão no guia de [dados de marketing em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

Na Precisian, mídia e RD Station entram no lake isolado por cliente, na infraestrutura da Precisian; outro CRM, billing e financeiro entram como conexão adicional. A fórmula do payback, com o numerador e o denominador que a empresa escolheu, fica registrada e versionada na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/). Quem consulta é a IA, o BI ou a automação do próprio cliente, por MCP, API ou BI direto. A Precisian não entrega painel nem a leitura.

## O que este artigo não cobre?

Não traz CAC payback mediano de SaaS brasileiro, porque não encontramos fonte primária com metodologia publicada. Não trata de payback por coorte de clientes, que exige o histórico de receita por cliente, nem de como ratear a folha entre aquisição e expansão, que é decisão de cada empresa e precisa ficar escrita.

Se o payback que circula na sua empresa sai de uma planilha que só tem mídia, o primeiro passo é refazê-lo com o S&M inteiro e a margem bruta que o financeiro fecha. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=cac-payback-saas&utm_content=texto), sem compromisso de contrato.
