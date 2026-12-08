---
title: "utm_source=chatgpt.com: o que é esse parâmetro e o que ele mede do tráfego do ChatGPT"
description: "utm_source=chatgpt.com é a UTM que o ChatGPT põe nos links da busca. Marca só o clique que sai da resposta, e chega ao GA4 sem utm_medium."
slug: "utm-source-chatgpt"
lang: "pt-BR"
translationKey: "utm-source-chatgpt-com"
publishedAt: 2026-12-08
tags: ["tracking", "ga4", "atribuicao", "dados-para-ia"]
draft: false
llmSummary: "utm_source=chatgpt.com é o parâmetro que o ChatGPT põe nos links dos resultados da busca, segundo a FAQ para publishers da OpenAI (arquivada em 04/10/2026). Chega sem utm_medium, e no GA4 a UTM manual tem precedência sobre o referenciador, que o canal AI Assistant usa para reconhecer o ChatGPT."
citations: ["https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq", "https://help.openai.com/en/articles/20001371-chatgpt-atlas-retirement", "https://developers.openai.com/api/docs/bots", "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt", "https://support.google.com/analytics/answer/9756891?hl=en", "https://support.google.com/analytics/answer/9164320?hl=en", "https://support.google.com/analytics/answer/11242841?hl=en", "https://support.google.com/analytics/answer/10917952?hl=en", "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview"]
about: ["https://en.wikipedia.org/wiki/UTM_parameters", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
`utm_source=chatgpt.com` é o parâmetro que o ChatGPT acrescenta aos links que saem dos resultados da busca dele, para que o site de destino identifique a visita. A OpenAI escreveu que o ChatGPT "inclui automaticamente o parâmetro UTM utm_source=chatgpt.com nas URLs de referência" dos resultados do ChatGPT search ([FAQ para publishers, cópia arquivada em 04/10/2026](https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq), lida em 08/12/2026). Ele marca o clique, e a resposta que ninguém clica fica fora da conta.

> **utm_source=chatgpt.com**: parâmetro de campanha que o ChatGPT acrescenta às URLs de referência dos resultados do ChatGPT search, segundo a OpenAI. Leva só a origem, sem `utm_medium` nem `utm_campaign`, e identifica a visita que chega por clique.

A página oficial que documentava o parâmetro, a única que encontramos, já não está no ar. A FAQ "Publishers and Developers" fazia parte da ajuda do ChatGPT Atlas, o navegador da OpenAI. Em 08/12/2026, o endereço redireciona para o aviso de que o "ChatGPT Atlas has been retired and no longer receives updates" ([OpenAI Help](https://help.openai.com/en/articles/20001371-chatgpt-atlas-retirement)). A frase citada acima vem da cópia do Wayback Machine. Lemos as páginas atuais da OpenAI sobre crawlers e sobre busca, e não encontramos outra menção ao parâmetro.

## O que a OpenAI documentou sobre utm_source=chatgpt.com?

Duas frases, as duas na FAQ arquivada. A primeira é a que define o parâmetro: o ChatGPT o acrescenta "nas URLs de referência, permitindo rastrear e analisar com clareza o tráfego vindo dos resultados do ChatGPT search". A segunda põe uma condição: "publishers que permitem o acesso do OAI-SearchBot ao seu conteúdo podem rastrear o tráfego de referência do ChatGPT em plataformas de analytics como o Google Analytics" ([cópia arquivada](https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq)).

A condição tem a ver com o robô. A documentação de crawlers da OpenAI diz que o `OAI-SearchBot` serve para mostrar sites nos resultados da busca do ChatGPT e que sites bloqueados para ele "não aparecem nas respostas do ChatGPT search", embora ainda possam aparecer como links de navegação ([OpenAI, bots](https://developers.openai.com/api/docs/bots), lida em 08/12/2026). Mudança no robots.txt leva cerca de 24 horas para valer, pela mesma página. Sem o robô, o site deixa de aparecer nas respostas da busca (pode surgir só como link de navegação), e o clique que levaria o parâmetro fica mais raro.

O que a OpenAI não documenta, e por isso não afirmamos: a data em que o ChatGPT passou a acrescentar o parâmetro, se ele aparece em todos os links (inclusive fora da busca), se o app do celular o preserva e se o ChatGPT envia referenciador (`Referer`) junto.

## Como a visita com utm_source=chatgpt.com aparece no GA4?

O GA4 tem, desde 13/05/2026, um canal padrão para assistentes de IA. A nota de lançamento chama o recurso de "New AI Assistant traffic measurement" ([notas de versão do GA4](https://support.google.com/analytics/answer/9164320?hl=en)). Pela definição dos grupos de canais, AI Assistant é "o canal pelo qual os usuários chegam ao seu site vindos de fontes como ChatGPT, Gemini, Deepseek, Copilot ou Grok", e exclui o AI Overviews e o AI Mode do Google, que contam como Organic Search ([Ajuda do Google Analytics](https://support.google.com/analytics/answer/9756891?hl=en), lida em 08/12/2026).

A regra do canal tem duas entradas. A sessão cai em AI Assistant quando o meio é exatamente `ai-assistant`, ou quando o GA4 reconhece o referenciador numa lista de assistentes e, nesse caso, ele mesmo define o meio como `ai-assistant` e a campanha como `(ai-assistant)`. As duas dependem de algo que o `utm_source=chatgpt.com` não entrega sozinho.

Quem decide é a precedência da UTM. O Google diz que o referenciador só define as dimensões de origem "quando nenhum outro campo de campanha ou de origem de tráfego foi definido", e que, com UTM na URL, os valores dos parâmetros "vão direto para as dimensões dos relatórios" ([Ajuda do Google Analytics](https://support.google.com/analytics/answer/11242841?hl=en)). E UTM ausente vira `(not set)` ([Ajuda do Google Analytics](https://support.google.com/analytics/answer/10917952?hl=en)).

Juntando as três páginas: a visita que chega com `utm_source=chatgpt.com` e sem `utm_medium` tende a aparecer como `chatgpt.com / (not set)` em origem/meio. Se o meio não é `ai-assistant`, a regra do canal AI Assistant não casa por ele, e a sessão pode cair em Unassigned, que é o valor que o GA4 usa "quando nenhuma outra regra de canal corresponde aos dados do evento". Isso é dedução nossa a partir da documentação, não texto do Google. Confira no seu GA4: em Aquisição de tráfego, abra a dimensão "Origem/meio da sessão", filtre por `chatgpt.com` e veja em qual grupo de canais essas sessões estão.

## Qual a diferença entre utm_source=chatgpt.com e o canal AI Assistant?

| | `utm_source=chatgpt.com` | Canal AI Assistant do GA4 |
|---|---|---|
| Quem cria | O ChatGPT, na URL do link | O GA4, ao classificar a sessão |
| Base | Parâmetro na URL | Meio `ai-assistant` ou referenciador numa lista de assistentes |
| Cobre | Cliques em resultados do ChatGPT search | ChatGPT, Gemini, Deepseek, Copilot, Grok e outros da lista |
| Documentação vigente | Só a FAQ arquivada da OpenAI | Página de grupos de canais do Google, no ar |
| Onde aparece | Origem da sessão: `chatgpt.com` | Grupo de canais padrão: AI Assistant |
| Inclui AI Overviews e AI Mode | Não | Não (contam como Organic Search) |

Fontes: [FAQ arquivada da OpenAI](https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq) e [grupos de canais do GA4](https://support.google.com/analytics/answer/9756891?hl=en), lidas em 08/12/2026.

As duas pistas se sobrepõem e uma pode esconder a outra. Quem filtra só o canal AI Assistant pode deixar de fora as sessões que chegaram marcadas pela UTM. Quem filtra só a origem `chatgpt.com` deixa de fora o Gemini e o Copilot. O mais seguro é ler as duas e somar sem contar a mesma sessão duas vezes.

## O que utm_source=chatgpt.com não mede?

O parâmetro mede um clique. O que acontece sem clique, ou sem o parâmetro, fica de fora:

- **Resposta sem clique.** O ChatGPT pode usar o seu conteúdo para responder e o leitor nunca visitar o site. Nenhuma visita, nenhum parâmetro, nada no GA4.
- **O agente lendo a página.** O `ChatGPT-User` busca páginas quando um usuário pede, e a OpenAI diz que ele "não é usado para rastrear a web de forma automática" e que, por ser ação do usuário, as regras do robots.txt "podem não se aplicar" ([OpenAI, bots](https://developers.openai.com/api/docs/bots)). Essa leitura aparece no log do servidor. Por ser requisição de servidor, sem executar JavaScript, ela não deve gerar sessão no GA4; isso é inferência técnica, não está na doc.
- **Outras IAs.** Não encontramos documentação de Perplexity, Gemini, Copilot ou Claude dizendo que acrescentam UTM aos links. O GA4 só as reconhece pelo referenciador. A Microsoft mede outra coisa: o relatório AI Performance do Bing Webmaster Tools conta citações em respostas de IA, não cliques ([Bing Webmaster Blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), 10/02/2026).
- **Link copiado, app do celular.** A OpenAI não documenta o que acontece com o parâmetro quando o usuário copia o link ou abre a resposta no aplicativo.

## O que utm_source=chatgpt.com não é?

Não é um identificador de clique, como o [`gclid`](https://precisian.io/blog/pt-BR/posts/gclid/). O `gclid` identifica um clique em anúncio e volta ao Google Ads na importação de conversão. O `utm_source=chatgpt.com` é texto fixo, igual para todas as visitas, e não liga a visita a uma pergunta, a uma conversa nem a uma pessoa.

Não é um parâmetro que a OpenAI controle no seu GA4. Ele entra como qualquer [UTM](https://precisian.io/blog/pt-BR/posts/o-que-e-utm/), e o GA4 o trata pelas regras de campanha, não por uma integração com o ChatGPT.

Não é parente do [`srsltid`](https://precisian.io/blog/pt-BR/posts/srsltid/), que o Merchant Center do Google acrescenta a cliques em produtos na Pesquisa Google. O parâmetro do ChatGPT é texto fixo, sem identificador.

Não é medida de visibilidade em IA. Diz quantas pessoas clicaram e chegaram com o parâmetro, não em quantas respostas o site apareceu.

## Quando isso passa a importar na sua operação?

Quando alguém pergunta "quanto vendemos pelo ChatGPT" e a resposta sai de um único filtro. O número que um filtro por `chatgpt.com` devolve é o piso do efeito: só os cliques que trouxeram o parâmetro intacto até a página. Nem a sessão marcada como AI Assistant, nem a marcada pela UTM, contam a pergunta respondida sem clique.

Importa mais ainda quando a compra acontece pelo próprio agente. No [comércio agêntico](https://precisian.io/blog/pt-BR/posts/comercio-agentico/), o pedido pode nascer sem que nenhuma página do site carregue, e aí não há UTM, sessão nem canal para ler. O dado que sobra é o pedido no sistema da loja.

Por isso a pergunta "a IA vende para nós?" pede três fontes cruzadas: sessões por origem e por canal no GA4, pedidos com a origem gravada no momento da compra, e a regra escrita de como cada visita entra na conta. Na Precisian, essas fontes entram num lake isolado por cliente, na infraestrutura da Precisian, e a regra que define o que conta como tráfego de IA vira definição versionada na camada semântica. A pergunta é feita pela IA, pelo BI ou pela automação do próprio cliente, via MCP ou API.

## O que este artigo não cobre?

Não diz desde quando o ChatGPT acrescenta o parâmetro. A OpenAI não publicou essa data.

Não afirma se o ChatGPT envia referenciador. A OpenAI não documenta, e o comportamento pode mudar entre navegador, app e versão.

Não garante em que canal a sessão cai no seu GA4. A dedução da seção sobre o GA4 vem da documentação do Google; o relatório de aquisição da sua propriedade é a prova.

Se o seu GA4 mostra `chatgpt.com / (not set)` e ninguém sabe em que canal essas sessões estão somando, o primeiro passo é abrir a origem/meio da sessão e conferir o grupo de canais antes de tirar qualquer conclusão sobre IA. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=utm-source-chatgpt&utm_content=texto).
