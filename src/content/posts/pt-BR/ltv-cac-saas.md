---
title: "LTV/CAC em SaaS: a razão que depende do churn que o marketing não vê"
description: "Benchmarkit, Bessemer e Stripe publicam três fórmulas de LTV. A mesma base de clientes dá pelo menos três razões LTV/CAC e decisões de verba opostas."
slug: "ltv-cac-saas"
lang: "pt-BR"
translationKey: "ltv-cac-saas"
publishedAt: 2026-12-01
tags: ["segmento-saas", "divergencia-de-dados", "camada-semantica", "custo"]
draft: false
llmSummary: "LTV/CAC em SaaS tem três fórmulas publicadas: Benchmarkit (ARR por conta × margem ÷ churn), Bessemer (lucro anual × vida esperada) e Stripe (ARPU ÷ churn de assinantes, sem margem). Num exemplo sintético com a mesma base, a razão vai de 1,9 a 4,8; o churn de todas vive no billing."
citations: ["https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf", "https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business", "https://www.bvp.com/atlas/cloud-computing-metrics", "https://docs.stripe.com/billing/subscriptions/analytics", "https://www.growthunhinged.com/p/2025-saas-benchmarks-report", "https://developer.paddle.com/concepts/retain/metrics", "https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-private-saas-company/"]
about: ["https://en.wikipedia.org/wiki/Customer_lifetime_value", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: regua
---
LTV/CAC em SaaS é a razão entre o valor que um cliente deixa enquanto assina e o custo de conquistá-lo, e o número depende de uma taxa de churn que mora no billing, fora da vista do marketing. Num exemplo sintético com a mesma base de clientes, as fórmulas publicadas dão LTV/CAC entre 1,9 e 4,8. São pelo menos três: a Benchmarkit divide ARR por conta vezes margem bruta pelo churn; a Bessemer multiplica o lucro anual pela vida esperada; o Stripe divide receita média por usuário pelo churn de assinantes, sem margem ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/analytics), lido em 01/12/2026). Razões tão diferentes podem justificar aumentar, manter ou cortar a verba.

> **LTV/CAC**: valor de vida do cliente (receita ou lucro bruto que ele gera até cancelar) dividido pelo custo de aquisição por cliente novo. Em SaaS, o fim do relacionamento é um evento registrado no billing, e o LTV é estimado a partir de uma taxa de churn. Qual taxa, e com ou sem margem, é escolha de quem calcula.

## Quais são as fórmulas de LTV publicadas para SaaS?

Três fontes que qualquer CFO de SaaS pode abrir hoje publicam três contas diferentes.

**Benchmarkit.** O glossário do relatório de 2025, com 563 empresas B2B SaaS, define `CLTV:CAC RATIO = (Average ARR Per Account*Recurring Revenue Gross Margin/Churn Rate) / CAC per new customer` ([Benchmarkit, PDF de 08/08/2025](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf), p. 69). Usa margem bruta. A fórmula escreve apenas `Churn Rate`, sem dizer se é de clientes ou de receita.

