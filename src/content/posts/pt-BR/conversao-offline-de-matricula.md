---
title: "Conversão offline de matrícula: ensinar o Google Ads e a Meta a buscar aluno"
description: "O Google Ads importa a matrícula paga até 90 dias após o clique. Na Meta, o evento de site só retroage 7 dias e o funil de CRM vale só para Lead Ads."
slug: "conversao-offline-de-matricula"
lang: "pt-BR"
translationKey: "conversao-offline-de-matricula"
publishedAt: 2026-12-01
tags: ["segmento-educacao", "integracao", "atribuicao", "consentimento"]
draft: false
llmSummary: "Para otimizar por aluno, a instituição importa a matrícula paga como conversão. O Google Ads aceita conversão offline até 90 dias após o clique (63 nas conversões otimizadas para leads); a API de Conversões da Meta aceita event_time de até 7 dias atrás, e a integração de CRM vale só para Lead Ads."
citations: ["https://support.google.com/google-ads/answer/15081888?hl=pt-BR", "https://support.google.com/google-ads/answer/2998031?hl=pt-BR", "https://developers.google.com/data-manager/api/devguides/events/google-ads/offline/send-events", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration/crm-integration/3-implementing-the-crm-integration", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign-group", "https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"]
about: ["https://en.wikipedia.org/wiki/Conversion_tracking", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
Conversão offline de matrícula é mandar ao Google Ads e à Meta a matrícula paga, e não o lead, como o evento que a campanha otimiza. No Google Ads isso cabe: a importação aceita a conversão até 90 dias depois do último clique, ou 63 dias nas conversões otimizadas para leads ([Google Ads Ajuda](https://support.google.com/google-ads/answer/15081888?hl=pt-BR), lida em 01/12/2026). Na Meta, o caminho é mais estreito: o evento de site só retroage 7 dias, a janela de atribuição vai até 7 dias depois do clique, e a integração de CRM vale só para Lead Ads. O problema parece de configuração e é de calendário.

> **Conversão offline de matrícula**: evento enviado pela instituição à plataforma de mídia depois que a matrícula é paga no sistema acadêmico ou financeiro, com o identificador do clique ou o dado do aluno transformado em hash, para que a plataforma ligue a matrícula ao anúncio e passe a buscar quem matricula.

## Qual é o sintoma de uma campanha que otimiza o lead?

O custo por lead cai mês a mês e a secretaria não vê o reflexo. A plataforma reporta mais conversões, o CRM enche, e a matrícula paga do ciclo fica igual ou cai. A conversa entre marketing e comercial vira discussão sobre a "qualidade do lead".

A causa está no evento que a campanha recebe. Os lances automáticos aprendem com a ação de conversão marcada como principal, e se essa ação é o envio do formulário, o algoritmo faz exatamente o que lhe pediram: encontra gente que preenche formulário. O efeito disso no custo está em [custo por matrícula](https://precisian.io/blog/pt-BR/posts/custo-por-matricula/).

## Por que a plataforma não recebe a matrícula sozinha?

Porque a matrícula acontece em outro sistema, em outra data, e sem o clique junto.

O lead nasce no site ou no formulário do anúncio. Depois vêm inscrição, prova ou análise de histórico, aprovação, assinatura do contrato e pagamento da primeira mensalidade, cada etapa num sistema diferente, como descrito em [funil de captação de alunos](https://precisian.io/blog/pt-BR/posts/funil-de-captacao-de-alunos/). Quando a primeira mensalidade compensa, o clique ficou para trás há dias ou semanas, e o registro da matrícula no sistema acadêmico não carrega o `gclid` nem o e-mail com hash, a menos que alguém tenha guardado esses dados no momento do lead.

São três problemas diferentes, e cada plataforma resolve um pedaço:

1. **Identificador.** A matrícula precisa chegar com algo que a plataforma reconheça: o ID do clique ou o dado do aluno com hash.
2. **Prazo.** A plataforma só aceita o evento dentro de uma janela, contada do clique (Google) ou do próprio evento (Meta); e a Meta só credita ao anúncio o que cai na janela de atribuição, contada do clique.
3. **Volume.** O algoritmo precisa de eventos suficientes para aprender, e matrícula é sempre menos frequente que lead.

## Até quando o Google Ads aceita a matrícula?

Até 90 dias depois do último clique associado, na importação de conversões off-line, e até 63 dias nas conversões otimizadas para leads. A página "Diretrizes para importar conversões off-line" diz que *"as conversões off-line enviadas mais de 90 dias depois do último clique associado não são importadas"* e que as estatísticas *"levam cerca de três horas para serem exibidas"* ([Google Ads Ajuda](https://support.google.com/google-ads/answer/15081888?hl=pt-BR), lida em 01/12/2026).

Três mudanças de 2026 valem para quem implanta agora, todas na página "Sobre as importações de conversões off-line" ([Google Ads Ajuda](https://support.google.com/google-ads/answer/2998031?hl=pt-BR), lida em 01/12/2026):

- O Google chama as conversões otimizadas para leads de *"uma versão atualizada da importação de conversões off-line"* e recomenda começar por elas.
- Desde abril de 2026, as conversões otimizadas para a web e para leads são uma única configuração ([Google Ads Ajuda](https://support.google.com/google-ads/answer/2998031?hl=pt-BR)).
- Desde 15 de junho de 2026, a importação off-line e os uploads de conversões otimizadas para leads passaram para a Data Manager API e ficaram bloqueados na Google Ads API.

Na Data Manager API, cada matrícula é um `Event` que precisa de pelo menos um identificador, entre outros: `adIdentifiers` com `gclid`, `gbraid` ou `wbraid`, ou `userData` com e-mail (`emailAddress`), telefone (`phoneNumber`) ou endereço, em hash SHA-256 ([Google Developers, "Send events"](https://developers.google.com/data-manager/api/devguides/events/google-ads/offline/send-events), atualizada em 17/11/2026). Os campos que importam para matrícula são `eventTimestamp` (obrigatório, a data do pagamento), `eventSource` (obrigatório, por exemplo `WEB`), `transactionId` (o número da matrícula, que o Google usa para deduplicar dentro da mesma ação de conversão), `conversionValue` e `currency`, e `consent`, com `adUserData` e `adPersonalization`. O detalhe do hash e da normalização está em [conversões otimizadas do Google Ads](https://precisian.io/blog/pt-BR/posts/conversoes-otimizadas-google-ads/), e o ciclo de vida do ID do clique, em [gclid](https://precisian.io/blog/pt-BR/posts/gclid/).

## Até quando a Meta aceita a matrícula?

Depende de onde o lead nasceu, e a diferença decide o projeto.

**Lead de formulário instantâneo (Lead Ads).** A Meta tem a "Conversions API for CRM integration" e a meta de desempenho "Conversion Leads", que otimiza pela etapa do funil que você escolher. A documentação é explícita: *"The Conversion Leads performance goal is currently only compatible with Facebook/Instagram's Lead Ads (Instant Forms)"* ([Meta for Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration), atualizada em 27/10/2026). Os critérios de adequação, na mesma página: pelo menos 200 leads por mês, envio de dado pelo menos uma vez por dia, a etapa otimizada acontecendo em até 28 dias depois da geração do lead e com taxa de conversão entre 1% e 40%.

O envio usa `event_name` com o nome da etapa no seu CRM, `action_source` = `system_generated`, `event_source` = `crm`, `lead_event_source` com o nome do CRM e, de preferência, o `lead_id` de 15 a 17 dígitos que a Meta gerou no formulário ([Meta, "Implementing the CRM Integration"](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration/crm-integration/3-implementing-the-crm-integration), atualizada em 28/06/2026). A Meta pede para enviar *"all stages as they are updated, including the raw lead"* e aceita retroagir até 7 dias.

**Lead do site.** Aqui não há integração de CRM: a matrícula entra pela API de Conversões como evento de servidor, e o `event_time` *"can be up to 7 days before you send an event"*; se qualquer evento do lote passar disso, a Meta *"return[s] an error for the entire request"* ([Meta, "Server Event Parameters"](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event), atualizada em 15/10/2026). Esse prazo conta da matrícula até o envio: uma matrícula paga 40 dias depois do clique e enviada no mesmo dia é aceita. O crédito ao anúncio segue outra janela, a de atribuição do conjunto, contada do clique. Com o `attribution_spec`, a Marketing API permite *"a combination of click-through or view-through windows of 1 day or 7 days"*, e as combinações dependem do objetivo e da meta de otimização ([Marketing API, `attribution_spec`](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign-group), atualizada em 11/05/2026). A matrícula paga semanas depois do clique chega à Meta e fica fora dessa janela. O comportamento da API em geral está em [API de Conversões da Meta](https://precisian.io/blog/pt-BR/posts/api-de-conversoes-da-meta/).

## Como fica uma matrícula real dentro dessas janelas?

Um exemplo **sintético**, com datas redondas, de um aluno que clicou num anúncio no dia 0. Nenhuma data vem de instituição real; os limites vêm das páginas citadas acima.

| Dia | Etapa | Google (90 dias do clique; 63 nas otimizadas para leads) | Meta, Lead Ads (etapa em até 28 dias do lead) |
|---|---|---|---|
| 0 | Clique e lead | Lead como conversão secundária | Lead bruto enviado |
| 3 | Inscrição | Cabe | Cabe |
| 12 | Prova realizada | Cabe | Cabe |
| 35 | Matrícula paga | Cabe nos dois métodos | Fora do critério de 28 dias |
| 70 | Matrícula paga de quem demorou | Cabe só na importação off-line (90 dias), não nas otimizadas para leads (63) | Fora |
| 180 | Rematrícula do 2º semestre | Fora | Fora |

Na prática, no Google a matrícula paga é o evento certo. Na Meta com Lead Ads, o evento otimizável costuma ser a etapa mais funda que acontece dentro de 28 dias (inscrição confirmada ou prova realizada), como substituto declarado da matrícula. E a rematrícula não cabe em plataforma nenhuma, que é o assunto de [rematrícula e LTV do aluno](https://precisian.io/blog/pt-BR/posts/rematricula-e-ltv-do-aluno/).

## Como diagnosticar o que está chegando hoje?

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| Qual ação de conversão é a principal | Google Ads, Metas > Conversões; Gerenciador de Eventos da Meta | O envio de formulário é a principal |
| O ID do clique está no registro do lead | Campo do lead no CRM | `gclid`, `gbraid` ou `wbraid` vazio na maioria dos leads pagos |
| Quantos dias separam clique e matrícula paga | Data do lead no CRM × data do pagamento no financeiro | Parte relevante acima de 63 ou de 90 dias |
| A matrícula tem identificador único | Sistema acadêmico | Sem número de matrícula estável para usar como `transactionId` |
| O consentimento foi registrado na captura | Formulário e CRM | Sem registro para preencher `consent` |
| Volume de leads de formulário instantâneo | Gerenciador de Anúncios da Meta | Abaixo de 200 por mês, o mínimo da Meta |

O intervalo da terceira linha cresce com o calendário. Segundo a Hoper Educação, o ciclo principal de captação vai de outubro a abril, com pico em fevereiro e março ([ABMES/Hoper, abril de 2026](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf), p. 7). Um lead de outubro que paga a matrícula em fevereiro está a mais de 90 dias do clique. Quanto mais cedo a campanha começa, maior a parte das matrículas que nenhuma importação alcança. A forma do ciclo está em [sazonalidade da captação de alunos](https://precisian.io/blog/pt-BR/posts/sazonalidade-da-captacao-de-alunos/).

## Como corrigir?

**1. Guarde os identificadores na captura.** O formulário grava `gclid`, `gbraid` ou `wbraid`, e-mail, telefone e o registro de consentimento no lead do CRM. Nos Lead Ads, guarde o `lead_id`. Sem isso nenhuma etapa seguinte funciona.

**2. Escreva o que é "matrícula paga".** Contrato assinado, boleto emitido ou primeira mensalidade compensada são eventos diferentes, em datas diferentes. Escolha um, escreva, e use o número da matrícula como `transactionId`.

**3. No Google, troque a ação principal.** A matrícula paga vira a conversão principal e o lead fica como secundária, para continuar medindo volume. Envie todo dia pela Data Manager API, com `eventTimestamp` igual à data do pagamento. Se quiser que o algoritmo diferencie curso caro de curso barato, use `conversionValue` com a receita esperada da matrícula daquele curso.

**4. Na Meta, escolha a etapa pelo prazo.** Com Lead Ads, envie todas as etapas pela integração de CRM e otimize pela mais funda que caia em até 28 dias e tenha taxa entre 1% e 40% ([Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration)). Com lead de site, mande a matrícula pela API de Conversões no mesmo dia em que ela é paga, nunca em lote mensal: um evento com mais de 7 dias derruba o lote inteiro ([Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event)). Como a janela de atribuição vai até 7 dias do clique ([Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign-group)), otimize pela etapa mais funda que costuma cair nesse prazo e trate a matrícula como medida, não como sinal de lance.

**5. Meça o que ficou de fora.** A parte das matrículas que passou da janela continua existindo. Ela entra na conta de custo por matrícula da instituição, mesmo sem chegar à plataforma.

## Quando isso não tem conserto?

**Matrícula depois de 90 dias do clique.** O Google não importa ([Google Ads Ajuda](https://support.google.com/google-ads/answer/15081888?hl=pt-BR)), e não há configuração que mude isso. Com campanha de outubro, parte do ciclo fica de fora por definição.

**Lead sem identificador.** Telefone para a central, conversa no WhatsApp, visita ao polo sem formulário: sem `gclid` e sem dado de contato com consentimento, a matrícula não casa com clique nenhum. O casamento por e-mail ou telefone com hash recupera parte, quando o aluno usa o mesmo contato no anúncio e na matrícula.

**Volume baixo.** Curso com poucas matrículas por mês não alimenta lance automático por matrícula. Nesse caso, otimizar pela etapa anterior com mais volume é a escolha racional, declarada como substituta.

**Aluno menor de idade.** Curso de idiomas, pré-vestibular e ensino técnico captam menores. A LGPD, no art. 14, manda tratar dado de criança e de adolescente *"em seu melhor interesse"*, e o § 1º exige, para criança, *"consentimento específico e em destaque dado por pelo menos um dos pais ou pelo responsável legal"* ([Lei nº 13.709/2018, Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), lida em 01/12/2026). Mandar dado desse aluno a uma plataforma de anúncio exige revisão jurídica antes, não depois.

Na Precisian, o lead do CRM (RD Station), os cliques e o gasto do Google Ads e da Meta e o sistema acadêmico e financeiro, que entra no lake como conexão adicional, ficam no mesmo data lake isolado por cliente, na infraestrutura da Precisian. A definição de "matrícula paga" e a ligação lead → matrícula ficam escritas e versionadas na camada semântica, e a IA, o BI ou a automação da instituição consultam por MCP, API ou BI direto. A automação da instituição que envia a matrícula às plataformas pode ler essa definição pela API. O panorama do segmento está em [dados de marketing na educação](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-educacao/).

## O que este artigo não cobre?

Não traz o passo a passo de tela do Google Ads nem do Gerenciador de Eventos, que muda com frequência; as páginas oficiais citadas são a referência. Não cobre TikTok nem LinkedIn. E não traz a distribuição de dias entre clique e matrícula no setor, porque nenhuma fonte primária a publica; ela existe no histórico de cada instituição.

Para uma campanha de captação que otimiza envio de formulário, a medida que define o projeto é quantos dias separam o clique da matrícula paga nas matrículas do último ciclo. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=conversao-offline-de-matricula&utm_content=texto), sem compromisso de contrato.
