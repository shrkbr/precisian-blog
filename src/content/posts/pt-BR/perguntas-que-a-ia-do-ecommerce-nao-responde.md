---
title: "IA no e-commerce: 10 perguntas que ela não responde sem dado modelado"
description: "A IA do e-commerce responde bem o que mora num sistema só. As perguntas que decidem verba e margem cruzam dois ou mais, e precisam de definição escrita."
slug: "perguntas-que-a-ia-do-ecommerce-nao-responde"
lang: "pt-BR"
translationKey: "perguntas-que-a-ia-do-ecommerce-nao-responde"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "dados-para-ia", "camada-semantica", "alucinacao-de-metrica", "mcp"]
draft: false
llmSummary: "Segundo a TIC Empresas 2025 do Cetic.br, 17% das empresas de comércio usaram IA; entre lojistas da Nuvemshop, 72% usam, sobretudo para descrição e imagem de produto. As perguntas de margem, verba e cliente exigem duas ou mais fontes com definição única, que a IA não tem sozinha."
citations: ["https://cetic.br/pt/tics/pesquisa/2025/empresas/H9/", "https://cetic.br/pt/tics/pesquisa/2025/empresas/H9A/", "https://cetic.br/pt/tics/pesquisa/2025/empresas/H1/", "https://cetic.br/media/docs/publicacoes/2/pt-br/20260831091252/TIC_EMPRESAS_2025_PT_RE.pdf", "https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf", "https://atendimento.nuvemshop.com.br/conectores-de-ia/como-gerenciar-sua-loja-nuvemshop-com-ferramentas-de-ia-sem-entrar-no-administrador", "https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase"]
about: ["https://pt.wikipedia.org/wiki/Intelig%C3%AAncia_artificial", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
A IA do e-commerce responde bem o que mora num sistema só, como "quanto vendi esta semana", e erra as perguntas que decidem verba e margem, porque elas cruzam pedido, custo, mídia e devolução, e ninguém escreveu como esses números se juntam. O limite está no dado, não no modelo. A TIC Empresas 2025 do Cetic.br mostra que 17% das empresas de comércio usaram IA em 2025 ([Cetic.br, tabela H9, set/2026](https://cetic.br/pt/tics/pesquisa/2025/empresas/H9/)); entre elas, 66% aplicaram em automatização de processos e 23% em aprendizado de máquina para predição e análise de dados ([tabela H9A](https://cetic.br/pt/tics/pesquisa/2025/empresas/H9A/)). Na nossa leitura, o uso ainda se concentra onde uma fonte basta.

> **Dado modelado para IA**: dado de mais de um sistema reunido sob definições escritas e versionadas (o que é receita, cliente novo, margem, venda do canal), num formato que a IA consulta em vez de adivinhar. Sem ele, a IA calcula certo sobre a definição errada.

## Quanto o e-commerce brasileiro já usa IA, e para quê?

Depende de quem pergunta, e os dois números mais citados medem coisas diferentes.

A TIC Empresas 2025 entrevistou 4.174 empresas com 10 ou mais pessoas ocupadas, com coleta de fevereiro de 2025 a janeiro de 2026 ([Cetic.br, Resumo Executivo, ago/2026](https://cetic.br/media/docs/publicacoes/2/pt-br/20260831091252/TIC_EMPRESAS_2025_PT_RE.pdf)). No comércio, 17% usaram IA, mesma proporção do total, que era 13% em 2024. Os usos de automatização (66%) e de aprendizado de máquina para análise (23%), citados acima, são da [tabela H9A](https://cetic.br/pt/tics/pesquisa/2025/empresas/H9A/). Análise de big data aparece em 7% das empresas de comércio ([Cetic.br, tabela H1](https://cetic.br/pt/tics/pesquisa/2025/empresas/H1/)). A tabela H9 traz uma nota de método: o indicador foi coletado só entre empresas com especialista, área ou departamento de TI, e divulgado sobre o total.

A Nuvemshop perguntou aos próprios lojistas e achou outro mundo: *"72% dos lojistas já utilizam IA de forma ativa, principalmente para criar descrições e imagens de produtos"* ([Nuvemshop, NuvemCommerce 2026, p. 35](https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf)), em questionário com mais de 1.500 lojistas da plataforma entre outubro e dezembro de 2025.

Os dois números convivem. Um mede empresas formais de 10 ou mais pessoas, em todo o comércio; o outro mede lojistas de uma plataforma de pequenas e médias lojas, que usam IA para escrever. Lidos juntos, dizem que a IA chegou ao catálogo antes de chegar ao dado.

## Como a IA responde uma pergunta de e-commerce, na prática?

Ela recebe a pergunta, procura onde estão os números e escolhe uma conta. Quando a pergunta mora num sistema, a escolha é fácil. A central de ajuda da Nuvemshop dá como exemplo de uso do seu conector de IA a pergunta *"Quantas vendas eu tive nesta semana e quanto somaram em faturamento?"*, e avisa que o conector *"Não acessa outras lojas"* ([Nuvemshop, central de ajuda, lida em 01/12/2026](https://atendimento.nuvemshop.com.br/conectores-de-ia/como-gerenciar-sua-loja-nuvemshop-com-ferramentas-de-ia-sem-entrar-no-administrador)). Pedido e faturamento estão no mesmo lugar, e a resposta sai certa.

Quando a pergunta cruza sistemas, a IA precisa decidir sozinha quatro coisas que ninguém escreveu: que campo é a receita, como o pedido do site casa com o clique da mídia, de quando é o custo do produto e se a devolução entra. Ela decide, responde com segurança e o número não bate com o do financeiro. É o fenômeno descrito em [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/): a conta está certa sobre uma definição que a empresa nunca fez.

## Quais são as 10 perguntas, e o que cada uma exige?

São perguntas de diretor de e-commerce, CMO e CFO que nenhuma fonte responde sozinha.

| # | Pergunta | Quem pergunta | Fontes exigidas | Por que a IA erra sem modelagem |
|---|---|---|---|---|
| 1 | Qual SKU deu prejuízo no mês depois de mídia, frete e devolução? | CFO | Pedido, custo no ERP, mídia por produto, frete, devolução | Sem custo com data, calcula margem sobre receita |
| 2 | Quanto da receita que as plataformas declaram entrou no faturamento? | CFO, CMO | Google Ads, Meta, TikTok e pedido ou ERP | Soma o que cada plataforma reivindica |
| 3 | Qual campanha traz cliente que volta a comprar? | CMO | Mídia, pedidos de 12 meses, cliente único | Não sabe o que é cliente novo nem a janela |
| 4 | Qual cupom trouxe venda nova e qual só deu desconto? | Diretor de e-commerce | Pedido com cupom e origem, histórico do cliente, custo | Credita o código, não a venda |
| 5 | Quanto gastei em clique para produto sem estoque? | Diretor de e-commerce | Mídia, feed, estoque no ERP | Não liga o SKU anunciado ao saldo do dia |
| 6 | Qual categoria tem o ROAS mais inflado por devolução? | CMO | Mídia, pedido, nota de devolução | Lê a receita do checkout como final |
| 7 | Qual pedido "rentável" na plataforma tem frete subsidiado que come a margem? | CFO | Pedido, frete cobrado e pago, mídia | Conta frete cobrado como receita |
| 8 | A loja física vende mais onde a mídia online subiu? | CMO | Mídia por região, venda do PDV | Sem cliente identificado, só correlação |
| 9 | O cliente do site e o do marketplace são a mesma pessoa? | Diretor de e-commerce | Pedido do site, pedido do marketplace | Não há chave comum entre os canais |
| 10 | O Pix que não chegou ao GA4 veio de qual campanha? | CMO | Pedido, GA4, mídia | Usa o GA4 como total de vendas |

Cada linha tem post próprio. A 1 está em [margem de contribuição no e-commerce](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/); a 2, em [por que a soma do ROAS passa do faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/); a 3, em [taxa de recompra](https://precisian.io/blog/pt-BR/posts/taxa-de-recompra-ecommerce/); a 4, em [cupom de desconto e margem](https://precisian.io/blog/pt-BR/posts/cupom-de-desconto-e-margem/); a 5, em [ruptura de estoque e mídia](https://precisian.io/blog/pt-BR/posts/ruptura-de-estoque-e-midia/); a 6, em [devolução no e-commerce](https://precisian.io/blog/pt-BR/posts/devolucao-no-ecommerce-e-roas/); a 7, em [frete na margem](https://precisian.io/blog/pt-BR/posts/frete-na-margem-do-ecommerce/); a 8, em [omnichannel e venda da loja](https://precisian.io/blog/pt-BR/posts/omnichannel-venda-da-loja-e-midia/); a 9, em [deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/); a 10, em [Pix e o purchase do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/).

As dez têm três exigências em comum, e é nelas que a IA tropeça. A primeira é uma chave entre as fontes: o SKU que liga o anúncio ao estoque, o número do pedido que liga o checkout à nota de devolução, o cliente que liga a primeira compra à segunda. A segunda é uma decisão de negócio escrita: se a margem desconta frete, se o vale-compras conta como receita, se cliente novo é quem nunca comprou ou quem não compra há 540 dias, a janela que o GA4 recomenda para o parâmetro `customer_type` ([GA4, Recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#purchase)). A terceira é uma regra de tempo: o custo de qual data, a devolução fechada depois de quantos dias, a receita pela data do clique ou do pedido. A IA consegue seguir as três quando estão escritas. Quando não estão, ela escolhe, e cada escolha é defensável e diferente da que o financeiro fez.

A pergunta 8 tem um aviso: mesmo com dado modelado, ela só vira atribuição quando o caixa identifica o cliente. Sem isso, a resposta é uma correlação por região, e a IA precisa dizer isso em vez de dar um número limpo.

## O que muda entre a IA que escreve e a IA que responde?

As pesquisas acima separam dois usos de IA, e eles diferem em quase tudo.

| Critério | IA de catálogo (descrição, imagem) | IA de pergunta de negócio |
|---|---|---|
| Entrada | Ficha do produto | Pedido, custo, mídia, estoque, devolução |
| Quantas fontes | Uma | Duas ou mais |
| Como se verifica | Alguém lê o texto | Só batendo com o fechamento financeiro |
| Erro típico | Texto genérico ou impreciso | Número plausível com definição errada |
| O que falta para funcionar | Bom prompt e boa ficha | Definição escrita de cada métrica e chave entre as fontes |

O erro da IA de catálogo aparece na hora, porque alguém lê o texto antes de publicar. O erro da IA de pergunta de negócio aparece no fechamento do mês, depois que a verba já foi decidida com ele.

## O que dado modelado não é?

Não é juntar tudo num banco e dar acesso à IA. Exposição de tabela crua multiplica as escolhas que o modelo faz sozinho; o post sobre [o que alimentar um MCP server de e-commerce](https://precisian.io/blog/pt-BR/posts/o-que-alimentar-um-mcp-server-ecommerce/) defende expor perguntas, não tabelas.

Também não é um painel com as dez respostas prontas. A pergunta da semana que vem será a décima primeira, e ela precisa da mesma definição de receita, cliente e margem que as outras dez. O que se escreve é a definição, na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), e não a resposta.

E não é garantia de acerto. Dado modelado tira a ambiguidade da definição; ele não cria o dado que a operação não registra, como o cliente não identificado no caixa ou o custo que nunca foi guardado com data.

## Quando isso passa a importar na sua operação?

Quando duas condições se juntam. A primeira é a empresa já pagar por uma IA e alguém fazer a ela perguntas que cruzam sistemas, pergunta que pode vir do CFO ou do CMO, e não do time de dados. A segunda é ter três ou mais fontes que não conversam: plataforma de loja, ERP e pelo menos duas plataformas de mídia.

Para testar hoje, faça à sua IA a pergunta 2 da tabela e compare com o número que o financeiro fechou no mês. Se ela não souber de onde tirar o faturamento, ou se tirar e der um número diferente sem explicar por quê, a pergunta precisa de definição antes de precisar de modelo melhor.

A Precisian não vende a IA nem o painel; ela entrega a parte que falta entre os dois. Pedido (VTEX ou Magento), ERP (com API aberta, depois de validação técnica), Google Ads, Meta, TikTok, GA4 e as demais fontes ficam num data lake de cada cliente, isolado dos outros e hospedado na infraestrutura da Precisian, e as definições de receita, margem, cliente novo e canal são escritas com o time do cliente numa camada semântica versionada, incluída na mensalidade. A infraestrutura é nossa, o dado é seu. Você acessa a qualquer momento e, se sair, leva tudo. O modelo que a empresa já usa faz as dez perguntas por MCP; o BI e a automação, por API ou conexão direta.

## O que este artigo não cobre?

Não compara modelos de IA nem ferramentas de BI. Não traz percentual de acerto de IA em perguntas de e-commerce, porque não achamos medição pública brasileira com metodologia. As pesquisas citadas medem uso declarado de IA, não qualidade da resposta. E a lista de dez perguntas não é exaustiva: é a lista das que exigem duas ou mais fontes e terminam numa decisão de verba, margem ou estoque.

O panorama completo do segmento, com os números de mercado, está em [dados de marketing no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/).

Se a sua IA já responde quanto você vendeu e ainda não responde quanto sobrou, a pergunta 1 da tabela é um bom começo. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.perguntas-que-a-ia-do-ecommerce-nao-responde.texto).
