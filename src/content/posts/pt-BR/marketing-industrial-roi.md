---
title: "Marketing industrial: como provar retorno quando a venda fecha com o representante"
description: "O lead do marketing industrial vira cotação no representante e pedido no ERP sem levar a origem. Sem essa ligação, o retorno some e a verba é cortada."
slug: "marketing-industrial-roi"
lang: "pt-BR"
translationKey: "marketing-industrial-roi"
publishedAt: 2026-12-01
tags: ["segmento-industria", "atribuicao", "erp", "divergencia-de-dados", "camada-semantica"]
draft: false
llmSummary: "No marketing industrial, o lead nasce com a campanha registrada (o leadFormResponses do LinkedIn traz o URN da campanha), mas o pedido chega ao ERP com o representante, que a Lei 4.886/1965 remunera por comissão, e sem a origem. A ligação possível é a empresa compradora, pelo CNPJ."
citations: ["https://www.planalto.gov.br/ccivil_03/leis/l4886.htm", "https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/00d244581efca007e10000000a441470.html", "https://business.linkedin.com/content/dam/me/business/en-us/marketing-solutions/resources/pdfs/advertising-effectiveness-and-the-95-5-rule.pdf", "https://support.google.com/google-ads/answer/3123169"]
about: ["https://pt.wikipedia.org/wiki/Marketing_industrial", "https://pt.wikipedia.org/wiki/Representante_comercial", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
O marketing industrial prova retorno partindo do pedido faturado, não da campanha: liga cada pedido aos leads da mesma empresa pela raiz do CNPJ (os 8 primeiros dígitos) e mede quanto do faturamento veio de empresas que foram lead antes de comprar. A prova se perde no caminho até o pedido. O lead nasce com a campanha registrada, vira cotação com um representante comercial e chega ao ERP com cliente, produto e o código do representante, que recebe comissão, mas sem a origem. A Lei 4.886/1965 define o representante como quem faz a mediação dos negócios *"sem relação de emprêgo"* ([Lei 4.886/1965, art. 1º](https://www.planalto.gov.br/ccivil_03/leis/l4886.htm)), e nada obriga o sistema dele a ser o CRM da indústria.

> **Retorno do marketing industrial** é a receita faturada no ERP de clientes que tiveram contato registrado com uma ação de marketing antes do pedido, comparada com o que essa ação custou. Ele depende de uma ligação que nenhum sistema faz sozinho: o lead (uma pessoa) com o pedido (uma empresa).

## Qual é o sintoma, na reunião de orçamento?

O financeiro pergunta quanto o LinkedIn, o Google, a feira e o site trouxeram de venda. O marketing mostra leads e oportunidades no CRM. O comercial responde que o representante já conhecia aquele cliente havia anos. Ninguém tem como desempatar, porque o pedido que fechou não carrega nada que o ligue ao lead que chegou meses antes.

Em ano de aperto, a verba sem prova é a primeira a ser discutida, e o planejamento de 2027 começa com a confiança do empresário industrial no menor patamar em mais de seis anos, como mostram os indicadores reunidos em [indústria brasileira em números](https://precisian.io/blog/pt-BR/posts/industria-brasileira-em-numeros/).

## Por onde a origem do lead se perde, mecanicamente?

Em quatro passagens de sistema, e a origem existe com precisão na primeira.

**1. O lead nasce com a campanha.** No LinkedIn, o lead do formulário sai do `leadFormResponses`, da Lead Sync API, e o exemplo de resposta da documentação traz `leadMetadata.sponsoredLeadMetadata.campaign` com o URN da campanha ([LinkedIn, Lead Sync](https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync), lida em 01/12/2026). Os detalhes de acesso estão em [API do LinkedIn Ads](https://precisian.io/blog/pt-BR/posts/api-do-linkedin-ads/). No site, o identificador de clique do Google vem na URL, como descrevo em [gclid](https://precisian.io/blog/pt-BR/posts/gclid/), e o formulário vira conversão no CRM.

**2. O CRM entrega o lead ao representante.** O contrato de representação indica *"a zona ou zonas em que será exercida a representação"* (art. 27, alínea d, da [Lei 4.886/1965](https://www.planalto.gov.br/ccivil_03/leis/l4886.htm)), e o lead costuma ir para o representante da zona. A partir daí, a conversa acontece no telefone, no WhatsApp ou na visita, e a cotação fica na planilha ou no sistema do representante.

**3. O pedido entra no ERP com o representante, não com a campanha.** O pedido tem cliente, itens, preço e parceiros; no SAP S/4HANA Cloud, o serviço `API_SALES_ORDER_SRV` expõe as entidades `A_SalesOrder`, `A_SalesOrderItem` e `A_SalesOrderHeaderPartner` ([SAP Help Portal, lida em 01/12/2026](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/00d244581efca007e10000000a441470.html)). O representante entra no pedido porque precisa ser pago: a lei diz que ele *"adquire o direito às comissões quando do pagamento dos pedidos ou propostas"* e que as comissões são *"calculadas pelo valor total das mercadorias"* (art. 32). A indústria sabe, com precisão de centavo, quem vendeu cada pedido. Não sabe o que fez o cliente procurar.

**4. Pessoa e empresa são chaves diferentes.** O lead é uma pessoa, com e-mail e cargo. O pedido é de uma empresa, com CNPJ. Sem o CNPJ ou o domínio da empresa no lead, não há como juntar os dois, e o e-mail pessoal do formulário não casa com nada no ERP.

| Passagem | Sistema | O que registra | O que perde |
|---|---|---|---|
| Anúncio e formulário | LinkedIn, Google Ads, site | Campanha, criativo, data | Nada, ainda |
| Lead qualificado | CRM | Pessoa, empresa (se perguntada), origem | O vínculo com o pedido futuro |
| Cotação | Representante | Cliente, produto, preço | A origem, quase sempre |
| Pedido e faturamento | ERP | CNPJ, itens, valor, representante | Tudo o que veio antes do representante |

## Por que a janela da plataforma não alcança a venda?

Porque comprador industrial compra pouco e de tempos em tempos. O professor John Dawes, do Ehrenberg-Bass Institute, propôs para o LinkedIn B2B Institute a "regra 95-5": se empresas trocam de fornecedor de serviço principal *"around once every five years on average"*, só 20% estão no mercado num ano e cerca de 5% num trimestre ([Dawes, *Advertising effectiveness and the 95-5 rule*](https://business.linkedin.com/content/dam/me/business/en-us/marketing-solutions/resources/pdfs/advertising-effectiveness-and-the-95-5-rule.pdf)). O próprio autor avisa que o número *"is not meant to be a precise rule"*: é uma heurística, não uma medição. A conta é útil porque o leitor pode refazê-la com o intervalo de recompra da própria categoria.

O mesmo texto dá a fórmula para quem conhece o intervalo médio de recompra: com dois anos entre compras, 50% dos compradores estão no mercado ao longo de um ano e cerca de 13% num trimestre ([Dawes](https://business.linkedin.com/content/dam/me/business/en-us/marketing-solutions/resources/pdfs/advertising-effectiveness-and-the-95-5-rule.pdf), lido em 01/12/2026). Um exemplo sintético, para a indústria: se o cliente de uma fábrica de embalagens revisa fornecedor a cada três anos, cerca de um terço da base está em compra num ano e algo perto de um em cada doze clientes num trimestre. O resto vê o anúncio e não tem pedido nenhum para fazer.

Do outro lado está a janela da plataforma. No Google Ads, a janela padrão de conversão por clique em campanhas de Pesquisa e Display é de 30 dias, e o anunciante pode configurá-la de 1 a 90 dias, com o teto dependendo da origem da conversão ([Google Ads, janela de conversão](https://support.google.com/google-ads/answer/3123169), lida em 01/12/2026). Uma cotação que passa pelo representante, volta com ajuste técnico e espera a aprovação do comprador cabe facilmente fora de qualquer uma delas.

A maior parte de quem vê o anúncio hoje não compra neste trimestre, e quem compra pode fechar depois do prazo em que a plataforma ainda credita a campanha. Medido pela conversão da plataforma, o marketing industrial parece não vender, mesmo quando vende.

## Como diagnosticar quanto do faturamento passou pelo marketing?

Invertendo a pergunta. Em vez de seguir o lead para frente, parta do pedido faturado e procure para trás.

| Verificação | Como medir | O que indica |
|---|---|---|
| Cobertura de empresa no lead | Leads com CNPJ ou domínio corporativo ÷ total de leads | Abaixo da metade, a ligação é impossível para a maior parte |
| Pedidos com contato prévio | Pedidos do trimestre cujo cliente apareceu como lead nos 12 meses anteriores (a janela é uma escolha; declare a sua) | A fatia do faturamento que passou pelo marketing |
| Cliente novo × recompra | A mesma conta, separando primeira compra de recompra | Separa o efeito em conta nova do efeito em recompra |
| Tempo até o pedido | Dias entre o primeiro lead da empresa e o primeiro pedido | O tamanho da janela de que a sua operação precisa |
| Devolutiva do representante | Leads entregues com algum status de volta ÷ leads entregues | Lead que some na zona |
| Zona do lead × zona do pedido | Mesma zona de representação nos dois registros | De-para de zona quebrado |

A ligação, em SQL, pela raiz do CNPJ, comum à matriz e às filiais (nomes ilustrativos):

```sql
select
  date_trunc('quarter', p.data_faturamento) as trimestre,
  sum(p.valor_faturado) as faturado_total,
  sum(case when exists (
        select 1
        from leads l
        where l.raiz_cnpj = left(p.cnpj_cliente, 8)
          and l.data_lead between p.data_faturamento - interval '365 days'
                              and p.data_faturamento
      ) then p.valor_faturado end) as faturado_com_lead_previo
from pedidos_faturados p
group by 1
order by 1;
```

## Como corrigir?

**Pergunte a empresa no formulário.** CNPJ ou domínio corporativo, no LinkedIn e no site. Sem isso, o resto do trabalho não tem chave.

**Faça a devolutiva do representante caber num campo.** Quatro estados bastam: recebeu, cotou, perdeu, virou pedido. Combinado no acordo com o representante, e não exigido depois.

**Meça influência, não último toque.** A métrica que sobrevive ao representante é "receita faturada de empresas com contato de marketing nos doze meses anteriores ao pedido", separada em cliente novo e recompra, e comparada com a de empresas sem contato. O número sozinho não isola a causa; a comparação com as empresas sem contato e o teste por zona, abaixo, chegam mais perto. E é o primeiro número que sai do mesmo sistema que o financeiro usa.

**Use a zona como unidade de teste.** Como a representação já é organizada por zona, campanha com intensidade diferente por zona permite comparar o faturamento de zonas com mais e menos mídia, com o mesmo representante de antes.

**Fixe as regras antes da primeira conta.** Qual janela, o que conta como contato (lead, visita ao site identificada, evento), se a recompra entra. Versionada, para que o número de 2026 continue comparável em 2027.

**Onde a Precisian entra.** A Precisian coleta LinkedIn, Google Ads, RD Station e o ERP (SAP) para um lake isolado por cliente, na infraestrutura da Precisian; a planilha ou o sistema do representante entra como conexão adicional. A camada semântica guarda a ligação de lead com empresa pela raiz do CNPJ, a definição de contato e de janela, e a regra de zona, versionadas; a IA, o BI ou a automação do cliente consulta por MCP, API ou BI direto. O que o CRM da RD consegue e não consegue responder sozinho está em [MCP do RD Station](https://precisian.io/blog/pt-BR/posts/mcp-do-rd-station/). A Precisian não opera mídia; o retorno quem lê é a indústria, com o lead e o pedido na mesma linha.

## Quando isso não tem conserto?

**Venda por distribuidor.** Se a indústria vende ao distribuidor e o distribuidor vende ao cliente que viu o anúncio, o pedido no ERP é do distribuidor. A ligação exige o sell-out com o cliente final, como em [sell-in e sell-out](https://precisian.io/blog/pt-BR/posts/sell-in-e-sell-out/); sem ele, o retorno só se lê por região.

**Lead sem empresa.** E-mail pessoal, sem CNPJ e sem domínio, não liga a pedido nenhum. O histórico anterior à mudança do formulário fica assim para sempre.

**Pouco pedido, ciclo longo.** Com poucas dezenas de pedidos novos por ano, a comparação entre clientes com e sem contato tem ruído demais para decidir verba. O número continua útil para descrever, não para provar.

**Feira e visita sem registro.** O que não virou registro com empresa e data não entra na conta. Lista de visitantes de estande sem CNPJ é lead que não liga a pedido nenhum.

**Quando a Precisian não é a resposta.** Se a indústria vende para poucas dezenas de contas conhecidas pelo nome, que o comercial acompanha uma a uma, um CRM bem mantido com contas-chave resolve, e o lake não acrescenta.

## O que este artigo não cobre?

Não é orientação jurídica sobre comissão ou contrato de representação; os artigos citados são o texto da lei. Não traz ciclo médio de venda industrial no Brasil nem benchmark de retorno de marketing industrial: não encontramos fonte primária com metodologia para nenhum dos dois. O pedido que nasce no WhatsApp e no e-mail, fora de portal, está em [e-commerce B2B na indústria](https://precisian.io/blog/pt-BR/posts/ecommerce-b2b-industria/); os cinco problemas de dado do segmento, em [dados na indústria](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-industria/).

Se a verba de marketing da sua indústria é discutida todo ano sem que ninguém consiga ligar um pedido a uma campanha, o primeiro passo é medir quanto do faturamento do último trimestre veio de empresas que foram lead nos doze meses anteriores. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=marketing-industrial-roi&utm_content=texto), sem compromisso de contrato.
