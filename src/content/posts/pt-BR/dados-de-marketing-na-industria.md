---
title: "Dados na indústria: sell-in, sell-out e a demanda que a mídia gera e o distribuidor fatura"
description: "A indústria investe em mídia para o consumidor e mede pelo pedido do distribuidor, que reflete estoque. Problemas, casos de uso e os números do setor."
slug: "dados-de-marketing-na-industria"
lang: "pt-BR"
translationKey: "dados-de-marketing-na-industria"
publishedAt: 2026-12-01
updatedAt: 2026-12-04
tags: ["segmento-industria", "erp", "camada-semantica", "dados-para-ia", "integracao"]
draft: false
llmSummary: "A indústria mede a mídia pelo pedido do distribuidor (sell-in), que responde a estoque. O estoque efetivo ficou acima do planejado em outubro de 2026 (50,9 pontos, maior desde out/2023) e a expectativa de demanda caiu a 47,3 em novembro (CNI, Sondagem Industrial)."
citations: ["https://static.portaldaindustria.com.br/media/filer_public/24/fe/24fe3e47-dc12-4b0b-8a4b-142559def6ee/sondagemindustrial_outubro2026.pdf", "https://static.portaldaindustria.com.br/media/filer_public/68/8d/688d71a5-cee3-4d90-98f1-af338a3ec939/indicedeconfiancadoempresarioindustrial_novembro2026.pdf", "https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/48863-producao-industrial-varia-0-2-em-outubro-de2026.html", "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-noticias/noticias/44551-de-2022-a-2024-percentual-de-empresas-industriais-utilizando-inteligencia-artificial-subiu-de-16-9-para-41-9", "https://cetic.br/pt/tics/pesquisa/2025/empresas/E2B/", "https://cetic.br/pt/tics/pesquisa/2025/empresas/E2C/", "https://doi.org/10.22167/2675-441X-2022623", "https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/fe6f3eda2f914d81b512493fd79e9769.html"]
about: ["https://en.wikipedia.org/wiki/Industrial_marketing", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A indústria investe em mídia para criar demanda no consumidor final e mede o resultado pelo pedido do distribuidor, que reflete estoque e política comercial antes de refletir demanda. Os números públicos mostram o sintoma do lado da fábrica: o índice de estoque efetivo em relação ao planejado subiu a 50,9 pontos em outubro de 2026, o maior acúmulo indesejado desde outubro de 2023, e a expectativa de demanda para os próximos seis meses caiu a 47,3 pontos em novembro ([CNI, Sondagem Industrial](https://static.portaldaindustria.com.br/media/filer_public/24/fe/24fe3e47-dc12-4b0b-8a4b-142559def6ee/sondagemindustrial_outubro2026.pdf)).

> **Dados de marketing na indústria**: são as fontes que um fabricante precisa juntar para saber se a verba comercial e de mídia gerou venda: o faturamento ao canal (sell-in) no ERP, a venda do canal ao cliente final (sell-out) enviada por distribuidores e varejistas, os leads e oportunidades do CRM, a mídia, o pedido B2B e, quando existe, a loja própria. Cada uma vem de um sistema diferente e define "venda", "cliente" e "região" à sua maneira.

Este texto cobre os problemas, os números públicos, os casos de uso e a solução, e termina com os nove textos da série que aprofundam cada parte.

## Quais são os problemas de dado da indústria que investe em mídia?

São cinco, e todos nascem do mesmo fato: a indústria vende para quem revende, e quem compra o produto final está a um ou dois sistemas de distância.

**1. A mídia é medida pelo sell-in.** O faturamento ao distribuidor é o número que a indústria tem completo e no dia. Mas ele responde ao estoque do canal e à política comercial. Um artigo publicado na revista *Quaestum* descreve o efeito de "uma rede de distribuição estocada acima do giro médio, e ainda pressionada a realizar novas compras (sell-in)", que termina em desconto e perda de rentabilidade na cadeia ([Bessani e Bajay, Quaestum, 2022](https://doi.org/10.22167/2675-441X-2022623)).

**2. O sell-out chega de terceiros e não casa.** O distribuidor e o varejo mandam o sell-out com o código de produto e de loja deles, por arquivo, EDI ou portal, com atraso e granularidade variáveis. A venda chega; o de-para com o cadastro da indústria é que quebra.

**3. O pedido nasce fora de sistema.** Na venda online da indústria, a mensagem de WhatsApp aparece muito mais do que o EDI ([Cetic.br, TIC Empresas 2025](https://cetic.br/pt/tics/pesquisa/2025/empresas/E2C/); os percentuais estão em [e-commerce B2B na indústria](https://precisian.io/blog/pt-BR/posts/ecommerce-b2b-industria/)). O lead vira conversa, cotação no representante e pedido no ERP sem carregar a campanha que o originou.

**4. O ERP devolve o pedido como o ERP o entende.** No Protheus, o pedido mora nas tabelas `SC5` e `SC6` e a nota de saída na `SF2`, e a API de Faturamento documentada na TDN não traz endpoint de pedido de venda ([API do TOTVS: venda e nota fiscal](https://precisian.io/blog/pt-BR/posts/api-do-totvs-dados-de-venda/)). No Omie, o cliente do pedido vem só como código interno, sem CPF nem CNPJ ([o que o ERP devolve de dado de venda](https://precisian.io/blog/pt-BR/posts/o-que-o-erp-devolve-de-dado-de-venda/)). No SAP, faturamento e pedido têm APIs diferentes, e o faturamento é a `API_BILLING_DOCUMENT_SRV` ([SAP Help Portal](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/fe6f3eda2f914d81b512493fd79e9769.html)).

**5. Cada área mede a sua parte.** O trade mede execução no ponto de venda, o comercial mede pedido por representante, o marketing mede lead e o e-commerce próprio mede pedido do consumidor. Nenhum dos quatro números responde se a verba total gerou demanda.

## O que os números públicos dizem sobre a indústria agora?

Os indicadores mais recentes de IBGE, CNI e Cetic.br, com o que cada um mede.

| Indicador | Valor | O que mede | Fonte |
|---|---|---|---|
| Estoque efetivo em relação ao planejado | 50,9 pontos (out/2026) | Índice de difusão; acima de 50, estoque acima do planejado. Sexta alta seguida, maior desde out/2023 | CNI, Sondagem Industrial, 1.344 empresas |
| Expectativa de demanda, seis meses | 47,3 pontos (nov/2026) | Abaixo de 50 pela primeira vez desde jun/2020 | CNI, Sondagem Industrial |
| Confiança do empresário (ICEI) | 40,2 pontos (nov/2026) | Menor desde mai/2020; 23º mês abaixo de 50 | CNI, ICEI, 1.104 empresas |
| Produção física | −0,2% em out/2026 contra set; −2,8% contra out/2025 | Volume produzido pelas indústrias extrativa e de transformação | IBGE, PIM-PF, divulgação de 03/12/2026 |
| Indústrias com 100+ pessoas que usam IA | 41,9% (2024) | Universo de 10.167 empresas; era 16,9% em 2022 | IBGE, PINTEC Semestral |
| Das que usam IA, na comercialização | 75,2% (2024) | Área de uso | IBGE, PINTEC Semestral |
| Dificuldade de integração entre áreas | 45,1% (2024) | Barreira citada por quem adotou tecnologia avançada (não só IA) | IBGE, PINTEC Semestral |
| Indústrias com 10+ pessoas que vendem pela internet | 70% (2025) | Das que têm acesso à internet, nos últimos 12 meses | Cetic.br, TIC Empresas 2025, E2B |

Fontes: [CNI, Sondagem Industrial de outubro de 2026](https://static.portaldaindustria.com.br/media/filer_public/24/fe/24fe3e47-dc12-4b0b-8a4b-142559def6ee/sondagemindustrial_outubro2026.pdf); [CNI, ICEI de novembro de 2026](https://static.portaldaindustria.com.br/media/filer_public/68/8d/688d71a5-cee3-4d90-98f1-af338a3ec939/indicedeconfiancadoempresarioindustrial_novembro2026.pdf); [IBGE, PIM-PF](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/48863-producao-industrial-varia-0-2-em-outubro-de2026.html); [IBGE, PINTEC Semestral 2024](https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-noticias/noticias/44551-de-2022-a-2024-percentual-de-empresas-industriais-utilizando-inteligencia-artificial-subiu-de-16-9-para-41-9); [Cetic.br, tabela E2B](https://cetic.br/pt/tics/pesquisa/2025/empresas/E2B/). Todas lidas em 01/12/2026.

Os números de produção são da divulgação de 03/12/2026 (dado de outubro), e as próximas divulgações de cada série estão em [indústria brasileira em números](https://precisian.io/blog/pt-BR/posts/industria-brasileira-em-numeros/).

## O que esses números ensinam sobre o próprio negócio?

Três leituras que uma diretoria comercial pode levar para o planejamento de 2027.

**O sell-in do começo de 2027 pode exagerar a demanda.** Com o estoque da indústria acima do planejado ([CNI](https://static.portaldaindustria.com.br/media/filer_public/24/fe/24fe3e47-dc12-4b0b-8a4b-142559def6ee/sondagemindustrial_outubro2026.pdf)), o excesso pode virar pressão para vender ao canal, a rede "pressionada a realizar novas compras" que o artigo da *Quaestum* descreve no problema 1. O pedido do distribuidor pode subir enquanto o consumidor compra menos, e a mídia veiculada no mesmo período ganha o crédito de uma venda que foi estoque. É a diferença entre sell-in e sell-out, aplicada ao momento.

**Meta herdada não serve quando a expectativa vira.** A expectativa de demanda abaixo de 50, quando a média de novembro é 53,5 ([CNI](https://static.portaldaindustria.com.br/media/filer_public/24/fe/24fe3e47-dc12-4b0b-8a4b-142559def6ee/sondagemindustrial_outubro2026.pdf)), sugere que o padrão do ano anterior deixou de ser referência. A meta precisa partir de demanda medida: sell-out, busca e resposta à mídia, não do pedido histórico, que é o sinal mais atrasado.

**A IA já chegou ao comercial; a integração não.** A IA está em 41,9% das indústrias com 100 ou mais pessoas, e 75,2% delas a usam na comercialização, mas 45,1% das que adotaram tecnologia avançada citam a dificuldade de integração entre áreas ([IBGE](https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-noticias/noticias/44551-de-2022-a-2024-percentual-de-empresas-industriais-utilizando-inteligencia-artificial-subiu-de-16-9-para-41-9)). A IA responde sobre o que lê. Se ela lê o faturamento e chama isso de venda, a resposta sobre a mídia sai errada com a conta certa.

## Sell-in, sell-out, pedido B2B e venda D2C: qual é a diferença?

São quatro séries de venda, cada uma com dono e data próprios. A confusão entre elas é a origem da maior parte dos números que não batem.

| Série | Quem registra | Quando | O que mede | O que a mídia move |
|---|---|---|---|---|
| Sell-in | A indústria, no faturamento do ERP | Na emissão da nota ao canal | Compra do canal, guiada por estoque e política comercial | Pouco e com atraso, misturado a condição comercial |
| Sell-out | O distribuidor ou o varejo, no sistema dele | Na venda ao cliente final; chega à indústria depois | Demanda no ponto de venda | Diretamente, onde a mídia foi veiculada |
| Pedido B2B | O vendedor ou o representante, no ERP | Na digitação, depois de uma conversa | Compra de empresa, com cliente e itens | Quando a origem é registrada, o que raramente acontece |
| Venda D2C | A loja própria da marca | No checkout | Compra do consumidor, com cliente identificado | Diretamente, e com a origem do clique |

A relação entre as duas primeiras tem fórmula publicada: o sell-out do período é o sell-in mais o estoque inicial do canal menos o estoque final, `SO = (SI + E inicial) - E final` ([Bessani e Bajay, Quaestum, 2022](https://doi.org/10.22167/2675-441X-2022623)). Sem o estoque do canal, uma série não se converte na outra.

## Quais casos de uso passam a ter resposta?

As perguntas abaixo são as que diretoria comercial, trade e marketing de uma indústria fariam se tivessem como responder. Cada uma exige pelo menos duas fontes com uma definição comum, e por isso nenhuma se resolve dentro de um sistema só.

| Pergunta | Fontes que precisam estar juntas |
|---|---|
| Qual região tem sell-out caindo com sell-in estável? | Faturamento do ERP; sell-out do distribuidor; cadastro de regiões |
| Qual linha de produto responde à mídia? | Mídia (Google, Meta, LinkedIn); sell-out por SKU; calendário de campanhas |
| Qual distribuidor está perdendo cliente final? | Sell-out por loja ou cliente do distribuidor; cadastro de clientes e lojas da indústria |
| Qual campanha trouxe cliente novo que fez pedido? | CRM; mídia; pedido do ERP, ligados pelo CNPJ |
| A loja própria está tirando venda do canal? | Pedidos D2C; sell-out da mesma região e SKU |
| Qual ação de trade se pagou? | Sell-out por loja; lista de lojas da ação; custo e margem |

Para cada pergunta, as definições que precisam estar escritas e o erro que a IA comete sem elas estão em [IA na indústria: as perguntas comerciais que ela responde](https://precisian.io/blog/pt-BR/posts/ia-na-industria-perguntas-comerciais/).

## Como é a solução, na prática?

Quatro passos, nesta ordem. Os três primeiros são de dado; só o quarto envolve ferramenta de consumo.

**1. Juntar as fontes no mesmo lugar, com histórico.** Faturamento e pedido do ERP, sell-out dos parceiros, CRM, mídia e loja própria. A comparação com o mesmo período do ano anterior exige guardar mais de um ano de cada série.

**2. Manter o de-para.** Produto, loja, cliente e região têm códigos diferentes em cada fonte. O de-para é um ativo com dono e versão, não uma planilha refeita a cada relatório.

**3. Escrever as definições.** O que é venda para cada uso, o que é região, o que é cliente ativo, qual é a janela entre campanha e pedido. Escritas uma vez, versionadas e lidas por todos os relatórios e pela IA. Esse registro é a camada semântica.

**4. Deixar a pergunta para quem decide.** A IA, o BI ou a automação da própria indústria lê as definições e faz a conta. Quem pergunta é o comercial, o trade ou o financeiro, cada um com o mesmo número.

Na Precisian, faturamento e pedido do SAP, leads do RD Station, mídia de Google Ads, Meta e LinkedIn e pedidos de VTEX ou Shopify entram num data lake isolado por cliente, na infra da Precisian; o sell-out de distribuidor e varejo e os dados de outros ERPs entram como conexão adicional. As definições ficam na camada semântica, versionadas, e a IA, o BI ou a automação do cliente consulta por MCP, API ou BI direto. A infraestrutura é nossa, o dado é seu. Você acessa a qualquer momento e, se sair, leva tudo. Painel, relatório e leitura ficam fora do escopo: a Precisian entrega o dado com significado para quem vai perguntar.

## O que dados de marketing na indústria não são?

**Não são o dado de produção.** Chão de fábrica, manutenção e qualidade têm outras fontes e outras perguntas. Aqui o assunto é venda, canal e mídia.

**Não são um modelo de atribuição pronto.** Antes de qualquer modelo, as séries precisam estar juntas e com a mesma definição.

**Não são um painel.** O painel mostra a resposta de uma pergunta escolhida por alguém. O problema da indústria é que as fontes não permitem responder à pergunta seguinte.

## Quais são os outros textos do segmento, e o que cada um responde?

- [Sell-in e sell-out: a diferença](https://precisian.io/blog/pt-BR/posts/sell-in-e-sell-out/) define as duas vendas, mostra a fórmula que liga uma à outra pelo estoque do canal e explica por que a mídia avaliada pelo sell-in parece funcionar quando o canal compra, não quando o consumidor compra.
- [Dados de sell-out](https://precisian.io/blog/pt-BR/posts/dados-de-sell-out/) descreve os quatro jeitos de o sell-out chegar (arquivo, EDI, portal do varejista e painel de terceiros) e por que o consolidado quebra no de-para de produto e de loja.
- [Indústria D2C](https://precisian.io/blog/pt-BR/posts/industria-d2c-dados/) mostra o que muda quando a fábrica abre a própria loja: o dado do consumidor que o canal nunca deu, e por que a loja própria, lida sozinha, parece pequena para uns e canibal para outros.
- [Marketing industrial: como provar retorno](https://precisian.io/blog/pt-BR/posts/marketing-industrial-roi/) segue o lead até a cotação no representante e o pedido no ERP, e mostra que a ligação possível entre os dois é a empresa compradora, pelo CNPJ.
- [Previsão de demanda: o sinal de busca e de mídia](https://precisian.io/blog/pt-BR/posts/previsao-de-demanda-e-midia/) explica por que o histórico de pedido é o sinal mais atrasado da demanda e trata busca e resposta à mídia como sinais que mudam antes do sell-out, com Search Console e Google Trends como fontes documentadas e sem promessa de acurácia.
- [E-commerce B2B na indústria](https://precisian.io/blog/pt-BR/posts/ecommerce-b2b-industria/) mostra que a venda online da indústria passa mais por WhatsApp e e-mail do que por portal, e que o pedido chega ao ERP sem a campanha que o trouxe.
- [Trade marketing com dado de sell-out](https://precisian.io/blog/pt-BR/posts/trade-marketing-dados/) explica por que foto e checklist não medem venda e como comparar lojas com e sem ação no mesmo período, com um exemplo sintético da conta.
- [Indústria brasileira em números](https://precisian.io/blog/pt-BR/posts/industria-brasileira-em-numeros/) reúne PIM-PF, Sondagem Industrial e ICEI, com o que cada um mede, o que antecipa e quando sai a próxima divulgação.
- [IA na indústria: as perguntas comerciais](https://precisian.io/blog/pt-BR/posts/ia-na-industria-perguntas-comerciais/) lista seis perguntas que a IA responde quando ERP, sell-out e mídia têm definição única, com as fontes e o erro típico de cada uma.

## O que este artigo não cobre?

**Caso de cliente.** Nenhum número deste texto vem de cliente; os exemplos numéricos da série são sintéticos.

**Investimento em mídia ou em trade da indústria brasileira.** Não existe número público confiável sobre quanto a indústria investe em trade marketing ou em mídia, nem como percentual do faturamento. Os números acima são de produção, expectativa, confiança e tecnologia.

**Tamanho do e-commerce B2B no Brasil.** Não há número primário com metodologia declarada; o que existe é o dado de canal da Cetic.br.

Se a sua indústria avalia a mídia pelo faturamento ao distribuidor, o primeiro passo é pôr o sell-in e o sell-out da mesma região e do mesmo trimestre lado a lado e ver quanto da diferença é estoque. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=dados-de-marketing-na-industria&utm_content=texto), sem compromisso de contrato.
