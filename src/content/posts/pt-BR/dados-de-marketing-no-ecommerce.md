---
title: "Dados no e-commerce: problemas, casos de uso e os números do setor"
description: "O e-commerce tem dado de mais sistemas do que consegue juntar e decide pelo menos confiável: o que a mídia declara. Problemas e benchmarks com fonte."
slug: "dados-de-marketing-no-ecommerce"
lang: "pt-BR"
translationKey: "dados-de-marketing-no-ecommerce"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "ecommerce", "divergencia-de-dados", "camada-semantica", "dados-para-ia"]
draft: false
llmSummary: "Para 2025, a NIQ mede R$ 388,9 bi de GMV no e-commerce brasileiro e a ABIACOM, R$ 235,5 bi de faturamento modelado. No 1º semestre de 2026, a Neotrust viu pedidos +34,8% e ticket −13,3%, e avisa que faturamento não é resultado."
citations: ["https://nielseniq.com/wp-content/uploads/sites/4/2026/06/NIQEcommerceUnlocked-Jun2026.pdf", "https://develop.nielseniq.com/wp-content/uploads/sites/4/2025/04/NIQ-E-commerce-Webshoppers_Free_-Ed.51.pdf", "https://dados.abiacom.org/numeros-do-ecommerce-brasileiro", "https://dados.abiacom.org/sobre-nos", "https://confi.com.vc/neotrust", "https://confi.com.vc/neotrust/metodologia", "https://cetic.br/pt/tics/pesquisa/2025/empresas/H9/", "https://cetic.br/pt/tics/pesquisa/2025/empresas/H1/", "https://cetic.br/pt/tics/pesquisa/2025/empresas/E2B/", "https://cetic.br/media/docs/publicacoes/2/pt-br/20260831091252/TIC_EMPRESAS_2025_PT_RE.pdf", "https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf", "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf"]
about: ["https://pt.wikipedia.org/wiki/Com%C3%A9rcio_eletr%C3%B4nico", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
O e-commerce brasileiro tem dado de mais sistemas do que consegue juntar, e decide pelo menos confiável deles: a receita que cada plataforma de mídia declara para si. Mais dado não muda isso. O que falta é uma definição que junte pedido, custo, mídia e devolução. Até o tamanho do mercado depende de quem mede: para 2025, a NIQ registra R$ 388,9 bilhões de GMV ([NIQ, E-commerce Unlocked, slide 70, jun/2026](https://nielseniq.com/wp-content/uploads/sites/4/2026/06/NIQEcommerceUnlocked-Jun2026.pdf)) e a ABIACOM, R$ 235,5 bilhões de faturamento ([ABIACOM, painel lido em 01/12/2026](https://dados.abiacom.org/numeros-do-ecommerce-brasileiro)).

> **Dado de marketing no e-commerce**: o conjunto de registros de mídia (gasto, clique, conversão declarada), comportamento (GA4), pedido (plataforma de loja e marketplace), custo e nota (ERP), pagamento, frete e devolução que, juntos, respondem quanto cada real investido devolveu em margem. Separados, cada um responde só a pergunta do próprio sistema.

## Quais são os problemas de dado mais comuns no e-commerce?

Oito, e nenhum se resolve só com configuração. Todos nascem do mesmo desenho: cada sistema registra o que vê, no momento em que vê, com a definição dele.

| Problema | Onde nasce | Post que detalha |
|---|---|---|
| A soma do que as plataformas declaram passa do faturamento | Cada plataforma conta a conversão dentro da própria janela | [ROAS soma maior que o faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/) |
| Venda paga por Pix some do GA4 | A compra termina fora do navegador | [Pix quebra o purchase do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/) |
| Venda de marketplace sem origem | O marketplace não devolve canal nem chave de cliente | [Marketplace, buraco negro de dados](https://precisian.io/blog/pt-BR/posts/marketplace-buraco-negro-de-dados/) |
| Devolução que a mídia não desconta sozinha | Reembolso dias depois, em outro sistema | [Devolução no e-commerce](https://precisian.io/blog/pt-BR/posts/devolucao-no-ecommerce-e-roas/) |
| Frete subsidiado fora da conta do ROAS | Frete pago está na transportadora, não no pedido | [Frete na margem](https://precisian.io/blog/pt-BR/posts/frete-na-margem-do-ecommerce/) |
| Cupom que reivindica venda que viria de qualquer jeito | O código é digitado no último passo | [Cupom de desconto e margem](https://precisian.io/blog/pt-BR/posts/cupom-de-desconto-e-margem/) |
| Mídia pagando clique para produto sem estoque | Estoque no ERP, gasto na plataforma, feed no meio | [Ruptura de estoque e mídia](https://precisian.io/blog/pt-BR/posts/ruptura-de-estoque-e-midia/) |
| Venda da loja física sem crédito para a mídia | Cliente não identificado no caixa | [Omnichannel e venda da loja](https://precisian.io/blog/pt-BR/posts/omnichannel-venda-da-loja-e-midia/) |

Os oito nascem do mesmo jeito. A decisão de verba usa o número de um sistema, e o custo, a devolução ou o cliente estão em outro. Nenhuma plataforma de mídia tem incentivo nem acesso para descontar sozinha o que acontece fora dela.

## O que cada post da série responde?

Os outros nove posts da série, cada um com a pergunta que responde:

- [E-commerce no Brasil em números](https://precisian.io/blog/pt-BR/posts/ecommerce-no-brasil-numeros/): por que NIQ, ABIACOM e Neotrust publicam três medições de 2025 com perímetros diferentes, e o que cada fonte conta e deixa de fora.
- [Taxa de conversão de e-commerce](https://precisian.io/blog/pt-BR/posts/taxa-de-conversao-ecommerce/): por que não existe benchmark brasileiro de conversão com metodologia publicada, e por que a sua taxa só se compara com ela mesma, com numerador e denominador fixos.
- [Taxa de recompra no e-commerce](https://precisian.io/blog/pt-BR/posts/taxa-de-recompra-ecommerce/): como medir a parcela de clientes que voltam a comprar numa janela definida, e quanto CAC essa volta permite pagar.
- [Ruptura de estoque e mídia](https://precisian.io/blog/pt-BR/posts/ruptura-de-estoque-e-midia/): quanto clique pago vai para produto esgotado: no Shopping, até o feed avisar a plataforma; nos anúncios de pesquisa, que nunca recebem o aviso, até alguém pausar.
- [Frete na margem do e-commerce](https://precisian.io/blog/pt-BR/posts/frete-na-margem-do-ecommerce/): por que o ROAS conta o frete cobrado como receita quando a tag envia o total do pedido, e não enxerga o frete grátis que a loja paga à transportadora.
- [Devolução no e-commerce](https://precisian.io/blog/pt-BR/posts/devolucao-no-ecommerce-e-roas/): por que a devolução pode chegar depois da janela em que o Google Ads ainda usa o ajuste no lance, e o que isso faz com o ROAS da categoria que mais troca.
- [Omnichannel e venda da loja física](https://precisian.io/blog/pt-BR/posts/omnichannel-venda-da-loja-e-midia/): por que a venda do caixa só chega à mídia quando o cliente é identificado, e o que Google e Meta oferecem e exigem para isso.
- [Cupom de desconto e margem](https://precisian.io/blog/pt-BR/posts/cupom-de-desconto-e-margem/): como separar a venda que o cupom trouxe da venda que ele só descontou, cruzando código, origem do pedido e histórico do cliente.
- [IA no e-commerce: 10 perguntas](https://precisian.io/blog/pt-BR/posts/perguntas-que-a-ia-do-ecommerce-nao-responde/): quais perguntas de verba, margem e cliente a IA não responde sem duas ou mais fontes com definição única, e que fontes cada uma exige.

## O que os dados públicos do setor mostram?

Três achados, todos de fonte primária.

**O tamanho do mercado tem três respostas oficiais, e cada uma explica por quê.** A NIQ mede R$ 388,9 bilhões de GMV em 2025, alta de 9,3% sobre 2024. A ABIACOM (antiga ABComm) publica R$ 235,5 bilhões de faturamento em 2025, com 438,9 milhões de pedidos e ticket de R$ 536,60, e declara que o número é modelado: ela *"utiliza dados publicados de diferentes provedores do mercado, além de várias técnicas estatísticas e modelos computacionais para harmonização"* ([ABIACOM, sobre](https://dados.abiacom.org/sobre-nos)). A Neotrust capturou R$ 400 bilhões de GMV na própria base em 2025 e resume a diferença: *"a divergência é metodológica, de perímetro, não de acerto ou erro"* ([Neotrust, 15/07/2026](https://confi.com.vc/neotrust)). A própria NIQ revisou o seu 2024, de R$ 351,4 bilhões na Webshoppers 51 ([NIQ Ebit, p. 14, abr/2025](https://develop.nielseniq.com/wp-content/uploads/sites/4/2025/04/NIQ-E-commerce-Webshoppers_Free_-Ed.51.pdf)) para R$ 355,8 bilhões no deck de 2026.

Se o mercado inteiro não tem um número único, a sua operação também não terá enquanto cada área escolher o próprio perímetro. O detalhe de cada medição, com o que ela conta e o que deixa de fora, está em [e-commerce no Brasil em números](https://precisian.io/blog/pt-BR/posts/ecommerce-no-brasil-numeros/).

**O mercado cresce em pedidos, não em ticket.** No 1º semestre de 2026, a Neotrust registrou R$ 208,4 bilhões (+16,9%), 756,7 milhões de pedidos (+34,8%), ticket de R$ 275,50 (−13,3%) e 1,97 item por pedido, em transações observadas em mais de 7.000 lojas, apuradas em 15/07/2026 ([Neotrust](https://confi.com.vc/neotrust)). A metodologia da mesma fonte avisa: *"A base não mede margem por operação: faturamento não é resultado"* ([Neotrust, metodologia](https://confi.com.vc/neotrust/metodologia)). Mais pedidos com ticket menor significa mais entregas por real faturado, e cada entrega carrega frete e embalagem. Quem mede só faturamento vê o mercado crescendo; quem mede margem pode ver o contrário.

**A adoção de IA depende de quem pergunta.** A TIC Empresas 2025 do Cetic.br, com 4.174 empresas de 10 ou mais pessoas, mostra que 17% das empresas de comércio usaram IA em 2025 ([Cetic.br, tabela H9](https://cetic.br/pt/tics/pesquisa/2025/empresas/H9/)), num indicador coletado só entre empresas com especialista ou área de TI e divulgado sobre o total, e 7% fazem análise de big data ([tabela H1](https://cetic.br/pt/tics/pesquisa/2025/empresas/H1/)). A Nuvemshop, perguntando a mais de 1.500 lojistas da própria plataforma, achou 72% usando IA, *"principalmente para criar descrições e imagens de produtos"* ([NuvemCommerce 2026, p. 35](https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf)). Uma pesquisa mede empresas de comércio com 10 ou mais pessoas; a outra, lojistas de uma plataforma que usam IA para escrever a ficha do produto. O uso que se espalhou é o de catálogo; a análise de big data, no comércio, fica em 7%.

## Quais perguntas de negócio exigem dado modelado?

As que cruzam duas ou mais fontes e terminam numa decisão de verba, margem ou estoque. O post [IA no e-commerce: 10 perguntas que ela não responde sem dado modelado](https://precisian.io/blog/pt-BR/posts/perguntas-que-a-ia-do-ecommerce-nao-responde/) lista dez, com as fontes que cada uma exige. Quatro exemplos:

| Pergunta | Quem pergunta | Fontes |
|---|---|---|
| Qual SKU deu prejuízo depois de mídia, frete e devolução? | CFO | Pedido, custo no ERP, mídia por produto, frete, devolução |
| Quanto da receita declarada pela mídia entrou no faturamento? | CFO, CMO | Google Ads, Meta, TikTok, pedido ou ERP |
| Qual campanha traz cliente que volta a comprar? | CMO | Mídia, pedidos de 12 meses, cliente único |
| Quanto gastei em clique para produto sem estoque? | Diretor de e-commerce | Mídia, feed, estoque no ERP |

A conta de cada uma está descrita: a de margem por pedido em [margem de contribuição no e-commerce](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/), a de recompra em [taxa de recompra](https://precisian.io/blog/pt-BR/posts/taxa-de-recompra-ecommerce/). O que falta é a definição escrita que diga à IA ou ao BI qual conta fazer.

## Quais benchmarks públicos existem, e o que cada um mede?

Menos do que circula. A tabela separa o que tem fonte primária do que não tem.

| Indicador | Número | O que mede | Fonte |
|---|---|---|---|
| GMV do e-commerce, 2025 | R$ 388,9 bi | GMV total, metodologia não descrita no slide | [NIQ, jun/2026](https://nielseniq.com/wp-content/uploads/sites/4/2026/06/NIQEcommerceUnlocked-Jun2026.pdf) |
| Faturamento do e-commerce, 2025 | R$ 235,5 bi | Modelo que harmoniza provedores | [ABIACOM](https://dados.abiacom.org/numeros-do-ecommerce-brasileiro) |
| Pedidos, 1º sem/2026 | 756,7 mi (+34,8%) | Transações observadas em 7.000+ lojas, B2C e D2C | [Neotrust, 15/07/2026](https://confi.com.vc/neotrust) |
| Empresas de comércio que venderam pela internet | 77% | Empresas com 10+ pessoas, 12 meses | [Cetic.br, TIC Empresas 2025](https://cetic.br/pt/tics/pesquisa/2025/empresas/E2B/) |
| Vendas online via WhatsApp ou Telegram | 79% | Empresas que venderam pela internet | [Cetic.br, Resumo Executivo](https://cetic.br/media/docs/publicacoes/2/pt-br/20260831091252/TIC_EMPRESAS_2025_PT_RE.pdf) |
| Pix de pessoa para empresa | 43% das transações | Todas as transações Pix de 2025, sem recorte de canal | [Banco Central](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf) |
| Taxa de conversão, lojas Nuvemshop | 0,75% e 1,17% | Sessões para pagamentos, lojas até e acima de R$ 100 mil/mês | [NuvemCommerce 2026](https://site.nuvemshop.com.br/hubfs/%5BBR%5D%20Descarreg%C3%A1veis/NuvemCommerce%202026.pdf) |

E o que não existe em fonte primária com metodologia aberta: taxa média de conversão do mercado, taxa de recompra com janela, taxa de devolução, ruptura do e-commerce, percentual de pedidos com cupom e de pedidos atendidos pela loja física. Quando um relatório cita qualquer um desses como "média do setor", vale perguntar de onde veio.

## O que resolve, e o que não resolve?

Mais um relatório não resolve, porque cada relatório herda a definição do sistema de onde saiu. Mais uma ferramenta de atribuição também não, porque ela vira a quinta opinião sobre o mesmo pedido.

O que resolve tem três partes. Primeiro, as fontes no mesmo lugar, com histórico: mídia, GA4, plataforma de loja, marketplace, ERP. Segundo, as definições escritas e versionadas, numa [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/): o que é receita, cliente novo, margem, venda do canal, devolução fechada. Terceiro, acesso por onde a empresa já trabalha, seja a IA, o BI ou a automação.

O que nenhuma dessas partes resolve: dado que a operação não registra. Cliente não identificado no caixa, custo sem data, cupom aplicado à mão. Esses limites estão descritos nos posts de modo de falha da série.

Onde a Precisian entra: ela é uma plataforma de dados gerenciados. Conecta Google Ads, Meta, TikTok, Pinterest, GA4, VTEX, Shopify, Magento, SAP e RD Station a um data lake isolado por cliente, na infraestrutura da Precisian; escreve com o time do cliente, como parte da mensalidade, as definições numa camada semântica versionada; guarda o histórico do contrato inteiro, além do que as plataformas de origem oferecem; e entrega o acesso por MCP, API ou BI direto. Ela não vende painel nem relatório, e não opera mídia. A infraestrutura é nossa, o dado é seu. Você acessa a qualquer momento e, se sair, leva tudo. Quem quiser comparar alternativas tem o ranking de [plataformas de dados para e-commerce no Brasil](https://precisian.io/blog/pt-BR/posts/plataformas-de-dados-para-ecommerce-brasil/), com critérios explícitos e a seção sobre quando não escolher a Precisian.

## O que este artigo não cobre?

Não trata de marketplace como estratégia de canal, de logística como operação nem de comparação entre plataformas de loja. Não traz cifra de caso de cliente. E os números de mercado acima são de 2024 a 2026; a série será revisada quando sair nova edição das fontes.

Se a sua operação fecha o mês com um número de receita por área, comece escrevendo qual deles governa a verba de mídia. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=dados-de-marketing-no-ecommerce&utm_content=texto), sem compromisso de contrato.
