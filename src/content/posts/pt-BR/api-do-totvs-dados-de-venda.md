---
title: "TOTVS Protheus: por que a venda não bate com a loja virtual"
description: "Pedido incluído, liberado e faturado são três números no Protheus. Veja que relatório tirar, como tratar resíduo e devolução e o que pedir à TI."
slug: "api-do-totvs-dados-de-venda"
lang: "pt-BR"
translationKey: "api-do-totvs-dados-de-venda"
publishedAt: 2026-11-23
updatedAt: 2026-12-29
tags: ["erp", "integracao", "divergencia-de-dados", "ecommerce"]
draft: false
llmSummary: "No Protheus, pedido incluído, liberado e faturado são números diferentes. O campo C5_NOTA preenchido não prova faturamento: segundo a TOTVS, pedido eliminado por resíduo recebe XXXXXX nesse campo. O número da loja virtual fica em C5_PEDECOM."
citations: ["https://tdn.totvs.com/display/public/PROT/FAT0121_Legendas_Status_do_Pedido_de_Vendas", "https://tdn.totvs.com/pages/viewpage.action?pageId=402068451", "https://tdn.totvs.com/pages/viewpage.action?pageId=789976267", "https://tdn.totvs.com/pages/viewpage.action?pageId=505764846", "https://tdn.totvs.com/pages/viewpage.action?pageId=687146952", "https://tdn.totvs.com/pages/viewpage.action?pageId=696684804", "https://tdn.totvs.com/pages/viewpage.action?pageId=465383509", "https://tdn.totvs.com/pages/viewpage.action?pageId=22479565"]
about: ["https://pt.wikipedia.org/wiki/TOTVS", "https://pt.wikipedia.org/wiki/Planejamento_de_recursos_empresariais", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A venda do Protheus não bate com a loja virtual porque o ERP tem três números para o mesmo mês: pedido incluído, pedido liberado e nota emitida. Se a loja mostra o primeiro e o financeiro fecha pelo terceiro, os totais não batem. Some a isso atacado, outras filiais e devolução, e a distância cresce sem que ninguém tenha errado. Para fechar a conta, escolha um dos três e cruze os pedidos pelo número da loja, que o Protheus guarda no campo `C5_PEDECOM` ([TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=505764846)).

Este guia vale para o Protheus, com a documentação da TOTVS lida em 29 de dezembro de 2026. RM, Datasul e Winthor têm outras telas e outras APIs.

## Qual dos três números você está olhando?

A cor do pedido na rotina **Pedidos de Venda (MATA410)** já responde. A tabela segue a [página de legendas da TOTVS](https://tdn.totvs.com/display/public/PROT/FAT0121_Legendas_Status_do_Pedido_de_Vendas).

| Cor | O que significa | É venda faturada? |
|---|---|---|
| Verde | Em aberto, ainda não passou pela liberação | Não |
| Amarelo | Liberado, pendente de faturamento | Não |
| Vermelho | Encerrado: 100% faturado **ou** eliminado por resíduo | Nem sempre |
| Azul e laranja | Bloqueio por regra de negócio ou por verba | Não |

A [página da rotina](https://tdn.totvs.com/pages/viewpage.action?pageId=789976267), atualizada em 30 de setembro de 2026, lista também status de aprovação por alçada.

O amarelo tem uma pegadinha. A página de legendas avisa que essa tela não mostra bloqueio de crédito nem de estoque. Um pedido parado por falta de limite aparece como liberado.

O vermelho tem outra, e ela altera o relatório.

## Pedido encerrado é pedido faturado?

Nem sempre. Quando o saldo de um pedido é eliminado por resíduo, ele também fica encerrado. O campo `C5_NOTA`, que guarda o número da nota, recebe então `XXXXXX`, com 6 ou 9 dígitos ([TOTVS](https://tdn.totvs.com/display/public/PROT/FAT0121_Legendas_Status_do_Pedido_de_Vendas)).

Se o seu relatório usa a regra "campo da nota preenchido é igual a faturado", o saldo que a empresa desistiu de entregar entra como venda. Peça a quem mantém o relatório para separar os pedidos em que `C5_NOTA` começa com X e conferir o que saiu em nota de cada um.

O pedido entregue em partes pede outro cuidado. O campo só recebe o número da nota quando o pedido está 100% faturado, e o número gravado é o da última nota ([TOTVS](https://tdn.totvs.com/display/public/PROT/FAT0121_Legendas_Status_do_Pedido_de_Vendas)). Até lá, um pedido com metade dos itens já faturada continua com `C5_NOTA` em branco e parece venda pendente inteira. Para saber quanto saiu, some as notas, e não os pedidos.

## Qual número usar para cada decisão?

| Decisão | Número | Por quê |
|---|---|---|
| Avaliar campanha e vendedor | Pedido incluído, sem cancelado | Mostra a venda no dia em que ela aconteceu |
| Cobrar a operação | Saldo liberado e ainda sem nota | É a fila que precisa sair |
| Fechar o mês | Nota emitida, com devolução separada | É o número que costuma ir para o fechamento |

Os três podem ir para a mesma reunião, desde que cada um leve o nome certo. O conflito começa quando o slide diz só "vendas". Marketing leu pedido incluído, o financeiro leu nota emitida, e a conversa vira disputa sobre quem está errado. Esse desencontro tem um guia próprio em [marketing e financeiro sobre a receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/).

Escreva a definição em uma linha para cada número: tabela, data, filial, o que entra e o que sai. Quem trocar o relatório no ano que vem precisa conseguir repetir a conta sem perguntar a ninguém.

## Que relatório tirar para comparar com a loja?

Os nomes e as descrições vêm da [lista de relatórios de Faturamento da TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=402068451), de 19 de junho de 2023. A sua instalação pode ter versões próprias. A TOTVS avisa na mesma página que esses relatórios não tratam cupom fiscal da venda direta do módulo de loja, então a venda de balcão pode estar fora deles.

| Pergunta | Relatório | Cuidado |
|---|---|---|
| O que ainda falta faturar? | MATR680, situação "Aberto" | Inclui o pedido faturado em parte |
| Que notas saíram? | MATR550 | Mistura venda com complemento, devolução e beneficiamento |
| Quanto a empresa faturou? | MATR590, por cliente | Um parâmetro decide se a devolução é considerada |
| Quanto vendeu no período? | MATR660, resumo de vendas | A pergunta "Inclui Devolução?" muda o total |

O MATR660 mostra bem o problema. Respondendo "NF Original", a venda devolvida aparece com valor zerado. Respondendo "Não Considera", a mesma venda aparece cheia e nada indica que houve devolução. Duas pessoas tiram o mesmo relatório, do mesmo mês, e levam totais diferentes para a reunião. A terceira opção, "NF Devolução", mostra a venda cheia e lista as devoluções à parte, e é a mais útil para esta conferência.

Combine a resposta de cada parâmetro e anote junto do número.

## Como fechar a conta com a loja em um mês?

1. **Escolha um mês fechado e uma data.** Pedido pela emissão (`C5_EMISSAO`) ou nota pela emissão da nota. Não misture.
2. **Peça a lista de pedidos com `C5_PEDECOM`.** É o número do pedido no e-commerce. Se vier vazio, o pedido não nasceu na loja ou a integração não gravou o número.
3. **Confira se todas as filiais entraram.** Conte os pedidos por `C5_FILIAL`.
4. **Cruze com a exportação da loja** e marque cada pedido: só na loja, só no Protheus, nos dois.
5. **Nos que estão nos dois, divida o valor item a item:** o que saiu em nota, o que está pendente, o que foi eliminado por resíduo e o que voltou. Um pedido pode ter valor em mais de um grupo.
6. **Some cada grupo em reais.** A soma dos grupos tem de explicar a diferença inteira.

> Exemplo sintético, com números redondos: a coluna "Valor Total" do MATR590 mostra R$ 620 mil no mês, já com as devoluções abatidas, e a loja mostra R$ 500 mil em pedidos aprovados, com frete. Essa coluna soma impostos e despesas; se a sua loja não inclui frete, compare com "Valor Mercadoria".

| Ajuste | Valor |
|---|---|
| Faturado no Protheus | R$ 620 mil |
| Tirar atacado e venda que não nasceu na loja | − R$ 148 mil |
| Tirar notas de pedidos do mês anterior | − R$ 32 mil |
| Somar saldo de pedidos do mês ainda sem nota | + R$ 45 mil |
| Somar de volta as devoluções abatidas | + R$ 10 mil |
| Somar pedidos pagos que não chegaram ao ERP | + R$ 5 mil |
| **Pedidos aprovados na loja** | **R$ 500 mil** |

A linha de R$ 5 mil é a que pede ação hoje: são clientes que pagaram e cujo pedido não está no ERP. O mesmo roteiro, para outros ERPs, está em [venda do ERP não bate com a loja](https://precisian.io/blog/pt-BR/posts/o-que-o-erp-devolve-de-dado-de-venda/).

Se a sobra final for grande e sem explicação, volte ao passo 3. Filial esquecida costuma ser rápida de conferir e afeta todos os grupos de uma vez.

## Que campos pedir à TI?

Mande esta lista. As descrições são da [página da API de pedidos do varejo](https://tdn.totvs.com/pages/viewpage.action?pageId=505764846), que publica a origem de cada campo.

| Campo | O que é | Para que serve |
|---|---|---|
| `C5_NUM` com `C5_FILIAL` | Número e filial do pedido | Os dois juntos formam a chave única |
| `C5_PEDECOM` | Número do pedido no e-commerce | Cruzar com a loja |
| `C5_STATUS` | Status do pedido no e-commerce | No "Status Ecom" da [MATA410](https://tdn.totvs.com/pages/viewpage.action?pageId=789976267), `90` é cancelado e `91` é devolvido. Confira se a sua integração atualiza |
| `C5_NOTA` | Número da nota | Atenção ao `XXXXXX` do resíduo |
| `C5_FRETE`, `C5_DESPESA` | Frete e despesa acessória | Explicar pedido igual com valor diferente |
| `C5_DESC1` | Desconto do cabeçalho, em percentual, segundo a [MATA410](https://tdn.totvs.com/pages/viewpage.action?pageId=789976267) | Não ler como reais nem descontar de novo do preço líquido |
| `C6_PRCVEN` e `C6_PRUNIT` | Preço líquido e preço de tabela do item | Somar o segundo infla a receita |

Peça também a relação dos campos criados pela sua empresa. No dicionário do sistema, eles são os que têm `X3_PROPRI` igual a `U` ([TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=22479565)). Canal, cupom e marketplace podem estar em um deles, com um nome que só o seu time conhece.

## Existe uma API do TOTVS para puxar a venda?

Existe mais de um caminho, e quem decide o que está ligado é a sua instalação. O endereço da API é o servidor da sua empresa.

- **Pedidos do varejo:** `/api/retail/v1/retailSalesOrders` devolve o cabeçalho dos pedidos. Os itens vêm em `/retailSalesOrders/{internalId}/items`, um pedido por consulta. A [página da TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=505764846) é de agosto de 2019 e trata do módulo de varejo.
- **Consulta genérica:** `/api/framework/v1/genericQuery` lê tabelas como `SC5`, `SC6` e `SF2`, com filtro ([documentação](https://tdn.totvs.com/pages/viewpage.action?pageId=687146952)). É a mais flexível.
- **Impostos do pedido:** `/api/fat/v1/SalesTaxes/{SalesOrderId}` devolve valores e tributos de um pedido já gravado ([documentação](https://tdn.totvs.com/pages/viewpage.action?pageId=696684804)).

Antes de pedir prazo a alguém, leve quatro perguntas para a TI:

- Quais dessas APIs estão publicadas no nosso servidor, e em qual versão?
- Que usuário a integração usa, e quais campos ele não pode ver?
- A carga lê todas as filiais ou só uma?
- Quando um pedido antigo é cancelado ou devolvido, a carga busca esse pedido de novo?

A última costuma explicar o número que muda depois do fechamento. Uma carga que só busca pedido novo guarda para sempre a situação do primeiro dia. O pedido cancelado na semana seguinte continua no relatório como venda, enquanto a tela do Protheus já mostra outra coisa.

## Por que a integração traz menos pedidos que a tela?

Quatro comportamentos documentados cortam ou desalinham o dado sem gerar erro:

- **Filial.** Na consulta genérica, `FilialFilter` vem ligado por padrão. A carga pode trazer só parte das filiais.
- **Permissão.** Campo que o usuário da integração não pode ver "não é retornado". A resposta lista esses campos em `protectedDataFields` e `nivelFields` ([TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=687146952)). Grave as duas listas; sem elas, campo bloqueado parece campo vazio.
- **Espaço no fim do texto.** Na API de impostos do pedido, o código do produto volta completado com espaços até o tamanho do campo ([TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=696684804)). Se o SKU da loja não casa com o do ERP, remova os espaços antes de comparar.
- **Paginação.** Na API de pedidos do varejo, sem o parâmetro `PageSize`, a resposta traz 10 registros, e `hasNext` avisa se há mais ([TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=505764846)).

O acesso vencido é diferente, porque gera erro. O token de acesso dura uma hora. Vencido, a API responde `401`, e a carga precisa pedir outro com o token de renovação, que vale 24 horas ([TOTVS](https://tdn.totvs.com/pages/viewpage.action?pageId=465383509), 22 de dezembro de 2026). Uma carga longa que não trata essa resposta para no meio.

O erro contrário também acontece. Registro apagado continua na tabela, marcado em `D_E_L_E_T_`. Quem lê o banco direto e esquece esse filtro soma pedido excluído.

## De quanto em quanto tempo repetir a conferência?

Refaça os seis passos no fechamento do mês. Toda semana, acompanhe dois grupos: pedido pago na loja que não está no Protheus e pedido encerrado por resíduo. O primeiro tem um cliente esperando. O segundo é venda que não vai mais acontecer e ainda pode estar no relatório.

Repita a conferência completa quando a empresa abrir uma filial, trocar o integrador ou atualizar o Protheus. Peça para a TI avisar também quando um campo próprio for criado ou mudar de uso, porque nenhuma documentação da TOTVS vai registrar essa mudança.

## O que o Protheus não responde?

- **De onde o cliente veio.** Existe um campo `C5_ORIGEM`, descrito só como "Origem do Pedido", sem lista de valores. Nenhum campo do cabeçalho documentado na API de varejo guarda campanha ou clique. Para ligar a nota ao anúncio, a loja e o ERP precisam do mesmo número de pedido.
- **O passado sem chave.** Se `C5_PEDECOM` nunca foi gravado, sobra casar por cliente, valor e data. Trate esse resultado como estimativa e corrija a gravação daqui para a frente.

Se a venda de marketplace chega ao ERP por dois caminhos, veja [como achar venda duplicada entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/). Se o seu ERP é outro, há guias para [Bling](https://precisian.io/blog/pt-BR/posts/api-do-bling-dados-de-venda/) e [SAP](https://precisian.io/blog/pt-BR/posts/api-do-sap-dados-de-venda/).

## Onde a Precisian entra?

A Precisian coloca o pedido da loja e o do ERP no mesmo lake, isolado por cliente, e aplica as regras de filial, data, resíduo e devolução escritas com o time do cliente. O TOTVS não tem conector pronto: conectamos qualquer fonte com API aberta, depois de uma validação técnica. A página [integração VTEX e ERP](https://precisian.io/integracao-vtex-erp) mostra o que dá para responder quando os dois se encontram.

Comece pelos pedidos encerrados com `XXXXXX` no campo da nota e veja quanto do saldo eliminado ainda está no seu relatório de vendas. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.api-do-totvs-dados-de-venda.texto#diagnostico), sem compromisso de contrato.
