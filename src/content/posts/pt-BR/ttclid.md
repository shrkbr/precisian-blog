---
title: "ttclid: o que é esse parâmetro do TikTok na URL da sua loja"
description: "O ttclid é o ID do clique no anúncio do TikTok. Chega na URL, vira um cookie do seu domínio e só volta ao TikTok pela Events API, em user.ttclid."
slug: "ttclid"
lang: "pt-BR"
translationKey: "what-is-ttclid"
publishedAt: 2026-11-29
tags: ["tracking", "atribuicao", "integracao", "privacidade"]
draft: false
llmSummary: "ttclid é o TikTok Click ID, parâmetro que o TikTok anexa à URL de destino a cada clique em anúncio. O Pixel o grava num cookie ttclid do seu domínio, e a Events API 2.0 o recebe no campo user.ttclid, só para eventos web, com até 1.000 caracteres (documentação do TikTok, lida em 29/11/2026)."
citations: ["https://ads.tiktok.com/help/article/tiktok-click-id?lang=pt-BR", "https://business-api.tiktok.com/portal/docs?id=1771100879787009", "https://business-api.tiktok.com/portal/docs?id=1771101151059969", "https://business-api.tiktok.com/portal/docs?id=1771101303285761", "https://business-api.tiktok.com/portal/docs?id=1739584860883969", "https://ads.tiktok.com/help/article/using-cookies-with-tiktok-pixel?lang=pt-BR", "https://ads.tiktok.com/help/article/about-attribution-windows-at-the-ad-group-level?lang=en", "https://ads.tiktok.com/help/article/how-to-set-up-matching-events-with-events-api?lang=en", "https://ads.tiktok.com/help/article/tiktok-elevar-eapi-implementation-guide?lang=en", "https://support.google.com/google-ads/answer/3095550", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc", "https://firefox.settings.services.mozilla.com/v1/buckets/main/collections/query-stripping/records"]
about: ["https://en.wikipedia.org/wiki/TikTok", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: newsletter
---
O `ttclid` (TikTok Click ID) é o parâmetro que o TikTok anexa à URL da página de destino quando alguém clica num anúncio, no formato `https://www.example.com/landing?ttclid=E.C.P.v3fQ2R...` ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771100879787009), consultada em 29/11/2026). O Pixel do TikTok o grava num cookie chamado `ttclid` no seu domínio. A Events API 2.0 o recebe de volta no campo `user.ttclid`. Se a venda fecha longe dessa página, alguém precisa guardar o valor com o pedido.

