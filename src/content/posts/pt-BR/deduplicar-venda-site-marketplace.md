---
title: "Venda duplicada entre site e marketplace: como achar e remover"
description: "A venda do marketplace entra na loja, no ERP e no painel do canal. Veja como cruzar pelo número do pedido, tirar a repetição e corrigir o total."
slug: "deduplicar-venda-site-marketplace"
lang: "pt-BR"
translationKey: "dedupe-orders-marketplace"
publishedAt: 2026-10-06
updatedAt: 2026-12-29
tags: ["marketplace", "divergencia-de-dados", "lgpd"]
draft: false
llmSummary: "A venda de marketplace é contada em dobro quando o relatório soma a loja ou o ERP, que já a receberam pela integração, com o painel do canal. A chave para achar a repetição é o número do pedido no marketplace, guardado na VTEX em marketplaceOrderId."
citations: ["https://help.vtex.com/en/docs/tutorials/viewing-marketplace-orders-on-orders-managment", "https://help.vtex.com/en/docs/tutorials/order-report", "https://developers.vtex.com/docs/guides/get-marketplace-data-orders-api", "https://developers.mercadolivre.com.br/pt_br/gestao-packs", "https://developer-docs.amazon/sp-api/docs/orders-api-migration-guide", "https://developer-docs.amazon/sp-api/docs/access-orders-pii", "https://developer.bling.com.br/referencia", "https://api-docs.erp.olist.com/api-reference/pedidos/obter-pedido", "https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-publicacaooriginal-156212-pl.html"]
about: ["https://pt.wikipedia.org/wiki/Marketplace", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A venda aparece duplicada porque o pedido do marketplace costuma entrar em mais de um sistema: no painel do canal, na loja virtual e no ERP. Quem soma o painel do Mercado Livre com o total da loja pode contar a mesma venda duas vezes. Para remover a repetição, cruze as listas pelo número do pedido no marketplace e escolha uma única fonte para cada canal.

Deduplicar pedido é diferente de deduplicar cliente. O pedido tem número, e a conta fecha. Saber se a mesma pessoa comprou no site e na Amazon é outra pergunta, com resposta mais fraca, tratada no fim deste guia.

## Onde a mesma venda entra duas vezes?

| Situação | O que acontece | Como reconhecer |
|---|---|---|
| **Loja + painel do canal** | O marketplace manda o pedido para a loja, e o relatório soma os dois | O mesmo pedido está nas duas listas |
| **Dois caminhos até o ERP** | O integrador grava o pedido, e a loja grava de novo | Dois pedidos no ERP com os mesmos itens e o mesmo número de origem |
| **Duas contas VTEX** | Uma conta vende e a outra entrega, cada uma com o seu pedido | O `marketplaceOrderId` de uma conta corresponde a um pedido da outra |
| **Planilha por item** | O total do pedido se repete em cada linha de produto | Pedido com três produtos somado três vezes |

A última linha engana muita gente, porque ali o pedido é um só. Na exportação da VTEX, cada linha é um SKU, e a coluna "Total Value" traz o [total do pedido, e não o do produto](https://help.vtex.com/en/docs/tutorials/order-report).

## Como achar a duplicidade em uma tarde?

Use uma semana fechada e uma planilha.

1. **Liste as fontes que o relatório soma.** Para cada uma, responda: ela já recebe pedido de marketplace? Se a loja recebe e o painel do canal também está na lista, há risco de dobra.
2. **Exporte os pedidos da loja** e deixe uma linha por pedido. Só depois some o valor.
3. **Separe o que veio de marketplace.** Na VTEX, não confie só na coluna **Origin**. A ajuda diz que ela mostra [`Marketplace`](https://help.vtex.com/en/docs/tutorials/viewing-marketplace-orders-on-orders-managment) nesses pedidos, e o guia da API traz um exemplo com [`Fulfillment`](https://developers.vtex.com/docs/guides/get-marketplace-data-orders-api). Abra um pedido do site e um de cada canal, veja o valor que cada um traz e confirme pelo `affiliateId`, que vem na API.
4. **Exporte os pedidos do painel de cada canal,** na mesma semana, com a mesma data de referência e a mesma regra de cancelados.
5. **Cruze pelo número do pedido no marketplace.** A próxima seção mostra onde ele fica. A planilha da VTEX não lista esse número: peça à TI uma extração da API com `orderId`, `marketplaceOrderId`, `origin` e `affiliateId`, ou teste com uma amostra, abrindo pedido a pedido.
6. **Classifique:** nos dois lados, só na loja, só no canal. Os que estão nos dois lados são os que o relatório contava em dobro.
7. **Refaça a soma com uma fonte por canal** e escreva a regra ao lado do número.

> Exemplo sintético, com números redondos: a loja mostra R$ 300 mil na semana, dos quais R$ 60 mil vieram de marketplace. Os painéis do Mercado Livre e da Shopee somam R$ 70 mil, e os pedidos comuns têm o mesmo valor nos dois lados. O relatório apresentava R$ 370 mil.

| Conta | Valor |
|---|---|
| Soma do relatório (loja + painéis) | R$ 370 mil |
| Tirar pedidos de marketplace que já estavam na loja | − R$ 60 mil |
| **Venda real da semana** | **R$ 310 mil** |

| Conferência pela outra ponta | Valor |
|---|---|
| Site próprio, sem marketplace | R$ 240 mil |
| Marketplaces, pelo painel de cada canal | R$ 70 mil |
| **Venda real da semana** | **R$ 310 mil** |

> No exemplo, o cruzamento mostrou ainda R$ 10 mil em pedidos que estão nos painéis e nunca chegaram à loja. Usar só o total da loja daria um número menor que o real.

## Em que campo fica o número do pedido no marketplace?

Esta é a tabela para entregar a quem monta o relatório, com a documentação de cada plataforma.

| Sistema | Campo | Observação |
|---|---|---|
| VTEX | `marketplaceOrderId` | Vem junto de `origin` e `affiliateId`, que identifica o marketplace ([VTEX](https://developers.vtex.com/docs/guides/get-marketplace-data-orders-api)) |
| Bling | `numeroLoja` | Número na loja de origem; pode ser o da loja virtual, e não o do marketplace ([Bling](https://developer.bling.com.br/referencia)) |
| Olist | `ecommerce.numeroPedidoCanalVenda` | O da loja fica em `ecommerce.numeroPedidoEcommerce` ([Olist](https://api-docs.erp.olist.com/api-reference/pedidos/obter-pedido), lido em 24 de dezembro de 2026) |
| Mercado Livre | `id` do pedido e `pack_id` | Um pacote pode ter mais de um pedido ([Mercado Livre](https://developers.mercadolivre.com.br/pt_br/gestao-packs)) |
| Amazon | `orderId` | Na API antiga era `AmazonOrderId` ([Amazon](https://developer-docs.amazon/sp-api/docs/orders-api-migration-guide)) |

As páginas sem data na tabela foram lidas em 29 de dezembro de 2026. Antes de automatizar, abra dez pedidos reais nos dois sistemas e compare os números. Quem preenche o campo é a integração, e ela pode gravar um prefixo, o número do pacote ou nada.

## E quando o ERP recebe o pedido por dois caminhos?

Aqui a repetição está dentro de um sistema só, e as consequências passam do relatório. O pedido dobrado pode reservar estoque duas vezes ou ser separado de novo.

Ordene os pedidos do ERP pelo número do marketplace e procure números repetidos. Número repetido ainda não prova duplicidade: no Mercado Livre, pedidos diferentes do mesmo carrinho podem trazer o mesmo número de pacote. Compare itens, quantidade e valor. Só trate como duplicado o par com o mesmo conteúdo e caminhos de entrada diferentes.

Se nada se repetir, os dois caminhos podem estar gravando números diferentes, um o da loja e outro o do canal. Ligue os dois números antes de concluir que está tudo certo.

Confirmada a repetição, escolha qual caminho fica e desligue o outro para aquele canal. Só depois cancele os pedidos sobrando, com o time de operação junto, porque um deles pode já ter nota.

Apagar a linha na planilha esconde o sintoma. No dia seguinte, o segundo caminho grava outro pedido em dobro.

## E quando a empresa tem duas contas VTEX?

Uma conta pode vender o produto que a outra entrega. Nesse arranjo, a mesma venda existe nas duas, e o pedido traz os números dos dois lados, em [`marketplaceOrderId` e `sellerOrderId`](https://developers.vtex.com/docs/guides/get-marketplace-data-orders-api). No exemplo da documentação, o pedido visto por quem entrega tem `origin` igual a `Fulfillment`.

Para a receita do grupo, conte a venda em uma conta só. Para medir a operação de cada empresa, mantenha as duas visões separadas e deixe escrito que elas não se somam.

## Por que a contagem de pedidos difere mesmo sem duplicidade?

Porque cada sistema chama uma coisa de pedido. No Mercado Livre, o carrinho vira um pacote, e a relação é de [1 pacote para 1 ou mais pedidos](https://developers.mercadolivre.com.br/pt_br/gestao-packs). Se o seu integrador grava o número do pacote e o relatório do canal lista pedidos, o cruzamento deixa sobras dos dois lados.

Nesse caso, traga as duas colunas, pacote e pedido, e cruze por uma de cada vez. Compare valores em reais antes de concluir que falta venda.

## Dá para casar por valor e horário?

Só para levantar suspeita. Dois clientes podem comprar o mesmo produto, pelo mesmo preço, no mesmo minuto, e em dia de promoção isso fica mais provável. O valor também muda de um sistema para o outro, conforme o frete e o desconto do canal entram ou não.

Se o número do pedido não foi gravado, use valor, data e CEP para montar uma lista de prováveis repetidos e confira à mão. Nunca apague linha por essa regra. E corrija a gravação do número daqui para a frente, porque o problema volta no mês seguinte.

## Qual fonte deve valer para cada canal?

| Canal | Fonte que costuma servir melhor | Motivo |
|---|---|---|
| Site próprio | A loja virtual | É onde o pedido nasce |
| Marketplace | O painel ou a API do canal | Tem o pedido que a integração perdeu, a comissão e a devolução |
| Faturamento | O ERP | É onde a nota costuma ser emitida |

O que importa é ter uma fonte por canal e a mesma regra em todos os relatórios. Guarde também o número do pedido no marketplace em todas as fontes: é ele que permite refazer a conferência. A discussão de qual data usar e do que fazer com o cancelado está em [marketing e financeiro sobre a receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/).

Escreva a regra em poucas linhas, para qualquer pessoa conseguir repetir a conta. Um modelo:

> Venda do site: pedidos da loja que não vieram de marketplace, pelo critério conferido na nossa conta, pela data de criação, sem cancelados. Venda de marketplace: painel de cada canal, pela mesma data e sem cancelados. Pedidos de marketplace que aparecem na loja não entram na soma.

Se alguém pedir um número com outro critério, dê outro nome a ele. "Venda faturada" e "venda por canal" podem conviver no mesmo relatório sem que ninguém precise adivinhar por que são diferentes.

Cancelamento e devolução precisam da mesma escolha. Um pedido cancelado no canal pode continuar ativo na loja até a integração atualizar. Compare a situação dos pedidos que estão nos dois lados e, quando elas divergirem, siga a fonte escolhida para aquele canal.

## O que a duplicidade estraga além do total?

Ela muda decisões que ninguém liga ao problema:

- **Investimento em mídia.** Se a receita da loja inclui marketplace, o retorno da campanha do site parece melhor do que é.
- **Margem.** A venda contada pela loja pode vir sem a comissão do canal. Veja a conta em [margem de contribuição por pedido](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/).
- **Recompra.** O mesmo pedido em dobro parece cliente que voltou.

A origem do comprador continua sem resposta. O pedido diz em que marketplace a venda caiu, e não qual anúncio a trouxe, como explica [marketplace como buraco negro de dados](https://precisian.io/blog/pt-BR/posts/marketplace-buraco-negro-de-dados/).

## Dá para saber se é o mesmo cliente nos dois canais?

Em parte. Faltam uma chave comum e, às vezes, base legal para usá-la.

A Amazon é o caso mais claro. Para pedidos do Brasil, a [tabela de dados pessoais](https://developer-docs.amazon/sp-api/docs/access-orders-pii) mostra o e-mail do comprador só para quem tem a função restrita de envio direto e entrega o pedido por conta própria. O CPF aparece em alguns canais, com restrição: na API antiga da Amazon, só para aplicativo com função fiscal; na [Shopee](https://precisian.io/blog/pt-BR/posts/api-da-shopee-dados-de-venda/), como campo opcional.

Ter o CPF não libera qualquer uso. A LGPD trata como dado pessoal a "informação relacionada a pessoa natural identificada ou identificável" e exige finalidade informada ao titular e "limitação do tratamento ao mínimo necessário" ([Lei 13.709/2018](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-publicacaooriginal-156212-pl.html), artigos 5º e 6º). O CPF que veio para emitir a nota não está automaticamente disponível para montar perfil de compra. Leve o caso ao responsável por privacidade da empresa antes de cruzar as bases, e veja também o contrato do canal.

Na prática, apresente clientes por canal e diga que pode haver a mesma pessoa em mais de um. Um número único de clientes, sem essa ressalva, promete o que o dado não sustenta.

## Como evitar que a duplicidade volte?

Rode o cruzamento toda semana, só para dois grupos: pedido com o mesmo número de marketplace e os mesmos itens no mesmo sistema e pedido que está no canal e não chegou à loja. Refaça a conferência inteira quando trocar de integrador, abrir um canal ou ligar uma fonte nova ao relatório.

## Onde a Precisian entra?

A Precisian reúne loja, ERP e outras fontes em um lake isolado por cliente, guarda o número do pedido de cada sistema e aplica a regra de qual fonte vale para cada canal, escrita com o time do cliente. VTEX e Magento têm conector pronto. Marketplace não tem: conectamos qualquer fonte com API aberta, depois de uma validação técnica. O resultado sai por MCP, API ou no BI que a empresa já usa, como mostra a página [GA4, loja e ERP não batem](https://precisian.io/numeros-que-batem).

Se a soma dos canais parece alta demais, comece pelos pedidos que estão na loja e no painel do marketplace. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.deduplicar-venda-site-marketplace.texto#diagnostico), sem compromisso de contrato.
