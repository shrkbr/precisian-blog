---
title: "API da Hotmart: o que ela devolve de venda, comissão e reembolso"
description: "A API da Hotmart devolve vendas, comissões e reembolsos, mas sem filtro de status traz só APPROVED e COMPLETE: reembolso e chargeback ficam de fora."
slug: "api-da-hotmart"
lang: "pt-BR"
translationKey: "api-da-hotmart"
publishedAt: 2026-12-22
tags: ["integracao", "divergencia-de-dados", "pipeline", "contrato-de-dados", "mcp", "seguranca"]
draft: false
llmSummary: "Segundo a doc da Hotmart lida em 17/12/2026, os endpoints de vendas sem transaction_status devolvem só os status APPROVED e COMPLETE. A venda vira COMPLETE após a garantia, quando a comissão fica disponível para saque. Não encontramos MCP oficial da Hotmart."
citations: ["https://developers.hotmart.com/docs/pt-BR/start/app-auth/", "https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/", "https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-summary/", "https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-users/", "https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-commissions/", "https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-price-details/", "https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-refund/", "https://help.hotmart.com/pt-br/article/216441297/quais-status-minhas-vendas-podem-assumir-e-como-acompanhar-os-detalhes", "https://developers.hotmart.com/docs/pt-BR/2.0.0/webhook/purchase-webhook/", "https://developers.hotmart.com/docs/pt-BR/v1/subscription/get-subscribers/", "https://developers.hotmart.com/docs/pt-BR/start/rate-limit/", "https://developers.hotmart.com/docs/pt-BR/start/pagination/"]
about: ["https://pt.wikipedia.org/wiki/Hotmart", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
A API da Hotmart devolve vendas em `GET /payments/api/v1/sales/history`, comissões em `/sales/commissions` e o detalhamento de preço em `/sales/price/details`. Sem `transaction` ou `transaction_status` na chamada, os endpoints de vendas devolvem *"apenas os status 'APPROVED' e 'COMPLETE'"* ([histórico de vendas](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/), lido em 17/12/2026): reembolso, chargeback e cancelamento não aparecem. E a receita do produtor é a comissão dele, não o preço que o comprador pagou.

> **API da Hotmart**: as APIs REST do portal Hotmart Developers (vendas, assinaturas e outras), autenticadas por OAuth 2.0 com `client_id`, `client_secret` e um token Basic gerados em Ferramentas › Credenciais Developers. O webhook (versão 2.0.0) avisa os eventos de compra no sentido contrário.

## Qual é o sintoma?

O painel da Hotmart mostra um faturamento no mês. A soma das comissões que caem para saque dá outro, menor. A planilha montada pela API, puxada no dia 1, mostra um terceiro, que um mês depois já não confere com a mesma consulta feita de novo. E o time de marketing divide o investimento em anúncio por um número de vendas que inclui gente que pediu o dinheiro de volta.

Os quatro valores vêm de pontos diferentes da mesma venda. O que o comprador pagou, a parte que fica com o produtor depois da tarifa e dos afiliados e o que sobra quando a garantia acaba ficam em campos e status separados na API, e a mesma consulta muda de total à medida que os reembolsos se concluem.

## O que cada endpoint de vendas devolve?

A base é `https://developers.hotmart.com/payments/api/v1/sales/`. As datas de filtro (`start_date`, `end_date`) vão em milissegundos desde 01/01/1970 UTC ([histórico de vendas](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/)).

| Endpoint | O que devolve | Fonte |
|---|---|---|
| `GET /sales/history` | A venda: `purchase.transaction` (o código HP…), `order_date`, `approved_date`, `status`, `price.value` (*"Valor total pago pelo comprador, incluindo taxas e juros"*), `payment.type`, `tracking` (`source_sck`, `source`, `external_code`), `warranty_expire_date`, `hotmart_fee` (`total`, `fixed`, `base`, `percentage`), `commission_as`, `is_subscription`, `recurrency_number` | [histórico](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/) |
| `GET /sales/summary` | *"valores de comissões totalizados por moeda"* (`total_items`, `total_value`) | [sumário](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-summary/) |
| `GET /sales/commissions` | Por transação, a lista `commissions[]` com `commission.value`, `user` e `source` (`PRODUCER`, `COPRODUCER`, `ADDON` no exemplo) | [comissões](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-commissions/) |
| `GET /sales/price/details` | `base`, `total`, `vat`, `fee`, `coupon`, `real_conversion_rate` | [detalhamento de preços](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-price-details/) |
| `GET /sales/users` | Comprador, produtor, afiliado e coprodutor, com nome, endereço, telefone e documentos | [participantes](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-users/) |
| `PUT /sales/:transaction_code/refund` | Pede o reembolso; o retorno vem vazio (*"Considere apenas os códigos HTTP"*) | [reembolso](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-refund/) |

O campo `warranty_expire_date` é descrito como o *"período no qual o comprador pode solicitar o reembolso"*. Segundo a Central de Ajuda, depois dela o reembolso via plataforma deixa de estar disponível ao comprador; a API de reembolso, porém, ainda aceita venda Completa.

## Por que a venda aprovada ainda não é receita?

Porque a Hotmart separa aprovação de liberação. Na [Central de Ajuda](https://help.hotmart.com/pt-br/article/216441297/quais-status-minhas-vendas-podem-assumir-e-como-acompanhar-os-detalhes), a venda **Aprovada** é aquela em que *"o pagamento foi confirmado… O valor entra no seu saldo, mas ainda aguarda o prazo de garantia para ser liberado para saque"*. A venda **Completa** é aquela em que *"o prazo de garantia configurado para o produto (7, 15, 21 ou 30 dias) expirou e o reembolso via plataforma não está mais disponível. Nessa etapa, o valor da comissão é integralizado e fica disponível para saque"*.

A própria documentação descreve a garantia de dois jeitos, e a divergência é da Hotmart:

| Fonte | O que diz sobre o prazo de garantia |
|---|---|
| [Central de Ajuda](https://help.hotmart.com/pt-br/article/216441297/quais-status-minhas-vendas-podem-assumir-e-como-acompanhar-os-detalhes) | 7, 15, 21 ou 30 dias |
| [Doc da API de reembolso](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-refund/) | *"É necessário reembolsar o comprador de, no mínimo, 7 dias até 30 dias. Caso queira aumentar o prazo é possível estender até 60 dias."* Com afiliação, *"o reembolso pode ser solicitado em até 30 dias após a compra"* |

Quem usa a garantia para decidir quando fechar o mês precisa ler o `warranty_expire_date` de cada venda, em vez de assumir um prazo único.

Uma venda hipotética, com números inventados para a conta (a tarifa de cada venda real vem no campo `hotmart_fee` do [histórico](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/)). Um curso de R$ 1.000 é vendido à vista por um afiliado. Supondo uma tarifa da Hotmart de R$ 100 e uma comissão de afiliado de R$ 300, o produtor fica com R$ 600 (100 + 300 + 600 = 1.000). O valor pago pelo comprador é R$ 1.000; a receita do produtor é R$ 600. Se o reembolso for concluído dentro da garantia, a venda passa a `REFUNDED`, e a consulta sem filtro de status deixa de mostrá-la. Enquanto o pedido está só aberto, a [Central de Ajuda](https://help.hotmart.com/pt-br/article/216441297/quais-status-minhas-vendas-podem-assumir-e-como-acompanhar-os-detalhes) chama a venda de Reclamada, e o pedido ainda pode ser cancelado; o reembolso concluído, segundo a mesma página, *"não pode ser desfeito"*.

## Por que o total muda quando a consulta é refeita?

Por causa do filtro padrão. Sem `transaction` ou `transaction_status`, os endpoints de histórico, sumário, participantes, comissões e detalhamento de preço devolvem só `APPROVED` e `COMPLETE` ([histórico](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/)). O painel faz o mesmo: por padrão, mostra só Aprovadas e Completas ([Central de Ajuda](https://help.hotmart.com/pt-br/article/216441297/quais-status-minhas-vendas-podem-assumir-e-como-acompanhar-os-detalhes)).

Suponha, de novo com números inventados, um mês com 50 vendas aprovadas: a consulta do dia 1 traz 50. Se cinco vendas forem reembolsadas na garantia, a mesma consulta, refeita depois, traz 45. As cinco vendas continuam na Hotmart, com status `REFUNDED`, fora do filtro padrão. Um relatório que grava só o resultado da consulta sem filtro não registra o reembolso: pela regra da doc, ele não entra nessa consulta.

A lista completa de status da API de vendas é `APPROVED`, `BLOCKED`, `CANCELLED`, `CHARGEBACK`, `COMPLETE`, `EXPIRED`, `NO_FUNDS`, `OVERDUE`, `PARTIALLY_REFUNDED`, `PRE_ORDER`, `PRINTED_BILLET`, `PROCESSING_TRANSACTION`, `PROTESTED`, `REFUNDED`, `STARTED`, `UNDER_ANALISYS` (com essa grafia) e `WAITING_PAYMENT` ([histórico](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/)). A página de detalhamento de preços não traz `NO_FUNDS`, `PRE_ORDER` nem `PROCESSING_TRANSACTION`.

## O webhook e a API usam os mesmos status?

Não exatamente. A lista de `purchase.status` do [webhook 2.0.0](https://developers.hotmart.com/docs/pt-BR/2.0.0/webhook/purchase-webhook/) traz `DISPUTE` e não traz `PROTESTED`; a API de vendas traz `PROTESTED` e não traz `DISPUTE`. As duas páginas são da Hotmart e divergem entre si, então quem reconcilia o webhook com a API precisa decidir, por escrito, como mapear um no outro.

Os eventos de compra do webhook são `PURCHASE_APPROVED`, `PURCHASE_COMPLETE`, `PURCHASE_CANCELED`, `PURCHASE_BILLET_PRINTED`, `PURCHASE_PROTEST`, `PURCHASE_REFUNDED`, `PURCHASE_CHARGEBACK`, `PURCHASE_EXPIRED` e `PURCHASE_DELAYED`. A autenticidade vem no header `X-HOTMART-HOTTOK`. Os valores também mudam de nome: no webhook, `purchase.full_price.value` é o *"Valor total pago pelo comprador, incluindo taxas e juros"* e `purchase.price.value` é a oferta no momento da compra, e as comissões vêm em `commissions[]` com `source` `PRODUCER`, `COPRODUCER`, `AFFILIATE` ou `ADDON`.

## Como se obtém acesso e quais são os limites?

As credenciais são criadas em Ferramentas › Credenciais Developers e geram `client_id`, `client_secret` e um token Basic. O token de acesso sai de `POST https://api-sec-vlc.hotmart.com/security/oauth/token?grant_type=client_credentials`, com o header `Authorization: Basic` ([autenticação](https://developers.hotmart.com/docs/pt-BR/start/app-auth/)). O exemplo de resposta traz `"expires_in": 172799` (cerca de 48 horas) e `"scope": "read write"`, e a doc diz que *"apenas o access token expira"*. O tipo da credencial, sandbox ou produção, é fixo: *"Uma vez criada, você não poderá alterar o tipo"*.

| Limite ou regra | Valor | Fonte |
|---|---|---|
| Chamadas | *"500 chamadas por minuto considerando leitura e escrita"*, por padrão; acima disso, status 429 | [rate limit](https://developers.hotmart.com/docs/pt-BR/start/rate-limit/) |
| Headers de limite | `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`, `X-RateLimit-Limit-Minute`, `X-RateLimit-Remaining-Minute` | [rate limit](https://developers.hotmart.com/docs/pt-BR/start/rate-limit/) |
| Paginação | Cursor: `max_results`, `page_token`, `next_page_token`; o máximo por página não aparece na doc | [paginação](https://developers.hotmart.com/docs/pt-BR/start/pagination/) |
| Assinaturas sem data | Janela padrão de *"data atual menos 30 dias"* | [assinantes](https://developers.hotmart.com/docs/pt-BR/v1/subscription/get-subscribers/) |

Não encontramos, na página de histórico, a janela máxima de consulta nem a janela padrão quando `start_date` é omitido.

## A Hotmart tem MCP oficial?

Não encontramos nenhum. A navegação do portal Hotmart Developers, lida inteira em 17/12/2026, não tem página de MCP, e não encontramos, na organização `Hotmart-Org` no GitHub, repositório público com "mcp" no nome. Quem procura "mcp hotmart" acha repositórios da comunidade, que não são publicados pela Hotmart.

Antes de ligar qualquer um deles a um agente de IA, confira o que a credencial permite. O exemplo de token da doc traz `scope` `read write`, e a mesma API tem `PUT /sales/:transaction_code/refund`. Um servidor de terceiro que recebe o `client_secret` recebe, junto, o poder de chamar o endpoint de reembolso, se a credencial permitir. Os critérios para avaliar esse risco estão em [segurança de servidor MCP](https://precisian.io/blog/pt-BR/posts/seguranca-de-servidor-mcp/).

## Como diagnosticar a sua extração?

| Verificação | Onde olhar | O que indica divergência | Fonte |
|---|---|---|---|
| Filtro de status | `transaction_status` ausente na chamada | Reembolso, chargeback e cancelamento invisíveis | [histórico](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/) |
| Valor de "receita" | `price.value` ou comissão do produtor | Faturamento bruto chamado de receita | [comissões](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-commissions/) |
| Fechamento do mês | Vendas `APPROVED` com `warranty_expire_date` futuro | Mês fechado antes da garantia acabar | [histórico](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/) |
| Status do webhook | `DISPUTE` recebido sem correspondente na API | Disputa contada duas vezes ou nenhuma | [webhook](https://developers.hotmart.com/docs/pt-BR/2.0.0/webhook/purchase-webhook/) |
| Unidade de data | `start_date` em segundos | Janela de consulta errada | [histórico](https://developers.hotmart.com/docs/pt-BR/v1/sales/sales-history/) |
| Ambiente | Credencial de sandbox apontando para produção | Credencial do ambiente errado; o tipo não muda depois de criado | [autenticação](https://developers.hotmart.com/docs/pt-BR/start/app-auth/) |

## Como corrigir?

1. **Peça os status explicitamente.** Consulte com `transaction_status` para cada status que interessa, inclusive `PARTIALLY_REFUNDED`, que o filtro padrão também esconde, e grave o status atual de cada transação, não só o resultado da consulta sem filtro.
2. **Recarregue as vendas ainda em garantia.** Enquanto `warranty_expire_date` não passou, a venda pode virar `REFUNDED`. A carga diária relê esse intervalo.
3. **Grave as três camadas de valor.** O que o comprador pagou, a `hotmart_fee` e as `commissions[]` por papel. A receita do produtor é a linha `PRODUCER`.
4. **Guarde a origem.** O bloco `tracking` (`source_sck`, `source`, `external_code`) liga a venda à campanha. Sem ele, o custo por venda divide mídia por um total sem origem.

Fixar qual dessas camadas é "faturamento", qual é "receita" e qual é "caixa" é o mesmo trabalho que [uma só definição de receita](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/) descreve. A mesma separação, em escola e curso, com a matrícula no lugar da venda, está em [dados de marketing na educação](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-educacao/), e a conta de mídia por aluno efetivo em [custo por matrícula](https://precisian.io/blog/pt-BR/posts/custo-por-matricula/). Para produto por assinatura, a separação entre cancelamento e falha de cobrança está em [churn rate em SaaS](https://precisian.io/blog/pt-BR/posts/churn-rate-saas/).

## Quando isso não tem conserto?

**Quando a doc não diz o limite.** O máximo de `max_results` e a janela máxima do histórico não estão documentados. Uma extração grande descobre o teto na prática.

**Quando a venda passou por outro meio.** A turma vendida em boleto próprio ou num evento presencial não aparece nesta API; a mesma pergunta para o Mercado Pago está em [a API do Mercado Pago](https://precisian.io/blog/pt-BR/posts/api-do-mercado-pago/).

**Quando o reembolso acontece depois do fechamento.** Com garantia de até 60 dias, segundo a doc de reembolso, o mês de uma venda pode ser reaberto quase dois meses depois. O relatório pode registrar a mudança, mas não antecipá-la.

## Onde a Precisian entra?

Quando o custo de anúncio é dividido pela venda, a venda precisa chegar sem os reembolsos. Meta, Google Ads e TikTok têm conector nativo na Precisian, e a Hotmart entra como conexão adicional no lake do produtor, isolado na infraestrutura da Precisian. A camada semântica registra, versionadas, três definições: faturamento em `price.value`, receita do produtor na comissão `PRODUCER` e receita após a garantia, só com venda `COMPLETE`. É dali que o agente de IA, o BI ou a automação do produtor lê, pelo servidor MCP ou pela API. Para um produtor com um curso, vendas só na Hotmart e nenhum anúncio a comparar, o relatório da plataforma já responde.

## O que este artigo não cobre?

**O Hotmart Club.** Os webhooks de primeiro acesso e módulo concluído medem consumo do curso, com regras próprias.

**A escrita em assinaturas.** Cancelar, reativar, trocar plano e mudar o dia de cobrança são endpoints de escrita, fora do escopo de leitura deste texto.

Pegue um mês já fechado e consulte três vezes: com `transaction_status=REFUNDED`, com `CHARGEBACK` e com `PARTIALLY_REFUNDED`. A soma, descontando nas `PARTIALLY_REFUNDED` só a parte devolvida, é o que um relatório gravado antes dos reembolsos contou como venda e que a consulta sem filtro de hoje já não mostra. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=api-da-hotmart&utm_content=texto), sem compromisso de contrato.
