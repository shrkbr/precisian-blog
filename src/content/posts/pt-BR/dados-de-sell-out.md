---
title: "Dados de sell-out: como a indústria recebe o dado do distribuidor e do varejo"
description: "O sell-out chega por arquivo, EDI, portal ou painel, com o código de produto e de loja de quem revende. O consolidado quebra no de-para."
slug: "dados-de-sell-out"
lang: "pt-BR"
translationKey: "dados-de-sell-out"
publishedAt: 2026-12-01
tags: ["segmento-industria", "integracao", "contrato-de-dados", "divergencia-de-dados", "erp"]
draft: false
llmSummary: "A mensagem EDI de relatório de vendas da GS1, a SLSRPT, carrega local, período, produto, preço e quantidade, recomenda usar só códigos de produto e local e não substitui o relatório de estoque (GS1, EANCOM 2002 S3, lida em 01/12/2026). O consolidado quebra no de-para de produto e de loja."
citations: ["https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/slsrpt/intro.htm", "https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/invrpt/intro.htm", "https://www.gs1.org/sites/gs1/files/2021-10/edi-implementationsurvey2021std.pdf", "https://www.gs1.org/standards/id-keys/gtin", "https://www.gs1.org/standards/id-keys/gln", "https://cetic.br/pt/tics/pesquisa/2025/empresas/E2C/", "https://doi.org/10.22167/2675-441X-2022623"]
about: ["https://en.wikipedia.org/wiki/Sell-through", "https://pt.wikipedia.org/wiki/Electronic_Data_Interchange", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
A indústria recebe o sell-out de quatro jeitos: arquivo do distribuidor, EDI, portal do varejista e painel de terceiros. Quando chega, o dado vem com o código de produto, de loja e de período de quem revende, e não com o cadastro da indústria; é no casamento entre os dois que o consolidado quebra. O próprio padrão de EDI da GS1 para relatório de vendas, a mensagem `SLSRPT`, recomenda *"only use codes for products and locations"* ([GS1, EANCOM 2002 S3, lida em 01/12/2026](https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/slsrpt/intro.htm)).

> **Dado de sell-out** é o registro da venda que o distribuidor ou o varejo fez ao cliente seguinte da cadeia, com produto, local, período, quantidade e valor, enviado à indústria pelo canal. Ele é produzido no sistema de um terceiro, e a indústria só controla o que o contrato com esse terceiro exigir.

## Qual é o sintoma, do lado de quem recebe o arquivo?

Cada distribuidor manda um layout. Um envia planilha com o código interno dele e a descrição do produto; outro envia o código de barras da unidade; um terceiro manda por caixa. Alguém do comercial ou do trade passa os primeiros dias do mês consolidando, e a linha "produto não identificado" nunca zera.

Depois vêm as perguntas que ninguém consegue fechar. O sell-out do trimestre não bate com o [sell-in](https://precisian.io/blog/pt-BR/posts/sell-in-e-sell-out/) menos a variação de estoque. O total de uma região muda na semana seguinte porque o distribuidor reenviou o arquivo. E a ação de ponto de venda não pode ser medida por loja porque parte das lojas veio sem código.

## Por que o dado chega e não casa com o cadastro da indústria?

Porque o sell-out nasce no sistema de quem revende, com as chaves de quem revende. Há seis pontos mecânicos de quebra.

**1. Código de produto.** O distribuidor registra a venda com o código do cadastro dele. A chave que atravessa empresas é o GTIN, que a GS1 define como o número que *"can be used by a company to uniquely identify all of its trade items"*, isto é, produtos ou serviços *"priced, ordered or invoiced at any point in the supply chain"* ([GS1, GTIN](https://www.gs1.org/standards/id-keys/gtin), lida em 01/12/2026). Quando o arquivo traz só o código interno e a descrição, o de-para vira trabalho manual, linha a linha.

**2. Código de local.** O mesmo problema no cliente: a loja vem com o código do varejista, com o CNPJ da filial ou só com a cidade. A GS1 tem uma chave para isso, o GLN, que *"can be used by companies to identify their locations"* ([GS1, GLN](https://www.gs1.org/standards/id-keys/gln), lida em 01/12/2026), mas nada obriga o distribuidor a usá-la.

**3. Unidade.** Um arquivo vem em unidade, outro em caixa, outro em quilo. Somar os três sem fator de conversão produz um número sem significado.

**4. Período.** O varejo fecha por semana; a indústria, por mês. A data do arquivo pode ser a da venda, a da emissão da nota ou a do envio.

**5. Reenvio.** O distribuidor corrige e manda de novo. Se o arquivo novo é somado ao velho, a venda conta duas vezes; se substitui sem guardar o antigo, o número de ontem deixa de ser reproduzível.

**6. Venda e estoque viajam separados.** A especificação do `SLSRPT` diz que a mensagem *"should never be used to replace business transactions such as Purchase Orders, Delivery Schedules or Inventory Reports"* ([GS1](https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/slsrpt/intro.htm)). O estoque tem mensagem própria, a `INVRPT`, que pode ir *"between a manufacturer and a distributor (wholesaler)"* e traz estoque atual, mínimo, máximo e ponto de pedido ([GS1, INVRPT](https://www.gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/invrpt/intro.htm)). Conferir o sell-out contra o sell-in exige os dois arquivos, do mesmo distribuidor, do mesmo período.

## Em que formatos o sell-out chega, e o que cada um entrega?

Cada formato resolve uma parte do problema e deixa outra para a indústria.

| Formato | Quem define o layout | Granularidade típica | Onde quebra |
|---|---|---|---|
| Arquivo (planilha, CSV, TXT) | O distribuidor | Varia por distribuidor | Código interno, unidade e período diferentes em cada arquivo |
| EDI (`SLSRPT` para venda, `INVRPT` para estoque) | O padrão GS1 EANCOM | Produto × local × período | Exige implantação dos dois lados; venda e estoque em mensagens separadas |
| Portal do varejista | O varejista | Produto × loja, quando o varejista abre | Exportação manual, layout muda sem aviso, histórico curto |
| Painel de mercado de terceiros | O instituto de pesquisa | Categoria, região, amostra | Mede mercado e concorrência, não a venda do seu distribuidor |

Sobre o portal do varejista, uma ressalva: não encontramos documentação pública dos portais de fornecedor das redes brasileiras. A linha da tabela descreve o formato, não um portal específico.

Mesmo entre quem usa EDI, o relatório de vendas não está entre as mensagens mais implantadas. Na pesquisa anual da GS1 com as organizações-membro, 43 mensagens EANCOM aparecem como implementadas em 2020, e a lista das mais usadas tem pedido, nota, aviso de despacho, catálogo de preço, resposta de pedido, aviso de recebimento e o `INVRPT`; o `SLSRPT` não está entre elas ([GS1, *Implementation of GS1 EDI standards in 2020*, julho de 2021](https://www.gs1.org/sites/gs1/files/2021-10/edi-implementationsurvey2021std.pdf)). No Brasil, o EDI é minoria como canal de venda online da indústria, muito atrás do WhatsApp ([Cetic.br, TIC Empresas 2025, tabela E2C](https://cetic.br/pt/tics/pesquisa/2025/empresas/E2C/); os percentuais estão em [e-commerce B2B na indústria](https://precisian.io/blog/pt-BR/posts/ecommerce-b2b-industria/)). Esse número mede canal de venda, não envio de sell-out, e não há número público sobre como o sell-out chega à indústria brasileira.

## Como diagnosticar a qualidade do sell-out que você já recebe?

Pegue um trimestre fechado e meça seis coisas. A cobertura se mede em volume, não em número de linhas: dez linhas sem de-para podem ser metade da venda.

| Verificação | Como medir | O que indica problema |
|---|---|---|
| Cobertura de produto | Volume com de-para ÷ volume total, por distribuidor | Volume relevante em "produto não identificado" |
| Cobertura de local | Volume com loja ou cliente identificado ÷ volume total | Venda só por cidade ou por distribuidor |
| Atraso | Dias entre o fim do período e a chegada do arquivo | Atraso que muda de um mês para o outro |
| Reenvio | Arquivos do mesmo distribuidor e período recebidos mais de uma vez | Período somado em dobro ou sobrescrito sem histórico |
| Unidade | Preço médio implícito por produto e distribuidor | Preço médio dez vezes maior ou menor que o de tabela |
| Reconciliação | Sell-out reportado contra sell-in + estoque inicial − estoque final | Diferença persistente no mesmo distribuidor |

A última linha usa a identidade publicada na revista *Quaestum* ([Bessani e Bajay, 2022](https://doi.org/10.22167/2675-441X-2022623)), explicada em [sell-in e sell-out](https://precisian.io/blog/pt-BR/posts/sell-in-e-sell-out/). Ela só funciona com o estoque do canal, então o diagnóstico também mostra quem envia venda sem enviar estoque.

A cobertura por volume, em SQL, com os nomes que a sua base tiver:

```sql
select
  s.distribuidor,
  sum(case when p.sku_industria is not null then s.quantidade_unidades end)
    / nullif(sum(s.quantidade_unidades), 0) as cobertura_produto
from sellout_recebido s
left join depara_produto p
  on p.distribuidor = s.distribuidor
 and p.codigo_distribuidor = s.codigo_produto
where s.periodo between '2026-07-01' and '2026-09-30'
group by s.distribuidor
order by cobertura_produto;
```

## Como corrigir?

Na ordem em que o erro aparece.

**De-para de produto e de local como tabela versionada, com dono.** Uma linha por código do distribuidor, apontando para o SKU da indústria, com fator de unidade e data de vigência. Quando o arquivo trouxer GTIN, ele vira a chave; quando não trouxer, o de-para guarda o código do canal. Mudança no de-para é uma versão nova, não uma edição por cima.

**Um contrato de dados por distribuidor.** Layout, campos obrigatórios, unidade, regra de período, prazo de envio e o que fazer no reenvio, por escrito. É o mesmo princípio de um [contrato de dados](https://precisian.io/blog/pt-BR/posts/contrato-de-dados/) entre sistemas internos, com a diferença de que a outra ponta é um parceiro comercial e o contrato vira cláusula de acordo.

**O arquivo bruto guardado, sempre.** Cada arquivo recebido fica como veio, com data de chegada. O número consolidado aponta para o arquivo que o gerou; é o que permite explicar por que o sell-out de julho mudou em agosto, e é o assunto de [linhagem de dados](https://precisian.io/blog/pt-BR/posts/linhagem-de-dados/).

**Reconciliação mensal com o sell-in.** Por distribuidor, sell-out reportado contra sell-in mais variação de estoque. A diferença persistente aponta o distribuidor cujo dado precisa de conversa, antes de qualquer análise de campanha ou de trade.

**Uma definição de sell-out para a empresa inteira.** Com ou sem devolução, em que unidade, em que calendário. Escrita uma vez e consultada sempre igual, é o que chamamos de camada semântica.

**Onde a Precisian entra.** A Precisian coleta o SAP, a mídia e o CRM para um lake isolado por cliente, na infraestrutura da Precisian; o arquivo de sell-out de cada distribuidor entra como conexão adicional. O de-para e a definição de sell-out ficam versionados na camada semântica, e a IA, o BI ou a automação do cliente consulta por MCP, API ou BI direto. A camada semântica é modelada junto com o time comercial, que é quem sabe qual código do canal corresponde a qual produto, e as definições continuam sendo da indústria. A negociação com o distribuidor fica com a indústria, e painel e relatório ficam fora da entrega.

## Quando isso não tem conserto?

**Distribuidor que não envia.** Sem arquivo, só resta estimar pela fórmula, e ela exige o estoque do canal. Sem venda e sem estoque, a região é um ponto cego, e qualquer leitura de campanha ali é sell-in.

**Varejo que só entrega agregado.** Se o portal mostra venda por produto e não por loja, não há como medir ação de ponto de venda por loja. A [medição de trade marketing](https://precisian.io/blog/pt-BR/posts/trade-marketing-dados/) depende dessa granularidade.

**Pequeno varejo atendido pelo distribuidor.** A venda ao pequeno varejo, quando vem identificada, em geral vem pelo CNPJ do cliente do distribuidor, e a venda desse varejo ao consumidor não chega a ninguém. O sell-out que a indústria recebe é o primeiro degrau depois dela, não o último.

**Distribuidor que vende para outro distribuidor.** Se os dois reportam, a mesma caixa aparece duas vezes. O de-para de cliente precisa marcar quem é revendedor.

**Histórico anterior ao de-para.** O passado só fica comparável se o de-para for aplicado retroativamente, o que exige ter guardado os arquivos brutos.

**Quando a Precisian não é a resposta.** Se a indústria vende por dois ou três distribuidores que já enviam EDI com GTIN e GLN, e o ERP reconcilia sell-out com sell-in, o problema está resolvido sem lake. Ele aparece quando são dezenas de distribuidores, cada um com um layout, e o sell-out precisa ser cruzado com mídia e com CRM.

## O que este artigo não cobre?

Não ensina a negociar o envio de sell-out com distribuidor ou varejista, nem trata de remuneração pelo dado. Não traz percentual de indústrias que recebem sell-out por EDI no Brasil: não encontramos número público. Não confirmamos documentação da GS1 Brasil sobre `SLSRPT` e `INVRPT`; os padrões citados são os da GS1 global. Onde o sell-out se encaixa entre os cinco problemas de dado da indústria está em [dados na indústria](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-industria/), e as perguntas que o sell-out reconciliado responde, em [IA na indústria](https://precisian.io/blog/pt-BR/posts/ia-na-industria-perguntas-comerciais/).

Se a linha "produto não identificado" nunca zera no seu consolidado, o primeiro passo é medir a cobertura de de-para por volume, distribuidor a distribuidor, num trimestre fechado. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=dados-de-sell-out&utm_content=texto), sem compromisso de contrato.
