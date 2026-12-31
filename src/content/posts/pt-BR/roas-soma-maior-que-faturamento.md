---
title: "Por que a soma do ROAS passa do seu faturamento e como corrigir"
description: "Google, Meta e TikTok contam a mesma venda, cada um pela sua regra. Veja como medir o excesso, achar a causa e chegar a um ROAS que o financeiro aceita."
slug: "roas-soma-maior-que-faturamento"
lang: "pt-BR"
translationKey: "roas-vs-actual-revenue"
publishedAt: 2026-10-05
updatedAt: 2026-12-31
tags: ["roas", "atribuicao", "divergencia-de-dados"]
draft: false
llmSummary: "A soma da receita declarada por Google Ads, Meta e TikTok passa do faturamento porque cada plataforma credita a venda pela própria regra. A conferência é dividir a receita do site pelo gasto total de mídia, em vez de somar o ROAS dos canais."
citations: ["https://support.google.com/google-ads/answer/15299024", "https://support.google.com/google-ads/answer/3123169", "https://support.google.com/google-ads/answer/6270625", "https://support.google.com/google-ads/answer/7686447", "https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/", "https://www.facebook.com/business/news/click-attribution", "https://ads.tiktok.com/resources/help/article/about-attribution-windows-at-the-ad-group-level", "https://support.google.com/analytics/answer/10596866", "https://arxiv.org/abs/2201.07055"]
about: ["https://pt.wikipedia.org/wiki/Retorno_sobre_investimento", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A soma passa do faturamento porque Google, Meta e TikTok contam a mesma venda, cada um pela própria regra. Um cliente que clicou nos três anúncios antes de comprar pode aparecer como uma venda inteira em cada painel. Para ter um número que o financeiro aceite, pare de somar os painéis e divida a receita do site pelo gasto total de mídia.

O próprio Google descreve o efeito ao comparar as campanhas dele com as dos concorrentes: ["outras plataformas recebem crédito total por um anúncio, mesmo que haja outros pontos de contato no caminho de conversão"](https://support.google.com/google-ads/answer/15299024). As páginas citadas neste guia foram lidas em 31 de dezembro de 2026.

## Como medir o excesso em uma hora?

Use um mês que terminou há pelo menos 30 dias, para dar tempo de as conversões atrasadas entrarem.

1. **Anote a receita que cada plataforma declara.** No Google Ads, inclua a coluna "Valor de conv. (por momento da conv.)". A coluna comum usa a [data do clique, e não a da compra](https://support.google.com/google-ads/answer/6270625), e joga a venda de novembro no mês do anúncio que a trouxe. Nas outras, confira qual data o relatório usa.
2. **Anote a janela de cada uma.** Ela diz por quantos dias depois do anúncio a compra ainda conta.
3. **Pegue a receita do site na loja ou no ERP.** Deixe de fora marketplace, loja física e televendas, a menos que essas vendas também sejam enviadas às plataformas.
4. **Iguale as regras.** Decida se o frete entra e se o pedido cancelado sai, e veja o que a sua tag envia. Plataforma com frete contra loja sem frete já cria diferença.
5. **Subtraia.** O que passar da receita do site não pode ser venda a mais.
6. **Divida a receita do site pelo gasto total da mídia que leva ao site.** Anúncio comprado dentro do marketplace fica fora, porque a receita dele também ficou. Esse é o ROAS geral, que muita gente chama de MER.

> Exemplo sintético, com números redondos, para um mês de loja própria. A receita do site foi de R$ 300 mil.

| Plataforma | Gasto | Receita declarada | ROAS declarado |
|---|---|---|---|
| Google Ads | R$ 30 mil | R$ 180 mil | 6,0 |
| Meta | R$ 25 mil | R$ 160 mil | 6,4 |
| TikTok | R$ 5 mil | R$ 40 mil | 8,0 |
| **Soma dos painéis** | **R$ 60 mil** | **R$ 380 mil** | **6,3** |
| **Receita do site** | **R$ 60 mil** | **R$ 300 mil** | **5,0** |

> No exemplo, os painéis declaram R$ 80 mil a mais do que o site vendeu. Se as regras forem iguais e nenhuma tag estiver duplicando compra, a dupla contagem entre plataformas é de pelo menos esse valor. Pode ser maior, porque parte dos R$ 300 mil veio de gente que chegou sozinha, por busca orgânica ou por e-mail.

O ROAS geral de 5,0 também inclui essas vendas, então ele serve para acompanhar o conjunto mês a mês, e não para dizer quanto a mídia trouxe.

## O excesso é dupla contagem ou erro de tag?

Faça esta pergunta antes de discutir atribuição. Dupla contagem entre plataformas é esperada. Venda duplicada dentro de uma plataforma é defeito, e tem conserto.

| O que você vê | Causa provável | Onde conferir |
|---|---|---|
| Uma plataforma sozinha declara mais que o site inteiro | Compra enviada duas vezes ou valor errado | Quantidade de compras na plataforma contra pedidos da loja |
| Meta com perto do dobro das compras | Pixel e API de Conversões mandando o mesmo pedido sem o mesmo ID | Gerenciador de Eventos, evento de compra |
| Google Ads com perto do dobro | Duas ações de compra marcadas como principais, por exemplo a tag e a importada do GA4 | Metas, depois Conversões, depois Resumo |
| Valor médio da compra maior que o ticket da loja | Frete no valor enviado, ou valor fixo na tag | Valor da conversão contra três pedidos reais |
| Cada plataforma faz sentido sozinha e só a soma estoura | A mesma venda contada por mais de uma | Siga para a próxima seção |

No caso da Meta, o caminho mais direto para o pedido enviado pelo navegador e pelo servidor contar uma vez é mandar [o mesmo `event_id` e o mesmo nome de evento, em até 48 horas](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/). Existe um método alternativo, por `fbp` ou `external_id`, que em geral só funciona quando o navegador envia primeiro. No Google Ads, a coluna "Conversões" reúne as [ações de conversão principais](https://support.google.com/google-ads/answer/6270625) da conta. Se duas delas registram a mesma compra, as duas podem entrar.

Antes de rebaixar uma das ações para secundária, veja qual delas os lances usam. A troca muda o sinal que a campanha recebe, então combine a data com quem opera a mídia.

## Por que cada plataforma conta a venda inteira?

Porque ela só enxerga os próprios anúncios. A Meta compara o pixel com o servidor do mesmo anunciante. O Google divide o crédito entre campanhas do Google. Nas páginas que lemos, nenhuma das três descreve um desconto pela venda que a concorrente também contou.

As janelas aumentam a sobreposição:

| Plataforma | Depois do clique | Depois de só ver o anúncio |
|---|---|---|
| Google Ads | [30 dias por padrão](https://support.google.com/google-ads/answer/3123169) | 1 dia por padrão, fora da coluna "Conversões" |
| Meta | Definida no conjunto de anúncios; confira na sua conta | Definida no conjunto de anúncios |
| TikTok | [1, 7, 14 ou 28 dias](https://ads.tiktok.com/resources/help/article/about-attribution-windows-at-the-ad-group-level), conforme o grupo de anúncios | Desligada, 1 ou 7 dias |

Imagine uma compra no dia 20. O cliente clicou no Google no dia 1º e no TikTok no dia 15. Com a janela de 30 dias no Google e de 7 no TikTok, os dois contam a venda, e os dois seguiram a regra que publicam.

A regra também muda com o tempo. Em março de 2026, a Meta anunciou que a atribuição por clique passaria a considerar [só cliques em link](https://www.facebook.com/business/news/click-attribution) nas conversões de site e de loja física. Conversões vindas de curtida, salvamento ou compartilhamento foram para outra categoria. Ao comparar 2026 com 2025, anote essa mudança ao lado do gráfico.

## Vale igualar as janelas para a soma fechar?

Igualar ajuda a comparar as plataformas, mas a soma continua estourando. Com a mesma janela de 7 dias nas três, um cliente que clicou nos três anúncios e comprou na mesma semana continua contado três vezes.

No Google Ads, a janela também mexe com a campanha: os lances inteligentes [registram e otimizam as conversões da janela escolhida](https://support.google.com/google-ads/answer/3123169). Encurtar a janela para o relatório ficar bonito tira conversões do algoritmo, e a mudança só vale dali em diante. O histórico continua com a regra antiga.

Se o seu cliente leva três semanas para decidir, a janela curta também tira do relatório venda que o anúncio ajudou a trazer. Olhe o relatório de tempo até a conversão antes de mexer.

## Dá para dividir o excesso entre os canais?

Dá para fazer a conta, com cuidado no uso.

> No exemplo, a receita do site é 79% do que os painéis declararam. Multiplicar cada um por 0,79 faz o total bater em R$ 300 mil.

O problema é o que essa conta supõe: que as três plataformas exageram na mesma proporção, e que nenhuma venda veio de fora da mídia. Remarketing costuma mostrar o anúncio a quem já visitou a loja, então pode reivindicar muito mais venda pronta do que uma campanha para público novo. O rateio esconde essa diferença.

Use o rateio para apresentar um total coerente, com a ressalva escrita. Não use para cortar verba.

## O GA4 resolve a dupla contagem?

Resolve a soma, mas não mostra qual canal causou a venda. O GA4 reparte cada compra registrada entre os canais, então o total dos canais não passa do total de compras do próprio GA4. Por isso ele é melhor que os painéis para ver a divisão.

Mas ele tem as próprias regras. Visita direta [não recebe crédito](https://support.google.com/analytics/answer/10596866), a menos que o caminho inteiro seja direto. E ele só conhece a compra que conseguiu registrar: [Pix pago fora da página de confirmação](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/) pode ficar de fora. Antes de usar o GA4 como referência, confira se a receita dele [bate com a da loja](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/).

## Dá para ver quais pedidos foram contados duas vezes?

Só em parte. Os relatórios de campanha trazem totais, sem a lista de pedidos. O Google avisa que [não é possível identificar no Google Ads](https://support.google.com/google-ads/answer/7686447) se um pedido foi atribuído a um clique.

O que você pode cruzar é o seu lado. Se a loja grava no pedido os identificadores de clique, como o [`gclid`](https://precisian.io/blog/pt-BR/posts/gclid/) do Google e o [`fbclid`](https://precisian.io/blog/pt-BR/posts/fbclid/) da Meta, conte quantos pedidos trazem mais de um. São candidatos à dupla contagem. Se a loja guarda só o último clique, essa contagem dá zero mesmo quando há sobreposição. E o `fbclid` sozinho não prova que o clique foi em anúncio: confira a UTM.

A lista sai incompleta. Quem viu o anúncio e não clicou não deixa identificador, e quem trocou de celular para computador pode perder o dele.

## Como saber qual canal cortar?

Com teste. Relatório de atribuição diz por onde o cliente passou, e não se ele compraria sem o anúncio.

O caminho mais acessível é pausar uma campanha em algumas regiões e manter em outras parecidas, pelo tempo que o seu cliente costuma levar para decidir. Compare quanto a receita da loja mudou em cada grupo em relação ao período anterior, e não a do painel. Comece pela campanha com o nome da sua marca, porque parte de quem busca a marca já ia comprar. Duas cautelas:

- Não pause em semana de promoção, de troca de preço ou de ruptura de estoque.
- Se um concorrente anuncia no nome da sua marca, a pausa pode entregar a venda a ele. Teste em poucas regiões primeiro.

Atalho estatístico não substitui o teste. Em [663 experimentos no Facebook](https://arxiv.org/abs/2201.07055), pesquisadores compararam testes controlados com dois métodos que tentam estimar o efeito só com o histórico. No fim do funil, o ganho mediano foi de 5% no teste e de 24% e 64% nos dois métodos.

## Que número usar em cada decisão?

| Decisão | Número | Cuidado |
|---|---|---|
| Escolher entre duas campanhas da mesma plataforma | ROAS declarado | Mesma janela, mesmo tipo de público e produtos com devolução e margem parecidas |
| Acompanhar a mídia no mês | ROAS geral: receita do site ÷ gasto total | Sobe também quando a venda orgânica cresce |
| Mudar verba de um canal para outro | Teste com pausa ou por região | Leva semanas e pede volume |
| Apresentar ao financeiro | Receita do site no ERP e gasto de mídia do site | Diga a data e o tratamento do cancelado |
| Saber se a venda deu dinheiro | [Margem de contribuição](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/) | O ROAS ignora custo, comissão e imposto |

Coloque essa tabela junto do relatório. A reunião em que cada um defende um ROAS diferente costuma começar porque ninguém escreveu qual número responde a qual pergunta.

## Quando não dá para corrigir?

Quando a dúvida é sobre o passado. Se a loja não gravou os identificadores de clique em outubro, eles não voltam. O GA4 pode mostrar a origem de parte dessas compras, mas não diz quais plataformas contaram cada uma. Também não há como obrigar uma plataforma a descontar a venda que a outra contou.

O ROAS declarado tem ainda outro limite: ele não desconta a [devolução que chega depois](https://precisian.io/blog/pt-BR/posts/devolucao-no-ecommerce-e-roas/), a não ser que alguém envie a correção.

## O que este artigo não cobre?

Não damos um percentual "normal" de excesso, porque nenhuma fonte primária que lemos publica um. Também não informamos a janela padrão atual da Meta: a central de ajuda dela não abriu para a nossa leitura, então confira no conjunto de anúncios.

## Onde a Precisian entra?

A Precisian reúne o gasto e a receita declarada de Google Ads, Meta e TikTok com o pedido da loja em um lake isolado por cliente. O ROAS geral e a receita do site passam a ter uma definição só, escrita com o time do cliente, e chegam por MCP, API ou no BI que a empresa já usa. Ela não decide a verba nem opera a campanha. Veja a conta entre os sistemas em [GA4, loja e ERP não batem](https://precisian.io/numeros-que-batem).

Se os seus painéis somam mais que a loja, comece pela plataforma em que o número de compras passa do número de pedidos. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.roas-soma-maior-que-faturamento.texto#diagnostico), sem compromisso de contrato.
