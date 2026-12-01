---
title: "Conversões otimizadas do Google Ads: o que são e o que o seu dado precisa"
description: "Conversões otimizadas mandam ao Google o e-mail e o telefone do comprador com hash SHA-256. Sem normalizar antes, o hash não casa com nada."
slug: "conversoes-otimizadas-google-ads"
lang: "pt-BR"
translationKey: "enhanced-conversions"
publishedAt: 2026-11-29
tags: ["tracking", "consentimento", "lgpd", "privacidade", "divergencia-de-dados", "ecommerce"]
draft: false
llmSummary: "As conversões otimizadas do Google Ads enviam e-mail, telefone ou endereço do comprador com hash SHA-256 para casar com contas Google. Desde abril de 2026, web e leads estão combinadas numa única configuração. O Google exige normalização antes do hash e telefone no padrão E.164 (+55 no Brasil)."
citations: ["https://support.google.com/google-ads/answer/9888656", "https://support.google.com/google-ads/answer/9888145?hl=en", "https://support.google.com/google-ads/answer/15713840?hl=en", "https://support.google.com/google-ads/answer/11956168?hl=en", "https://support.google.com/google-ads/answer/10868881?hl=en", "https://developers.google.com/data-manager/api/devguides/concepts/formatting", "https://developers.google.com/google-ads/api/docs/conversions/upload-online", "https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest", "https://developers.google.com/tag-platform/security/concepts/consent-mode", "https://support.google.com/adspolicy/answer/7475709?hl=en", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm", "https://business.google.com/us/privacy/products/enhanced-conversions/"]
about: ["https://support.google.com/google-ads/answer/9888656", "https://pt.wikipedia.org/wiki/SHA-2", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
As conversões otimizadas do Google Ads (enhanced conversions, no original) mandam ao Google, junto com a conversão, o e-mail, o telefone ou o endereço do comprador transformados em hash SHA-256, para casar com contas Google logadas e contar a conversão que o cookie perdeu ([Central de Ajuda do Google Ads](https://support.google.com/google-ads/answer/9888656), lida em 29/11/2026). Segundo a mesma Central, *"desde abril de 2026, as conversões otimizadas para web e para leads foram combinadas numa única configuração"* ([configuração pela Google tag](https://support.google.com/google-ads/answer/9888145?hl=en), tradução minha). O recurso rende o que o dado permite: e-mail sem normalizar ou telefone sem o +55 viram um hash que não casa com ninguém.

> **Conversões otimizadas** são um complemento da tag de conversão do Google Ads. No momento da conversão, ou depois, por API, o anunciante envia dado próprio do cliente, normalizado e com hash SHA-256. O Google compara esse hash, num ambiente de computação confidencial, com o de contas Google logadas e atribui a conversão ao clique ou à visualização do anúncio.

## Como funcionam as conversões otimizadas do Google Ads?

Elas acrescentam um identificador de pessoa ao identificador de clique. O `gclid` diz qual clique trouxe a visita e se perde quando o cookie some ([como o gclid se perde antes da venda](https://precisian.io/blog/pt-BR/posts/gclid/)). O e-mail com hash diz quem comprou, e o Google procura essa pessoa entre as contas logadas que interagiram com o anúncio.

O Google documenta duas modalidades e escreve, na página de leads: *"Desde abril de 2026, as conversões otimizadas para web e para leads foram combinadas numa única configuração. O Google Ads agora aceita dado fornecido pelo usuário vindo de tags do site, do Data Manager e de conexões de API ao mesmo tempo"* ([Central de Ajuda, conversões otimizadas para leads](https://support.google.com/google-ads/answer/15713840?hl=en), lida em 29/11/2026, tradução minha).

| Modalidade | Onde a conversão acontece | O que vai ao Google | Por onde |
|---|---|---|---|
| Para web | no site (compra, cadastro) | hash do e-mail, telefone ou endereço, no disparo da tag | Google tag (`gtag.js`), Tag Manager ou Google Ads API |
| Para web, por API | no site, com o dado completado depois | `order_id` + hash, até 24 horas após a conversão | `ConversionAdjustmentUploadService`, tipo `ENHANCEMENT` |
| Para leads | fora do site (venda fechada no CRM, no telefone, no WhatsApp) | hash capturado no formulário e reenviado quando o lead vira venda, com o `gclid` quando houver | Data Manager (interface ou API) |

Fontes: [Google tag](https://support.google.com/google-ads/answer/9888145?hl=en), [Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online) (atualizada em 13/11/2026) e [leads](https://support.google.com/google-ads/answer/15713840?hl=en), lidas em 29/11/2026.

Duas mudanças de 2026 pesam numa implantação nova. A primeira: *"a partir de 15 de junho de 2026, a importação de conversões off-line e os envios de conversões otimizadas para leads serão migrados para a Data Manager API e bloqueados na Google Ads API"* ([Central de Ajuda](https://support.google.com/google-ads/answer/15713840?hl=en), tradução minha). O endpoint novo é `POST https://datamanager.googleapis.com/v1/events:ingest`, que aceita até 2.000 eventos por requisição ([referência da Data Manager API](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest), atualizada em 03/11/2026). A segunda: com o [Google tag gateway](https://precisian.io/blog/pt-BR/posts/google-tag-gateway/) ou o GTM server-side, a tag do Google Ads criptografa o dado antes de enviá-lo ([Central de Ajuda](https://support.google.com/google-ads/answer/9888656)).

No site, o dado entra pelo comando `gtag('set', 'user_data', {...})`, com as chaves `email`, `phone_number` e `address` (`first_name`, `last_name`, `street`, `city`, `region`, `postal_code`, `country`), ou as versões já com hash, `sha256_email_address` e `sha256_phone_number` ([Google tag](https://support.google.com/google-ads/answer/9888145?hl=en), lida em 29/11/2026).

## Qual é o sintoma de conversão otimizada que não funciona?

Ativou, esperou e o número não mexeu. O status da ação mostra "Recording (enhanced conversions)", na interface em inglês, mas o card de impacto não aparece ou mostra um ganho que não convence ninguém.

O Google avisa que o recurso precisa de *"até 30 dias de treinamento"* antes de o impacto aparecer, e que o card de impacto só fica visível por 30 dias depois que a conta passa a poder ver o impacto nas conversões informadas ([impacto das conversões otimizadas](https://support.google.com/google-ads/answer/10868881?hl=en), lida em 29/11/2026, tradução minha). Passado esse prazo, sobra o relatório de diagnóstico, com três números: **cobertura** (a parcela das conversões que levou dado do usuário), **taxa de correspondência** (quanto desse dado casou com contas Google) e **aumento de conversões** ([relatório de diagnóstico](https://support.google.com/google-ads/answer/11956168?hl=en), lido em 29/11/2026).

O relatório de diagnóstico do Google Ads classifica a taxa de correspondência como `LOW` entre 0% e 15% e como `HIGH` acima de 15%, pela Central de Ajuda consultada em novembro de 2026 ([diagnóstico](https://support.google.com/google-ads/answer/11956168?hl=en)).

Cobertura alta com correspondência baixa aponta primeiro para o formato do dado e depois para compradores cujo e-mail não é o da conta Google. Cobertura baixa aponta para tag que dispara antes de o dado existir, consentimento negado ou checkout que não pede e-mail.

## Por que o hash não casa, mecanicamente?

Porque SHA-256 é determinístico e intolerante. O mesmo texto gera sempre o mesmo hash, e um caractere diferente gera um hash sem nenhuma semelhança com o anterior. `Maria.Silva@Exemplo.com.br` e `maria.silva@exemplo.com.br` são, para o Google, duas pessoas, e só a segunda pode coincidir com a conta dela.

Por isso o Google manda normalizar antes do hash. Na Google Ads API: *"remova espaços no início e no fim, converta o texto para minúsculas, formate telefones pelo padrão E.164"* ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online), tradução minha). O guia da Data Manager API vai além para Gmail: em endereços `gmail.com` e `googlemail.com`, remove todos os pontos antes do `@` e também o sinal `+` e o que vem depois dele, de modo que `cloudy.sanfrancisco+shopping@gmail.com` vira `cloudysanfrancisco@gmail.com` ([Data Manager API, formatar dados do usuário](https://developers.google.com/data-manager/api/devguides/concepts/formatting), atualizado em 17/11/2026). A página da tag cita só os pontos. Quem normaliza no próprio servidor deve seguir a regra mais completa.

Os erros de formato que a documentação descreve, com a cara que eles têm num cadastro brasileiro:

| Erro | Como chega à tag | Como deveria chegar | Efeito |
|---|---|---|---|
| Telefone sem DDI | `(11) 98765-4321` | `+5511987654321` | hash de um número que não existe em conta nenhuma |
| E-mail com maiúscula ou espaço | `Maria.Silva@Exemplo.com.br ` | `maria.silva@exemplo.com.br` | hash diferente do da conta Google |
| Campo vazio enviado | `"phone_number": ""` | chave removida | o Google manda *"remover o campo inteiro em vez de deixá-lo em branco"* |
| Dado ausente no disparo | tag na página de obrigado, sem o e-mail carregado | dado disponível quando a tag dispara | parâmetro `em` sai vazio |
| Hash feito duas vezes | hash do hash | hash do texto normalizado | não casa nunca |

O telefone segue o E.164: *"de 11 a 15 dígitos, com o prefixo + e o código do país, sem traços, parênteses nem espaços"*; a regra do campo vazio vem da mesma página ([Google tag](https://support.google.com/google-ads/answer/9888145?hl=en), lida em 29/11/2026, tradução minha). Os exemplos de e-mail e telefone da tabela são fictícios.

Há mais duas causas fora do formato. A primeira é consentimento: com `ad_user_data` negado no modo de consentimento, *"a coleta de dado pessoal para publicidade on-line fica desativada"*, e a lista inclui *"conversões otimizadas: dado próprio com hash"* ([Google, modo de consentimento](https://developers.google.com/tag-platform/security/concepts/consent-mode), atualizada em 30/07/2026, tradução minha). A segunda são os termos: *"dado enviado antes de aceitar os termos de dados do cliente não será processado"* ([relatório de diagnóstico](https://support.google.com/google-ads/answer/11956168?hl=en), tradução minha).

## Como diagnosticar as conversões otimizadas na sua conta?

Seis verificações, da mais rápida à mais trabalhosa.

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Parâmetro `em` na requisição de conversão | DevTools, aba Network, requisição a `googleadservices.com/pagead/conversion/` | só `tv.1~em`, sem o hash longo depois, quer dizer dado vazio |
| Termos de dados do cliente aceitos | GAQL abaixo | `accepted_customer_data_terms` = `false` |
| Taxa de correspondência | Goals, Summary, aba Diagnostics da ação de conversão (cerca de 72 horas após ativar) | `LOW` (entre 0% e 15%), `NO_MATCHES` ou `INSUFFICIENT_VOLUME` (menos de 20 envios válidos) |
| Cobertura | mesmo relatório | conversões sem campo de dado do usuário |
| Hash do seu sistema contra o hash da tag | terminal, com um cadastro de teste | os dois diferentes significam normalização diferente |
| Pedidos do ERP com e-mail e telefone válidos | ERP ou plataforma de e-commerce | o teto do que o recurso consegue casar |

O parâmetro `em` e o prazo de 72 horas vêm da [página da tag](https://support.google.com/google-ads/answer/9888145?hl=en); as faixas de correspondência, do [relatório de diagnóstico](https://support.google.com/google-ads/answer/11956168?hl=en), lidos em 29/11/2026.

A consulta dos termos é a que a [documentação da Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online) traz:

```sql
SELECT customer.id,
       customer.conversion_tracking_setting.accepted_customer_data_terms
FROM customer
```

E o hash de referência sai de um comando de terminal, com um e-mail de teste já normalizado:

```bash
printf '%s' 'maria.silva@exemplo.com.br' | shasum -a 256
```

Se esse valor não bater com o que o seu servidor manda em `sha256_email_address` para o mesmo cadastro, a diferença está na normalização, não no Google.

## Como corrigir as conversões otimizadas?

Na ordem em que o erro custa.

1. **Normalize num lugar só, no servidor.** Minúsculas, espaços cortados, regra de Gmail da [Data Manager API](https://developers.google.com/data-manager/api/devguides/concepts/formatting), telefone com `+55` e DDD. Normalizar uma vez na tag e outra no CRM produz dois hashes para o mesmo cliente.
2. **Mande o número do pedido como ID de transação.** No envio por API, o Google Ads usa o ID de transação da tag para casar cada `order_id` com a conversão ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online)); na Data Manager API, `transactionId` é obrigatório para eventos enviados como fonte adicional de conversões da tag ([referência](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest)).
3. **Ligue o banner ao `ad_user_data`.** Se o banner registra a escolha e não atualiza o modo de consentimento, a tag decide com o valor padrão. O mecanismo é o mesmo que separa [dado modelado e dado observado no GA4](https://precisian.io/blog/pt-BR/posts/consent-mode-dado-modelado/).
4. **Garanta o dado no disparo.** Em Pix e boleto, o comprador pode não voltar à página de confirmação, e a tag que dependia dela [não dispara](https://precisian.io/blog/pt-BR/posts/pix-quebra-o-purchase-do-ga4/). Para esses pedidos, o envio pelo servidor, dentro do prazo da API, cobre o que o navegador perdeu.
5. **Envie mais de um identificador.** O próprio relatório recomenda mandar endereço e telefone além do e-mail para subir cobertura e correspondência ([diagnóstico](https://support.google.com/google-ads/answer/11956168?hl=en)).
6. **Para leads, guarde no CRM o e-mail e o `gclid` do formulário.** Quando a negociação fecha, a importação usa o mesmo hash. Sem o `gclid` guardado, sobra só o casamento por pessoa.

O desenho é parecido com o da [API de Conversões da Meta](https://precisian.io/blog/pt-BR/posts/api-de-conversoes-da-meta/): servidor e navegador mandam a mesma conversão, e um identificador comum impede a contagem dupla.

## O que a LGPD e o Google exigem desse dado?

O Google escreve as exigências na política de dados do cliente, que vale para conversões otimizadas para web e para leads. O anunciante deve *"informar aos clientes que compartilha as informações deles com terceiros para medir anúncios"*, *"obter o consentimento do cliente para esse compartilhamento e uso quando a lei exigir"* e cumprir as leis de proteção de dados aplicáveis ([Políticas de dados do cliente](https://support.google.com/adspolicy/answer/7475709?hl=en), lidas em 29/11/2026, tradução minha). A mesma política proíbe usar conversões de categorias sensíveis, como saúde e medicamentos, situação financeira negativa e religião.

A LGPD (Lei 13.709/2018) entra por outro caminho. O art. 7º lista as hipóteses em que o tratamento é permitido, entre elas o consentimento (inciso I) e o legítimo interesse (inciso IX). O art. 6º, VI, exige transparência sobre o tratamento e seus agentes. E o art. 12 diz que dado anonimizado não é dado pessoal, *"salvo quando o processo de anonimização [...] puder ser revertido"* com esforços razoáveis ([Lei 13.709/2018, texto compilado](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), lido em 29/11/2026).

Nas conversões otimizadas, o hash existe para ser casado com uma pessoa, uma conta Google, e esse fato entra em qualquer análise jurídica do caso. Qual base legal se aplica à sua operação, e se o hash conta como anonimização, é pergunta para o seu encarregado ou o seu jurídico, e este artigo não a responde. Sobre o outro lado do mesmo tema, mandar dado de cliente a um modelo de IA fora do Brasil, escrevi em [LGPD e IA](https://precisian.io/blog/pt-BR/posts/lgpd-ia-dados-de-cliente/).

## Quando as conversões otimizadas não têm conserto?

Em cinco situações, e nenhuma delas melhora com ajuste de tag.

- **O comprador não usa conta Google com o mesmo e-mail.** O casamento depende de contas logadas. Um cliente que compra com o e-mail do trabalho e navega logado no pessoal não casa, por melhor que esteja o hash.
- **O consentimento foi negado.** Com `ad_user_data` negado, o dado com hash não sai e o casamento por pessoa não acontece; o que sobra é a modelagem do modo de consentimento, que é estimativa do Google.
- **A categoria é sensível.** Compra de medicamento com receita, serviço médico ou dado de situação financeira negativa fica fora pela política, não por configuração.
- **O clique chegou com `gbraid` ou `wbraid` em vez do `gclid`.** No envio de melhorias pela API, *"o Google Ads não aceita conversões otimizadas para web quando o clique preenche o parâmetro gbraid ou wbraid no lugar do gclid"* ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online), tradução minha). A diferença entre os parâmetros está no [verbete do gbraid](https://precisian.io/blog/pt-BR/posts/gbraid/).
- **A pergunta é quanto você faturou.** A conversão recuperada continua sendo uma conversão que o Google Ads conta. Pedido cancelado, Pix expirado e devolução não saem dela sozinhos, e a soma das plataformas segue [maior que o faturamento](https://precisian.io/blog/pt-BR/posts/roas-soma-maior-que-faturamento/). O que a [API do Google Ads](https://precisian.io/blog/pt-BR/posts/api-do-google-ads/) devolve em `conversions` é a conta do Google.

Esse último ponto é onde a Precisian trabalha. Ela não opera mídia: coleta Google Ads, Meta e LinkedIn de forma automatizada para o lake do cliente, isolado por cliente na infraestrutura da Precisian, ao lado do pedido da VTEX ou do SAP. A camada semântica escreve o que conta como conversão e o que conta como venda, e é dela que a IA e o BI do cliente leem, por MCP, API ou conexão direta de BI. Isso não normaliza o hash da sua tag. Se o seu problema é só taxa de correspondência baixa, o relatório de diagnóstico do Google e as regras de formatação acima resolvem, e a Precisian não é a resposta certa.

O [dado próprio](https://precisian.io/blog/pt-BR/posts/dado-proprio-first-party-data/) dessa história é o e-mail. A conversão recuperada pelo casamento é uma estimativa do Google feita sobre ele.

## O que este artigo não cobre?

Não traz percentual médio de ganho. Nas páginas da Central de Ajuda que li, o Google não publica média: mostra o aumento da sua conta no card de impacto, visível por 30 dias depois que o impacto fica disponível. O único número de efeito que encontrei numa página do Google é um case de varejista americano, a Tennis Express, com conversões de Pesquisa 114% maiores no ano, num projeto que também refez o tagueamento do site ([Google Business, conversões otimizadas](https://business.google.com/us/privacy/products/enhanced-conversions/), lido em 29/11/2026). Não é previsão para a sua conta.

Não cobre o passo a passo de tela de cada método, a Segmentação por lista de clientes nem a coleta de dado fornecido pelo usuário no GA4, que têm páginas próprias na Central de Ajuda.

Em SaaS B2B, onde o lead vira contrato meses depois do clique, o que essa conversão consegue e não consegue carregar está no [panorama de dados em SaaS B2B](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-em-saas/).

Se a sua conta mostra cobertura alta e correspondência baixa, o primeiro passo é gerar o hash de um cadastro de teste no seu sistema e comparar com o que a tag envia. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=conversoes-otimizadas-google-ads&utm_content=texto), sem compromisso de contrato.