> **ttclid** (ID de clique do TikTok): "um parâmetro de rastreamento anexado ao URL de uma página de destino quando você clica em um anúncio no TikTok", que ajuda o TikTok "a melhorar a atribuição e a performance do anúncio ao associar sua ID de clique a uma campanha" ([Central de Ajuda do TikTok](https://ads.tiktok.com/help/article/tiktok-click-id?lang=pt-BR), atualizada em setembro de 2025 e consultada em 29/11/2026).

Escrevi este verbete com a documentação do TikTok aberta ao lado, toda lida em 29 de novembro de 2026. Duas coisas dela mudam a forma de guardar o `ttclid`: o identificador pode ter até 1.000 caracteres, e o campo `ttclid` da Events API vale só para eventos de site. Venda registrada como evento de loja física ou de CRM não leva o clique.

## De onde vem o ttclid?

Do clique. O TikTok cria um `ttclid` único quando a pessoa toca no anúncio e o acrescenta ao fim da URL de destino. A Central de Ajuda diz que esse "anexo automático" não afeta os outros parâmetros de rastreamento que você configurou, então as UTMs continuam chegando junto (o post sobre [o que é UTM](https://precisian.io/blog/pt-BR/posts/o-que-e-utm/) trata da convenção de nomes).

Três detalhes da documentação mudam a captura:

- **A página abre dentro do TikTok.** O guia da Events API 1.0 avisa que a URL de clique "é carregada na webview do TikTok" e que você precisa capturar o `ttclid` dela por programação ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1739584860883969)). A primeira sessão acontece no navegador interno do aplicativo, não no navegador padrão do celular.
- **Existe uma macro para quem monta a URL à mão.** O guia de integração com a Elevar, publicado na Central de Ajuda do TikTok, manda acrescentar `&ttclid=__CLICKID__` e deixar a macro "exatamente como mostrada" ([Central de Ajuda do TikTok](https://ads.tiktok.com/help/article/tiktok-elevar-eapi-implementation-guide?lang=en)).
- **O tamanho é grande.** "O `ttclid` pode ter até 1.000 caracteres", então o servidor não pode truncá-lo ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771100879787009)). Um campo de 255 caracteres, comum em CRM, corta o valor ou recusa o registro, conforme o sistema; nos dois casos o clique se perde.

O TikTok não documenta o que significa o prefixo `E.C.P.` que aparece em todos os exemplos oficiais, nem a estrutura interna do identificador. Trate o valor como opaco: guarde inteiro, sem mudar nada.

## Onde o ttclid fica guardado?

Em até três lugares, conforme a página "Send TikTok Click ID" da Events API 2.0:

1. **Na própria URL.** Se o site mantém o `ttclid` na URL de página em página e manda a URL completa no campo `page.url`, "o backend da API extrai o Click ID" sozinho.
2. **No cookie `ttclid`, gravado pelo Pixel.** Com o Pixel instalado, ele lê o parâmetro da página de destino e grava o valor "como cookie primário no domínio do seu site". O nome do cookie também é `ttclid`.
3. **Onde você mandar.** Sem o Pixel, o TikTok recomenda ler o parâmetro e guardar em cookie ou `localStorage`, com tempo de vida de "28 dias ou mais", e trocar pelo valor mais novo sempre que chegar outro `ttclid`.

A mesma página diz que "é altamente recomendado implementar pelo menos uma das três opções" ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771100879787009), consultada em 29/11/2026).

A tabela de cookies da Central de Ajuda lista o `ttclid` como cookie primário do seu domínio, com duração de "13 meses a partir da última data em que foi usado", ao lado do `_ttp`, o identificador de navegador que o Pixel grava em toda visita ([Central de Ajuda do TikTok](https://ads.tiktok.com/help/article/using-cookies-with-tiktok-pixel?lang=pt-BR), atualizada em julho de 2025). O prazo do cookie não é o prazo do clique, que segue a janela de atribuição.

## Quanto tempo o ttclid vale?

O tempo da janela de atribuição por clique da conta. A referência de parâmetros da Events API 2.0 diz que "o período de validade do `ttclid` é o mesmo da configuração de janela de CTA" no Gerenciador de Atribuição ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771101151059969), consultada em 29/11/2026). CTA, aqui, é atribuição por clique (*click-through attribution*).

