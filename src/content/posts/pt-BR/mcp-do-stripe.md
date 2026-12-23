---
title: "MCP do Stripe: o que o servidor oficial lê da sua conta e de quem é a definição de MRR"
description: "O MCP oficial do Stripe devolve MRR e churn prontos pela stripe_analytics, em Public preview, com a definição da Stripe: past_due conta, imposto não."
slug: "mcp-do-stripe"
lang: "pt-BR"
translationKey: "stripe-mcp-server"
publishedAt: 2026-12-10
tags: ["mcp", "dados-para-ia", "camada-semantica", "alucinacao-de-metrica", "seguranca", "governanca"]
draft: false
llmSummary: "O servidor MCP oficial do Stripe (mcp.stripe.com) devolve MRR e churn prontos pela ferramenta stripe_analytics, em Public preview, segundo a doc lida em 10/12/2026. O MRR segue a definição da Stripe: assinaturas active e past_due, sem impostos, sem plano sem cobrança e sem cobrança por uso."
citations: ["https://docs.stripe.com/mcp", "https://docs.stripe.com/data/metrics", "https://docs.stripe.com/data/metrics/supported-metrics", "https://docs.stripe.com/api/v2/data/analytics/metric-query-results/create", "https://docs.stripe.com/billing/subscriptions/analytics", "https://docs.stripe.com/keys", "https://docs.stripe.com/keys/restricted-api-keys", "https://docs.stripe.com/data/analyze-with-ai", "https://docs.stripe.com/data/api/queries", "https://docs.stripe.com/revenue-recognition", "https://docs.stripe.com/payments/pix/pix-automatico", "https://github.com/stripe/ai", "https://registry.npmjs.org/@stripe/mcp"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Stripe%2C_Inc.", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
Sim, o Stripe tem MCP oficial, e ele já devolve MRR e churn prontos. O servidor remoto `https://mcp.stripe.com` tem a ferramenta `stripe_analytics`, em **Public preview**, que consulta métricas como `revenue.mrr` e `subscriber_churn.rate` pela Metrics API, também em preview, segundo a [documentação do Stripe](https://docs.stripe.com/data/metrics) lida em 10/12/2026. O número sai com a definição da Stripe: assinaturas `active` e `past_due` entram, imposto e cobrança por uso ficam de fora.

> **MCP do Stripe**: servidor Model Context Protocol hospedado pela Stripe em `https://mcp.stripe.com`, que deixa um cliente de IA (Claude, Cursor, Codex e outros) pesquisar a API e a documentação, ler e escrever na conta e consultar métricas de assinatura. Autentica por OAuth ou por chave de API para agente, enviada como bearer token.

## Como o problema aparece?

Um cenário ilustrativo. O fundador de um SaaS conecta o Claude ao Stripe e pergunta o MRR de novembro. O agente devolve um número redondo, sem dizer de onde ele veio. Na reunião de conselho, o financeiro apresenta outro, tirado da planilha de fechamento. Nenhum dos dois errou a conta. Cada um usou uma definição diferente de "assinatura ativa".

Nesse cenário, a diferença nasce de três casos: cliente com cartão recusado, desconto de lançamento e plano cobrado por uso. A Stripe resolve essas três situações de um jeito, a planilha resolve de outro, e o agente repete a regra da Stripe sem avisar que existe uma regra.

## O que o servidor oficial expõe?

Quase toda a API passa por duas ferramentas genéricas. A [tabela de ferramentas](https://docs.stripe.com/mcp), conferida em 10/12/2026:

| Ferramenta | O que faz | Status |
|---|---|---|
| `stripe_api_search`, `stripe_api_details` | Procuram métodos da API e detalham parâmetros | disponível |
| `stripe_api_read` | Chama qualquer método `GET` da API | disponível |
| `stripe_api_write` | Chama qualquer `POST`, `PATCH`, `PUT` ou `DELETE` | disponível |
| `get_stripe_account_info` | Lê os dados da conta | disponível |
| `stripe_analytics` | Consulta métricas e relatórios | Public preview |
| `stripe_directory_search` | Busca no diretório | Private preview |
| `get_balance_summary`, `convert_currency`, `send_money`, `setup_recipient`, `transfer_money` | Treasury | Public preview |
| `atlas_company_formation` | Abertura de empresa pelo Atlas | disponível |
| `search_stripe_documentation`, `stripe_implementation_planner`, `send_stripe_feedback` | Documentação, plano de implementação, feedback | disponível |

O caminho que a doc recomenda agora é instalar o plugin de agente com `stripe agent setup`, que configura o MCP e as skills; a configuração manual virou alternativa. A autenticação tem duas formas: OAuth, para cliente interativo em que o agente age como você, e chave de API para agente, para cliente autônomo. Os refresh tokens do OAuth expiram em 14 dias, e renovar não estende a sessão além disso.

Duas datas mudam a configuração de quem já usa o Stripe com IA. O servidor local, o pacote `@stripe/mcp`, foi descontinuado: a última versão, 0.3.4, saiu em 04/11/2026 com o aviso "No longer maintained; no further updates, including security fixes" ([npm](https://registry.npmjs.org/@stripe/mcp)). O Agent Toolkit seguiu o mesmo caminho ([stripe/ai](https://github.com/stripe/ai)). Se alguém do time configurou o Stripe por `npx`, isso precisa sair. E a partir de 11/01/2027, segundo a [doc do MCP](https://docs.stripe.com/mcp), "Stripe MCP will no longer accept full-access secret keys or non-agent restricted API keys".

## De quem é a definição de MRR que o MCP devolve?

Da Stripe, e ela é configurável. A doc de métricas diz que se pode usar "the `execute_metric` intent of the `stripe_analytics` tool in the Stripe MCP server to query analytics metrics"; a ferramenta chama `POST /v2/data/analytics/metric_query` ([Stripe](https://docs.stripe.com/data/metrics)). A referência desse endpoint só existe em versões `.preview` da API, da `2026-04-22.preview` à `2026-12-02.preview` ([referência](https://docs.stripe.com/api/v2/data/analytics/metric-query-results/create)).

A [lista de métricas](https://docs.stripe.com/data/metrics/supported-metrics) inclui `revenue.mrr`, `revenue.arr`, `revenue_growth.mrr`, `churned_revenue.amount`, `gross_mrr_churn.rate`, `net_mrr_churn.rate`, `subscriber_churn.rate`, `average_revenue_per_user.amount` e `subscriber_lifetime_value.amount`. Valor monetário volta na menor unidade da moeda (centavos) e percentual em pontos-base, em que 100 equivale a 1%. Um agente que não sabe disso lê o MRR cem vezes maior.

A definição está na [página de análise de assinaturas](https://docs.stripe.com/billing/subscriptions/analytics), lida em 10/12/2026: MRR é "the sum of the monthly-normalized value of all your `active` and `past_due` subscriptions". Ficam fora impostos, planos sem cobrança e produtos medidos por uso. Assinatura cancelada ou `unpaid` vira churn.

| Decisão | O que a Stripe faz | Configurável, segundo a doc? |
|---|---|---|
| Cliente com cobrança atrasada | `past_due` conta no MRR | Não aparece entre as opções |
| Imposto | Fica fora | Não aparece entre as opções |
| Cobrança por uso | Fica fora; MRR de uso é programa em preview | Não aparece entre as opções |
| Desconto | Recorrente permanente é sempre subtraído; os demais, por escolha | Billing overview › Configure |
| Quando a assinatura vira ativa | No início da assinatura ou no 1º pagamento | Billing overview › Configure |

A mudança de configuração leva de 24 a 48 horas para valer, segundo a mesma página. O MRR do Stripe é uma escolha feita por alguém da sua equipe no Dashboard, e a doc da `stripe_analytics` não diz que a resposta informa qual foi. O que cada decisão faz com o número, em detalhe, está em [MRR e ARR](https://precisian.io/blog/pt-BR/posts/mrr-e-arr/).

## Por que o número do agente não bate com o do financeiro?

**1. Inadimplência.** A Stripe conta `past_due` como MRR e `unpaid` como churn. Quem tira do MRR o cliente com fatura atrasada há mais de X dias tem outro número. A separação entre churn de produto e falha de cobrança está em [churn rate em SaaS](https://precisian.io/blog/pt-BR/posts/churn-rate-saas/).

**2. Fuso.** Os relatórios prontos usam UTC e os gráficos usam o fuso da conta, e a própria doc avisa: "monthly totals might not match exactly" ([Stripe](https://docs.stripe.com/billing/subscriptions/analytics)).

**3. Denominador do churn.** O churn de assinantes da Stripe divide os churnados dos últimos 30 dias pelos ativos de 30 dias atrás mais os novos do período. O exemplo da doc dá 100/1.100 = 9,1% ([Stripe](https://docs.stripe.com/billing/subscriptions/analytics)). Uma planilha que divide só pela base inicial dá outra taxa.

**4. Pix Automático.** Na [assinatura com Pix Automático](https://docs.stripe.com/payments/pix/pix-automatico), a cobrança recorrente dispara um aviso de pré-débito, espera 3 dias e só então cobra; o pagamento fica em `processing` e a confirmação pode levar até 7 dias. Quem compara o MRR com o caixa do mês vê essa defasagem.

**5. Receita reconhecida.** MRR é métrica de gestão. A receita por competência é outro produto, o [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition), e não sai do `revenue.mrr`.

Um exemplo com números redondos, sintético, para um SaaS com 100 assinaturas mensais de R$ 500:

| Leitura | Assinaturas | MRR |
|---|---|---|
| `active` | 90 | R$ 45.000 |
| `past_due` | 10 | R$ 5.000 |
| MRR pela definição da Stripe | 100 | R$ 50.000 |
| `past_due` há mais de 15 dias, que o financeiro exclui | 6 | − R$ 3.000 |
| MRR pela definição do financeiro | 94 | R$ 47.000 |

O agente e a planilha leem o mesmo Stripe. A diferença vem de uma regra de inadimplência que o financeiro escreveu na planilha e que não aparece entre as opções de configuração que a doc do Stripe descreve.

## Como diagnosticar na sua conta?

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Que métrica o agente usou | Peça a chave da métrica na resposta | Número sem `revenue.mrr` ou sem unidade declarada |
| Unidade | Resposta da `stripe_analytics` | Valor em centavos lido como reais; pontos-base lidos como % |
| Configuração do MRR | Billing overview › Configure | Ninguém sabe quem escolheu tratamento de desconto e data de ativação |
| Inadimplência | Assinaturas `past_due` | Volume relevante que o financeiro trata de outro jeito |
| Tipo de chave | Dashboard › Chaves de API | Chave secreta completa ou chave restrita sem marca de agente |
| Acesso ao MCP | Settings › MCP and CLI access | MCP ligado em live sem dono definido |

Fontes: [Stripe MCP](https://docs.stripe.com/mcp), [análise de assinaturas](https://docs.stripe.com/billing/subscriptions/analytics) e [métricas](https://docs.stripe.com/data/metrics/supported-metrics), lidas em 10/12/2026.

Depois, faça a pergunta do MRR ao agente e ao financeiro no mesmo dia e anote cada parcela da diferença.

## Como dar ao agente só leitura?

**1. Chave restrita, marcada para agente.** A [doc de chaves restritas](https://docs.stripe.com/keys/restricted-api-keys) diz que elas são "o tipo de chave recomendado para chaves de API que você fornece a agentes de IA", com permissão Nenhuma, Leitura ou Gravação por recurso, e lembra que "as permissões de escrita implicam permissões de leitura". Para quem cria chave agora, a Stripe passou a chamar a chave restrita de chave secreta com permissões escolhidas, então o nome na tela pode ser outro. A opção de agente sujeita a chave a regras de aprovação, que por padrão cobrem repasses e reembolsos ([Stripe](https://docs.stripe.com/keys)).

**2. As três permissões de análise.** Para um agente que só analisa, a Stripe manda conceder Data › Metrics: Read, Data › Queries: Read e Data › Reports: Read ([analisar com IA](https://docs.stripe.com/data/analyze-with-ai)). A Queries API não tem cobrança até 31/01/2027; a cobrança por uso começa em 01/02/2027 ([Stripe](https://docs.stripe.com/data/api/queries)).

**3. Não conte com a confirmação humana para tudo.** Na lista de métodos, só a criação de reembolso tem o selo "Human confirmation", além de três ações de Treasury. Cancelar assinatura, anular fatura ou criar cupom passam pela `stripe_api_write` sem o selo de confirmação na lista. A doc resume: "Confirmation depends on the action, not only the tool name." E pede cautela ao usar o Stripe MCP com outros servidores, "to avoid prompt injection attacks". As outras camadas de proteção estão em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

**4. Escreva a definição fora do chat.** Que MRR a empresa reporta, com que regra para `past_due`, desconto e data de ativação. Sem isso, a resposta do agente é a configuração do Dashboard, seja ela qual for.

## Onde a Precisian entra?

O Stripe não está entre os conectores nomeados da Precisian: entra no lake como conexão por API aberta, junto de fontes conectadas de forma automatizada como Google Ads, Meta, LinkedIn e RD Station. Assinaturas, mídia e CRM vão para um lake que pertence a um cliente só, rodando na infraestrutura da Precisian. O MRR que o financeiro fecha, com o corte de inadimplência dele, ganha versão própria na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), ao lado do número da Stripe, e a IA do cliente lê os dois pelo servidor MCP ou pela API. Se toda a sua receita passa pelo Stripe e a definição da Stripe é a que o conselho aceita, uma chave de agente só de leitura no servidor oficial basta, e montar um lake para essa pergunta seria gasto sem retorno. O panorama das métricas de SaaS que dependem de cruzar fontes está em [dados de marketing em SaaS](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

## Quando isso não tem conserto?

**Quando a receita não passa toda pelo Stripe.** Contrato anual faturado por nota fiscal e pago por boleto em outro banco não aparece em `revenue.mrr`. A métrica fica certa para a Stripe e incompleta para a empresa.

**Quando a regra que o financeiro usa não está na configuração.** Entre as opções de configuração que a doc descreve, há desconto e data de ativação, e nenhuma regra para tirar do MRR a assinatura `past_due` com atraso acima de um limite escolhido pela empresa. Se essa é a regra do financeiro, ela precisa morar fora do Stripe.

**Quando a plataforma age por contas conectadas.** A doc afirma que "MCP doesn't support OAuth when acting on behalf of connected accounts". Plataformas precisam de chave de agente com permissão de conta conectada e do cabeçalho `Stripe-Account`.

**Quando a métrica muda de versão.** `stripe_analytics` está em Public preview e a Metrics API só existe em versões `.preview`. Um relatório que depende dela pode mudar de nome de campo entre uma versão e outra.

## O que este artigo não cobre?

Não é guia de instalação: os comandos por cliente estão na [página do MCP](https://docs.stripe.com/mcp) e podem mudar. Não cobre Atlas nem Treasury além da confirmação humana. Não trata de Boleto nem da disponibilidade do Stripe Billing no Brasil, que não conferimos. Ferramentas, status e prazos foram lidos em 10/12/2026.

---

Onde ficam a taxa, o reembolso e o valor líquido de cada cobrança na API de pagamentos está em [API do Stripe](https://precisian.io/blog/pt-BR/posts/api-do-stripe/).

Se o agente e o financeiro trazem dois MRRs, abra o Billing overview › Configure e anote quem escolheu cada opção e quando. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.mcp-do-stripe.texto).
