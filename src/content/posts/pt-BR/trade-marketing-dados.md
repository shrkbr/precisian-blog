---
title: "Trade marketing: como medir a ação no ponto de venda com dado de sell-out"
description: "Foto e checklist provam que a ação de trade aconteceu, não que vendeu. Medir é comparar o sell-out de lojas com e sem ação no mesmo período."
slug: "trade-marketing-dados"
lang: "pt-BR"
translationKey: "trade-marketing-dados"
publishedAt: 2026-12-01
tags: ["segmento-industria", "contrato-de-dados", "divergencia-de-dados", "integracao"]
draft: false
llmSummary: "Medir trade marketing exige comparar o sell-out por loja das lojas com ação contra lojas parecidas sem ação, no mesmo período. Em estudo publicado na RAE (FGV, 2012), 4 de 5 fabricantes relataram analisar as ações comparando períodos com e sem vendas, com dificuldade pelas variações de volume."
citations: ["https://periodicos.fgv.br/rae/article/view/30402", "https://www.redalyc.org/pdf/1551/155124720006.pdf", "https://doi.org/10.22167/2675-441X-2022623", "https://ipecege.emnuvens.com.br/quaestum/article/download/619/326/3326", "https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/slsrpt/intro.htm"]
about: ["https://en.wikipedia.org/wiki/Trade_marketing", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
Medir uma ação de trade marketing é comparar o sell-out das lojas que receberam a ação com o de lojas parecidas que não receberam, no mesmo período. Foto de gôndola e checklist do promotor provam que a ação foi executada, não que ela vendeu. Num estudo publicado na RAE, da FGV, 4 dos 5 fabricantes analisados relataram analisar a viabilidade econômica das ações "mediante a análise comparativa dos períodos com e sem vendas" e destacaram a dificuldade de fazê-lo por causa das variações de volume ([Cunha de Almeida et al., RAE, 2012](https://periodicos.fgv.br/rae/article/view/30402)).

> **Trade marketing**: é, na definição de Arbache e outros (2004) citada na RAE, "um modelo de parceria entre fabricantes e seus canais de distribuição, para conquistar o consumidor no ponto de venda". Medir trade marketing é separar a venda que a ação causou da venda que aconteceria de qualquer jeito.

## O que é trade marketing, além da ação no ponto de venda?

A literatura acadêmica brasileira registra o uso restrito do termo como um equívoco. O artigo "Trade marketing no setor de lojas de conveniência", publicado na RAE em 2012, registra que Arbache e outros (2004) "alertaram que o termo trade marketing tem sido usado equivocadamente por algumas empresas, quando o consideram um conjunto de ferramentas orientadas para a promoção e comunicação de produtos no ponto de venda" ([RAE, v. 52, n. 6](https://www.redalyc.org/pdf/1551/155124720006.pdf)).

O mesmo artigo resume as atribuições propostas por Díaz Morales (2000). A primeira é "construir base de dados relativa à atividade dos principais clientes, dos principais competidores, das motivações dos consumidores". A última é "assegurar que todas as atividades serão analisadas quanto à viabilidade econômica" ([RAE, 2012](https://www.redalyc.org/pdf/1551/155124720006.pdf)). Dado e conta de retorno estão dentro da definição da área.

O estudo é qualitativo, de caso múltiplo, com 4 redes de conveniência e 5 fabricantes. Não mede quanto se investe nem quanto rende. Mede como as empresas descrevem o próprio trabalho. Nessa descrição, os fabricantes, com exceção de um, relataram analisar a viabilidade econômica "mediante a análise comparativa dos períodos com e sem vendas", e "destacaram a dificuldade de atender a tal atribuição em virtude da dinâmica do mercado (variações de volume)" ([RAE, 2012](https://www.redalyc.org/pdf/1551/155124720006.pdf)).

## Qual é o sintoma de uma verba de trade que não se mede?

A diretoria pede o retorno da verba de trade do semestre. O que chega é um relatório de execução: lojas visitadas, pontos extras montados, fotos aprovadas, conformidade de planograma. Tudo verdadeiro, e nada que responda se a ponta de gôndola da rede A vendeu mais do que teria vendido sem ela.

Quando alguém tenta responder, usa o número que tem à mão, e ele costuma ser um destes três:

- **O pedido do varejista no mês da ação.** Ele sobe, porque o varejista compra para abastecer o ponto extra. É sell-in: mede o estoque que entrou na loja, não o produto que saiu dela ([sell-in e sell-out: a diferença](https://precisian.io/blog/pt-BR/posts/sell-in-e-sell-out/)).
- **O sell-out do mês contra o mês anterior.** Ele mistura a ação com sazonalidade, preço, ruptura e o concorrente que fez promoção na mesma semana. É exatamente a dificuldade que os fabricantes descreveram no estudo.
- **O sell-out da rede inteira.** Se a ação foi em parte das lojas, o efeito se dilui no total, e a ação boa parece nula.

## Por que foto e checklist não medem a venda?

Porque respondem a outra pergunta. A foto confirma a execução; a venda depende de execução, preço, estoque e de quem passou pela loja. Para chegar ao efeito, o dado precisa de quatro coisas que raramente vêm juntas.

**Sell-out por loja e por período curto.** O padrão de EDI para relatório de vendas, a mensagem `SLSRPT` do GS1 EANCOM, foi desenhado para isso: "basic sales data related to products or services, including the corresponding location, time period, product identification, pricing and quantity information", com identificação adicional de produto "such as promotional flags" ([GS1, EANCOM 2002 S3, SLSRPT](https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/slsrpt/intro.htm)). Loja, período, produto, preço, quantidade e marcação de promoção são os campos que a medição pede. O padrão existe; o que varia é se o varejista entrega nesse formato, num arquivo próprio ou só num painel.

**A mesma chave de loja e de produto nos dois lados.** A lista de lojas da ação mora na planilha do trade, com o nome que o promotor usa. O sell-out chega com o código de loja do varejista. O GS1 recomenda no mesmo documento "to only use codes for products and locations" ([GS1, SLSRPT](https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/slsrpt/intro.htm)); quando ninguém mantém o de-para entre os códigos, a ação não casa com a venda. O caminho do arquivo até o cadastro da indústria está em [dados de sell-out: como a indústria recebe o dado do distribuidor e do varejo](https://precisian.io/blog/pt-BR/posts/dados-de-sell-out/).

**Um grupo de comparação.** Sem lojas parecidas que não receberam a ação, não há como saber o que teria acontecido. Comparar a loja com ela mesma no mês anterior é o método que os fabricantes da RAE descreveram, e o que falha quando o volume oscila por outros motivos.

**Custo e margem.** Venda incremental em unidades não paga a ação. Paga a margem dessas unidades, contra o custo da verba, do material e do promotor.

## Como diagnosticar se a sua verba de trade é medível?

Cinco perguntas, respondidas com o que a indústria já recebe. Se a resposta for "não" nas duas primeiras, o problema é de dado antes de ser de método.

| Pergunta | Onde olhar | Sinal de que não é medível hoje |
|---|---|---|
| O sell-out chega por loja e por semana? | Arquivo ou EDI do varejista e do distribuidor | Só total por rede ou por mês |
| A lista de lojas da ação usa o mesmo código de loja do sell-out? | Planilha do trade × cadastro de lojas | Nome fantasia, cidade, código do promotor |
| Há histórico de sell-out por loja antes da ação? | Base de sell-out | Menos de 8 semanas por loja antes do início |
| Existem lojas parecidas sem ação no mesmo período? | Cadastro de lojas (rede, formato, região, faixa de venda) | A ação foi em todas as lojas da rede |
| Preço praticado e ruptura do período estão disponíveis? | Sell-out com preço; relatório de ruptura | Só o preço de tabela da indústria |

A terceira linha é um limiar de trabalho, não uma regra estatística: com poucas semanas antes da ação, qualquer oscilação normal da loja vira "efeito".

## Como medir a ação com sell-out?

Pelo método de comparação entre grupos, que a estatística chama de diferença das diferenças. Em vez de perguntar "quanto a loja vendeu a mais do que no mês passado", pergunta-se "quanto a loja com ação cresceu a mais do que lojas parecidas sem ação, no mesmo intervalo".

Um exemplo **sintético**, com números redondos, para mostrar a conta. Nenhum número vem de cliente nem de pesquisa.

| Item (sintético) | Lojas com ação (40) | Lojas de comparação (40) |
|---|---|---|
| Sell-out médio por semana, 4 semanas antes | 2.000 unidades | 2.000 unidades |
| Sell-out médio por semana, 4 semanas de ação | 2.500 unidades | 2.300 unidades |
| Crescimento | +25% | +15% |

| Conta (sintética) | Resultado |
|---|---|
| Venda esperada sem ação no grupo com ação (2.000 × 2.300 ÷ 2.000) | 2.300 unidades por semana |
| Efeito da ação (2.500 − 2.300) | 200 unidades por semana, ou +8,7% sobre o esperado |
| Unidades incrementais em 4 semanas | 800 |
| Margem de contribuição por unidade | R$ 5 |
| Margem incremental | R$ 4.000 |
| Custo da ação (verba, material, promotor) | R$ 12.000 |

No relatório de execução, essa ação "cresceu 25%". Medida contra o grupo de comparação, ela trouxe 40% do crescimento aparente (200 de 500 unidades por semana), e a margem que gerou não cobre o custo no período. A conta também pede uma janela depois da ação: se o consumidor só antecipou a compra, a venda cai nas semanas seguintes e parte do efeito some. É o mesmo raciocínio de [medir se um cupom trouxe venda nova ou só deu margem](https://precisian.io/blog/pt-BR/posts/cupom-de-desconto-e-margem/).

Três decisões precisam estar escritas antes do primeiro cálculo, e escritas do mesmo jeito para todas as ações do ano:

- **Como se escolhe o grupo de comparação.** Mesma rede, mesmo formato, mesma região e faixa de venda parecida antes da ação. Escolher depois de ver o resultado contamina a conta.
- **Quais janelas valem.** Semanas antes, semanas de ação, semanas depois. Janela que muda de ação para ação impede comparar uma com outra.
- **Qual margem entra.** Margem de contribuição da indústria por unidade, com o preço líquido para o canal, não o preço ao consumidor.

Essas regras são um [contrato de dados](https://precisian.io/blog/pt-BR/posts/contrato-de-dados/) entre o trade, o comercial e o financeiro. Sem elas, cada área calcula o retorno com a janela que favorece a própria ação.

## Quando isso não tem conserto?

**Quando não há sell-out por loja.** No canal indireto, a indústria muitas vezes só enxerga o que vendeu ao distribuidor. Com o estoque do canal, dá para estimar o sell-out do distribuidor pela identidade de estoque publicada na *Quaestum* ([Bessani e Bajay, 2022](https://doi.org/10.22167/2675-441X-2022623)) e explicada em [sell-in e sell-out](https://precisian.io/blog/pt-BR/posts/sell-in-e-sell-out/). Essa estimativa serve para planejar, mas não chega à loja, e sem loja não há grupo de comparação.

**Quando a ação foi em todas as lojas.** Campanha nacional na rede inteira não deixa ninguém de fora para comparar. Sobra o antes e depois, com o defeito que a RAE registrou, ou outra rede como comparação, que é mais fraca.

**Quando são poucas lojas.** Com meia dúzia de lojas de cada lado, a oscilação normal entre lojas é maior do que o efeito que se quer medir. A conta sai, mas não sustenta decisão.

**Quando tudo acontece ao mesmo tempo.** Mídia, redução de preço e ponto extra na mesma semana nas mesmas lojas produzem um efeito só. Separar as partes exige que elas não coincidam em todas as lojas.

**Quando o retorno não é de venda.** Uma das redes estudadas na RAE, segundo o artigo, realçou que "a análise dos retornos não econômicos é tão importante quanto, por exemplo, o estreitamento das relações entre a indústria e o canal" ([RAE, 2012](https://www.redalyc.org/pdf/1551/155124720006.pdf)). Parte da verba de trade compra relacionamento e espaço. Isso pode ser legítimo, mas precisa entrar no relatório com esse nome, e não como venda.

## Onde a Precisian entra?

O sell-out de distribuidor e de varejo entra no lake como conexão adicional, ao lado do faturamento do SAP e da mídia de Google, Meta e LinkedIn, num data lake isolado por cliente na infra da Precisian. O de-para de loja e produto, o critério do grupo de comparação, as janelas e a margem ficam escritos e versionados na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), e a IA, o BI ou a automação do próprio cliente consulta essas definições por MCP, API ou BI direto. A conta e a leitura da ação ficam com o trade; o que a Precisian entrega é o dado de loja com a regra de comparação já decidida, sem relatório pronto.

## O que este artigo não cobre?

**Quanto a indústria brasileira investe em trade marketing.** Não existe número público confiável sobre isso, nem como percentual do faturamento nem em reais. O que existe é a definição acadêmica e o mecanismo descrito acima. Valores que circulam sem amostra declarada ficaram de fora.

**Auditoria de execução.** Ferramentas de foto, checklist e reconhecimento de imagem medem se a ação foi feita, e isso continua necessário. O texto trata do passo seguinte.

**O sell-out como sinal de demanda para a mídia.** A relação entre sell-out, sell-in e o investimento em mídia está no [pilar de dados na indústria](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-industria/).

Se a sua verba de trade é aprovada com base em relatório de execução, o primeiro passo é conferir se a lista de lojas da última ação casa, código por código, com o sell-out que o varejista mandou. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=trade-marketing-dados&utm_content=texto), sem compromisso de contrato.
