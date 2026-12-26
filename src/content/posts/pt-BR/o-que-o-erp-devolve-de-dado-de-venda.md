---
title: "Venda do ERP não bate com a loja: o que conferir no pedido"
description: "Cancelado, PDV, marketplace e frete entram na venda do ERP sem aviso. Veja em que campo do Olist, Omie e Bling cada um está e como fechar a conta."
slug: "o-que-o-erp-devolve-de-dado-de-venda"
lang: "pt-BR"
translationKey: "what-erp-returns-sales-data"
publishedAt: 2026-10-08
updatedAt: 2026-12-24
tags: ["erp", "integracao", "divergencia-de-dados"]
draft: false
llmSummary: "A venda do ERP não bate com a da loja porque o ERP soma pedidos de outros canais, cancelados e frete. Em Olist, Omie e Bling, canal, cancelamento e número do pedido da loja ficam em campos diferentes, e o cruzamento por esse número mostra a causa de cada diferença."
citations: ["https://api-docs.erp.olist.com/api-reference/pedidos/obter-pedido", "https://api-docs.erp.olist.com/api-reference/pedidos/listar-pedidos", "https://app.omie.com.br/api/v1/produtos/pedido/", "https://developer.bling.com.br/referencia", "https://developer.bling.com.br/limites", "https://dfe-portal.svrs.rs.gov.br/Schemas/PRNFE/leiauteNFe_v4.00.xsd"]
about: ["https://pt.wikipedia.org/wiki/Nota_fiscal_eletr%C3%B4nica", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A venda do ERP não bate com a da loja porque o ERP junta pedidos que a loja não tem: marketplace, balcão e televendas. Ele também pode somar cancelado e frete, conforme o relatório. Para fechar a conta, cruze os dois sistemas pelo número do pedido da loja e classifique o que sobrou. Este guia separa a diferença em 5 causas: quatro aparecem em campos do ERP e a quinta é o pedido que nunca chegou lá.

Os campos são os do Olist (antigo Tiny), do Omie e do Bling, pela documentação oficial de cada um.

## Quais são as cinco causas da diferença?

Procure nesta ordem. As duas primeiras se resolvem com filtro, sem falar com a TI.

| Causa | Como aparece | O que fazer |
|---|---|---|
| **Outro canal** | Pedido no ERP que não existe na loja | Filtrar o canal antes de somar |
| **Cancelado** | Pedido nos dois, com situação diferente | Excluir pela situação, em todos os relatórios |
| **Data** | O pedido muda de mês entre um sistema e outro | Escolher uma data: criação, aprovação ou faturamento |
| **Frete e desconto** | Mesmo pedido, valor diferente | Comparar o valor dos produtos |
| **Integração** | Pedido pago na loja que não entrou no ERP | Reprocessar e avisar quem cuida do integrador |

A última causa é a mais urgente. Um pedido pago que não chegou ao ERP pode não ser separado nem faturado, e o cliente descobre antes de você.

## Como fazer a conferência em uma tarde?

Você não precisa de integração nova para isso, só de acesso de consulta aos dois sistemas. Pegue uma semana fechada, filtre os dois pela data de criação do pedido e exporte para uma planilha.

1. **Ache a chave.** É o número do pedido da loja gravado dentro do ERP. A próxima tabela mostra o nome do campo.
2. **Tire do ERP o que não é da loja.** Separe marketplace, balcão e pedido digitado pelo time.
3. **Cruze as duas listas pela chave** e marque cada pedido: só na loja, só no ERP, nos dois. Antes de chamar um pedido de perdido, procure o número dele no ERP sem filtro de data.
4. **Nos que estão nos dois, compare situação e depois valor.** Se a diferença de valor for igual ao frete, você achou a regra.
5. **Some cada grupo em reais.** A soma dos grupos tem de explicar a diferença inteira. O que ficar sem grupo é o que merece investigação.
6. **Escreva a regra que você usou.** Uma linha por decisão: qual canal, qual data, com ou sem frete, com ou sem cancelado.

> Exemplo sintético, com números redondos: a loja mostra 1.000 pedidos e R$ 200 mil na semana, já sem cancelados, e o ERP mostra 1.030 pedidos e R$ 214,5 mil.

| Ajuste | Pedidos | Valor |
|---|---|---|
| Total no ERP | 1.030 | R$ 214,5 mil |
| Tirar marketplace e balcão | − 37 | − R$ 7,4 mil |
| Tirar cancelados | − 18 | − R$ 3,6 mil |
| Somar pedidos que não entraram no ERP | + 25 | + R$ 5 mil |
| Tirar o frete, que o relatório da loja não soma | 0 | − R$ 8,5 mil |
| **Total na loja** | **1.000** | **R$ 200 mil** |

> A diferença no total era de 30 pedidos. O cruzamento mostrou 25 vendas pagas que não estavam no ERP.

Comparando só os totais, ninguém veria essas vendas. Elas estavam escondidas atrás dos pedidos de marketplace, que empurravam o ERP para cima.

## Em que campo do ERP está cada informação?

O nome do campo na tela do ERP nem sempre é o nome na API, e nomes parecidos enganam. Esta é a tabela, conforme a documentação lida em 24 de dezembro de 2026, para entregar a quem monta o relatório ou a integração.

| Pergunta | [Olist](https://api-docs.erp.olist.com/api-reference/pedidos/obter-pedido) | [Omie](https://app.omie.com.br/api/v1/produtos/pedido/) | [Bling](https://developer.bling.com.br/referencia) |
|---|---|---|---|
| Número do pedido na loja | `ecommerce.numeroPedidoEcommerce` (o do marketplace é `numeroPedidoCanalVenda`) | `codigo_pedido_integracao` | `numeroLoja` |
| Canal | `ecommerce.canalVenda` | `origem_pedido`, pista parcial | `loja.id` e `intermediador` |
| Cancelado | `situacao` = 2 | `infoCadastro.cancelado` = "S" | `situacao.id`, configurável por conta |
| Data de faturamento | `dataFaturamento` | `infoCadastro.dFat` | na nota fiscal |
| CPF ou CNPJ | `cliente.cpfCnpj`, pode vir vazio | só `codigo_cliente`, exige outra consulta | `contato.numeroDocumento` |
| Chave da nota | `notaFiscal.chaveAcesso`, pode vir vazia | na consulta de status do pedido | só o ID da nota, exige outra consulta |

Antes de confiar em um campo, abra dez pedidos reais e veja se ele vem preenchido. A documentação garante que o campo existe. Quem o preenche é a integração da sua loja, e ela pode gravar o número do pedido em outro lugar.

## O campo "origem" do ERP é o marketplace?

No Olist, não. `origemPedido` tem [dois valores](https://api-docs.erp.olist.com/api-reference/pedidos/listar-pedidos): 0 para pedido de venda e 1 para PDV, o caixa da loja física. Usado como canal, ele junta site e marketplace no mesmo balde, e o relatório parece correto porque o total fecha. O canal está em `ecommerce.canalVenda`.

No Omie, `origem_pedido` já serve de pista: a documentação cita `API` para pedido importado, sem dizer de onde, e `MLV` para [Mercado Livre](https://app.omie.com.br/api/v1/produtos/pedido/). Ela não publica a lista completa, então levante os códigos que aparecem na sua conta.

Se a mesma venda de marketplace entra duas vezes, pelo integrador e pela loja, o problema é de duplicidade e está em [como deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/).

## O pedido cancelado entra na soma?

Pode entrar, porque cada ERP o marca de um jeito:

- **Olist:** cancelado é a situação 2, na mesma lista de aberta, faturada e entregue. A lista tem também a situação [10, "Em Devolucao"](https://api-docs.erp.olist.com/api-reference/pedidos/listar-pedidos). Decida o que fazer com ela.
- **Omie:** o pedido traz os indicadores `cancelado`, `devolvido` e `devolvido_parcial`. A listagem aceita [`status_pedido`](https://app.omie.com.br/api/v1/produtos/pedido/) e um intervalo de data de cancelamento, útil para achar o pedido de outubro cancelado em novembro.
- **Bling:** o código de cancelado depende da conta, como explica o post sobre a [API do Bling](https://precisian.io/blog/pt-BR/posts/api-do-bling-dados-de-venda/). Copiar o filtro de outra empresa dá errado.

No Bling há uma armadilha a mais. A busca de notas fiscais, sem filtro de situação, [não inclui as notas canceladas](https://developer.bling.com.br/referencia). Ao comparar pedidos com notas, você vê uma diferença que é só esse padrão.

## Por que o mesmo pedido tem valores diferentes?

Porque o ERP guarda mais de um total, e o relatório da loja costuma mostrar um só. Compare sempre o campo de produtos com o de produtos.

| ERP | Só produtos | Total do pedido | O que mais olhar |
|---|---|---|---|
| Olist | `valorTotalProdutos` | `valorTotalPedido` | `valorFrete`, `valorDesconto`, `valorOutrasDespesas` |
| Omie | `valor_mercadorias` | `valor_total_pedido` | `valor_descontos`, `valor_frete` |
| Bling | `totalProdutos` | `total` | `desconto.valor` com `desconto.unidade` |

No Bling, o desconto do pedido pode vir em reais ou em percentual, e o campo `desconto.unidade` diz qual dos dois. Ler "10" como R$ 10 quando era 10% muda a margem de todos os pedidos com cupom. No Olist existe ainda o [`valorFretePagoEmpresa`](https://api-docs.erp.olist.com/api-reference/pedidos/obter-pedido), que a documentação descreve como informativo, para apurar custo. Ele é o frete que você pagou, e não o que cobrou do cliente. Somá-lo à venda infla a receita com uma despesa.

## Qual data usar para fechar o mês?

Depende da pergunta, e a escolha precisa ser uma só para todos os relatórios.

| Pergunta | Data |
|---|---|
| Quanto a campanha vendeu? | Criação do pedido |
| Quanto entrou de venda paga? | Aprovação do pagamento |
| Quanto a empresa faturou? | Emissão da nota fiscal |

Um pedido feito em 30 de novembro, pago em 2 de dezembro e faturado em 4 de dezembro é venda de novembro para a mídia e de dezembro para o financeiro. Os dois estão certos, desde que o relatório diga qual data usou.

Pix e boleto separam as duas primeiras. Prazo de separação e envio separa as duas últimas. É daí que sai boa parte da briga entre [marketing e financeiro sobre a receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/).

## A nota fiscal ajuda a separar o canal?

Ajuda, e serve de prova quando o pedido do ERP não informa. O [esquema oficial da NF-e](https://dfe-portal.svrs.rs.gov.br/Schemas/PRNFE/leiauteNFe_v4.00.xsd) tem dois campos para isso. O `indPres` diz se a venda foi presencial (1), pela internet (2) ou por teleatendimento (3), entre outros códigos. O `indIntermed` diz se foi sem intermediador (0), como no site próprio, ou em site de terceiros, o marketplace (1).

O `indIntermed` é opcional no esquema, então confira se o seu emissor preenche. Quando o campo vem vazio, o intermediador gravado no pedido do ERP é a segunda pista. A nota também traz a data e a hora de emissão em `dhEmi`. O papel da chave da nota na conciliação com o repasse está em [split payment no e-commerce](https://precisian.io/blog/pt-BR/posts/split-payment-ecommerce/).

## De quanto em quanto tempo repetir a conferência?

Uma vez por mês no fechamento, e toda semana para um grupo só: os pedidos pagos na loja que não estão no ERP. Os outros grupos são regra, e regra escrita não muda de uma semana para a outra. Pedido perdido na integração é cliente esperando. Repita também a conferência inteira quando trocar de integrador, abrir um canal novo ou mudar de meio de pagamento.

## O que pedir ao time técnico antes de automatizar?

Quatro cuidados, tirados da documentação e da rotina de conferência.

- **Buscar por data de alteração, além da criação.** Uma busca só por criação recente não traz o pedido antigo cancelado hoje.
- **Fatiar o histórico do Bling.** Filtro de período acima de um ano [responde erro 400](https://developer.bling.com.br/limites), e a conta tem 3 requisições por segundo e 120 mil por dia, somando todas as integrações.
- **Usar o filtro de data certo no Omie.** Na listagem de pedidos, `data_emissao_de` e `data_emissao_ate` [não são mais aplicados](https://app.omie.com.br/api/v1/produtos/pedido/). Para criação ou alteração, use `filtrar_por_data_de` e `filtrar_por_data_ate`. Para faturamento, `data_faturamento_de` e `data_faturamento_ate`.
- **Contar as integrações do Olist.** O limite por minuto é [da conta, e não do aplicativo](https://api-docs.erp.olist.com/documentacao/comecando/limites-de-consulta). Um relatório pesado pode travar o integrador de pedidos.

## E se o ERP não guardou o número do pedido da loja?

Sobra casar por CPF, valor e data, e dois pedidos iguais no mesmo dia viram dúvida. Corrija a gravação daqui para a frente, trate o passado como estimativa e diga isso no relatório.

O ERP também não sabe de onde o cliente veio. Campanha, mídia e origem moram na loja e no GA4. Para saber qual anúncio trouxe a venda faturada, os dois lados precisam estar ligados pelo mesmo número de pedido.

## Usa outro ERP?

O roteiro de conferência é o mesmo, e mudam os nomes dos campos. Temos textos próprios sobre [TOTVS](https://precisian.io/blog/pt-BR/posts/api-do-totvs-dados-de-venda/) e [SAP](https://precisian.io/blog/pt-BR/posts/api-do-sap-dados-de-venda/). Em qualquer um deles, a documentação não informa com que frequência cada campo vem preenchido. Isso só a sua base responde.

## Onde a Precisian entra?

A Precisian coloca o pedido da loja e o do ERP no mesmo lake, isolado por cliente, e aplica as regras de canal, data e cancelamento escritas com o time do cliente. Olist, Omie e Bling não têm conector pronto: conectamos qualquer fonte com API aberta, depois de uma validação técnica. A página [integração VTEX e ERP](https://precisian.io/integracao-vtex-erp) mostra o que dá para responder quando os dois se encontram.

O valor que ficar sem grupo depois do cruzamento é o melhor assunto para uma primeira conversa. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.o-que-o-erp-devolve-de-dado-de-venda.texto#diagnostico), sem compromisso de contrato.
