---
title: "Taxa de conversão de e-commerce: o benchmark e por que ele engana"
description: "Não há benchmark brasileiro de conversão com metodologia publicada. O único número definido é o da Nuvemshop: 0,75% a 1,17%, só nas lojas dela."
slug: "taxa-de-conversao-ecommerce"
lang: "pt-BR"
translationKey: "taxa-de-conversao-ecommerce"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "ecommerce", "ga4", "divergencia-de-dados", "camada-semantica"]
draft: false
llmSummary: "Não existe benchmark brasileiro de taxa de conversão de e-commerce com metodologia publicada. O único número com definição declarada é da Nuvemshop (NuvemCommerce 2026): sessões até pagamento, 0,75% e 1,17% conforme o porte, medido só nas lojas da plataforma em 2025."
citations: ["https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf", "https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema", "https://support.google.com/analytics/answer/13965727", "https://support.google.com/analytics/answer/9888366", "https://develop.nielseniq.com/wp-content/uploads/sites/4/2025/04/NIQ-E-commerce-Webshoppers_Free_-Ed.51.pdf"]
about: ["https://en.wikipedia.org/wiki/Conversion_rate", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
Não existe benchmark brasileiro de taxa de conversão de e-commerce com metodologia publicada. O único número com definição declarada é o da Nuvemshop, que mede a conversão "entre sessões e pagamentos" nas lojas da própria plataforma e achou 0,75% nas lojas de até R$ 100 mil por mês e 1,17% nas maiores, em 2025 ([NuvemCommerce 2026](https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf), p. 23–24). A taxa "média do mercado" que circula mistura numeradores e denominadores diferentes. A sua taxa só se compara com ela mesma, com a definição fixa.

> **Taxa de conversão de e-commerce**: a divisão de um numerador (pedidos criados, pedidos pagos ou eventos de compra) por um denominador (sessões, usuários ou visitantes) num período. Sem os dois declarados, o percentual não diz nada sobre a loja, e dois percentuais com definições diferentes não se comparam.

## Qual é o sintoma?

A loja converte 0,9%, alguém traz uma "média do mercado" sem fonte, e a reunião vira uma caça ao culpado: o checkout, o frete, a página de produto, a mídia que traz curioso. Um mês depois, uma mudança de configuração faz a taxa subir sem que nenhum pedido a mais tenha entrado no caixa, e ninguém consegue explicar por quê.

O problema de fundo aparece quando se pergunta de onde veio a média. Procuramos os números que mais circulam no Brasil: "1,65%", atribuído ora à Webshoppers, ora a estudos da Neotrust e da ABComm; "1,5%"; faixas de "1,4% a 1,9%"; e tabelas por segmento atribuídas a relatórios de ferramentas de marketing. Não encontramos nenhum desses números no documento original de quem supostamente os publicou, nem a metodologia por trás deles. Pode ser que existam em material fechado; em fonte pública, com denominador declarado, não estão. A última Webshoppers pública, a edição 51, traz GMV, pedidos e consumidores ([NIQ Ebit](https://develop.nielseniq.com/wp-content/uploads/sites/4/2025/04/NIQ-E-commerce-Webshoppers_Free_-Ed.51.pdf)), e é sobre isso que tratei em [e-commerce no Brasil em números](https://precisian.io/blog/pt-BR/posts/ecommerce-no-brasil-numeros/).

## O que mede o único benchmark com definição publicada?

O relatório NuvemCommerce 2026 declara o método: "consideramos o CVR (conversion rate) entre sessões e pagamentos", sobre "milhares de lojas da plataforma ao longo de 2025", complementado por um questionário com mais de 1.500 lojistas ([Nuvemshop](https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf), metodologia na p. 4). O recorte por segmento, da mesma fonte:

| Segmento (NuvemCommerce 2026) | Lojas até R$ 100 mil/mês | Lojas acima de R$ 100 mil/mês |
|---|---|---|
| Moda e Vestuário | 0,71% | 1,06% |
| Saúde e Beleza | 1,09% | 1,58% |
| Casa e Decoração | 0,50% | 0,53% |
| Eletrônicos | 0,56% | 1,89% |
| Comidas e Bebidas | 1,20% | 2,03% |
| Média | 0,75% | 1,17% |

Fonte: [NuvemCommerce 2026](https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf), p. 23–24, dados de 2025.

O número é honesto e tem limite claro. O numerador é pagamento, não pedido criado. O denominador é sessão, medida pela plataforma. A amostra são lojas de uma plataforma de pequenas e médias empresas, não o mercado. A mesma publicação traz abandono de carrinho de 77% e 80% (p. 26), sem publicar como calcula. Para uma loja de outra plataforma, outra faixa de faturamento ou outro jeito de contar sessão, a tabela é referência de ordem de grandeza, não régua.

## Por que a mesma loja tem várias taxas de conversão ao mesmo tempo?

Porque cada sistema escolhe o numerador e o denominador, e as escolhas estão documentadas. Só no GA4, a referência da Data API define três taxas diferentes ([Google, API Dimensions & Metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema), atualizada em 10/11/2026):

| Métrica do GA4 | Definição oficial | Numerador | Denominador |
|---|---|---|---|
| `sessionKeyEventRate` | "The percentage of sessions in which any key event was triggered." | Sessões com **qualquer** key event | Sessões |
| `userKeyEventRate` | "The percentage of users who triggered any key event." | Usuários com qualquer key event | Usuários |
| `purchaserRate` | "The percentage of active users who made 1 or more purchase transactions." | Usuários ativos que compraram | Usuários ativos |

A primeira armadilha está na palavra *any*. Se a loja marcou como key event o cadastro na newsletter, o clique no WhatsApp ou o início de checkout, a "taxa de conversão de sessão" soma tudo isso. Esses eventos se chamavam "conversões"; hoje são key events, e só viram conversão quando compartilhados com o Google Ads ([Google Analytics Help](https://support.google.com/analytics/answer/13965727)).

A segunda é a data da marcação. A mesma documentação diz, sobre `keyEvents`: "Marking an event as a key event affects reports from time of creation. It doesn't change historic data." Marcar um evento novo em junho cria um degrau na série de junho em diante, e a comparação com o ano anterior passa a medir a configuração, não a loja.

A terceira está no numerador de compra: `ecommercePurchases` "counts `purchase` events", e a métrica `transactions` inclui o `refund` entre os eventos de transação (mesma página). Um evento de compra disparado na página de confirmação conta o pedido criado, inclusive o Pix que nunca será pago, como detalhei em [o Pix quebra o evento de compra do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/). Um `purchase` disparado duas vezes por recarga de página ou por um objeto `ecommerce` mal limpo conta dois, o que está em [data layer](https://precisian.io/blog/pt-BR/posts/o-que-e-data-layer/).

A quarta está no denominador. O GA4 exclui o tráfego de robôs conhecidos pela lista do IAB, e a ajuda oficial avisa: "you cannot disable known bot traffic exclusion or see how much known bot traffic was excluded" ([Google Analytics Help](https://support.google.com/analytics/answer/9888366)). A plataforma da loja tem o próprio critério de sessão e de robô. O mesmo dia tem dois totais de sessões, e nenhum dos dois mostra o que descartou.

## Quanto a definição sozinha move o número?

Para ver o tamanho do efeito, uma loja inventada, com números redondos, num mesmo mês:

| Item (exemplo sintético) | Valor |
|---|---|
| Sessões no GA4 | 100.000 |
| Sessões na plataforma da loja | 92.000 |
| Sessões com algum key event (compra, newsletter ou clique no WhatsApp) | 2.600 |
| Eventos `purchase` recebidos | 1.150 |
| Pedidos criados na plataforma | 1.100 |
| Pedidos pagos | 950 |

Fonte: valores inventados para ilustrar; a definição das métricas é a da [Data API do GA4](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema).

| Definição | Conta | Taxa |
|---|---|---|
| Sessão com qualquer key event (`sessionKeyEventRate`) | 2.600 ÷ 100.000 | 2,60% |
| Evento de compra por sessão do GA4 | 1.150 ÷ 100.000 | 1,15% |
| Pedido criado por sessão da plataforma | 1.100 ÷ 92.000 | 1,20% |
| Pedido pago por sessão da plataforma | 950 ÷ 92.000 | 1,03% |
| Pedido pago por sessão do GA4 | 950 ÷ 100.000 | 0,95% |

No exemplo, a mesma operação tem taxa de 0,95% a 2,60% sem nenhuma mudança de comportamento do cliente, só trocando as métricas que a [própria documentação do GA4](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema) define. A diferença entre o maior e o menor número é quase três vezes, e todos estão "certos" dentro da própria definição. Quem compara o 2,60% de uma loja com o 0,95% de outra conclui que uma vende muito melhor, quando elas podem ser a mesma loja.

## Como diagnosticar a sua taxa de conversão?

Antes de mexer no checkout, descubra qual número você tem. Seis verificações, todas de leitura:

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Quais eventos estão marcados como key event | GA4, Administrador, Eventos | Qualquer key event além de `purchase` inflando `sessionKeyEventRate` |
| Quando cada key event foi marcado | Histórico de alterações do GA4 | Degrau na série na data da marcação |
| `purchase` contra pedidos pagos | `ecommercePurchases` do GA4 contra pedidos com pagamento aprovado na plataforma | Evento de compra acima dos pagos: conta pedido criado, Pix não pago ou duplicidade |
| Sessões do GA4 contra sessões da plataforma | Mesmo dia, mesmo fuso | Diferença grande e instável: os dois denominadores medem coisas diferentes |
| Taxa por meio de pagamento | Pedidos criados por meio ÷ sessões, contra pedidos pagos por meio ÷ sessões | Taxa de Pix criado muito acima da de Pix pago: o numerador está contando cobrança, não venda |
| Taxa por dispositivo e por canal | GA4 e plataforma | Mudança de mix de tráfego movendo a média sem mudar nenhum segmento |

Para a terceira linha, a consulta é simples: peça à Data API do GA4 as métricas `sessions` e `ecommercePurchases` por dia, e compare com a contagem diária de pedidos pagos que a plataforma devolve. Se a curva do GA4 andar acima e a distância crescer nos dias de mais Pix, a causa está no numerador. Por que a receita das duas fontes também diverge está em [VTEX e GA4 não batem](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/).

## Como corrigir?

Escreva a definição e pare de mudá-la. A taxa de conversão de uma operação precisa de quatro decisões por escrito:

1. **Numerador:** pedido pago, com o status que conta como pago em cada meio de pagamento. Pedido criado é outra métrica, útil para outra pergunta.
2. **Denominador:** sessões de uma fonte só, com fuso e critério de robô fixos. Se a fonte mudar, a série começa de novo, com nota.
3. **Recorte:** por dispositivo, canal e cliente novo contra recorrente. A média geral esconde o mix; o recorte mostra onde a loja de fato mudou.
4. **Comparação:** a taxa de agora contra a da mesma loja no mesmo período do ano anterior, com a mesma definição. Benchmark externo só se ele declarar a mesma conta, e mesmo assim como ordem de grandeza.

Uma definição assim, escrita uma vez, versionada e lida igual pelo BI, pela planilha e pela IA do time, é o que chamamos de [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/). O efeito prático é que a pergunta "a conversão caiu?" passa a ter uma resposta, e não três.

## Quando a taxa de conversão não tem conserto?

**Antes da mudança de definição.** Key event marcado hoje não retroage, segundo a própria documentação do GA4. O histórico anterior só se reconstrói fora do GA4, dividindo pedidos pagos da plataforma pelas sessões daquele período, e só se as sessões foram guardadas.

**No robô que ninguém conta.** O volume excluído pelo GA4 não é visível, e a plataforma da loja usa outro critério. Dá para fixar um denominador; não dá para saber quanto cada um descartou.

**Na sessão que não foi medida.** Sessões de quem recusou o consentimento ou bloqueou o script de medição não entram no denominador, e o pedido dessas pessoas entra no numerador da plataforma. A taxa "pedido pago por sessão do GA4" fica inflada na proporção dessa perda, e nenhuma fonte pública diz qual é essa proporção no Brasil.

**No benchmark de mercado.** Enquanto ninguém publicar uma taxa com numerador, denominador e amostra declarados para o mercado brasileiro, a comparação externa continua sendo de ordem de grandeza.

Nem toda loja precisa resolver isso: uma loja com uma plataforma só, sem marketplace, que lê a taxa no painel da própria plataforma e nunca a compara com o GA4, tem uma definição única por construção. O problema aparece quando três sistemas produzem três taxas e cada área escolhe a sua.

## Onde entra a Precisian?

No ponto em que a taxa vira definição escrita. A Precisian reúne a plataforma de loja, o GA4 e as plataformas de mídia num data lake isolado por cliente, que ela opera, e o time do cliente modela junto com ela, na camada semântica, o que é "pedido pago", "sessão" e "taxa de conversão", com versão e aprovação do cliente. A pergunta "a conversão caiu em novembro?" chega por MCP, API ou BI direto e recebe a mesma conta, venha do assistente de IA ou da planilha do financeiro. Ela não vende painel nem relatório de conversão. A taxa de conversão é um dos problemas de dado do e-commerce; os outros, de devolução a cupom, estão no [pilar de dados no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/).

## O que este artigo não cobre?

**Não é um guia de otimização de checkout.** Ele trata de medir a taxa, não de aumentá-la. **Não traz benchmark internacional**, que tem os mesmos problemas de definição e outro mercado. **Não cobre conversão por campanha dentro do Google Ads ou da Meta**, que depende das janelas e dos modelos de cada plataforma.

Se a taxa de conversão da sua loja muda de um mês para o outro sem que o número de pedidos pagos acompanhe, divida pedidos pagos por sessões de uma fonte só e compare com o número que circula na reunião. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=taxa-de-conversao-ecommerce&utm_content=texto), sem compromisso de contrato.
