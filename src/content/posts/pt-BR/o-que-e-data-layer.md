---
title: "Data layer: o que é a camada de dados do GTM e como ela quebra a medição"
description: "O data layer é o objeto dataLayer que leva dados da página às tags do GTM. Quebra na ordem do push, no ecommerce sem limpar e no valor como texto."
slug: "o-que-e-data-layer"
lang: "pt-BR"
translationKey: "what-is-a-data-layer"
publishedAt: 2026-11-29
tags: ["tracking", "ga4", "divergencia-de-dados", "ecommerce"]
draft: false
llmSummary: "O data layer é o objeto JavaScript window.dataLayer que o Google Tag Manager e a gtag.js usam para passar informações às tags. Ele vale só para a página aberta e é processado em fila, na ordem de chegada, segundo a documentação do Google Tag Platform (versão em português de 17/04/2024)."
citations: ["https://developers.google.com/tag-platform/tag-manager/datalayer", "https://support.google.com/tagmanager/answer/13352957", "https://support.google.com/tagmanager/answer/7683362", "https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm", "https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtm", "https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce", "https://github.com/google/data-layer-helper", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat", "https://developers.vtex.com/docs/apps/vtex.google-tag-manager", "https://developers.vtex.com/docs/guides/vtex-io-documentation-setting-up-google-tag-manager", "https://developers.google.com/tag-platform/tag-manager/server-side/intro"]
about: ["https://en.wikipedia.org/wiki/Google_Tag_Manager", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
O data layer (camada de dados) é o objeto JavaScript `window.dataLayer` que o Google Tag Manager e a gtag.js usam "para transmitir informações às tags" ([Google Tag Platform](https://developers.google.com/tag-platform/tag-manager/datalayer?hl=pt-br), consultada em 29/11/2026). O site escreve nele com `dataLayer.push()`, e o GTM lê o que chegou para decidir qual tag dispara e com qual valor. Se o dado entra errado no `dataLayer`, o GA4 recebe o erro como se fosse fato, porque a tag não confere o conteúdo por padrão.

> **Camada de dados (data layer)**: "um objeto JavaScript que armazena temporariamente informações sobre interações do usuário com um site ou app". As variáveis da camada de dados do Gerenciador de tags leem essas informações e as entregam às tags ([Glossário do Gerenciador de tags](https://support.google.com/tagmanager/answer/13352957?hl=pt-BR), consultado em 29/11/2026).

Escrevi este verbete com a documentação do Google aberta, lida em 29 de novembro de 2026. A versão em inglês da página para desenvolvedores foi atualizada em 06/11/2026, e a tradução em português é de 17/04/2024; cito a portuguesa quando ela traz a mesma regra, e a inglesa quando a regra só aparece nela. A versão em inglês admite um único objeto `dataLayer` por página e diz que cada variável dele vale só enquanto o visitante fica na página atual ([Google Tag Platform](https://developers.google.com/tag-platform/tag-manager/datalayer)). Boa parte das quebras de medição sai dessa segunda regra.

## Como o dataLayer funciona na prática?

Em quatro regras, todas da [página do Google para desenvolvedores](https://developers.google.com/tag-platform/tag-manager/datalayer?hl=pt-br):

1. **Ele nasce antes do contêiner.** O código é `window.dataLayer = window.dataLayer || [];`, colocado "no nível mais alto possível do código-fonte, acima do snippet de contêiner". Se um valor precisa estar disponível quando a página carrega, o `dataLayer.push()` dele também vai acima do código do contêiner.
2. **Evento é uma chave chamada `event`.** A sintaxe é `dataLayer.push({'event': 'nome_do_evento'})`, e as variáveis entram no mesmo objeto. Se o push usa o nome de uma variável que já existe, "o valor atual será substituído pelo novo".
3. **A fila anda em ordem.** As mensagens "são processadas uma por vez e na ordem em que foram recebidas", e as tags de um evento disparam antes da mensagem seguinte. Um push feito dentro de uma tag HTML personalizada vai para o fim da fila, e por isso "não há garantia de que os valores atualizados da camada de dados estarão disponíveis para o próximo evento". A saída que o Google documenta é dar nome de evento ao push e ouvi-lo com um acionador de evento personalizado.
4. **Ele vale para uma página.** Cada variável "persistirá enquanto o visitante permanecer na página atual". O que precisa valer no site inteiro, como o tipo de visitante, tem que ser empurrado de novo em cada página, com o mesmo nome.

Do lado do GTM, quem lê o objeto é a variável do tipo **Camada de dados**. Na versão 2, que é a padrão, ponto no nome significa aninhamento: `ecommerce.value` lê o campo `value` dentro de `ecommerce` ([Ajuda do Gerenciador de tags](https://support.google.com/tagmanager/answer/7683362?hl=pt-BR), consultada em 29/11/2026).

## Qual a diferença entre data layer, variável, tag e evento do GA4?

São quatro peças que costumam ser chamadas pelo mesmo nome em reunião. A tabela separa quem escreve cada uma e quanto tempo ela dura.

| | `dataLayer` | Variável da camada de dados | Tag do GA4 no GTM | Evento no GA4 |
|---|---|---|---|---|
| O que é | Array JavaScript na página | Leitura de uma chave do `dataLayer` | Regra que monta e envia o evento | Registro recebido pela propriedade |
| Quem escreve | O código do site, da plataforma ou de um app | Quem configura o contêiner | Quem configura o contêiner | O Google, a partir da tag |
| Onde vive | No navegador, na página aberta | No contêiner publicado | No contêiner publicado | Nos relatórios do GA4 |
| Quanto dura | Até a página mudar | Enquanto o contêiner não mudar | Enquanto o contêiner não mudar | Pela retenção da propriedade |
| Erro típico | Valor no formato errado | Nome com grafia diferente da do push | Disparo duplicado | Receita que não bate com o pedido |

Fontes: [Google Tag Platform](https://developers.google.com/tag-platform/tag-manager/datalayer?hl=pt-br) e [Ajuda do Gerenciador de tags](https://support.google.com/tagmanager/answer/7683362?hl=pt-BR), consultadas em 29/11/2026.

## Onde a camada de dados quebra a medição?

Em cinco pontos. Nenhum deles aparece como erro no GTM: a tag dispara, o GA4 recebe, e o número sai errado.

### 1. O push na ordem errada

O Google lista dois erros de ordem. O primeiro é recriar o array com `dataLayer = [...]` depois do contêiner, o que "substitui os valores atuais na `dataLayer`". O segundo é empurrar depois do contêiner um valor que uma tag de carregamento de página precisava ler. A página também avisa que o nome diferencia maiúsculas de minúsculas: um `datalayer.push()`, com "l" minúsculo, não chega a lugar nenhum ([Google Tag Platform](https://developers.google.com/tag-platform/tag-manager/datalayer?hl=pt-br)).

### 2. O objeto `ecommerce` sem limpar

Todos os exemplos de e-commerce do GA4 para o GTM começam com a mesma linha: `dataLayer.push({ ecommerce: null });`, com o comentário "Clear the previous ecommerce object" ([Google Analytics, Medir e-commerce](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm), atualizada em 14/10/2026). A página não explica o motivo.

*O motivo provável está na biblioteca [`data-layer-helper`](https://github.com/google/data-layer-helper), que o Google publica no GitHub. O README dela descreve o mesmo "modelo de dados abstrato" citado na página do GTM e diz que dois objetos com a mesma chave são mesclados de forma recursiva, assim como dois arrays. Pela regra da biblioteca, um `items` de três produtos vistos na listagem, seguido de um `purchase` com um produto, deixaria os dois últimos itens da listagem no objeto. O Google não afirma que o contêiner usa esse mesmo código; leia isto como inferência.*

Na prática, limpe o `ecommerce` antes de todo push de e-commerce, sem exceção.

### 3. O valor como texto

A referência de eventos do GA4 tipa `value` como `number` e diz que, se você define `value`, a `currency` é obrigatória "para que as métricas de receita sejam calculadas com precisão" ([Google Analytics, eventos recomendados](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtm), atualizada em 16/09/2026, tradução minha). O próprio exemplo JSON da página do `dataLayer`, porém, mostra `value : "120"`, entre aspas. Quem copia o exemplo manda texto.

No Brasil o risco é maior, porque o preço chega formatado com vírgula. Em JavaScript, `parseFloat` lê até o primeiro caractere inválido e descarta o resto ([MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat), atualizada em 16/11/2026). Num exemplo sintético, o preço `1.299,90`, já sem o "R$", vira `1.299`, pouco menos de R$ 1,30, se alguém o converter com `parseFloat`. Com o símbolo junto, `parseFloat("R$ 1.299,90")` devolve `NaN`, que não é número nenhum. A documentação do GA4 não diz o que a propriedade faz quando recebe `value` em texto; o DebugView mostra o que chegou.

Outro detalhe da mesma referência: no `purchase`, `value` é a soma de preço vezes quantidade dos itens, e o Google pede "não inclua frete nem impostos". Frete vai em `shipping`, imposto em `tax`.

### 4. A compra que não dispara

Como o `dataLayer` vale só para a página aberta, o `purchase` depende de alguém carregar a página de confirmação. Na VTEX, o app de GTM traduz o evento `vtex:orderPlaced` para `purchase` ([VTEX Developers](https://developers.vtex.com/docs/guides/vtex-io-documentation-setting-up-google-tag-manager), consultada em 29/11/2026). O nome do evento indica o pedido feito, e a documentação não diz que ele espera o pagamento aprovado. Se não esperar, com Pix e boleto o GA4 conta como receita um pedido que pode nunca ser pago, e o post sobre [o Pix que quebra o purchase do GA4](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/) mede essa distância.

A VTEX tem uma segunda armadilha documentada: o app de GTM bloqueia por padrão as tags do tipo HTML personalizado, e com isso "Custom HTML tags will not be triggered" ([VTEX Developers](https://developers.vtex.com/docs/apps/vtex.google-tag-manager), consultada em 29/11/2026). Um push escrito dentro de uma tag HTML personalizada, numa loja VTEX IO com a configuração padrão, não roda.

### 5. A compra contada duas vezes, ou nenhuma

O guia de validação do GA4 diz que usar a gtag.js e o GTM ao mesmo tempo conta alguns eventos em dobro, e que, se o mesmo evento de e-commerce chega duas vezes com o mesmo `transaction_id`, o GA4 coleta só o primeiro ([Google Analytics, validar e-commerce](https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce), atualizada em 09/10/2024). Se o mesmo `transaction_id` se repetir entre pedidos diferentes, a deduplicação passa a apagar venda real.

## Como verificar o data layer da sua loja?

Cinco conferências que cabem numa tarde:

1. No console do navegador, digite `window.dataLayer` na página de produto, no carrinho e na confirmação. Cada push aparece como um objeto, na ordem em que chegou.
2. Confira se existe um `{ecommerce: null}` imediatamente antes de cada evento de e-commerce.
3. No objeto do `purchase`, confira o tipo: `typeof` de `value` tem que ser `number`, sem frete e sem imposto somados.
4. Abra o modo de visualização do GTM com o Tag Assistant, que mostra o estado do `dataLayer` em cada ponto da cadeia de eventos, segundo a [página do Google](https://developers.google.com/tag-platform/tag-manager/datalayer).
5. Compare os `transaction_id` de um dia no GA4 com os números de pedido do ERP ou da plataforma. Pedido no ERP sem `purchase` no GA4 é compra que não disparou; `purchase` sem pedido aprovado costuma ser Pix ou boleto não pago, pedido de teste ou cancelado.

O passo 5 é o único que mostra o tamanho do problema em reais, e é o mesmo cruzamento que o post sobre [VTEX e GA4 que não batem](https://precisian.io/blog/pt-BR/posts/vtex-ga4-nao-batem/) descreve.

## O que o data layer não é?

Não é banco de dados. Ele não guarda nada depois que a página muda, e não substitui o registro do pedido.

Não é a "camada de dados" no sentido de arquitetura, aquela que serve a resposta a um agente de IA. Esse outro uso do termo está no post sobre [camada de dados confiável para agentes](https://precisian.io/blog/pt-BR/posts/camada-de-dados-confiavel-para-agentes/).

Não é camada semântica. O `dataLayer` carrega o valor que a página tinha; a [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/) define o que conta como receita.

Não é lido pelo GTM server-side. O contêiner de servidor recebe requisições HTTP por meio de *clients*, que o Google descreve como adaptadores entre o dispositivo e o servidor ([Google Tag Platform](https://developers.google.com/tag-platform/tag-manager/server-side/intro), atualizada em 30/07/2026). Se o `dataLayer` estava errado no navegador, o servidor recebe o erro já empacotado, ponto que o post sobre [a Stape e o GTM server-side](https://precisian.io/blog/pt-BR/posts/stape-gtm-server-side/) desenvolve.

## Quando isso passa a importar na operação?

Quando a receita do GA4 e a do ERP divergem e a conversa trava em "qual número está certo". As quebras acima não vão todas no mesmo sentido: o `ecommerce` sem limpar pode inflar itens, o Pix não pago e o disparo em dobro inflam a receita, e o valor mal convertido e a compra que não dispara a reduzem. Somadas, elas se compensam em parte e escondem o tamanho real do erro.

Por isso o pedido vem antes do evento. Na Precisian, o GA4 e a plataforma de e-commerce chegam por ingestão automatizada a um data lake isolado por cliente, na nossa infraestrutura, e a definição de receita vira regra versionada na camada semântica. Enquanto você é cliente, a saúde do seu tracking é responsabilidade nossa. Se uma tag quebrar, o problema é nosso antes de ser seu.

## O que este artigo não cobre?

Não ensina a montar o contêiner do zero nem lista cada evento recomendado do GA4.

Não cobre o modo de consentimento, que muda o que as tags podem gravar mesmo com o `dataLayer` correto. O Google pede que a atualização de consentimento seja processada antes dos itens na fila do `dataLayer` ([Google Tag Platform](https://developers.google.com/tag-platform/tag-manager/datalayer)); o post sobre [consent mode e dado modelado](https://precisian.io/blog/pt-BR/posts/consent-mode-dado-modelado/) mostra o que o GA4 preenche com estimativa. As permissões de quem pode mudar o contêiner estão no post sobre [o MCP do Google Tag Manager](https://precisian.io/blog/pt-BR/posts/mcp-do-google-tag-manager/).

Não confirma a regra de mesclagem dentro do contêiner do GTM, porque o Google só a documenta na biblioteca `data-layer-helper`.

Se o seu GA4 fecha o mês com receita diferente do ERP, comece cruzando os `transaction_id` de um único dia com os pedidos aprovados. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=o-que-e-data-layer&utm_content=texto), sem compromisso de contrato.
