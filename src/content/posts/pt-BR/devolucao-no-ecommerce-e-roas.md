---
title: "Devolução no e-commerce: a venda que a plataforma de mídia não desconta sozinha"
description: "A mídia registra a venda no checkout; a devolução chega dias depois, em outro sistema. O Google Ads só usa no lance o ajuste feito em até 7 dias."
slug: "devolucao-no-ecommerce-e-roas"
lang: "pt-BR"
translationKey: "devolucao-no-ecommerce-e-roas"
publishedAt: 2026-12-01
tags: ["segmento-ecommerce", "roas", "divergencia-de-dados", "ecommerce", "atribuicao"]
draft: false
llmSummary: "O Google Ads aceita retirar ou corrigir uma conversão por até 54 dias, mas só ajustes feitos em até 7 dias entram no lance automático (Google Ads Help). Pelo CDC, o arrependimento conta 7 dias a partir do recebimento, então a devolução pode chegar depois dessa janela."
citations: ["https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm", "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm", "https://support.google.com/google-ads/answer/7686280", "https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments", "https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#refund", "https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema", "https://developers.facebook.com/docs/meta-pixel/reference", "https://confi.com.vc/neotrust/metodologia", "https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf", "https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/"]
about: ["https://pt.wikipedia.org/wiki/Retorno_sobre_investimento", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
A plataforma de mídia conta a venda no checkout e só desconta a devolução se alguém mandar a correção, e mesmo assim o lance automático do Google Ads usa apenas ajustes feitos em até 7 dias depois do registro ([Google Ads, lido em 01/12/2026](https://support.google.com/google-ads/answer/7686280)). Como o arrependimento no Brasil conta 7 dias a partir do recebimento, a devolução pode chegar depois dessa janela; num exemplo de prazos redondos, chega no 15º dia. Por isso a devolução é assunto de mídia, e não só de pós-venda: o lance aprende com a venda bruta.

O efeito não se distribui por igual. A categoria que mais troca é a que tem o ROAS mais inflado, e é justamente nela que a plataforma vai pedir mais verba.

> **ROAS líquido de devolução**: receita atribuída a uma campanha depois de descontar o que voltou como reembolso, estorno ou troca, dividida pelo gasto. É o único ROAS que conversa com o faturamento que o financeiro fecha.

## Como a devolução aparece no relatório de mídia?

Não aparece, e esse é o sintoma. O relatório da plataforma mostra a mesma receita na semana da venda e três semanas depois, enquanto o ERP registrou a nota de devolução, o gateway processou o estorno e o financeiro tirou o valor do mês.

Quem percebe pode ser o financeiro, numa frase parecida com "a campanha de calçados deu ROAS 8 e o mês de calçados fechou pior que o de eletrônicos". A [soma do ROAS já passa do faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/) por sobreposição de janelas; a devolução acrescenta uma segunda camada, que nenhuma deduplicação entre plataformas resolveria, porque ela acontece depois da compra e fora do navegador.

O consumidor também mudou de comportamento. Na pesquisa da NIQ Ebit sobre a Black Friday de 2025, a política de devolução foi citada por 6,4% dos compradores online entre os fatores mais importantes na decisão de compra, contra 4,4% em 2024 ([NIQ, Sumário Executivo Pré-Black Friday 2026, p. 6, ago/2026](https://nielseniq.com/wp-content/uploads/sites/4/2026/08/NIQ-PreBlackFriday2026-SumarioExecutivo.pdf)). E a parcela de compradores online que relataram problema na compra subiu de 20% para 27% entre 2025 e 2026, com entrega fora do prazo (8%), produto diferente do anunciado (7%) e produto danificado (6%) entre os motivos ([CNDL/SPC Brasil, 27/07/2026](https://site.cndl.org.br/com-recorde-historico-consumo-online-levou-139-milhoes-de-consumidores-as-compras-na-internet-no-ultimo-ano-aponta-pesquisa-cndlspc-brasil/)), pesquisa declaratória com 800 compradores online.

## Por que a plataforma não fica sabendo da devolução sozinha?

Porque a conversão nasce num sistema e a devolução, em outro, com dias de distância e sem caminho automático entre os dois.

**O prazo legal começa no recebimento, não na compra.** O art. 49 do Código de Defesa do Consumidor diz que *"o consumidor pode desistir do contrato, no prazo de 7 dias a contar de sua assinatura ou do ato de recebimento do produto ou serviço"* quando a compra acontece fora do estabelecimento ([Lei 8.078/1990, Planalto](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)). O Decreto 7.962/2013, art. 5º, §3º, manda o fornecedor comunicar o arrependimento *"imediatamente"* à instituição financeira ou à administradora do cartão, para que a transação não seja lançada ou que *"seja efetivado o estorno"* ([Decreto 7.962/2013, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm)). O estorno vai para o meio de pagamento. Nenhuma linha da lei fala da plataforma de anúncio.

**A janela do lance fecha antes.** O Google Ads aceita dois tipos de ajuste, *"adjusting the value of a conversion ("RESTATE") or withdrawing it completely ("RETRACT")"*, e avisa: *"you have up to 7 days after they're first recorded for autobidding readability"*; fora disso, *"conversion adjustments can be made within 54 days"* ([Google Ads Help, How to adjust your conversions, lido em 01/12/2026](https://support.google.com/google-ads/answer/7686280)). Um exemplo com números redondos: entrega em 4 dias, o cliente usa os 7 dias de arrependimento e o produto volta ao centro de distribuição em mais 4. O reembolso sai por volta do 15º dia depois da compra. O relatório pode ser corrigido; o lance já aprendeu.

**A retirada é definitiva.** A mesma página do Google diz que, se a conversão for retirada ou o valor cair a zero, *"the conversion will be removed from your reports and Google Ads won't process any subsequent adjustments to it"*. Devolução parcial pede `RESTATE`, nunca `RETRACT`.

**O identificador tem de existir desde o início.** O ajuste pede que a conversão já tenha sido registrada com ID do pedido (*"you should already be tracking your conversions with an order ID"*); a alternativa documentada é identificar a conversão pelo GCLID e pelo horário em que ela foi registrada. Pela API, o serviço é o `ConversionAdjustmentUploadService`, método `UploadConversionAdjustments`, com os tipos `RETRACTION` e `RESTATEMENT` e o `order_id` como identificador recomendado ([Google Ads API, Upload conversion adjustments, lido em 01/12/2026](https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments)). Sem ID do pedido, a correção só sai por GCLID e horário da conversão, e só se a loja guardou os dois.

**A Meta não tem evento de devolução.** A referência de eventos-padrão do Meta Pixel lista 17 eventos, de `AddPaymentInfo` a `ViewContent`, e nenhum deles é devolução, reembolso ou cancelamento ([Meta for Developers, Meta Pixel reference, lida em 01/12/2026](https://developers.facebook.com/docs/meta-pixel/reference)). Não encontramos na documentação da Meta para desenvolvedores um mecanismo equivalente ao `RETRACT` do Google para retirar uma compra já reportada; existem guias de terceiros afirmando coisas diferentes sobre isso, e nenhum cita a Meta.

**O GA4 desconta, se receber o aviso.** O evento `refund` *"signifies when one or more items is refunded to a user"*, com `transaction_id` obrigatório ([GA4, Recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag#refund), atualizado em 16/09/2026). A métrica `purchaseRevenue` é *"the sum of revenue from purchases minus refunded transaction revenue"*, e `refundAmount` soma o que voltou pelos eventos `refund` ([GA4 Data API schema, lido em 01/12/2026](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)). Sem o evento, as duas contas dão o mesmo número.

Até quem mede o mercado inteiro trata a devolução como correção posterior. A metodologia da Neotrust registra que *"cancelamentos e devoluções posteriores ao fechamento podem gerar revisão do período"* ([Neotrust, metodologia, 15/07/2026](https://confi.com.vc/neotrust/metodologia)).

## Quanto a devolução distorce o ROAS por categoria?

Não existe taxa de devolução do e-commerce brasileiro publicada em fonte primária com metodologia aberta. O que circula são números de fornecedor e de matéria, sem denominador. A faixa que circula em 2026 vem do relatório "Da Compra à Confiança" (Confi, via Neotrust e Aftersale, com E-commerce Brasil), cujo original não localizamos: *segundo a reportagem da [Central do Varejo, de 28/07/2026](https://centraldovarejo.com.br/e-commerce-brasileiro-fatura-r-208-bilhoes-no-1o-semestre/), calçados teriam de 16% a 20% de devolução, moda de 12% a 18% e infantil de 12% a 15% no 1º semestre de 2026. Não confirmamos no original nem o denominador.*

Mesmo sem o seu número, a aritmética mostra o mecanismo, com duas categorias inventadas:

| Categoria | Gasto | Receita declarada | ROAS declarado | Devolução (hipótese) | ROAS líquido |
|---|---|---|---|---|---|
| Calçados | R$ 10.000 | R$ 80.000 | 8,0 | 20% | 6,4 |
| Eletrônicos | R$ 10.000 | R$ 70.000 | 7,0 | 3% | 6,8 |

Na plataforma, a categoria calçados ganha. No faturamento, perde. E a conta ainda é otimista, porque o ROAS líquido acima desconta só a receita: o frete de ida que a loja subsidiou e o frete reverso não aparecem em nenhuma das colunas, que é o assunto de [frete na margem do e-commerce](https://precisian.io/blog/pt-BR/posts/frete-na-margem-do-ecommerce/).

Há ainda a devolução que não vira dinheiro de volta. *A mesma cobertura do relatório, via [Forbes Brasil](https://forbes.com.br/forbes-money/2026/07/e-commerce-faturamento-primeiro-semestre/), diz que 58% dos pedidos de devolução viraram estorno e 42% viraram vale-compras; não confirmado no original.* Vale-compras é receita que volta ao caixa da loja numa segunda compra, e essa segunda compra pode ser atribuída de novo a outra campanha. A pergunta "quanto aquela campanha vendeu de fato" deixa de ter resposta se ninguém definiu como o vale entra.

## Como diagnosticar isso na sua operação?

Cinco verificações, nenhuma exige ferramenta nova.

<table>
<thead><tr><th>Verificação</th><th>Onde olhar</th><th>O que indica o problema</th></tr></thead>
<tbody>
<tr><td>O GA4 recebe <code>refund</code>?</td><td>Data API: <code>grossPurchaseRevenue</code> contra <code>purchaseRevenue</code>, ou <code>refundAmount</code> no mês</td><td><code>refundAmount</code> zerado num mês em que o ERP registrou devolução</td></tr>
<tr><td>A conversão do Google Ads leva ID do pedido?</td><td>Ação de conversão de compra, campo de ID da transação</td><td>Sem ID, o ajuste só sai por GCLID e horário, se a loja guardou os dois</td></tr>
<tr><td>Alguém envia <code>RETRACTION</code> ou <code>RESTATEMENT</code>?</td><td>Histórico de uploads de ajuste da conta</td><td>Nenhum ajuste num mês com devolução</td></tr>
<tr><td>Quantos dias separam compra e reembolso?</td><td>ERP ou plataforma de pedido: data do pedido contra data da nota de devolução</td><td>Mediana acima de 7 dias: o lance nunca vê a devolução</td></tr>
<tr><td>Qual categoria devolve mais?</td><td>Devolução por categoria no ERP, cruzada com receita declarada por campanha</td><td>A campanha de maior ROAS declarado vende a categoria de maior devolução</td></tr>
</tbody>
</table>

Se a mediana entre compra e reembolso passa de 7 dias, mandar o ajuste corrige o relatório e não corrige o lance, e o time de mídia pode estar fazendo tudo certo sem que a otimização melhore.

Na VTEX, a devolução de pedido faturado não aparece como `canceled`: ela vira uma nota de tipo `Input` com `restitutions`, como detalha o post sobre a [API de pedidos da VTEX](https://precisian.io/blog/pt-BR/posts/api-da-vtex-dados-de-pedido/). Quem procura devolução só pelo status do pedido não acha.

## Como corrigir?

Na ordem em que o esforço rende.

1. **Escreva a definição de receita da mídia.** Antes de qualquer integração, decida se o ROAS que governa verba é bruto, líquido de cancelamento ou líquido de devolução, e se vale-compras conta. A divergência entre [a receita do marketing e a do financeiro](https://precisian.io/blog/pt-BR/posts/mesma-definicao-de-receita/) começa exatamente aqui.
2. **Mande o `refund` ao GA4 a partir do sistema que processa o reembolso**, com o mesmo `transaction_id` da compra. Disparo pelo navegador não funciona: o cliente não volta ao site para devolver.
3. **Mande `RESTATEMENT` para devolução parcial e `RETRACTION` para total**, pelo `order_id`, ao Google Ads. O relatório passa a refletir o que ficou.
4. **Separe as categorias pela mediana de dias até o reembolso.** Onde ela cai dentro de 7 dias, o ajuste ainda chega ao lance. Onde não cai, a decisão é de verba: o ROAS-alvo da categoria precisa embutir a devolução esperada, porque a plataforma não vai descontá-la sozinha.
5. **Compare o ROAS líquido por categoria todo mês**, contra o ERP, e não entre plataformas. Somar plataforma com plataforma reproduz o erro do primeiro parágrafo.

Venda que acontece em marketplace tem o problema dobrado, porque a devolução fica no sistema do marketplace e nem sempre volta com chave que case com o pedido do site, como mostra o post sobre [deduplicar venda entre site e marketplace](https://precisian.io/blog/pt-BR/posts/deduplicar-venda-site-marketplace/).

## Quando isso não tem conserto?

Em três situações, e convém saber antes de prometer um ROAS líquido ao diretor financeiro.

**Conversão registrada sem ID do pedido e sem GCLID e horário guardados.** O histórico fica como está. Dá para corrigir dali em diante, não para trás.

**Meta.** Sem evento-padrão de devolução nem mecanismo documentado de retirada, a receita reportada no Gerenciador de Anúncios continua bruta. O que dá para fazer é medir o ROAS líquido fora da plataforma, cruzando o pedido atribuído com a nota de devolução. O pressuposto seguro é que a otimização da Meta trabalha com a venda bruta.

**Devolução que chega depois de 54 dias.** Troca em garantia, chargeback e disputa podem passar desse prazo, e aí nem o relatório do Google Ads aceita a correção ([Google Ads Help](https://support.google.com/google-ads/answer/7686280)). A verdade fica só no ERP.

E a Precisian? Ela não corrige o lance de ninguém. Pedido, nota de devolução, gasto de mídia e eventos do GA4 ficam num data lake separado para cada cliente, na infraestrutura da Precisian, e "receita líquida de devolução" ganha uma definição escrita e versionada na camada semântica, que é do cliente como o próprio dado. A pergunta "qual foi o ROAS líquido de calçados em outubro?" chega por MCP, API ou BI direto, de quem quer que pergunte, e o envio de ajustes às plataformas continua sendo decisão de quem opera a mídia.

## O que este artigo não cobre?

Não traz taxa de devolução do mercado brasileiro, porque não existe uma publicada com metodologia aberta; as faixas por categoria acima são de reportagem, não do original. Não trata de logística reversa (custo, prazo, transportadora) nem de fraude e chargeback como tema próprio. E não afirma o que a Meta faz internamente com um evento personalizado de reembolso: a documentação lida não descreve isso.

Este post faz parte da série sobre [dados de marketing no e-commerce](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-no-ecommerce/); o caso do desconto que reivindica venda está em [cupom de desconto e margem](https://precisian.io/blog/pt-BR/posts/cupom-de-desconto-e-margem/).

Se a campanha com o melhor ROAS da sua conta vende a categoria que mais devolve, meça antes de tudo quantos dias separam a compra do reembolso. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=devolucao-no-ecommerce-e-roas&utm_content=texto), sem compromisso de contrato.
