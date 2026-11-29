---
title: "gbraid: o que é esse parâmetro do Google Ads (e a diferença para o wbraid)"
description: "O gbraid é o ID agregado do Google Ads para cliques em iOS. Mede campanha, não pessoa: sem gclid na importação, o Google ignora e-mail e telefone."
slug: "gbraid"
lang: "pt-BR"
translationKey: "what-is-gbraid"
publishedAt: 2026-11-29
tags: ["tracking", "atribuicao", "integracao", "privacidade"]
draft: false
llmSummary: "O gbraid é um parâmetro de URL do Google Ads, criado em maio de 2021 para medir cliques em iOS 14.5+ sem o gclid. Mede conversões de forma não exclusiva, como um ID de campanha, sem ligar a usuário. O wbraid cobre o caminho de app para web (Ajuda do Google Ads, lida em 29/11/2026)."
citations: ["https://support.google.com/google-ads/answer/16297842", "https://support.google.com/google-ads/answer/3095550", "https://support.google.com/google-ads/answer/10417364", "https://support.google.com/analytics/answer/11367152", "https://support.google.com/analytics/answer/16479993", "https://developers.google.com/google-ads/api/docs/conversions/upload-clicks", "https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionUploadErrorEnum.ConversionUploadError", "https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest", "https://developers.google.com/app-conversion-tracking/api/privacy-compliant-guide", "https://developers.google.com/tag-platform/security/guides/consent", "https://support.google.com/tagmanager/answer/7549390", "https://developer.apple.com/app-store/user-privacy-and-data-use/"]
about: ["https://en.wikipedia.org/wiki/Google_Ads", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: newsletter
---
O `gbraid` é um parâmetro de URL que o Google Ads acrescenta a cliques em iOS 14.5 ou posterior, no formato `&gbraid=xyz`, para medir o resultado do anúncio sem o `gclid` ([Ajuda do Google Ads](https://support.google.com/google-ads/answer/10417364), consultada em 29/11/2026). Ele mede a campanha, não a pessoa: o Google diz que o valor não se liga a usuário nem a evento. O `wbraid` é o irmão que cobre o clique feito dentro de um app iOS e que termina no site.

> **gbraid**: "um identificador que preserva a privacidade usado para medir a performance do anúncio". O Google acrescenta que o GBRAID "mede as conversões de forma não exclusiva (como o ID da campanha), sem vinculá-las individualmente a usuários ou eventos", e que ele "diferencia maiúsculas de minúsculas" ([Ajuda do Google Ads: parâmetro de URL GBRAID](https://support.google.com/google-ads/answer/16297842), consultada em 29/11/2026).

Escrevi este verbete com a documentação do Google aberta ao lado, toda lida em 29 de novembro de 2026. O que mais confunde quem encontra o `gbraid` na URL da loja é que as próprias páginas do Google descrevem o parâmetro de dois jeitos.

## Por que o gbraid apareceu?

Por causa da App Tracking Transparency (ATT), a [política de privacidade da Apple](https://developer.apple.com/app-store/user-privacy-and-data-use/) que exige permissão do usuário para rastreá-lo entre apps. Segundo o Google, desde 26 de abril de 2021, quando a ATT entrou em vigor, o `gclid` deixou de ser enviado no tráfego de iOS 14 que vem de anúncios em vários apps do Google. Nesse tráfego, "o `&gclid={GCLID}` não é anexado aos cliques no anúncio" ([Ajuda do Google Ads](https://support.google.com/google-ads/answer/10417364)).

A resposta do Google veio em duas etapas, descritas na mesma página:

- **Março de 2021: o `wbraid`.** O `&wbraid={WBRAID}` "ajuda a atribuir as conversões às suas campanhas publicitárias e trabalha com a estimativa de conversão" no iOS. Para sustentá-lo, a tag do Google, o Gerenciador de tags e o Analytics vinculado ao Google Ads "definem um novo cookie primário nos seus domínios por padrão" ([Ajuda do Google Ads](https://support.google.com/google-ads/answer/10417364)).
- **Maio de 2021: o `gbraid`.** É o parâmetro "que pode ajudar você a medir as conversões de app geradas por campanhas publicitárias no iOS", e "vai ser adicionado aos URLs de página de destino quando a codificação automática estiver ativada para todos os cliques do iOS 14.5 ou posterior".

A página diz que foi atualizada pela última vez em 29 de março de 2023 ([Ajuda do Google Ads](https://support.google.com/google-ads/answer/10417364)). Ela também diz que o `gbraid` se aplica, "no momento", só a campanhas de Pesquisa, Shopping, Display e Performance Max. Com mais de três anos e meio sem revisão, trate essa lista como possivelmente desatualizada.

## Qual a diferença entre gbraid e wbraid?

O sentido do clique. A documentação da Google Ads API define o `gbraid` como o parâmetro "presente quando um usuário clica em um anúncio na web e é direcionado ao seu app iOS", e o `wbraid` como o presente quando o usuário "clica em um anúncio num app iOS e é direcionado à sua página web" ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks), atualizada em 13/11/2026, tradução livre). A Ajuda do Google Analytics diz o mesmo: GBRAID para a medição "de Web para app", WBRAID para a "de app para Web" ([Ajuda do Analytics](https://support.google.com/analytics/answer/11367152)).

| | `gclid` | `gbraid` | `wbraid` |
|---|---|---|---|
| Caminho do clique | Qualquer (no iOS 14+, só com consentimento) | Web para app iOS | App iOS para web |
| Definição na Data Manager API | "ID de clique do Google associado a este evento" | Cliques "associados a eventos de app", de iOS 14 em diante | Cliques "associados a eventos de web", de iOS 14 em diante |
| Liga-se a um clique individual | Sim (às vezes, a uma impressão) | Não: "não exclusiva, como o ID da campanha" | O Google não diz |
| Aceita `user_identifiers` (e-mail, telefone) na importação | Sim | Só com `gclid` junto | Só com `gclid` junto |
| Aceita `cart_data` e variáveis personalizadas | Sim | Só com `gclid` junto | Só com `gclid` junto |
| Levado pelo `url_passthrough` | Sim | Não aparece na lista | Sim |
| Prioridade quando chegam juntos | 1º | 3º | 2º |

Fontes: [Ajuda do Google Ads sobre GBRAID](https://support.google.com/google-ads/answer/16297842), [Ajuda do Google Ads sobre auto-tagging](https://support.google.com/google-ads/answer/3095550) (o `gclid` às vezes nasce na impressão), [Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks) (prioridade, `user_identifiers`, `cart_data`, variáveis), [Data Manager API](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest) (definição de cada campo, tradução livre) e [Google Tag Platform](https://developers.google.com/tag-platform/security/guides/consent) (lista do `url_passthrough`, atualizada em 13/10/2026). A ressalva de consentimento do `gclid` no iOS vem da [Ajuda do Analytics](https://support.google.com/analytics/answer/11367152). Todas consultadas em 29/11/2026. O verbete sobre [o que é gclid](https://precisian.io/blog/pt-BR/posts/gclid/) trata do identificador de clique em detalhe.

## Por que o gbraid aparece na URL do meu site?

Porque o Google também o trata como parâmetro de página de destino, e aqui as páginas oficiais não falam a mesma língua. A definição da API diz "web para app". Já a página do iOS 14 diz que o `gbraid` vai para "os URLs de página de destino" em todos os cliques do iOS 14.5 ou posterior, e pede que alguns sites autorizem parâmetros arbitrários, "neste caso, `gbraid=`" ([Ajuda do Google Ads](https://support.google.com/google-ads/answer/10417364)).

A página do Analytics sobre identificadores agregados vai na mesma direção. Ela põe o GBRAID ao lado do `gad_source` e do `gad_campaignid` como parâmetros que ajudam quando o Analytics não consegue recuperar a campanha "usando o GCLID ou DCLID padrão", e pede: "não remova nem bloqueie identificadores agregados do URL da sua página de destino" ([Ajuda do Analytics](https://support.google.com/analytics/answer/16479993), tradução livre). O verbete sobre [o que é gad_source](https://precisian.io/blog/pt-BR/posts/gad-source/) cobre os outros dois.

E o `gbraid` não é só de iPhone. O guia de atribuição de app diz que, no Android, quando o usuário recusou a personalização de anúncios, "o Google pode usar o gbraid, um parâmetro agregado de URL de clique, em outros cenários em que o consentimento no nível do usuário não foi concedido" ([Google for Developers](https://developers.google.com/app-conversion-tracking/api/privacy-compliant-guide), tradução livre).

*A explicação do porquê o `gbraid` aparece em páginas web, se o Google o define como parâmetro de web para app, não está escrita em nenhuma das páginas lidas. O que dá para afirmar é o que cada página diz, e elas mandam preservar o parâmetro.*

## Por que o gbraid não casa com um usuário?

Porque o Google o desenhou assim. Ele descreve o GBRAID como medição "de forma não exclusiva (como o ID da campanha)" ([Ajuda do Google Ads](https://support.google.com/google-ads/answer/16297842)). O Google não descreve o cálculo por trás disso. Sobre o mesmo tráfego de iOS, a Ajuda do Analytics diz que os relatórios do GA4 usam conversões modeladas ([Ajuda do Analytics](https://support.google.com/analytics/answer/11367152)). O post sobre [consent mode e dado modelado](https://precisian.io/blog/pt-BR/posts/consent-mode-dado-modelado/) mostra como o Google preenche essa lacuna.

A consequência aparece na importação de conversão. Segundo a [Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks), quando o `gbraid` ou o `wbraid` vai sem `gclid`:

- O Google Ads ignora o campo `user_identifiers`. E-mail e telefone com hash não ajudam nesse caso.
- O Google Ads não aceita `cart_data` (os itens do carrinho) nem variáveis de conversão personalizadas.

A lista de erros da API (versão v26, atualizada em 16/11/2026) acrescenta mais uma regra: `ONE_PER_CLICK_CONVERSION_ACTION_NOT_PERMITTED_WITH_BRAID`, ou seja, ação de conversão com contagem "uma por clique" não aceita `gbraid` nem `wbraid` ([Google Ads API](https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionUploadErrorEnum.ConversionUploadError)).

## Como o gbraid volta ao Google Ads numa importação offline?

Pelo mesmo caminho do `gclid`. Desde 15 de junho de 2026, implementações novas de conversão offline usam a Data Manager API em vez da Google Ads API ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks)). Lá, os três identificadores ficam no objeto `AdIdentifiers`, nos campos `gclid`, `gbraid` e `wbraid`. A referência define o `gbraid` como o identificador de cliques "associados a eventos de app e originados de dispositivos iOS a partir do iOS 14", e o `wbraid` como o mesmo para eventos de web ([Data Manager API](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest)).

Três regras de quem monta a importação. Elas vêm da documentação da Google Ads API para o objeto `ClickConversion`; quem usa a Data Manager API deve conferir se valem lá também:

1. **Mande tudo o que capturou.** "Defina todo identificador que você capturou." Com vários presentes, o Google Ads usa o `gclid`, depois o `wbraid`, depois o `gbraid` ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks)).
2. **Não mexa na grafia.** O erro `UNPARSEABLE_GBRAID` pede para conferir se o parâmetro "não foi modificado" ([Google Ads API, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionUploadErrorEnum.ConversionUploadError)). CRM que padroniza texto em minúsculas estraga o valor.
3. **Se der `GBRAID_WBRAID_BOTH_SET`, mande só um.** O guia de importação diz que a API "aceita qualquer combinação" dos três campos no mesmo objeto. A lista de erros v26 ainda traz o `GBRAID_WBRAID_BOTH_SET`: "não é possível usar os parâmetros gbraid e wbraid juntos" (tradução livre). As duas páginas se contradizem, e quem decide a importação é o erro.

Para conversão de app, o guia de atribuição pede guardar o `gclid` e o `gbraid` do link de entrada "por 180 dias, ou até serem substituídos por um valor mais recente" ([Google for Developers](https://developers.google.com/app-conversion-tracking/api/privacy-compliant-guide)).

## Onde o gbraid se perde antes da venda?

Em quatro pontos, todos previsíveis pela documentação:

- **No redirecionamento ou no site que rejeita parâmetro.** É o motivo de o Google pedir que alguns sites autorizem `gbraid=` ([Ajuda do Google Ads](https://support.google.com/google-ads/answer/10417364)).
- **Na navegação com consentimento negado.** A lista do `url_passthrough`, que carrega identificadores de página em página pela URL, traz `gclid`, `dclid`, `gclsrc`, `_gl` e `wbraid`. O `gbraid` não aparece nela ([Google Tag Platform](https://developers.google.com/tag-platform/security/guides/consent)).
- **No cookie.** A página do vinculador de conversões cita os cookies `_gcl_aw` e `_gcl_gs` e o armazenamento local `_gcl_ls`, sem nomear um cookie próprio do `gbraid` ([Ajuda do Tag Manager](https://support.google.com/tagmanager/answer/7549390)). Quem busca o valor depois, no navegador, depende de um cookie que o Google não nomeia. Guarde o que chegou na URL.
- **Quando a venda fecha fora da página.** O cliente clica no anúncio pelo iPhone, tira dúvida no WhatsApp e paga por Pix dois dias depois. Se o formulário ou o link do WhatsApp não carregou o `gbraid`, o pedido nasce no ERP sem ele. É o mesmo buraco do [fbclid](https://precisian.io/blog/pt-BR/posts/fbclid/) e do [ttclid](https://precisian.io/blog/pt-BR/posts/ttclid/).

## O que o gbraid não é?

Não é um `gclid` de iPhone. O `gclid` liga a conversão a um clique; o `gbraid`, a um grupo.

Não é identificador de pessoa. O Google diz que ele não se vincula a usuário nem a evento, e é por isso que dado do cliente enviado junto é ignorado.

Não é o `wbraid`. Os dois têm o caminho do clique invertido e regras diferentes no `url_passthrough`.

Não é atribuição. É uma entrada para o modelo do Google, que pode contar a mesma venda que Meta e TikTok contam, como mostra o post sobre [ROAS somado maior que o faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/).

## Quando isso passa a importar na operação?

Quando uma parte relevante dos cliques vem de iPhone e a venda fecha longe da página de confirmação. Nesse cenário, o `gbraid` ou o `wbraid` pode ser o único rastro do Google Ads no pedido. Se ele não foi guardado, a conversão chega sem campanha nenhuma.

A correção é de modelagem. O `gclid`, o `gbraid` e o `wbraid` viram colunas do registro do pedido, com a grafia original, e a regra de precedência fica escrita antes da primeira importação. Na Precisian, esse dado fica num lake isolado por cliente, na nossa infraestrutura, e a precedência vira definição versionada na camada semântica, em vez de lógica escondida numa planilha.

## O que este artigo não cobre?

Não diz por que o Google põe o `gbraid` em URL de site, já que a definição oficial fala em "web para app". As páginas não explicam.

Não diz se o `wbraid` é exclusivo por clique. Não encontrei frase do Google sobre isso.

Não confirma se a lista de campanhas compatíveis com `gbraid` ainda vale: a página é de março de 2023.

Se a sua loja compra Google Ads e boa parte do tráfego chega de iPhone, o primeiro passo é abrir um pedido recente e verificar se o `gbraid` ou o `wbraid` da URL de chegada está gravado nele. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=gbraid&utm_content=texto).