As janelas por clique que o TikTok oferece no nível do grupo de anúncios são de 1, 7, 14 ou 28 dias ([Central de Ajuda do TikTok](https://ads.tiktok.com/help/article/about-attribution-windows-at-the-ad-group-level?lang=en), atualizada em novembro de 2026). Por isso a recomendação de guardar o valor por 28 dias ou mais: o TikTok cuida da expiração.

*A documentação do destino TikTok Conversions da Segment diz que "o `ttclid` vale por 7 dias" ([Twilio Segment](https://www.twilio.com/docs/segment/connections/destinations/catalog/tiktok-conversions), consultada em 29/11/2026). O TikTok não publica prazo fixo e liga a validade à janela configurada.*

## Qual a diferença entre ttclid, gclid e fbclid?

Os três são identificadores de clique, um por plataforma, e funcionam do mesmo jeito: chegam na URL, viram cookie no seu domínio e só voltam à plataforma se alguém os devolver.

| | `ttclid` | `gclid` | `fbclid` |
|---|---|---|---|
| Plataforma | TikTok | Google Ads | Meta (Facebook e Instagram) |
| Quem acrescenta | O TikTok, a cada clique | O auto-tagging do Google Ads | A Meta, a cada clique |
| Cookie no seu domínio | `ttclid` (Pixel do TikTok) | `_gcl_aw` (tag do Google) | `_fbc` (Pixel da Meta) |
| Campo de volta pela API | `user.ttclid` na Events API 2.0 | `gclid` na importação de conversão | `fbc` na Conversions API |
| Formato documentado | Opaco, até 1.000 caracteres | Opaco | `fb.1.<ms>.<fbclid>` |
| Restrição documentada | Só eventos web (`event_source` = `web`) | Sem restrição por tipo de evento: entra também na importação offline | A Meta recomenda enviar em todo evento |

Fontes, todas consultadas em 29/11/2026: [TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771101151059969), [Ajuda do Google Ads sobre auto-tagging](https://support.google.com/google-ads/answer/3095550) e [Meta for Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc). Os verbetes do [`gclid`](https://precisian.io/blog/pt-BR/posts/gclid/), do [`fbclid`](https://precisian.io/blog/pt-BR/posts/fbclid/) e do [`gbraid`](https://precisian.io/blog/pt-BR/posts/gbraid/) detalham cada coluna do lado do Google e da Meta.

## Onde o ttclid se perde antes da venda?

Em cinco lugares. Nenhum deles aparece como erro no Gerenciador de Anúncios.

**1. No redirecionamento.** O TikTok pede para "manter o parâmetro `ttclid` na URL conforme o site redireciona para outras páginas" ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1739584860883969)). Qualquer redirecionamento que descarte a *query string* (encurtador, regra de idioma mal configurada) apaga o valor antes de o Pixel rodar.

**2. Na troca de navegador.** A pessoa clica no anúncio, a loja abre na webview do TikTok, ela fecha o aplicativo e termina a compra no Safari ou no Chrome. O cookie `ttclid` ficou no navegador interno do aplicativo. Para esse caso, o TikTok descreve a "associação entre navegadores ou dispositivos": guardar o `ttclid` no seu banco até identificar a pessoa por conta, e-mail ou telefone, numa tabela `ttclid<>email` ou `ttclid<>external_id` ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771100879787009)).

**3. Quando o pagamento termina em outro domínio.** O cookie vive no seu domínio. Num checkout hospedado por terceiro, com Pix ou boleto pago depois, a página de confirmação que dispararia o evento pode nunca carregar. É o problema do [Pix que quebra o purchase do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/), visto pelo lado do TikTok.

**4. Quando a venda fecha no WhatsApp ou no CRM.** Na Events API 2.0, o campo `ttclid` vem marcado "somente para eventos web". Os eventos `offline` (loja física) e `crm` aceitam e-mail e telefone com hash SHA-256, e o `crm` exige o `lead_id` dos formulários do próprio TikTok ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771101151059969)). A venda que nasce num clique, passa pelo site e fecha por WhatsApp chega ao TikTok sem o clique se for enviada como evento offline.

**5. No próprio site.** O TikTok publica o código para remover o `ttclid` da URL com `history.replaceState` e diz que o trecho deve vir "antes da tag do pixel" ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771100879787009)). Um script de "URL limpa" instalado por outra equipe, rodando antes da captura, faz o mesmo estrago sem ninguém perceber.

Sobre navegadores: a lista de remoção de parâmetros que a Mozilla distribui ao Firefox inclui `gclid`, `gbraid`, `wbraid` e `fbclid`, mas não incluía `ttclid` quando a consultei ([Mozilla Remote Settings](https://firefox.settings.services.mozilla.com/v1/buckets/main/collections/query-stripping/records), 29/11/2026). Safari e Brave não confirmam nada sobre o `ttclid` em fonte primária que eu tenha achado.

## Como o ttclid volta ao TikTok pela Events API?

Pelo campo `user.ttclid`, num evento enviado ao endpoint `/event/track/` com `event_source` igual a `web` ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771101303285761), consultada em 29/11/2026). A rotina, na ordem que o TikTok descreve:

1. **Capture** o `ttclid` na página de destino, pela URL ou pelo cookie `ttclid` que o Pixel gravou.
2. **Guarde** o valor inteiro, com espaço para 1.000 caracteres, e troque pelo mais novo a cada clique novo.
3. **Envie** o `ttclid` em todos os eventos da sessão, junto com `ttp` (o valor do cookie `_ttp`), `ip` e `user_agent`, que o TikTok recomenda mandar juntos.
4. **Deduplique.** Se o mesmo evento sai pelo Pixel e pela Events API, o `event_id` é obrigatório: o TikTok usa `event_source_id`, `event_id` e `event` para descartar a duplicata ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1771101151059969)).

Quem ainda usa a versão 1.0 manda o mesmo valor em outro lugar: o campo `context.ad.callback` dos endpoints `/pixel/track/` e `/pixel/batch/` ([TikTok API for Business](https://business-api.tiktok.com/portal/docs?id=1739584860883969)).

A Central de Ajuda reforça a lista de chaves de correspondência que a Events API aceita: Click ID, e-mail e telefone com hash, `external_id` com hash, IP, *user agent* e o cookie primário `ttp` ([Central de Ajuda do TikTok](https://ads.tiktok.com/help/article/how-to-set-up-matching-events-with-events-api?lang=en), atualizada em fevereiro de 2025).

## O que o ttclid não é?

Não é identificador de pessoa. Identifica um clique, e a mesma pessoa gera um `ttclid` novo a cada clique.

Não é UTM. Não carrega nome de campanha legível; o TikTok resolve o clique do lado dele.

Não é o `_ttp`. O `_ttp` identifica o navegador em qualquer visita, com ou sem anúncio.

Não é atribuição. É a chave que deixa o TikTok atribuir no modelo dele. Google e Meta podem estar contando o mesmo pedido ao mesmo tempo, o que explica por que [a soma do ROAS passa do faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

## Quando isso passa a importar na operação?

Quando o TikTok vira mídia de verdade e parte relevante da venda fecha fora da página de confirmação: Pix pago depois, boleto, pedido no WhatsApp, venda assistida por vendedor. Nesses casos o Pixel vê o clique e não vê a venda, e o relatório do TikTok subestima a campanha que trouxe o cliente.

A correção é de modelagem de dado. O `ttclid` precisa ser uma coluna do registro do pedido, com o valor inteiro, capturado na página de destino e carregado até o ERP ou o CRM. A Precisian coleta TikTok de forma automatizada para o data lake de cada cliente, isolado por cliente na nossa infraestrutura, e a regra de qual clique fica com a venda quando chegam `ttclid`, `gclid` e `fbc` no mesmo pedido vira definição versionada na camada semântica, em vez de lógica escondida numa automação.

## O que este artigo não cobre?

Não explica o significado do prefixo `E.C.P.` nem a estrutura do `ttclid`, porque o TikTok não documenta.

Não confirma se Safari ou Brave removem o `ttclid` da URL. O teste leva dois minutos: clique no seu próprio anúncio, abra a página no navegador e veja se o parâmetro chegou.

Não trata de eventos de aplicativo, que na Events API 2.0 dependem de lista de permissões, nem da configuração de janelas no Gerenciador de Anúncios.

O que o TikTok devolve de custo e de conversão do lado da mídia está em [API do TikTok Ads](https://precisian.io/blog/pt-BR/posts/api-do-tiktok-ads/).

Se a sua loja compra TikTok e uma parte das vendas fecha por Pix, boleto ou WhatsApp, o primeiro passo é conferir se o `ttclid` chega inteiro até o registro do pedido ou morre no cookie da webview. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=ttclid&utm_content=texto).