**Bessemer Venture Partners.** `CLTV = (profit per customer per year) * (expected customer lifetime)`, com a vida estimada *"taking the average churn rate in a year and dividing that into one year"*: churn de 20% ao ano dá vida de cinco anos ([Bessemer, "The ABCs of health tech"](https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business), página sem data, lida em 01/12/2026). Em outro texto, a Bessemer trata o CLTV como valor presente líquido e sugere vida conservadora de *"three to four years for SMB customers, and five to seven for enterprise"* ([Bessemer, cloud metrics](https://www.bvp.com/atlas/cloud-computing-metrics)).

**Stripe Billing.** *"Subscriber lifetime value is calculated by dividing the average revenue per user (ARPU) by the subscriber churn rate"*, com o exemplo de US$ 500 ÷ 9% = US$ 5.555 ([Stripe Docs](https://docs.stripe.com/billing/subscriptions/analytics), seção "Subscriber lifetime value (LTV)"). Sem margem bruta, e com o churn de assinantes que o próprio Stripe calcula.

| Fonte | Numerador do LTV | Churn usado | Margem bruta |
|---|---|---|---|
| [Benchmarkit](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf) | ARR médio por conta | "Churn Rate", sem especificar | Sim |
| [Bessemer](https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business) | Lucro por cliente por ano | Churn anual médio, convertido em anos de vida | Sim (lucro) |
| [Stripe](https://docs.stripe.com/billing/subscriptions/analytics) | ARPU | Churn de assinantes dos últimos 30 dias | Não |

## Quanto muda a razão com a mesma base de clientes?

Um exemplo **sintético**, com números redondos. Nenhum número vem de cliente.

| Premissa do exemplo | Valor sintético |
|---|---|
| Clientes no início do ano | 200 |
| Receita por cliente | R$ 1.000 por mês (R$ 12.000 por ano) |
| Margem bruta | 80% |
| Clientes perdidos em 12 meses (churn de clientes) | 36, ou 18% |
| Receita perdida em 12 meses, porque saíram os menores (churn de receita) | 10% do ARR inicial |
| Churn mensal de assinantes, na conta do billing | 1,4% |
| CAC por cliente novo, vendas e marketing completos | R$ 20.000 |
| CAC por cliente novo, só mídia | R$ 6.000 |

| Fórmula aplicada | Conta | LTV | LTV/CAC (R$ 20.000) |
|---|---|---|---|
| Stripe (ARPU ÷ churn mensal de assinantes) | 1.000 ÷ 1,4% | R$ 71.429 | 3,6 |
| Benchmarkit, com churn de receita de 10% | 12.000 × 80% ÷ 10% | R$ 96.000 | 4,8 |
| Bessemer, vida = 1 ÷ churn de clientes de 18% | 9.600 ÷ 18% (vida de 5,6 anos) | R$ 53.333 | 2,7 |
| Bessemer, vida conservadora de 4 anos para SMB | 9.600 × 4 anos | R$ 38.400 | 1,9 |

A mesma empresa, no mesmo mês, tem LTV/CAC entre 1,9 e 4,8 segundo fórmulas publicadas por [Benchmarkit](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf), [Bessemer](https://www.bvp.com/atlas/cloud-computing-metrics) e [Stripe](https://docs.stripe.com/billing/subscriptions/analytics). Como ilustração: uma diretoria que lê 4,8 pode dobrar a verba, uma que lê 3,6 pode mantê-la e uma que lê 1,9 pode cortá-la. Nenhuma das quatro contas inventou regra. A diferença está no churn e na margem que cada uma usa: a linha do Stripe não tem margem, a da vida fixa de 4 anos nem usa churn, e na Benchmarkit, que não especifica o churn, usamos o de receita.

Uma quinta conta não aparece em relatório nenhum: o LTV da Benchmarkit dividido pelo CAC só de mídia dá 16. É o número que aparece quando o marketing calcula com o que tem acesso, e o salário do time comercial fica fora da conta, como mostra [CAC payback em SaaS](https://precisian.io/blog/pt-BR/posts/cac-payback-saas/).

## Por que o churn decide o LTV, e por que o marketing não o vê?

Porque o churn está no denominador, e uma diferença de poucos pontos nele vira uma diferença de anos na vida estimada. Com churn de 10%, a vida implícita é de dez anos; com 18%, de 5,6. A Bessemer avisa que *"it's difficult to know the true lifetime of a customer with limited churn data"* e que a métrica é *"more relevant to later-stage companies"* ([Bessemer, "The ABCs of health tech"](https://www.bvp.com/atlas/the-abcs-of-health-tech-key-metrics-to-know-and-grow-your-business)).

O churn mora no billing, e o próprio billing tem regras diferentes para quando ele acontece. O Stripe conta como churn a assinatura cancelada ou marcada como `unpaid`; a Paddle conta o cliente como perdido *"when their paid period ends instead of the moment they click cancel"* ([Paddle Developer](https://developer.paddle.com/concepts/retain/metrics), lido em 01/12/2026). O mesmo cancelamento cai em meses diferentes conforme a ferramenta. As quatro definições de churn e qual delas entra em cada conta estão em [churn rate em SaaS](https://precisian.io/blog/pt-BR/posts/churn-rate-saas/).

O marketing vê o lead, a oportunidade e o contrato assinado no CRM. Não vê o downgrade do mês 7 nem o cancelamento do mês 14. Por isso o LTV do marketing costuma depender de um número que o financeiro passou uma vez, sem a indicação de qual churn está dentro.

Um detalhe aritmético piora a situação em empresas que crescem dentro da base. Se a receita retida líquida, que a SaaS Capital calcula sobre a mesma coorte de clientes de um ano para o outro ([SaaS Capital, 22/09/2025](https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-private-saas-company/)), passa de 100%, o churn líquido fica negativo, e uma fórmula que divide por ele dá LTV negativo ou infinito. Por isso a conta só funciona com churn bruto, de clientes ou de receita, e quem troca para o líquido sem avisar quebra a série.

## Como o LTV/CAC em SaaS difere do LTV/CAC no e-commerce?

O nome é o mesmo e o problema é outro. No varejo, o cliente não cancela nada: ele para de comprar, e a conta certa é a coorte de pedidos observada, como descreve [LTV/CAC no e-commerce](https://precisian.io/blog/pt-BR/posts/ltv-cac-ecommerce/). Em SaaS, o fim é um evento datado no billing, e a distorção vem de qual taxa de churn se escolhe.

| Critério | LTV/CAC em SaaS | [LTV/CAC no e-commerce](https://precisian.io/blog/pt-BR/posts/ltv-cac-ecommerce/) |
|---|---|---|
| Fim do relacionamento | Cancelamento registrado no billing | Cliente para de comprar, sem registro |
| Forma usual do cálculo | Fórmula com taxa de churn | Coorte de pedidos com horizonte fixo |
| Principal fonte de distorção | Qual churn (clientes, receita, bruto, líquido) | Recompra no marketplace e conversão duplicada de plataforma |
| O que pesa no CAC | Folha de SDR e AE, além de mídia | Mídia, cupom e frete subsidiado |
| Onde mora o dado que decide | Billing e financeiro | ERP e pedidos de marketplace |

## O que o LTV/CAC não é?

Não é preditor confiável de crescimento por si só. Kyle Poyar, coautor do benchmark da High Alpha, escreveu *"Forget LTV:CAC, look at this instead"* e afirma que os dois melhores preditores *"are CAC payback period and net revenue retention (NRR)"*, a partir de uma base de *"nearly 5,000 software companies over nine years"* ([Growth Unhinged, 12/11/2025](https://www.growthunhinged.com/p/2025-saas-benchmarks-report)). É a opinião do autor sobre os dados dele, e vale como alerta: a razão esconde o tempo até o dinheiro voltar.

Também não é número de mercado. Não encontramos mediana publicada de LTV/CAC nos relatórios abertos de Benchmarkit, SaaS Capital, ChartMogul, High Alpha ou KeyBanc. O "três para um" que circula é regra de bolso, rastreada até David Skok no [post sobre e-commerce](https://precisian.io/blog/pt-BR/posts/ltv-cac-ecommerce/), e não mediana medida. Os relatórios que existem e como ler cada um estão em [métricas de SaaS: benchmarks públicos](https://precisian.io/blog/pt-BR/posts/metricas-saas-benchmarks/).

E não é métrica de canal, a menos que o contrato no billing esteja ligado à campanha que trouxe o lead. Sem essa ligação, "LTV/CAC do LinkedIn" é o LTV médio da empresa dividido pelo CAC do LinkedIn.

## Quando isso passa a importar na sua operação?

Quando o LTV/CAC entra na decisão de verba. Se o número aparece na apresentação ao conselho e na defesa de orçamento, alguém precisa ter escrito: qual churn (clientes ou receita, bruto ou líquido, mensal ou anual), com ou sem margem bruta, qual vida máxima, e qual CAC (só mídia ou vendas e marketing completos). Sem isso, o número do marketing e o do financeiro divergem sem que nenhum dos dois tenha errado a conta.

Importa mais ainda quando a pergunta desce ao canal: qual origem traz cliente que fica? Responder exige ligar o lead no CRM ao contrato no billing e à campanha na plataforma de mídia, com a mesma definição de churn para todos. O mapa completo dessas fontes está em [dados de marketing em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

Na Precisian, mídia, analytics e CRM entram no lake isolado por cliente, na infraestrutura da Precisian, e o billing entra como conexão adicional. A fórmula escolhida para LTV, churn e CAC fica registrada e versionada na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), e a IA, o BI ou a automação do próprio cliente consulta por MCP, API ou BI direto. A Precisian não entrega painel nem a leitura do número.

## O que este artigo não cobre?

Não traz LTV/CAC mediano de SaaS, brasileiro ou estrangeiro, porque não encontramos mediana publicada com metodologia. Não trata de LTV com desconto a valor presente além da menção da Bessemer, nem de modelos preditivos de churn, que pedem histórico por cliente e merecem texto próprio.

Se o LTV/CAC da sua empresa existe em duas versões, uma do marketing e outra do financeiro, o primeiro passo é descobrir qual churn está em cada uma. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=ltv-cac-saas&utm_content=texto), sem compromisso de contrato.
