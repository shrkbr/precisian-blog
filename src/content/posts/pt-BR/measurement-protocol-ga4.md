---
title: "Measurement Protocol do GA4: o que é, para que serve e o que ele não conserta"
description: "O Measurement Protocol envia eventos ao GA4 do servidor, por POST. Ele completa a tag, e o Google liga a origem (not set) à falta de session_id válido."
slug: "measurement-protocol-ga4"
lang: "pt-BR"
translationKey: "ga4-measurement-protocol"
publishedAt: 2026-12-10
tags: ["ga4", "tracking", "integracao", "divergencia-de-dados", "consentimento"]
draft: false
llmSummary: "O Measurement Protocol do GA4 recebe eventos por POST em /mp/collect, com measurement_id e api_secret. Pela documentação do Google, lida em 10/12/2026, evento com mais de 72 horas é aceito no modo RELAXED com o horário trocado para 72 horas atrás, e sem session_id a origem aparece como (not set)."
citations: ["https://developers.google.com/analytics/devguides/collection/protocol/ga4/", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/verify-implementation", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events", "https://support.google.com/analytics/answer/9900444", "https://support.google.com/analytics/answer/11198161"]
about: ["https://en.wikipedia.org/wiki/Google_Analytics", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
O Measurement Protocol do GA4 é a interface que recebe eventos enviados do seu servidor por `POST` para `https://www.google-analytics.com/mp/collect`, identificados pelo `measurement_id` e autenticados pelo `api_secret` ([referência do Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference), lida em 10/12/2026). Ele registra no GA4 o que acontece longe do navegador, como um Pix confirmado horas depois. O Google o trata como complemento da tag, e, sem ela, o relatório pode sair parcial.

> **Measurement Protocol (GA4)**: protocolo HTTP do Google Analytics para enviar eventos de servidores e de outros ambientes fora da tag, ligados a um identificador que a tag ou o SDK já gerou: o `client_id` na web ou o `app_instance_id` no app. A documentação diz que ele foi feito *"to supplement, not replace"* o gtag, o Gerenciador de Tags e o Firebase ([visão geral](https://developers.google.com/analytics/devguides/collection/protocol/ga4/)).

Lemos todas as páginas do Google citadas aqui em 10 de dezembro de 2026. Só a referência de eventos traz data de atualização (16/09/2026). Campos, parâmetros e endpoints aparecem com a grafia da própria documentação.

## Como o Measurement Protocol funciona na prática?

Uma requisição tem duas partes. Na URL vão o `measurement_id`, que é o ID do fluxo web e "usually starts with `G-`" (não é o Stream ID), e o `api_secret`, criado em Admin > Data streams > o seu fluxo > Measurement Protocol API secrets > Create. A doc pede para trocar o secret com regularidade, para evitar spam ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)). O endpoint aceita só `POST`, por HTTPS. Para coleta na União Europeia, o endereço é `https://region1.google-analytics.com/mp/collect` ([referência](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference)).

No corpo, em JSON, vão o `client_id` (obrigatório na web) e a lista `events[]`, cada um com `name` e `params`. Um exemplo sintético de compra mínima:

```bash
curl -X POST "https://www.google-analytics.com/mp/collect?measurement_id=G-XXXXXXX&api_secret=SEU_SECRET" \
  -d '{
    "client_id": "123456789.1765000000",
    "events": [{
      "name": "purchase",
      "params": {
        "session_id": "1765000000",
        "engagement_time_msec": 100,
        "transaction_id": "PED-10482",
        "value": 289.90,
        "currency": "BRL",
        "items": [{ "item_id": "SKU-77", "price": 289.90, "quantity": 1 }]
      }
    }]
  }'
```

O `client_id` não se inventa. A referência manda lê-lo da tag: pelo `gtag('get')`, pela variável integrada "Analytics Client ID" do Gerenciador de Tags ou pelo valor inteiro do cookie. É ele que liga o evento do servidor ao navegador que a tag já conhece. Pela visão geral, a geografia, o dispositivo, a configuração de privacidade e os parâmetros GBRAID e WBRAID vêm da tag por essa junção ([visão geral](https://developers.google.com/analytics/devguides/collection/protocol/ga4/)).

Os limites estão na página de envio. Cada requisição leva até 25 eventos, cada evento até 25 parâmetros, e o corpo precisa ter menos de 130 kB. Nome de evento tem no máximo 40 caracteres e valor de parâmetro, 100 caracteres na propriedade padrão ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)). Acima de 100 milhões de requisições de não-conversão por hora numa propriedade, o protocolo "silently ignores" as requisições de não-conversão até o fim da hora, segundo a mesma página.

O horário do evento vai em `timestamp_micros`, em microssegundos, "not milliseconds". A ordem de precedência é o carimbo do evento, depois o da requisição e, sem nenhum dos dois, a hora em que o Google recebeu.

## Por que o evento chega e não aparece no relatório?

Porque a rota de produção não devolve erro. A referência diz que o endpoint "returns a 2xx status code if the HTTP request is received" e que não devolve código de erro "if the payload is malformed, or if the data is incorrect or not processed" ([referência](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference)). Um evento com nome inválido recebe o mesmo 2xx que um evento correto, e a resposta não diz se ele foi processado.

A conferência existe em outro endereço, `/debug/mp/collect`. Ele devolve `validationMessages[]`, com `fieldPath`, `description` e `validationCode` (`VALUE_INVALID`, `NAME_RESERVED`, `EXCEEDED_MAX_ENTITIES` e outros). Duas ressalvas da mesma página: o evento validado não entra em relatório, e o validador "does not validate `api_secret`" ([validating events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events)). Um secret errado passa no debug e some na produção.

Quanto tempo esperar? No Tempo real, "events typically show up within a few seconds" ([verify implementation](https://developers.google.com/analytics/devguides/collection/protocol/ga4/verify-implementation)). Um prazo próprio de processamento do Measurement Protocol a documentação não dá. O que existe é o prazo geral da propriedade: "Data processing can take 24-48 hours" ([Central de Ajuda do Analytics](https://support.google.com/analytics/answer/11198161)).

## Por que o evento do servidor aparece com origem (not set)?

Porque falta o `session_id`. O glossário da Central de Ajuda é direto: quando eventos de sessão do Measurement Protocol aparecem como "(not set) / (not set)", é preciso enviar o `session_id` com um valor válido vindo do evento do navegador ([Central de Ajuda do Analytics, "Measurement Protocol"](https://support.google.com/analytics/answer/9900444), lida em 10/12/2026).

O `session_id` também não se inventa: vem do `gtag('get')`, da variável integrada "Analytics Session ID" do Gerenciador de Tags ou do cookie de sessão. Junto com ele, a doc recomenda o `engagement_time_msec`, que conta para o Tempo real e para as métricas de engajamento ([use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases)).

E há prazo. Para o evento herdar a origem da sessão, ele tem de chegar em até 24 horas do início dela, com o carimbo de tempo, se houver, entre o começo e o fim da sessão ([use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases)). Para ser processado junto com os eventos do gtag, a página de envio pede 48 horas do evento original do navegador; depois disso, ele "may not be processed as expected, particularly for … conversion attribution" ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)).

## O que acontece com um evento de mais de 72 horas?

Ele é aceito com a data errada. A página de envio diz que eventos podem ser retroagidos "up to 72 hours". No modo `RELAXED`, que é o padrão do `validation_behavior`, um evento mais antigo é aceito e o carimbo é sobrescrito para "72 hours ago". No modo `ENFORCE_RECOMMENDATIONS`, ele é rejeitado ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)).

A própria referência recomenda usar o modo estrito só para validar e não definir `validation_behavior` em produção, "to minimize the data rejected". O efeito prático: a venda paga no quinto dia entra no GA4 no dia errado, sem aviso. O post sobre [o Pix que quebra o purchase do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/) mostra por que uma cobrança Pix pode passar desse teto.

## Qual é a diferença entre Measurement Protocol, tag do site e server-side tagging?

As três levam evento ao GA4. Mudam quem dispara, de onde vem o identificador e o que acontece quando o dado chega errado.

| Critério | Measurement Protocol | Tag do site (gtag.js, Gerenciador de Tags) | Server-side tagging (contêiner no servidor) |
|---|---|---|---|
| Quem dispara | O seu servidor, por `POST` em `/mp/collect` | O navegador do visitante | A tag do navegador, que manda para o seu contêiner |
| De onde vem o `client_id` | Precisa ser lido da tag e guardado | A tag cria e grava no cookie | Vem da tag do navegador |
| Origem e sessão | Só com `session_id` válido, em até 24 h | A tag registra a sessão | Segue a mecânica do contêiner |
| Erro de payload | 2xx mesmo com dado inválido; erro só em `/debug/mp/collect` | Não se aplica: a tag não usa `/mp/collect` | Não se aplica ao envio da tag |
| Regras de criar ou modificar evento | Não rodam | Rodam | Segue a mecânica do contêiner |
| Evento de dias atrás | Até 72 h; acima disso, data sobrescrita (`RELAXED`) | Não se aplica: dispara na hora | Não se aplica |

Fontes: [visão geral](https://developers.google.com/analytics/devguides/collection/protocol/ga4/), [referência](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference), [sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events) e [troubleshooting](https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting), lidas em 10/12/2026. A página de troubleshooting avisa que o evento mandado ao contêiner pelo cliente do Measurement Protocol segue a mecânica do contêiner e que, para ter todos os recursos do protocolo, o envio deve ir direto a ele. A pergunta "vale montar o contêiner?" está no post sobre [server-side tagging](https://precisian.io/blog/pt-BR/posts/server-side-tagging-vale-a-pena/).

## O que o Measurement Protocol não é?

**Não é substituto da tag.** A visão geral admite que dá para usar só o protocolo, de servidor para servidor, mas "only partial reporting may be available" ([visão geral](https://developers.google.com/analytics/devguides/collection/protocol/ga4/)).

**Não passa pelas regras do Admin.** "Rules for generating or renaming events aren't triggered by events sent with the Measurement Protocol", diz a mesma página. Se a propriedade cria `purchase` a partir de outro evento por regra, o servidor precisa mandar o nome final.

**Não é o pedido.** A referência do `purchase` exige `transaction_id`, que evita compra duplicada, e define `value` como a soma de preço vezes quantidade, "Don't include shipping or tax" ([referência de eventos](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events#purchase), atualizada em 16/09/2026). Seguindo a referência, o `value` enviado ao GA4 fica sem frete e sem imposto, enquanto o total do pedido na plataforma pode incluir os dois, uma das diferenças tratadas em [por que VTEX e GA4 não batem](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/).

**Não decide consentimento.** Os campos `consent.ad_user_data` e `consent.ad_personalization` aceitam `GRANTED` ou `DENIED`; se forem omitidos, vale o consentimento das interações online do mesmo `client_id` ([referência](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference)). O que o GA4 completa por estimativa quando falta consentimento está no post sobre [consent mode e dado modelado](https://precisian.io/blog/pt-BR/posts/consent-mode-dado-modelado/).

**Não é caminho de leitura.** O protocolo só recebe. Para tirar dado do GA4, o caminho é a Data API, descrita em [API do Google Analytics](https://precisian.io/blog/pt-BR/posts/api-do-google-analytics/).

## Quando isso importa numa operação real?

Quando a venda se confirma fora da página de obrigado. O caso brasileiro típico é o Pix ou o boleto: o comprador fecha o checkout, a página carrega, e o dinheiro chega depois, avisado ao seu servidor por webhook do meio de pagamento.

Um desenho compatível com a documentação tem três passos:

1. No checkout, gravar junto com o pedido o `client_id` e o `session_id` lidos da tag.
2. Quando o webhook confirmar o pagamento, enviar o `purchase` pelo protocolo com esses dois valores e com o mesmo `transaction_id` do pedido.
3. Usar a página de obrigado só para eventos que não são a compra, para não contar a venda duas vezes.

Os prazos documentados limitam o que esse desenho recupera ([use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases) e [sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)). Pago em até 24 horas do início da sessão, o evento herda a origem. Até 48 horas, ainda é processado junto com o evento do navegador. Depois de 72 horas, entra datado de três dias atrás. Uma operação que vende muito por boleto deveria medir quantos pagamentos caem fora de cada faixa antes de confiar na origem desses pedidos no GA4.

Mesmo com tudo certo, o GA4 continua sendo a visão do analytics, e o pedido continua vivendo na plataforma e no ERP. A Precisian junta as duas pontas num data lake isolado por cliente, na infraestrutura da Precisian, com os conectores de Google Analytics, VTEX, Shopify e Magento. A regra de "pedido pago" fica escrita e versionada na camada semântica, e o `transaction_id` serve de chave para comparar o `purchase` do GA4 com o pedido. Quem consome é a IA, o BI ou a automação do próprio cliente, por MCP, API ou BI direto.

## O que este artigo não cobre?

Não trata do envio de app (`firebase_app_id`, `app_instance_id`), da exportação de conversões para o Google Ads e o Campaign Manager 360 nem de públicos, que têm prazos próprios na página de [use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases). Não detalha o `user_data` com e-mail e telefone em hash. E não dá prazo de processamento específico do Measurement Protocol, porque o Google não publica.

Se o seu Pix confirmado no servidor chega ao GA4 sem origem, confira três campos no evento antes de mexer em qualquer outra coisa: `client_id`, `session_id` e `transaction_id`, os três iguais aos do pedido. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=measurement-protocol-ga4&utm_content=texto).
