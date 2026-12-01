---
title: "Ruptura de estoque: quanto da sua mídia vai para produto que acabou"
description: "A mídia paga clique para produto esgotado entre o estoque zerar no ERP e o feed avisar a plataforma. O custo mora na sincronia, não no estoque."
slug: "ruptura-de-estoque-e-midia"
lang: "pt-BR"
translationKey: "ruptura-de-estoque-e-midia"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "ecommerce", "erp", "integracao", "camada-semantica"]
draft: false
llmSummary: "Ruptura custa mídia entre o estoque zerar no ERP e o Merchant Center ou a Meta deixarem de tratar o item como disponível; anúncio de pesquisa nunca recebe o aviso. Não há índice público de ruptura no e-commerce brasileiro; a Abrappe/KPMG mediu ruptura comercial de 7,81% no varejo físico em 2024."
citations: ["https://support.google.com/merchants/answer/6324448", "https://support.google.com/merchants/answer/14996874", "https://support.google.com/merchants/answer/3246284", "https://support.google.com/merchants/answer/6324473", "https://developers.facebook.com/docs/marketing-api/advantage-catalog-ads/faq", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/breakdowns", "https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view", "https://kpmg.com/br/pt/insights/2026/01/pesquisa-abrappe.html", "https://kpmg.com/br/pt/home/insights/2024/11/pesquisa-abrappe-2024.html", "https://nielseniq.com/wp-content/uploads/sites/4/2026/06/NIQEcommerceUnlocked-Jun2026.pdf"]
about: ["https://en.wikipedia.org/wiki/Stockout", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
Ruptura de estoque custa à mídia o gasto diário de cada SKU esgotado multiplicado pelo tempo entre o estoque zerar no ERP e a plataforma de anúncios ficar sabendo, mais o que os anúncios sem item continuam gastando, porque esses nunca são avisados. O [Google Merchant Center](https://support.google.com/merchants/answer/14996874) e a [Meta](https://developers.facebook.com/docs/marketing-api/advantage-catalog-ads/faq) param de veicular o item marcado como esgotado (`out_of_stock`), segundo a documentação lida em 1º de dezembro de 2026, mas só depois que essa informação chega a eles. O custo mora na sincronia entre três sistemas, o estoque no ERP, o gasto na plataforma de mídia e o feed no meio, mais do que no estoque em si.

> **Ruptura com mídia ativa**: o período em que um SKU sem estoque vendável continua recebendo impressão e clique pago, porque a plataforma de anúncio ainda o considera disponível. Ele começa quando o estoque zera e termina quando o feed, o catálogo ou a campanha deixam de oferecer o item.

Não existe índice público de ruptura do e-commerce brasileiro. O número primário mais próximo é do varejo físico: a pesquisa Abrappe, feita com a KPMG, mediu ruptura comercial média de 7,81% em 2024, com 179 empresas de 24 estados ([KPMG, Pesquisa Abrappe](https://kpmg.com/br/pt/insights/2026/01/pesquisa-abrappe.html), jan/2026), acima dos 7,65% de 2023 ([edição anterior](https://kpmg.com/br/pt/home/insights/2024/11/pesquisa-abrappe-2024.html)); a ruptura operacional ficou em 5,10%. Ruptura de gôndola e ruptura de loja virtual não são a mesma coisa, e o número de uma não serve de régua para a outra.

## Qual é o sintoma?

O ROAS da campanha de Shopping cai na semana seguinte a uma promoção, e ninguém mexeu na campanha. O produto que mais vendia some do relatório de itens. A equipe de atendimento recebe reclamação de cliente que clicou num anúncio e encontrou "produto indisponível". E, no fechamento do mês, a mídia diz que entregou o planejado enquanto o comercial diz que faltou o produto que a mídia estava empurrando.

A NIQ registrou o padrão num estudo de caso brasileiro de prateleira digital, numa categoria de skin care, com o título "Availability gaps during campaign period cause media wastage" ([NIQ, deck "E-commerce Unlocked"](https://nielseniq.com/wp-content/uploads/sites/4/2026/06/NIQEcommerceUnlocked-Jun2026.pdf), slide 38, jun/2026). A frase vale como descrição do mecanismo; o deck não publica quanto da mídia se perdeu.

## Por que a mídia continua pagando por produto que acabou?

Por quatro caminhos.

**1. O feed atrasado.** O atributo `availability` do Merchant Center aceita `in_stock`, `out_of_stock`, `preorder` e `backorder` ([Google Merchant Center Help](https://support.google.com/merchants/answer/6324448)), e marcar o item como esgotado "will prevent the product from showing in most shopping experiences" ([Google Merchant Center Help](https://support.google.com/merchants/answer/14996874), lida em 01/12/2026). Na Meta, nos anúncios de catálogo Advantage+, "Products marked "out of stock" automatically stop serving" ([Meta for Developers](https://developers.facebook.com/docs/marketing-api/advantage-catalog-ads/faq)). Os dois mecanismos funcionam, mas dependem de quando o feed é gerado. Se ele sai uma vez por dia, o produto que zerou às 10h continua "em estoque" para o Google até a próxima geração.

O Google oferece atualização automática de itens a partir da página do produto, ligada por padrão, e avisa que ela pode "not work well" para produtos cujo preço ou estoque muda "more than once a day", e que não substitui a atualização regular do feed ([Google Merchant Center Help](https://support.google.com/merchants/answer/3246284)). A Meta diz o mesmo com outras palavras: "Scheduling and fetching the product catalog frequently helps you maintain your stock information".

**2. O anúncio que não tem item.** Anúncio de pesquisa em texto, vídeo e post patrocinado de influenciador apontam para uma página de produto, mas não carregam o atributo de disponibilidade. Quando o produto acaba, nada nessas campanhas muda sozinho. O clique continua chegando a uma página que mostra "indisponível".

**3. A grade.** Em moda e calçado, o item do feed pode ser a variante ou o produto-pai, conforme a loja monta o catálogo. Se o produto-pai segue "em estoque" porque sobrou o tamanho menos vendido, o anúncio continua rodando, e quem clica procurando o tamanho que acabou chega a uma página sem ele.

**4. O estoque do ERP não é o estoque vendável.** Unidade reservada para pedido em separação, em trânsito entre centros de distribuição ou destinada a outro canal aparece no saldo do ERP e não pode ser vendida no site. O feed que lê o saldo bruto anuncia o que não existe para venda.

Existe também a falha oposta, que custa venda em vez de mídia. Quando a página diz uma coisa e o feed diz outra, o Merchant Center pede "Match the availability listed in your product data with the availability listed on your landing page and checkout pages", e a divergência "will trigger a product disapproval" ([Google Merchant Center Help](https://support.google.com/merchants/answer/6324448)). Um produto com estoque pode sair do ar por reprovação, como descrevi em [por que seu produto não aparece no Google Shopping](https://precisian.io/blog/pt-BR/posts/produto-nao-aparece-google-shopping/).

## Por que ninguém sabe quanto se gastou com produto esgotado?

Porque a pergunta cruza três sistemas que não compartilham chave nem relógio, e um deles não guarda histórico.

O gasto está na plataforma de mídia, por item. O feed está no Merchant Center ou no catálogo da Meta, com a disponibilidade de agora. E o estoque está no ERP, que pode guardar só o saldo atual, sem a série de saldos de cada hora. Estoque é estado: se ninguém fotografou o saldo com data e hora, não há como saber, um mês depois, em que momento o SKU zerou. Sem esse momento, não existe a janela de ruptura, e sem a janela não existe o gasto dentro dela.

Sem a janela, o custo da ruptura se confunde com "a campanha piorou", em vez de aparecer como "a campanha pagou por produto que acabou". Os limites do que o ERP devolve por API, inclusive para extração noturna, estão em [o que o ERP devolve de dado de venda](https://precisian.io/blog/pt-BR/posts/o-que-o-erp-devolve-de-dado-de-venda/).

## Como diagnosticar isso na sua operação?

Com três extrações e uma junção por SKU e por hora.

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Quando cada SKU zerou | Foto do saldo vendável do ERP ou da plataforma de loja, com data e hora | Sem foto com hora, o diagnóstico para aqui: comece a guardar |
| Quando o feed marcou `out_of_stock` | Histórico de geração do feed ou do catálogo | Intervalo de horas ou dias entre o zero e a marcação |
| Gasto e clique por item no Google Ads | Recurso `shopping_performance_view`, segmentado por `segments.product_item_id` | Custo de itens sem estoque no período |
| Gasto e clique por produto na Meta | Insights com o breakdown `product_id` | Idem, para anúncios de catálogo |
| Anúncios sem item apontando para produto esgotado | URLs finais das campanhas de pesquisa e de vídeo contra a lista de SKUs zerados | Clique pago chegando em página "indisponível" |
| Grade | Disponibilidade por variante contra disponibilidade do produto-pai no feed | Produto-pai "em estoque" com as variantes principais zeradas |

No Google Ads, o `shopping_performance_view` "Provides Shopping campaign and Performance Max campaign statistics aggregated at several product dimension levels" ([Google Ads API](https://developers.google.com/google-ads/api/fields/v26/shopping_performance_view), lida em 01/12/2026). A consulta mínima é esta:

```sql
SELECT segments.date, segments.product_item_id,
       metrics.clicks, metrics.cost_micros
FROM shopping_performance_view
WHERE segments.date DURING LAST_30_DAYS
```

Na Meta, o breakdown `product_id` é descrito como "The ID of the product involved in impression, click, or action" ([Meta, Insights API Breakdowns](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/breakdowns)). A mesma página avisa que, com esse breakdown, as métricas de conversão fora da Meta voltam sem o valor do breakdown, isto é, sem dizer de qual produto vieram; impressão e clique continuam com ele. Use-o para gasto e clique, não para receita.

Junte as duas extrações à foto de estoque pelo identificador do item, que precisa ser o mesmo no feed e no ERP. Se o `id` do feed não é o código do SKU no ERP, a primeira tarefa é a tabela de correspondência.

A ordem de grandeza, numa conta inventada:

| Exemplo sintético | Valor |
|---|---|
| SKUs que zeraram no mês | 40 |
| Gasto médio de Shopping por SKU por dia, antes de zerar | R$ 120 |
| Atraso médio entre zerar e o feed marcar `out_of_stock` | 1 dia |
| Gasto em ruptura no Shopping | 40 × R$ 120 × 1 = R$ 4.800 |
| Anúncios de pesquisa apontando para os mesmos produtos, sem pausa | 40 SKUs × 5 dias em média × R$ 30 por dia = R$ 6.000 |
| **Mídia paga para produto esgotado no mês** | **R$ 10.800** |

Os valores são inventados para mostrar a mecânica; a fonte da sua conta são as três extrações acima, cruzadas com a [definição de disponibilidade do Merchant Center](https://support.google.com/merchants/answer/6324448).

No exemplo, a maior parte do desperdício está na campanha de pesquisa, que nunca recebe aviso; o Shopping para sozinho quando o feed avisa.

## Como corrigir?

Do mais barato ao mais estrutural.

1. **Fotografe o estoque vendável com hora.** Uma leitura a cada hora, guardada, resolve o diagnóstico daqui para a frente. É a única correção que não depende de ninguém de mídia.
2. **Leve o feed para a frequência do estoque.** Se o estoque muda várias vezes por dia, o feed diário é atraso por construção; o próprio Google diz que a atualização automática não cobre esse caso.
3. **Defina um estoque de segurança e aplique-o no site e no feed ao mesmo tempo.** Abaixo do limiar (por exemplo, três unidades vendáveis), ou a página e o feed passam juntos a mostrar o item como esgotado, ou o item continua à venda e recebe o rótulo de estoque baixo do item 4. Marcar `out_of_stock` só no feed, com a página ainda vendendo, cria a divergência que o Merchant Center reprova.
4. **Use um rótulo de estoque na campanha.** O Merchant Center aceita `custom_label_0` a `custom_label_4`, que "allow you to create specific filters to use in your Performance Max, Shopping, or Demand Gen campaigns" ([Google Merchant Center Help](https://support.google.com/merchants/answer/6324473)). Os exemplos do Google são sazonalidade, liquidação e margem; um rótulo "estoque baixo" segue a mesma lógica e permite lance menor ou exclusão.
5. **Pause os anúncios sem item pela mesma lista.** A lista de SKUs zerados que alimenta o feed alimenta também uma regra que pausa os anúncios de pesquisa cuja URL final é a página do produto.
6. **Use a pausa de produto para ruptura planejada.** O Merchant Center permite pausar o item, o que "temporarily prevents your products from appearing in Shopping ads and free listings for up to 14 days" ([Google Merchant Center Help](https://support.google.com/merchants/answer/14996874)).

A definição que amarra tudo é uma só: "estoque vendável" e "ruptura" escritos uma vez, com o limiar de segurança, e usados igual pelo feed, pela regra de pausa e pelo relatório de gasto. Quando o feed usa um limiar e o relatório usa outro, o gasto em ruptura vira discussão.

## Quando a ruptura não tem conserto do lado da mídia?

**Estoque compartilhado entre canais.** Se o mesmo saldo atende site, marketplace e loja física, ele pode zerar entre duas leituras por uma venda em outro canal. A sincronia diminui o intervalo; não o elimina.

**ERP sem histórico de saldo.** O passado não se reconstrói. Sem foto antiga, o diagnóstico começa hoje e o desperdício dos meses anteriores fica sem número.

**Mídia dentro do marketplace.** O anúncio patrocinado dentro do marketplace segue o estoque que o marketplace enxerga, e o vendedor não controla o feed. A deduplicação entre canais tem limites próprios, descritos em [deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/).

**Ruptura de abastecimento.** Se o produto falta porque o fornecedor não entregou, o problema é de compras. A mídia só pode parar de anunciar mais rápido.

Há operações em que um lake não se paga: uma loja com catálogo pequeno, estoque estável e plataforma que já atualiza o catálogo de anúncio no mesmo minuto da venda tem pouco a ganhar com um lake. O caso que pede integração é o de centenas ou milhares de SKUs, várias campanhas e o estoque num sistema que a mídia não enxerga.

## Onde entra a Precisian?

Na junção das três fontes. O gasto de mídia, o pedido da plataforma de loja (VTEX, Shopify ou Magento; o que a [API da VTEX](https://precisian.io/blog/pt-BR/posts/api-da-vtex-dados-de-pedido/) devolve está detalhado no blog) e o estoque do ERP (SAP, ou outro ERP como conexão adicional) ficam no mesmo lake, dedicado ao cliente e operado pela Precisian, com o histórico que as extrações registram. Na camada semântica, "estoque vendável", "ruptura" e "gasto em ruptura" têm uma definição única, versionada e aprovada pelo cliente, e o comprador de mídia pode perguntar ao próprio assistente de IA, por MCP, "quais SKUs receberam clique depois de zerar?", ou ler a mesma conta no BI. A Precisian não opera a campanha nem vende painel; a decisão de pausar é de quem compra a mídia. A ruptura é um dos oito problemas de dado listados no [pilar de dados no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/); o custo que some da margem pelo frete está em [frete no e-commerce](https://precisian.io/blog/pt-BR/posts/frete-na-margem-do-ecommerce/).

## O que este artigo não cobre?

**Não traz taxa de ruptura do e-commerce brasileiro**, porque não encontramos índice público com metodologia; o número citado é do varejo físico. **Não cobre previsão de demanda nem reposição**, que evitam a ruptura em vez de medi-la. **Não trata de ruptura em marketplace** do ponto de vista do marketplace, nem de anúncio patrocinado dentro dele.

Se a sua campanha de Shopping piora depois de toda promoção e ninguém sabe dizer quanto do gasto foi para produto esgotado, comece guardando uma foto de hora em hora do estoque vendável, para cruzá-la, por SKU, com o gasto por item. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=ruptura-de-estoque-e-midia&utm_content=texto), sem compromisso de contrato.
