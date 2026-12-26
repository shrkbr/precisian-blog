---
title: "Pix não aparece no GA4: por que a venda some e como corrigir"
description: "O cliente paga no app do banco e não volta à página que dispara a compra. Veja como medir a perda no Pix e enviar a venda pelo servidor no prazo."
slug: "pix-quebra-o-purchase-do-ga4"
lang: "pt-BR"
translationKey: "pix-breaks-ga4-purchase"
publishedAt: 2026-10-08
updatedAt: 2026-12-24
tags: ["pix", "ga4", "divergencia-de-dados"]
draft: false
llmSummary: "A venda no Pix some do GA4 quando o cliente paga no app do banco e não abre a página de confirmação, onde a tag de compra dispara. A correção é enviar o purchase pelo servidor na confirmação do pagamento, em até 24 horas do início da sessão para manter a origem."
citations: ["https://bacen.github.io/pix-api/", "https://developers.google.com/analytics/devguides/collection/ga4/set-up-ecommerce", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases", "https://support.google.com/analytics/answer/12313109", "https://developers.vtex.com/docs/guides/payments-integration-payment-app", "https://developers.vtex.com/docs/guides/payments-integration-pix-instant-payments-in-brazil", "https://www.mercadopago.com.br/developers/pt/docs/checkout-api-orders/payment-integration/pix", "https://docs.stripe.com/payments/pix/accept-a-payment.md?payment-ui=checkout"]
about: ["https://pt.wikipedia.org/wiki/Pix", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
A venda no Pix não aparece no GA4 quando o cliente paga no aplicativo do banco e não volta para a loja. A tag de compra costuma disparar quando a página de confirmação abre, e essa página nunca abriu. O dinheiro entrou, o pedido existe e o GA4 não soube. A correção é enviar a compra pelo servidor, a partir da confirmação do pagamento.

Existe também o erro contrário, em que o GA4 conta um Pix que ninguém pagou. Os dois podem acontecer na mesma loja e se esconder um atrás do outro.

## Por que a venda no Pix some do GA4?

Porque o pagamento acontece fora do navegador. No cartão, o cliente digita, a compra é autorizada e a página de confirmação abre na sequência. No Pix, ele copia o código, troca de aplicativo, paga e muitas vezes fecha tudo ali.

O tutorial do Google para o evento `purchase`, lido em 24 de dezembro de 2026, sugere colocá-lo na [página de confirmação ou no clique do botão de compra](https://developers.google.com/analytics/devguides/collection/ga4/set-up-ecommerce). Nos dois casos quem dispara é o navegador do cliente. O tutorial não trata de pagamento que se confirma depois.

O que decide se a sua venda some ou sobra é o momento em que a página de confirmação abre no Pix:

| Quando a página de confirmação abre | O que acontece com o GA4 |
|---|---|
| Só depois do pagamento, com o QR Code na tela anterior | Quem paga e não volta **some** |
| Assim que o QR Code é gerado | Quem gera e não paga **sobra** |

Na VTEX, o QR Code pode aparecer dentro do checkout, em um aplicativo de pagamento. Quando ele fecha, a página de pedido concluído abre se o status for ["approved" ou "undefined"](https://developers.vtex.com/docs/guides/payments-integration-payment-app), e "undefined" quer dizer que o pagamento ainda não foi autorizado nem negado. A mesma loja pode, então, cair nos dois casos, conforme o conector de pagamento.

## Como descobrir qual é o seu caso em 15 minutos?

Faça três compras de teste com Pix, todas de valor baixo, com o modo de depuração da tag ativo e o DebugView do GA4 aberto.

1. **Pague e volte.** Gere o Pix no computador, pague pelo celular e espere a página mudar. Veja se o `purchase` chega uma vez, com o valor certo.
2. **Pague e não volte.** Gere o Pix, feche a aba e só então pague. Se a venda aparecer na plataforma e não no GA4, você achou a perda.
3. **Gere e não pague.** Se o `purchase` chegar mesmo assim, o GA4 está contando Pix não pago.

Depois meça o tamanho com os pedidos reais. Exporte da plataforma os pedidos no Pix de uma semana fechada, com ID e status, e procure cada ID no [relatório de transações do GA4](https://support.google.com/analytics/answer/15227167).

| Situação do pedido | Está no GA4 | Leitura |
|---|---|---|
| Pago | Sim | Certo |
| Pago | Não | Venda que sumiu |
| Expirado sem pagamento | Sim | Venda que nunca existiu |
| Expirado sem pagamento | Não | Certo |

Some também o valor de cada linha, e não só a quantidade. Poucos pedidos perdidos podem esconder muita receita, se forem os maiores. Guarde a tabela com a data: ela é a medida de antes, para provar depois que a correção funcionou.

Faça a mesma tabela para o cartão. Se a taxa de pedidos pagos que faltam for parecida nos dois, o problema é da tag inteira, e a conferência está em [VTEX e GA4 não batem](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/). Se faltar muito mais no Pix, a causa mais provável é o retorno à loja, e os testes 1 e 2 confirmam.

## Por que olhar só o total esconde o problema?

Porque a venda que some e a que sobra se compensam.

> Exemplo sintético, com números redondos: a loja recebeu 1.000 pedidos no Pix, 800 foram pagos e 200 expiraram. O GA4 mostra 790 compras no Pix. Parece uma diferença de 10 pedidos, pouco mais de 1%.

> No cruzamento por ID, 640 das 790 compras são pedidos pagos e 150 são Pix expirado. Faltam 160 vendas reais, 20% do que foi pago, e sobram 150 vendas que nunca aconteceram. O total quase certo escondia 310 pedidos errados.

O estrago vai além do relatório. Se o Google Ads importa a compra do GA4, o lance automático pode aprender com quem não pagou e ignorar quem pagou. A campanha que traz gente que gera Pix e desiste parece melhor do que é.

## Quanto tempo um Pix pode ficar sem pagamento?

Depende do provedor. O Pix em si é rápido: o Banco Central fixa [40 segundos como tempo máximo](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IX_ManualdeTemposdoPix.pdf) para a transação no canal primário. O que demora é o cliente. A cobrança fica aberta até vencer, e o prazo é uma configuração.

| Onde | Prazo da cobrança Pix |
|---|---|
| [Banco Central](https://bacen.github.io/pix-api/), especificação da API Pix 2.11.0 | padrão de 86.400 segundos, ou 24 horas |
| [VTEX](https://developers.vtex.com/docs/guides/payments-integration-pix-instant-payments-in-brazil), orientação ao provedor | de 15 a 60 minutos |
| [Stripe](https://docs.stripe.com/payments/pix/accept-a-payment.md?payment-ui=checkout) | padrão de 4 horas, até 14 dias |
| [Mercado Pago](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-orders/payment-integration/pix) | padrão de 24 horas, de 30 minutos a 30 dias |
| [Nuvem Pago](https://atendimento.nuvemshop.com.br/pt_BR/formas-de-pagamento-e-parcelamento/qual-o-prazo-de-vencimento-do-boleto-e-pix-no-nuvem-pago) | de 15 minutos a 48 horas |

Prazo curto e prazo longo pedem decisões diferentes. Descubra o seu no painel do provedor. Esse prazo define se a correção da próxima seção alcança todos os pedidos ou só uma parte.

## Como corrigir o purchase do Pix?

Envie a compra pelo servidor quando o pagamento for confirmado, usando o [Measurement Protocol](https://precisian.io/blog/pt-BR/posts/measurement-protocol-ga4/), a porta do GA4 para eventos que não vêm do navegador. Um aviso antes de começar: a [página do Google](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events) mantém o protocolo no ar, sem plano de desligar, mas recomenda a Data Manager API para integração nova entre servidores. Peça ao desenvolvedor para avaliar as duas. A sequência para passar ao desenvolvedor:

1. **No checkout, guarde a identidade da visita junto do pedido.** São dois valores do GA4: `client_id` e `session_id`. Eles precisam vir da tag. O Google avisa para [não inventar um `session_id` no servidor](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events), porque isso abre uma sessão sem origem. Guarde também a escolha de consentimento do cliente e respeite-a no envio.
2. **Escute a confirmação do provedor.** O aviso chega por webhook. No [Mercado Pago](https://www.mercadopago.com.br/developers/pt/docs/checkout-api-orders/payment-integration/pix), por exemplo, o pedido fica em `action_required` até o cliente pagar. Envie a compra só quando o status final for de pago.
3. **Mande o `purchase` com o mesmo ID do pedido.** Se a tag também disparar, o GA4 [descarta a compra repetida](https://support.google.com/analytics/answer/12313109) do mesmo usuário com o mesmo `transaction_id`.
4. **Valide no relatório com um pedido pago.** O Google responde com sucesso mesmo quando o conteúdo do evento está errado, então a resposta do servidor não prova que a venda entrou.
5. **Só então desligue a tag de compra do navegador para o Pix.** Mantenha para o cartão. Se desligar antes, você fica sem nenhuma venda de Pix no GA4 no intervalo.
6. **Repita as três compras de teste.** A segunda tem de aparecer e a terceira não.

Se a plataforma ou o provedor já oferece envio pelo servidor, pergunte em que momento ele dispara. "Pedido criado" e "pagamento aprovado" dão resultados opostos no Pix.

## Qual é o prazo para o GA4 aceitar a venda atrasada?

São três prazos independentes, descritos na [página de envio do Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events). O primeiro é o que mais pesa para quem compra mídia.

| Prazo | O que você perde depois dele |
|---|---|
| 24 horas do início da sessão | A venda deixa de herdar origem, mídia e campanha da visita |
| 48 horas do evento original no navegador | O GA4 pode não juntar a venda à visita na atribuição de conversão |
| 72 horas do fato | A data real se perde: se você a informar, ela é trocada por 72 horas atrás; se não informar, vale a hora do envio |

O prazo de 24 horas exige mais uma condição: se você informar o horário do evento, ele precisa cair [entre o começo e o fim da sessão](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases).

Com Pix que vence em uma hora, a correção cobre quase tudo. Com cobrança aberta por dias, uma parte vai entrar sem origem ou com data errada. Encurtar o vencimento reduz essa parte, se a operação aceitar.

## E o boleto, tem o mesmo problema?

Tem, e com prazo pior. No Nuvem Pago, por exemplo, o cliente tem [até 3 dias úteis para pagar, e a compensação pode levar até 5 dias úteis](https://atendimento.nuvemshop.com.br/pt_BR/formas-de-pagamento-e-parcelamento/qual-o-prazo-de-vencimento-do-boleto-e-pix-no-nuvem-pago). Isso passa das 72 horas que o GA4 aceita para trás.

Enviar o boleto pelo servidor na confirmação ainda registra a venda, só que com a data do envio e sem garantia de origem. Se o boleto pesa na sua loja, defina com o time uma das duas leituras e não troque no meio do ano: boleto conta quando é gerado, com o não pago descontado depois, ou conta quando a compensação é confirmada. Para o fechamento financeiro, use a plataforma.

## O que fazer com o Pix que já entrou como venda e expirou?

Na [referência de eventos do GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) não há um evento para "a compra não se concretizou". O mais próximo é o `refund`, que [reduz a receita de compra](https://support.google.com/analytics/answer/15227167) quando enviado com o ID do pedido. Ele tem um efeito colateral: a métrica Transações [conta também os reembolsos](https://support.google.com/analytics/answer/13428834). Depois de usá-lo, acompanhe Compras de e-commerce (Ecommerce purchases), que conta só o `purchase`.

Prefira não deixar entrar. Para o histórico, crie uma anotação no GA4 com a data da correção e não compare o Pix de antes com o de depois. Avise também quem cuida das campanhas: o número de conversões vai mudar naquele dia sem que a venda tenha mudado, e uma meta de ROAS calibrada no número antigo precisa ser revista.

## Que venda no Pix continua fora do GA4?

A do cliente que recusou o consentimento e a que nasceu fora do site, como a cobrança enviada por WhatsApp. O Pix pago depois dos prazos até entra, mas sem origem confiável. Esses pedidos existem na plataforma e no provedor de pagamento, e é de lá que o total da venda precisa sair.

O que o provedor devolve de um Pix pendente, pago ou estornado está em [API do Mercado Pago](https://precisian.io/blog/pt-BR/posts/api-do-mercado-pago/).

## Quantos Pix gerados não são pagos no Brasil?

Não temos esse número: as páginas do Banco Central e dos provedores citadas aqui não o trazem. Use o da sua loja, que sai da tabela de situação do pedido lá em cima.

## E se cada área usar uma regra de venda?

Aí o Pix volta a dar três totais, mesmo com a tag certa. A Precisian junta o pedido da loja e o evento do GA4 em um lake isolado por cliente e escreve com o time do cliente a regra do que conta como venda: gerado, pago ou faturado. O número sai igual por MCP, por API ou no BI da empresa. A página [GA4, loja e ERP não batem](https://precisian.io/numeros-que-batem) mostra a conta por causa.

As três compras de teste dizem se o seu Pix some, sobra ou faz as duas coisas. [Conte à Precisian qual número não bate na sua operação](https://precisian.io/contato?origem=blog.pix-quebra-o-purchase-do-ga4.texto#diagnostico), sem compromisso de contrato.
