---
title: "MRR e ARR: a definição única antes de entregar a métrica para a IA"
description: "MRR é a receita recorrente mensal normalizada; ARR, a mesma anualizada. Desconto, plano anual, trial e inadimplência mudam o número antes da IA ler."
slug: "mrr-e-arr"
lang: "pt-BR"
translationKey: "mrr-e-arr"
publishedAt: 2026-12-01
tags: ["segmento-saas", "camada-semantica", "alucinacao-de-metrica", "dados-para-ia", "contrato-de-dados"]
draft: false
llmSummary: "MRR é a soma do valor mensal normalizado das assinaturas; ARR é esse valor anualizado. O Stripe inclui assinaturas past_due e deixa o desconto configurável; a Paddle conta a troca para plano anual como upgrade. Sem definição escrita, a IA escolhe sozinha qual MRR calcular."
citations: ["https://docs.stripe.com/billing/subscriptions/analytics", "https://developer.paddle.com/concepts/retain/metrics", "https://www.bvp.com/atlas/cloud-computing-metrics", "https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/", "https://arxiv.org/abs/2604.25149"]
about: ["https://en.wikipedia.org/wiki/Recurring_revenue", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: regua
---
MRR (receita recorrente mensal) é a soma do valor mensal normalizado das assinaturas em vigor, e ARR (receita recorrente anual) é esse valor anualizado, por convenção MRR × 12. O número só fica único depois de cinco decisões: desconto, plano anual, trial, inadimplência e cobrança avulsa. O [Stripe](https://docs.stripe.com/billing/subscriptions/analytics) define MRR como "the sum of the monthly-normalized value of all your `active` and `past_due` subscriptions" e deixa o desconto configurável (lido em 01/12/2026). Sem as decisões escritas, a IA calcula a versão que ninguém escolheu.

> **MRR**: soma, numa data de corte, do valor mensal normalizado de todas as assinaturas que a empresa decidiu considerar ativas, com regras declaradas para desconto, periodicidade, trial, inadimplência e cobrança não recorrente. **ARR**: o mesmo valor anualizado. Os dois são métricas de gestão, não receita contábil nem caixa.

## Como o MRR é calculado na prática?

Pela normalização de cada assinatura para um valor mensal, somada numa data de corte.

O exemplo da documentação do Stripe: 100 assinantes no plano A, de US$ 100 por mês, e 50 no plano B, de US$ 600 por ano, dão um MRR de "(100 subscribers x 100 USD) + (50 subscribers x (600 USD / 12)) = 12,500 USD" ([Stripe](https://docs.stripe.com/billing/subscriptions/analytics), lido em 01/12/2026). A Paddle faz o mesmo: "Paddle converts all subscription periods (monthly, quarterly, annual) into monthly values" ([Paddle](https://developer.paddle.com/concepts/retain/metrics), lido em 01/12/2026).

A variação do MRR num período se decompõe em cinco movimentos, na nomenclatura do Stripe: MRR novo, reativação, expansão, contração e churn, mais um ajuste cambial para quem cobra em mais de uma moeda. No exemplo da mesma página, um MRR de US$ 1.000 termina o período em US$ 1.045 depois de um cliente novo (+100), um upgrade (+50), um downgrade (−40), um churn (−60) e uma desvalorização de moeda (−5) ([Stripe](https://docs.stripe.com/billing/subscriptions/analytics), seção "MRR growth", lido em 01/12/2026).

Essa decomposição é a base da retenção de receita. Se a classificação de um movimento muda, a NRR muda junto, como mostra o post sobre [churn rate em SaaS](https://precisian.io/blog/pt-BR/posts/churn-rate-saas/).

## Quais decisões mudam o valor do MRR?

Cinco, e cada ferramenta de billing toma algumas delas por você, de um jeito diferente da vizinha.

| Decisão | O que o Stripe faz | O que a Paddle faz | O que a sua empresa precisa escrever |
|---|---|---|---|
| Desconto | Configurável: **Subtract recurring discounts from MRR** e **Subtract one-time discounts from MRR**; desconto recorrente permanente é sempre subtraído | A página de métricas não documenta | Se o cupom de entrada reduz o MRR, e por quanto tempo |
| Plano anual | Divide o valor anual por 12 | Normaliza para mês e conta a troca para o anual como upgrade | Se o desconto do anual é contração ou não |
| Trial | Itens em trial ficam fora do MRR; no trial legado (`trial_end`), a assinatura inteira fica fora | A página de métricas não documenta | Quando o cliente passa a contar |
| Inadimplência | `past_due` conta no MRR; `unpaid` ou cancelada vira churn | O churn é registrado quando o período pago termina, não no clique de cancelar | Por quantos dias de atraso o cliente ainda é MRR |
| Cobrança não recorrente e uso | Exclui imposto, plano gratuito e produto medido por uso | A página de métricas não documenta | Se implantação, serviço e consumo variável entram |

Fontes: [Stripe](https://docs.stripe.com/billing/subscriptions/analytics) e [Paddle](https://developer.paddle.com/concepts/retain/metrics), lidos em 01/12/2026.

A troca de plano mensal por anual separa as duas ferramentas. Na Paddle, o cliente que troca o plano mensal pelo anual entra como upgrade, "even if there may be less monthly revenue but more total value" ([Paddle](https://developer.paddle.com/concepts/retain/metrics), lido em 01/12/2026). No Stripe, a mesma troca reduz o valor mensal normalizado. E o Stripe ainda permite escolher quando o assinante passa a ser ativo: "At the start of the subscription" ou "When the first payment is received", com mudança de configuração levando de 24 a 48 horas para aparecer ([Stripe](https://docs.stripe.com/billing/subscriptions/analytics)).

A implantação é a decisão que nenhuma das duas documentações toma por você. Pela definição do Stripe, entra no MRR o valor de assinatura; uma taxa de implantação cobrada como fatura avulsa não é assinatura. Se a sua empresa dilui a implantação em mensalidades mais altas nos primeiros meses, ela vira MRR e, quando sai, aparece como contração.

## Quanto o mesmo cliente muda de MRR conforme a definição?

Um exemplo **sintético**, com números redondos, de um SaaS B2B no fim de um mês. Nenhum número vem de cliente.

| Base | Clientes | Valor |
|---|---|---|
| Plano mensal, preço cheio | 70 | R$ 1.000 por mês |
| Plano mensal com cupom de 50% nos três primeiros meses | 10 | R$ 500 por mês, até o 3º mês |
| Plano anual pago à vista, com 20% de desconto | 20 | R$ 9.600 por ano |
| Plano mensal com fatura vencida há 20 dias | 10 | R$ 1.000 por mês |
| Em trial | 5 | R$ 1.000 por mês depois do trial |

| Definição | Regra | Conta | MRR | ARR (× 12) |
|---|---|---|---|---|
| A: permissiva | Desconto não subtraído, inadimplente conta, anual ÷ 12 | 70 × 1.000 + 10 × 1.000 + 20 × 800 + 10 × 1.000 | R$ 106.000 | R$ 1.272.000 |
| B: conservadora | Desconto subtraído, inadimplente fora, anual ÷ 12 | 70 × 1.000 + 10 × 500 + 20 × 800 | R$ 91.000 | R$ 1.092.000 |
| C: soma das faturas pagas no mês | O que sai de somar a tabela de faturas | 70 × 1.000 + 10 × 500 + 9.600 por anual que renovou no mês | R$ 75.000 a R$ 267.000 | depende do mês |

Entre A e B, o ARR muda em cerca de um sexto sobre a mesma base de clientes, no mesmo dia, sem que nenhum cliente tenha mudado de plano.

A definição C não é MRR, mas é a que aparece quando alguém, pessoa ou agente, pergunta "quanto faturamos de recorrência em novembro?" a uma tabela de faturas. Se alguns clientes anuais renovaram no mês, ela soma o ano inteiro deles de uma vez; se nenhum renovou, a parcela anual vale zero. Anualizar esse número multiplica um acaso de calendário por doze.

## Qual é a diferença entre MRR, ARR, CMRR e receita?

| Métrica | O que mede | Onde mora | Quem costuma usar |
|---|---|---|---|
| MRR | Valor mensal normalizado das assinaturas numa data | Billing | Operação, growth, RevOps |
| ARR | MRR anualizado | Billing ou planilha de board | Board, investidor |
| CMRR | MRR mais contratos assinados que ainda não começaram, menos churn conhecido | Billing + CRM | Bessemer recomenda como métrica principal |
| Receita reconhecida | Receita contábil do período | ERP e contabilidade | Financeiro, auditoria |
| Caixa | Dinheiro recebido | Banco e conciliação | Tesouraria |

A Bessemer define o CMRR como a métrica que "includes all MRR, plus signed contracts currently committed… and minus churn", e escreve que "in almost every case, CMRR is the single most effective metric" ([Bessemer](https://www.bvp.com/atlas/cloud-computing-metrics), lida em 01/12/2026). O CMRR exige juntar o billing com o contrato assinado no CRM, que são duas fontes.

Receita reconhecida segue a norma contábil, e o marketing mede outra coisa no mesmo período, que é o problema de [marketing e financeiro nunca fecharem o mesmo número de receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/).

## O que MRR e ARR não são?

MRR não é faturamento do mês: plano anual pago à vista entra como um doze avos, não como o valor recebido. ARR não é receita contratada para os próximos doze meses: um cliente mensal que cancela amanhã está no ARR de hoje. E nenhum dos dois é norma: não encontramos norma que padronize o cálculo, e cada billing documenta o seu.

Em produto de IA vendido por consumo, até o que conta como recorrente está em disputa. Kyle Poyar, no relatório da ChartMogul, propôs tratar como receita séria só a de clientes que pagaram pelo menos US$ 250 e citou contratos com saída em três meses em que 70% a 80% dos clientes saem ([ChartMogul](https://chartmogul.com/reports/saas-retention-the-ai-churn-wave/), 10/12/2025). É opinião do autor, não regra, e mostra que o "ARR" de uma empresa de IA pode carregar receita que não se repete.

## Por que a IA erra o MRR quando ninguém escreveu a definição?

Porque o banco guarda assinaturas, faturas e cupons, e nenhuma tabela guarda a regra que transforma isso em MRR.

Pergunte a um agente com acesso ao billing "qual foi o nosso MRR em novembro". Ele precisa decidir sozinho se soma faturas ou assinaturas, se divide o anual por doze, se tira o cupom, se conta o inadimplente. Cada escolha é defensável, e a resposta sai limpa, sem aviso de que outra escolha daria outro número. Esse é o mecanismo da [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/): conta certa sobre uma definição que a empresa nunca escreveu.

Dar a definição ao modelo muda o resultado de forma mensurável. Num teste pareado publicado em abril de 2026, com três modelos de fronteira, fornecer as definições de negócio elevou a acurácia das respostas de 45,5–50,5% para 67,7–68,7% ([Rumiantsau e Fokeev, arXiv](https://arxiv.org/abs/2604.25149)). O teste não era sobre MRR, mas sobre o mesmo mecanismo: o que o esquema não codifica, o modelo adivinha.

A definição útil cabe numa página e responde, no mínimo: data de corte e fuso; quais status contam como ativo; como o anual e o trimestral são normalizados; se e como o desconto é subtraído; quantos dias de atraso tiram o cliente do MRR; o que acontece com implantação, serviço e uso variável; e qual câmbio vale para contrato em outra moeda. Escrita, versionada e lida pela IA antes de calcular, ela é o que a [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/) guarda.

## Quando isso passa a importar na sua operação?

Quando existe mais de um lugar que responde "qual é o nosso MRR". O billing tem um número; a planilha do board, outro; o CRM, um terceiro, somando contratos ganhos. A partir do segundo, a diferença entre eles precisa de uma regra, ou cada reunião começa com a reconciliação.

Importa também porque o MRR alimenta as métricas de cima. O CAC payback usa ARR novo no denominador, como mostra [CAC payback em SaaS](https://precisian.io/blog/pt-BR/posts/cac-payback-saas/); a NRR compara MRR de coorte; o LTV divide receita por churn. Uma escolha diferente de desconto ou de inadimplência propaga para todas, e as comparações com os [benchmarks públicos de métricas de SaaS](https://precisian.io/blog/pt-BR/posts/metricas-saas-benchmarks/) ficam ainda mais frágeis. O mapa completo do segmento está em [dados de marketing em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

## Onde a Precisian entra?

A Precisian recebe mídia, GA4 e RD Station num data lake isolado por cliente, na infraestrutura dela; o billing entra no mesmo lake como conexão adicional. A definição de MRR e ARR que a empresa escolheu fica versionada na camada semântica, e a IA, o BI ou a automação do próprio cliente consulta por MCP, API ou BI direto. As definições da camada semântica são do cliente, como o dado. A Precisian não decide qual definição é a certa e não entrega painel.

## O que este artigo não cobre?

Não traz regra contábil de reconhecimento de receita de assinatura, que é assunto do financeiro e da auditoria. Não descreve billing brasileiro: as documentações citadas são do Stripe e da Paddle, as duas abertas e com definição escrita. E não trata do MRR de uso, que o Stripe mantém fora do MRR padrão e oferece como recurso em prévia ("Usage MRR") ([Stripe](https://docs.stripe.com/billing/subscriptions/analytics), lido em 01/12/2026).

Quando o MRR vem pronto do Stripe, a definição é a dele; o que o servidor MCP devolve está em [MCP do Stripe](https://precisian.io/blog/pt-BR/posts/mcp-do-stripe/).

O que a API de pagamentos do Stripe devolve, e por que o MRR não sai dela, está em [API do Stripe](https://precisian.io/blog/pt-BR/posts/api-do-stripe/).

Se o MRR do billing e o da planilha do board não batem, o primeiro passo é escrever as cinco decisões acima e recalcular os dois com elas. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=mrr-e-arr&utm_content=texto), sem compromisso de contrato.
