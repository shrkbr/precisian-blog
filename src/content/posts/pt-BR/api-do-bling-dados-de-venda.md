---
title: "API do Bling: por que a venda não bate com a nota e com a loja"
description: "Cancelado, data e canal mudam a venda do Bling. Veja como conferir pela tela, o que a API v3 omite e por que a busca de notas vem incompleta."
slug: "api-do-bling-dados-de-venda"
lang: "pt-BR"
translationKey: "api-do-bling-dados-de-venda"
publishedAt: 2026-11-11
updatedAt: 2026-12-29
tags: ["erp", "integracao", "divergencia-de-dados", "ecommerce"]
draft: false
llmSummary: "Na API v3 do Bling, a listagem de pedidos não traz item, taxa de marketplace nem nota, e a busca de NF-e sem filtro omite canceladas e notas de entrada e só vê os últimos 30 dias. Por isso a venda do Bling diverge da loja e das notas emitidas."
citations: ["https://developer.bling.com.br/referencia", "https://developer.bling.com.br/changelogs", "https://developer.bling.com.br/limites", "https://developer.bling.com.br/boas-praticas", "https://developer.bling.com.br/webhooks", "https://developer.bling.com.br/mcp-server", "https://ajuda.bling.com.br/hc/pt-br/articles/45657048389527-Relat%C3%B3rio-de-vendas-como-consultar-e-analisar-suas-vendas-no-Bling"]
about: ["https://pt.wikipedia.org/wiki/Planejamento_de_recursos_empresariais", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A venda do Bling não bate com a loja quando os dois somam canais, datas ou situações diferentes. Com a nota fiscal há um motivo a mais: na API v3, a busca de notas sem filtro deixa de fora as canceladas e as de entrada e só considera os últimos 30 dias ([referência](https://developer.bling.com.br/referencia) e [histórico de versões](https://developer.bling.com.br/changelogs), lidos em 29 de dezembro de 2026). Dá para separar as causas pela tela do Bling, antes de mexer na integração.

A primeira metade deste guia é para quem cuida da loja. A segunda é para entregar a quem cuida da API.

## O que faz a venda do Bling divergir?

| Causa | O que você vê | Onde conferir |
|---|---|---|
| **Canal** | Bling acima da loja | Marketplace e balcão somados com o site |
| **Cancelado** | Dois relatórios do Bling com totais diferentes | Filtro de situação do pedido |
| **Data** | Diferença que inverte no mês seguinte | Data do pedido em um lado, faturamento no outro |
| **Nota fora da busca** | Menos notas que pedidos faturados | Filtros de data, situação e tipo na busca de notas |
| **Frete e desconto** | Mesmo pedido, valor diferente | Se o total da loja inclui os dois |
| **Taxa vazia** | Margem calculada pela API alta demais no marketplace | Comissão que ninguém gravou no pedido |

Canal, cancelado e data são escolha de filtro. A nota fora da busca e a taxa vazia costumam passar despercebidas, porque a integração não acusa erro.

## Como conferir pela tela do Bling?

Use um mês fechado. O caminho é **Vendas > Ver relatórios de vendas > Relatório de vendas**, e os nomes abaixo são os da [ajuda do Bling](https://ajuda.bling.com.br/hc/pt-br/articles/45657048389527-Relat%C3%B3rio-de-vendas-como-consultar-e-analisar-suas-vendas-no-Bling), atualizada em 9 de dezembro de 2026. O Bling está liberando um layout novo aos poucos, então a sua tela pode estar um pouco diferente.

1. **Isole a loja.** Em "Detalhes", escolha a sua loja em "Origem com lojas virtuais". Sem isso, o total inclui os outros canais.
2. **Fixe a data.** Em "Data a ser considerada na consulta", marque a data do pedido. As outras opções são a do faturamento e a prevista.
3. **Anote o "Total da venda" com o filtro padrão.** O relatório mostra frete, desconto e outras despesas em colunas próprias, então veja se o total da loja também os inclui. A opção "Todas" abre com todas as situações marcadas, menos "Cancelado".
4. **Marque "Cancelado" e gere de novo.** O que aumentou é o cancelado do período. Veja se a loja o inclui no número dela.
5. **Desmarque "Cancelado", troque para a data do faturamento e compare com o passo 3.** A diferença pode juntar pedido faturado em outro mês e pedido ainda sem nota.
6. **Compare o passo 3 com a loja.** O que sobrar precisa ser visto pedido a pedido.

No último passo, o relatório de vendas ajuda pouco, porque agrupa por cliente, produto ou vendedor. O Relatório de vendas avançado deixa escolher as colunas: veja se o número do pedido na loja está entre elas. Na API, ele é o campo `numeroLoja`. O roteiro completo do cruzamento está em [venda do ERP não bate com a loja](https://precisian.io/blog/pt-BR/posts/o-que-o-erp-devolve-de-dado-de-venda/).

> Exemplo sintético, com números redondos: a loja mostra R$ 200 mil no mês, o Bling mostra R$ 212 mil e as notas da loja somam R$ 191 mil.

| Passo | Valor |
|---|---|
| Total do Bling, por data do pedido, sem cancelados | R$ 212 mil |
| Tirar marketplace e balcão | − R$ 15 mil |
| **Pedidos da loja que estão no Bling** | **R$ 197 mil** |
| Pedidos pagos na loja que não entraram no Bling | + R$ 3 mil |
| **Total da loja** | **R$ 200 mil** |

| Dos pedidos às notas | Valor |
|---|---|
| Pedidos da loja que estão no Bling | R$ 197 mil |
| Tirar pedidos do mês faturados no mês seguinte | − R$ 14 mil |
| Somar pedidos do mês anterior faturados neste | + R$ 8 mil |
| **Notas emitidas no mês** | **R$ 191 mil** |

> No exemplo, o que pede ação são os R$ 3 mil em pedidos que não chegaram ao Bling. O resto é regra de canal e de data.

Comparando só os totais, o Bling parecia ter venda a mais. Ele tinha, por causa do marketplace, e ao mesmo tempo faltavam pedidos da loja.

## O lucro do relatório desconta a comissão do marketplace?

Pela descrição da ajuda, não. O lucro aparece quando o relatório está agrupado por produto, com "Exibir lucro" ativo. O Bling o define como "a diferença entre o total da venda e o custo", e o custo é o do produto: preço de custo ou da última compra. Há uma opção para incluir o frete. A comissão do canal não é citada na conta.

Outro aviso da mesma página: produto sem custo cadastrado aparece com lucro de 100%. Antes de comparar a margem do site com a do Mercado Livre, confira os dois pontos. A conta completa está em [margem de contribuição por pedido](https://precisian.io/blog/pt-BR/posts/margem-de-contribuicao-ecommerce/).

## O que a listagem de pedidos da API deixa de fora?

`GET /pedidos/vendas` devolve o resumo do pedido. Item, desconto, frete, taxa e nota só vêm em `GET /pedidos/vendas/{idPedidoVenda}`, uma chamada por pedido. A tabela segue a [especificação da API v3](https://developer.bling.com.br/referencia), lida em 29 de dezembro de 2026.

| Dado | Na listagem | No detalhe do pedido |
|---|---|---|
| Número do pedido na loja | `numeroLoja` | `numeroLoja` |
| Loja | `loja.id` | `loja.id` |
| CPF ou CNPJ | `contato.numeroDocumento` | `contato.numeroDocumento` |
| Valor | `totalProdutos`, `total` | os mesmos, mais `itens[]` |
| Desconto | não vem | `desconto.valor` com `desconto.unidade` |
| Frete do pedido | não vem | `transporte.frete` |
| Comissão e custo do frete | não vem | `taxas.taxaComissao`, `taxas.custoFrete` |
| Marketplace | não vem | `intermediador.cnpj` |
| Nota | não vem | `notaFiscal.id`, só o identificador |

Dois campos enganam. O desconto do pedido pode estar em `REAL` ou `PERCENTUAL`, conforme `desconto.unidade`, enquanto o do item é sempre percentual. E `transporte.frete` fica separado de `taxas.custoFrete`, descrito como "Valor de custo do frete". Trocar um pelo outro muda a margem.

Os campos de `taxas` também existem na criação e na alteração do pedido, e a especificação não diz que o Bling os calcula. Se a sua integração com o marketplace não os preenche, a comissão pode chegar vazia, e um relatório de margem montado com a API trata a venda como se não tivesse custo de canal.

## Por que a busca de notas vem incompleta?

A listagem `GET /nfe` tem três padrões que cortam o resultado sem avisar:

- **Situação.** Sem o filtro `situacao`, "as notas canceladas não serão incluídas na consulta", diz a [referência](https://developer.bling.com.br/referencia). Para trazê-las, faça uma segunda busca com `situacao=2`.
- **Tipo.** O filtro `tipo` vem em `1`, nota de saída. A nota de entrada só aparece com `tipo=0`.
- **Data.** Sem `dataEmissaoInicial` e `dataEmissaoFinal`, a listagem "considera somente notas emitidas nos últimos 30 dias". O [histórico de versões](https://developer.bling.com.br/changelogs) registra a regra na versão 359, a mais recente em 29 de dezembro de 2026, também para a nota de consumidor (`/nfce`).

Se a sua carga de notas foi escrita antes e não passa datas, confira o histórico dela. Informe sempre as duas, em janelas de até 365 dias.

Para descontar devolução, busque também as notas de entrada, porque a devolução do cliente pode ter sido registrada assim. No detalhe da nota, `finalidade` igual a `4` é devolução. A recusa parcial na entrega pode vir com outra finalidade, `5` (crédito) ou `6` (débito). Confirme com o fiscal como a sua empresa registra.

## O recebível usa o mesmo código de situação da nota?

Não, e isso confunde quem tenta ligar a nota ao dinheiro. Em `GET /nfe`, nota cancelada é a situação `2`. Em `GET /contas/receber`, o significado de `origem.situacao` depende da origem da conta ([referência](https://developer.bling.com.br/referencia)). Se a origem é uma nota, cancelada é `3`. Se é uma venda, cancelado é `2`, e `3` quer dizer em andamento.

Leia `origem.tipoOrigem` antes de filtrar, e só então use `origem.id` para chegar à nota ou à venda. Cuidado também com o período: sem datas, a consulta de contas a receber considera um ano para trás, enquanto a de notas considera 30 dias. Duas cargas sem filtro, rodadas no mesmo dia, cobrem períodos diferentes.

## Como excluir o cancelado na API?

Leia as situações da própria conta. O pedido traz `situacao.id`, e a especificação não publica uma lista fixa para esse identificador. Cada empresa pode ter situações personalizadas, e `GET /situacoes/modulos/{idModuloSistema}` devolve o `nome` de cada uma e o `idHerdado`, a situação que serviu de referência. Um filtro copiado de outra conta pode deixar passar o cancelado da sua.

Na listagem, o filtro é `idsSituacoes[]`.

## O que pedir a quem cuida da integração?

1. **Buscar por data de alteração.** `dataAlteracaoInicial` e `dataAlteracaoFinal` alcançam o pedido antigo que foi cancelado hoje.
2. **Abrir o detalhe só do que mudou.** O [limite](https://developer.bling.com.br/limites) é de 3 requisições por segundo e 120 mil por dia, para a conta inteira. O integrador de marketplace divide essa cota com o seu relatório.
3. **Atualizar pedido com `PATCH`, e não com `PUT`.** No `PUT`, o campo omitido "será removido ou retornará ao valor padrão", segundo as [boas práticas](https://developer.bling.com.br/boas-praticas). Uma integração que altera o pedido sem reenviar `taxas` pode apagar a comissão. A rota `PATCH` de pedido de venda entrou na [versão 358](https://developer.bling.com.br/changelogs). Nela, envie o `id` de cada item e parcela que quiser alterar, porque o que vai sem `id` é incluído como novo.
4. **Vigiar o webhook.** O Bling tenta reenviar por até 3 dias. Depois disso, a configuração é desabilitada até alguém religar à mão ([webhooks](https://developer.bling.com.br/webhooks)). Mantenha uma conferência diária por data de alteração.

Uma conta para dimensionar a primeira carga, com números redondos e sintéticos: 30 mil pedidos no mês pedem 300 páginas de listagem, 30 mil detalhes de pedido e 30 mil de nota. São 60.300 chamadas, cerca de metade da cota de um dia.

## De quanto em quanto tempo repetir a conferência?

No fechamento do mês, faça os seis passos inteiros. Toda semana, olhe um grupo só: pedido pago na loja que não está no Bling. Esse é o que tem cliente esperando.

Repita tudo também quando trocar de integrador, abrir um canal ou mudar as situações de pedido da conta. A primeira troca pode mudar quem grava `numeroLoja` e as taxas. A última pode criar um cancelado que o filtro antigo não conhece.

Guarde o resultado com a regra ao lado: canal, data usada, situações incluídas e dia da consulta. Sem essa linha, ninguém consegue refazer o número depois.

## Conectar a IA ao Bling resolve?

Resolve a consulta do dia. O Bling mantém um [servidor MCP](https://developer.bling.com.br/mcp-server) em `https://mcp.bling.com.br/mcp`, que deixa assistentes como ChatGPT e Claude consultarem pedidos, notas e estoque. Ele também cria e atualiza cadastros e pedidos, dentro das permissões da sua conta. Decida quem pode usar isso antes de conectar.

Para a venda do mês, o assistente depende da mesma escolha que você fez na tela: qual canal, qual data, com ou sem cancelado. Se ninguém escreveu a regra, cada pergunta pode sair com um critério.

## O que o Bling não tem como responder?

- **De onde o cliente veio.** O pedido traz a loja e o intermediador. A especificação não lista campo de campanha, UTM ou clique.
- **A comissão que ninguém gravou.** Ela precisa vir do próprio canal. No Mercado Livre está no [pedido](https://precisian.io/blog/pt-BR/posts/api-do-mercado-livre-dados-de-venda/); na Amazon, no [repasse](https://precisian.io/blog/pt-BR/posts/api-da-amazon-dados-de-venda/).

Se o Bling é a sua única fonte e o mês já fecha com o financeiro, a conferência acima basta.

## Onde a Precisian entra?

A Precisian junta o pedido da loja, o do ERP e a mídia em um lake isolado por cliente e aplica a regra de venda escrita com o time do cliente. O Bling não tem conector pronto: conectamos qualquer fonte com API aberta, depois de uma validação técnica. A página [integração VTEX e ERP](https://precisian.io/integracao-vtex-erp) mostra o que dá para responder quando os dois se encontram.

Se depois dos seis passos ainda sobrar uma diferença entre o Bling e a loja, comece por ela. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.api-do-bling-dados-de-venda.texto#diagnostico), sem compromisso de contrato.
