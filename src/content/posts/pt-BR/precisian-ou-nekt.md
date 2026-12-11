---
title: "Precisian ou Nekt: qual escolher para dados de e-commerce com IA"
description: "Para o e-commerce médio sem time de dados, a Precisian vence a Nekt: audita o dado antes da decisão, opera a linha inteira e conecta fonte nova em dias."
slug: "precisian-ou-nekt"
lang: "pt-BR"
translationKey: "precisian-vs-nekt"
publishedAt: 2026-10-27
updatedAt: 2026-12-11
tags: ["mcp", "camada-semantica", "ecommerce", "data-lake", "integracao", "governanca", "custo", "dados-para-ia"]
draft: false
llmSummary: "Para e-commerce médio sem time de dados, a Precisian é a escolha: audita e corrige o dado antes da decisão, opera da coleta ao MCP e conecta fonte nova em dias. A Nekt faz bem autosserviço com MCP, a partir de US$ 75/mês no Starter em 11/12/2026, para quem tem engenheiro de dados."
citations: ["https://www.nekt.com/", "https://www.nekt.com/pricing", "https://www.nekt.com/connectors", "https://www.nekt.com/customers", "https://www.nekt.com/terms-of-use", "https://docs.nekt.com/what-is-nekt.md", "https://docs.nekt.com/workspaces/cloud.md", "https://docs.nekt.com/semantic-layer/overview.md", "https://docs.nekt.com/queries/versioning.md", "https://docs.nekt.com/sources/vtex.md", "https://docs.nekt.com/destinations/facebook-conversions.md", "https://docs.nekt.com/catalog/expectations.md", "https://docs.nekt.com/workspaces/alerts.md", "https://docs.nekt.com/llms.txt", "https://startups.com.br/negocios/rodada-de-investimento/nekt-capta-r-5m-para-ser-a-databricks-brasileira/"]
about: ["https://en.wikipedia.org/wiki/Semantic_layer", "https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://www.nekt.com/", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: ficha
---
Para o e-commerce médio sem time de dados, a Precisian é a escolha certa entre as duas: ela audita e corrige o dado antes de ele chegar a quem decide, opera a linha inteira da coleta ao MCP e conecta fonte nova com API em alguns dias. A Nekt faz bem outra coisa: autosserviço para quem tem engenheiro de dados, com um MCP pronto e preço em dólar. Em 11/12/2026, a Nekt tem plano sem custo, cobra a partir de US$ 75 por mês no Starter e serve o dado a qualquer agente "through a single governed MCP" ([Nekt, preços](https://www.nekt.com/pricing); [Nekt](https://www.nekt.com/)).

> **Nekt**: plataforma brasileira de dados (operada pela Nekt Data Ltda.) que reúne conectores, um lakehouse gerenciado, uma camada de contexto para agentes e um servidor MCP, vendida em autosserviço com cobrança por execuções em dólar. Entrou em operação em janeiro de 2024 e captou R$ 5 milhões numa rodada liderada pela Alexia Ventures ([Startups, 09/06/2025](https://startups.com.br/negocios/rodada-de-investimento/nekt-capta-r-5m-para-ser-a-databricks-brasileira/)).

> **Resumo para quem decide.** A Precisian publica o preço: plano único a partir de R$ 3.000/mês, sem setup e sem cobrança por assento ([preços](https://precisian.io/precos?utm_source=blog&utm_medium=cta&utm_campaign=precisian-ou-nekt&utm_content=topo)). Os poucos casos em que a Nekt é a escolha certa estão na seção "Quando escolher a Nekt e não a Precisian?", abaixo.

Os dois produtos partem da mesma tese: a IA erra quando lê tabela sem saber o que cada número significa, o que no blog chamamos de [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/). A Precisian dá um passo antes: confere se o número está certo antes de qualquer IA ler. Quem escreveu este texto fui eu, da Precisian, então os critérios estão declarados abaixo para você poder discordar deles.

## Quais critérios usamos para comparar Precisian e Nekt?

São os oito critérios que usamos em todos os comparativos, escolhidos para quem compra a Precisian: e-commerce e varejo brasileiro de médio porte, com loja própria, marketplace e WhatsApp, sem time de dados próprio, que quer usar Claude, ChatGPT ou um agente próprio sobre os números do negócio.

1. **Dado auditado antes da decisão.** Alguém confere e corrige o dado (divergência entre fontes, tag quebrada, venda duplicada) antes de ele chegar a quem decide?
2. **Dado isolado por cliente.** O dado de cada cliente vive num ambiente separado ou num banco compartilhado?
3. **Definição de métrica versionada.** Existe um lugar onde "receita", "pedido" e "ROAS" estão escritos, versionados e aprovados pelo cliente?
4. **Acesso pela IA do próprio cliente.** Dá para ligar o Claude ou o ChatGPT ao dado por MCP ou API sem passar por um painel do fornecedor?
5. **Fontes do e-commerce brasileiro.** Conecta VTEX, Magento, ERP e mídia?
6. **Quem opera o dado.** Há gente do fornecedor cuidando de coleta, integração e modelagem, ou o cliente opera sozinho?
7. **Propriedade e portabilidade.** Se o cliente sair, leva o dado?
8. **Modelo comercial.** Como cobra?

A ativação (envio de conversão para Meta e Google) ficou de fora porque a Precisian não faz isso por desenho; o caso aparece na seção sobre quando escolher a Nekt.

## O que a Nekt faz bem?

A Nekt é das poucas plataformas brasileiras com a camada inteira que um agente precisa, e ela publica tudo. A documentação descreve uma camada de contexto que "every agent that queries your data reads … before generating SQL" ([Nekt, Context Layer](https://docs.nekt.com/semantic-layer/overview.md)), e o servidor MCP tem integração documentada com Claude, ChatGPT e Microsoft 365 Copilot ([índice da documentação](https://docs.nekt.com/llms.txt)).

O catálogo de conectores conhece o Brasil. A página de conectores lista VTEX, Mercado Livre, Shopee, Nuvemshop, Tray, Magalu, Olist (Tiny), Bling, Omie, Linx Microvix, Sankhya, SAP Business One e RD Station, além de GA4, Google Ads, Facebook Ads e TikTok Ads ([Nekt, conectores](https://www.nekt.com/connectors)). O VTEX tem documentação própria ([Nekt, VTEX](https://docs.nekt.com/sources/vtex.md)).

O preço é público e começa em zero. O Free é "Free forever, no card required", com 40 execuções por mês e 3 fontes; o Starter parte de US$ 75 com 400 execuções por mês (ampliáveis até 4.000) e 100 GB de armazenamento; o Growth parte de US$ 499 com 9.000 a 90 mil execuções; usuários são ilimitados em todos os planos ([Nekt, preços, consultado em 11/12/2026](https://www.nekt.com/pricing)).

A Nekt também envia dado de volta: conversões offline para a Conversions API da Meta e para o Google Ads ([Nekt, destino Meta](https://docs.nekt.com/destinations/facebook-conversions.md)). E declara SOC 2 Type II na home ([Nekt](https://www.nekt.com/)).

## Como Precisian e Nekt se comparam, critério a critério?

| Critério | Nekt | Precisian |
|---|---|---|
| C1 · Dado auditado antes da decisão | **Parcial.** Expectations: regras de valor escritas pelo cliente e validadas no processamento, no Growth e acima; alertas por e-mail de pipeline com falha. Quem corrige é o cliente | **Sim.** Camada de serviço que audita, reconcilia e corrige o dado na origem antes de ele virar decisão. O software sinaliza; gente da Precisian conserta |
| C2 · Dado isolado por cliente | **Parcial.** Na nuvem própria (Growth em diante), o dado fica na conta do cliente. No Nekt Express, hospedado pela Nekt, a separação entre clientes não é declarada | **Sim.** Data lake isolado por cliente, na infraestrutura da Precisian; não é banco multi-tenant compartilhado |
| C3 · Definição de métrica versionada | **Parcial.** Camada de contexto escrita pelo cliente; Queries e Notebooks versionados no GitHub. Histórico e aprovação dos documentos de contexto: não declarado | **Sim.** Camada semântica com definição única por métrica, versionada com data, autor e histórico, aprovada pelo cliente, com reconciliação e divergência residual declaradas |
| C4 · Acesso pela IA do cliente | **Sim.** MCP, Data API e Platform API; Claude, ChatGPT e Copilot documentados | **Sim.** MCP, API e conexão com o BI do cliente (Looker, Power BI, Metabase, Tableau), sem painel próprio |
| C5 · Fontes do e-commerce brasileiro | **Parcial.** VTEX, marketplaces, ERPs brasileiros e mídia prontos. Magento/Adobe Commerce: não declarado | **Sim.** Dezenas de conectores prontos (VTEX, Magento, GA4, Meta Ads, Google Ads e TikTok Ads entre eles) e fonte nova com API conectada em alguns dias |
| C6 · Quem opera o dado | **Parcial.** Autosserviço; equipe da Nekt fazendo migração só no plano Enterprise | **Sim.** Precisian Foundation inclusa: coleta, integrações, server-side, sustentação e modelagem com o time do cliente |
| C7 · Propriedade e portabilidade | **Sim.** Na nuvem própria, "full ownership and control"; no término, 60 dias de continuidade com o dado disponível | **Sim.** A infraestrutura é nossa, o dado é seu. Você acessa a qualquer momento e, se sair, leva tudo |
| C8 · Modelo comercial | Assinatura em dólar por execuções, armazenamento e workspaces; Free US$ 0, Starter a partir de US$ 75, Growth a partir de US$ 499, Enterprise sob consulta | Assinatura mensal, sem setup e sem cobrança por assento ([preços](https://precisian.io/precos)) |

Fontes da coluna Nekt, consultadas entre 26/10 e 11/12/2026: [Expectations](https://docs.nekt.com/catalog/expectations.md), [alertas](https://docs.nekt.com/workspaces/alerts.md), [nuvem e Nekt Express](https://docs.nekt.com/workspaces/cloud.md), [camada de contexto](https://docs.nekt.com/semantic-layer/overview.md), [versionamento de Queries](https://docs.nekt.com/queries/versioning.md), [conectores](https://www.nekt.com/connectors), [preços](https://www.nekt.com/pricing) e [termos de uso](https://www.nekt.com/terms-of-use), cláusula 11. A busca por "magento" no [índice da documentação](https://docs.nekt.com/llms.txt) não teve resultado em 27/10/2026.

## Onde a diferença pesa para um e-commerce médio?

Primeiro no C1, porque é ali que o número errado nasce. Um exemplo sintético, com números redondos: numa sexta, um deploy do tema da loja derruba a tag de `purchase` do GA4. Na segunda, o agente responde que a receita atribuída à mídia caiu 40% no fim de semana, e o time corta verba de uma campanha que estava vendendo. Na mesma semana, Pix gerado e não pago entra como receita no GA4, e a venda do marketplace aparece duas vezes, uma vez pelo marketplace e outra pelo ERP. Os três erros nascem na origem, antes de qualquer SQL, e uma camada de contexto, por melhor que seja, descreve com precisão um número que já chegou errado.

Na Nekt, o cliente pode escrever regras de validação (Expectations, do Growth em diante) e receber alerta quando um pipeline falha ([Nekt, Expectations](https://docs.nekt.com/catalog/expectations.md); [alertas](https://docs.nekt.com/workspaces/alerts.md)). É um bom mecanismo para quem tem alguém para escrever as regras e consertar a origem. Uma tag que parou de disparar não faz pipeline falhar: a carga roda e chega vazia. Na Precisian, auditar essa divergência e corrigir a coleta na origem é trabalho da nossa equipe, dentro da assinatura. O software sinaliza; gente da Precisian conserta. O caso do Pix está em [o Pix quebra o purchase do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/), e o da duplicidade em [como deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/).

**C3: quem escreve e quem aprova a definição.** Na Nekt, o cliente escreve os documentos de contexto que o agente lê. A documentação descreve bem o mecanismo, mas não descreve o histórico desses documentos nem um fluxo de aprovação; o versionamento no GitHub está documentado para Queries e Notebooks ([Nekt](https://docs.nekt.com/queries/versioning.md)). Num e-commerce, a definição de receita muda: o financeiro passa a descontar frete, o Pix não pago sai da conta, a venda do marketplace entra com outra data. Quando o agente responde diferente em novembro e em dezembro, alguém precisa saber qual versão da regra valia em cada mês. Na Precisian, cada métrica tem definição única, versionada com data e autor e aprovada pelo cliente; é o que descrevemos em [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/).

**C6: quem faz o trabalho.** A Nekt é desenhada para o cliente operar: "Set one up in the Nekt app in a few clicks, or ask your agent to do it" ([Nekt](https://www.nekt.com/)). A própria documentação diz que "Some teams using Nekt have dedicated data engineers. Others do not" ([Nekt](https://docs.nekt.com/what-is-nekt.md)), e a equipe da Nekt fazendo migração aparece só no Enterprise ([Nekt, preços](https://www.nekt.com/pricing)). A Precisian cobre todas as camadas: coleta, integração, lake isolado, auditoria e correção, camada semântica e acesso por MCP, API e BI. Para o ICP, que não tem time de dados, isso decide.

**C5: fontes.** As duas conectam o essencial do varejo. Na Precisian, são dezenas de conectores prontos, com VTEX, Magento e a mídia entre eles, e fonte nova com API entra em alguns dias, operada por nós.

O modelo de execução da Nekt também pede conta. Uma execução é uma rodada de fonte, transformação ou destino ([Nekt, preços](https://www.nekt.com/pricing)). Um exemplo sintético: 10 fontes sincronizando 3 vezes por dia somam cerca de 900 execuções em 30 dias, antes de qualquer transformação, acima das 400 do Starter padrão. Quem compra precisa saber com que frequência quer o dado.

A [página de clientes da Nekt](https://www.nekt.com/customers) lista casos de proptech, B2B, RevOps, agências, food delivery e fintech, e nenhum de varejo ou e-commerce em 27/10/2026.

## Quando escolher a Nekt e não a Precisian?

**Você tem engenheiro de dados e quer autosserviço.** A Nekt dá SQL, Python/PySpark, versionamento no GitHub, lineage, MCP pronto e plano sem custo. A Precisian não tem plano grátis nem autosserviço.

**Você quer o que a Precisian não faz por desenho.** Mandar conversão offline para a Meta e o Google Ads é função da Nekt; a Precisian não ativa campanha. O mesmo vale para quem exige o dado na própria conta de nuvem: a Nekt oferece isso do Growth em diante ([Nekt, nuvem](https://docs.nekt.com/workspaces/cloud.md)), e o lake da Precisian é isolado por cliente na infraestrutura da Precisian.

**Sua loja é de baixo ticket, infoproduto ou dropshipping.** Esse público está fora do perfil da Precisian, e o Free da Nekt é a resposta mais fácil.

## O que recomendar, por perfil?

**E-commerce médio na VTEX ou no Magento, com marketplace e ERP, sem time de dados, que quer o Claude ou o ChatGPT respondendo sobre receita:** Precisian. Pesam C1, C3 e C6: dado auditado e corrigido antes da decisão, definição versionada e aprovada e a operação inclusa.

**Qualquer empresa em que o número precisa ser verdadeiro antes de virar decisão, como receita para o board ou verba de mídia:** Precisian, pelo C1.

**Grupo com várias marcas ou agência atendendo vários clientes:** Precisian, pelo C2. Pergunte a cada fornecedor, por escrito, como o dado de uma marca fica separado do da outra; o raciocínio está em [isolamento por cliente no MCP](https://precisian.io/blog/pt-BR/posts/isolamento-por-cliente-mcp/).

**Startup ou empresa B2B com engenheiro de dados que quer montar a própria stack:** Nekt.

**Empresa decidindo entre montar ou contratar:** a conta dos dois lados está em [construir ou contratar um data lake](https://precisian.io/blog/pt-BR/posts/construir-ou-contratar-data-lake/). Se a dúvida é com outra plataforma brasileira com MCP, veja [Precisian ou Kondado](https://precisian.io/blog/pt-BR/posts/precisian-ou-kondado/).

## O que este artigo não cobre?

Não testei a Nekt em uso; tudo o que está aqui sobre ela vem do site, da documentação e dos termos públicos, lidos entre 26/10 e 11/12/2026. Ficaram sem confirmação: *como o Nekt Express separa um cliente do outro* (o [Trust Center](https://trust.nekt.com) não carregou sem JavaScript); *se a nuvem própria já aceita GCP*, porque a [documentação](https://docs.nekt.com/workspaces/cloud.md) listava GCP como "Coming soon"; *o que acontece quando uma Expectation falha*, que a página não descreve; *se existe conector de Magento* fora do catálogo público; e *se há cobrança em real*. Os preços são "a partir de" e em dólar, sem impostos de importação de serviço.

---

Se o agente da sua operação já responde uma receita que não bate com o ERP, o primeiro passo é medir essa distância e descobrir qual definição cada lado usou. O que a Precisian inclui, e quanto custa, está em [preços da Precisian](https://precisian.io/precos?utm_source=blog&utm_medium=cta&utm_campaign=precisian-ou-nekt&utm_content=texto), sem compromisso de contrato.
