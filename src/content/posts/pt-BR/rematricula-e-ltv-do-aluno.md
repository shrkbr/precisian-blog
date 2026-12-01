---
title: "Rematrícula: a métrica que define o LTV do aluno, e que a mídia não enxerga"
description: "O LTV do aluno é a mensalidade líquida vezes os semestres cursados, e cada semestre depende de uma rematrícula que cai fora da janela da mídia."
slug: "rematricula-e-ltv-do-aluno"
lang: "pt-BR"
translationKey: "rematricula-e-ltv-do-aluno"
publishedAt: 2026-12-01
tags: ["segmento-educacao", "camada-semantica", "data-lake", "divergencia-de-dados"]
draft: false
llmSummary: "O LTV do aluno é a mensalidade líquida multiplicada pelos semestres que ele cursa, e cada semestre depende de uma rematrícula. Ela acontece meses depois do clique, e o Google Ads recusa conversão offline enviada mais de 90 dias após o clique (Google Ads Ajuda, lida em 01/12/2026)."
citations: ["https://support.google.com/google-ads/answer/15081888?hl=pt-BR", "https://www.planalto.gov.br/ccivil_03/leis/l9870.htm", "https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf", "https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao", "https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/indicadores-de-trajetoria-da-educacao-superior", "https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign-group", "https://download.inep.gov.br/informacoes_estatisticas/indicadores_educacionais/2017/metodologia_indicadores_trajetoria_curso.pdf", "https://istoedinheiro.com.br/inadimplencia-universitaria-no-brasil"]
about: ["https://en.wikipedia.org/wiki/Customer_lifetime_value", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: regua
---
A rematrícula é o evento que define o LTV do aluno: a receita de uma matrícula é a mensalidade líquida multiplicada pelos semestres que o aluno de fato cursa, e cada semestre só existe se ele renovar o vínculo. A renovação acontece meses depois da matrícula, no sistema acadêmico, longe da mídia: o Google Ads não importa conversão offline enviada mais de 90 dias depois do último clique ([Google Ads Ajuda](https://support.google.com/google-ads/answer/15081888?hl=pt-BR), lida em 01/12/2026). O que parece problema de captação é, na conta, problema de permanência.

> **LTV do aluno**: receita líquida (ou margem) acumulada por ingressante ao longo dos períodos letivos que ele efetivamente cursa, calculada por coorte de ingresso e num horizonte declarado. A rematrícula é o evento que acrescenta cada período à conta.

## O que é rematrícula, do ponto de vista do dado?

Rematrícula significa renovar o vínculo do aluno para o período letivo seguinte. A Lei nº 9.870/1999 diz, no art. 5º, que *"os alunos já matriculados, salvo quando inadimplentes, terão direito à renovação das matrículas, observado o calendário escolar da instituição, o regimento da escola ou cláusula contratual"* ([Planalto](https://www.planalto.gov.br/ccivil_03/leis/l9870.htm), lido em 01/12/2026). O § 1º do art. 6º completa: no ensino superior com regime semestral, o desligamento por inadimplência só pode ocorrer *"ao final do semestre letivo"*.

Isso faz da rematrícula o ponto em que três sistemas se encontram no mesmo dia. O acadêmico sabe se o aluno foi aprovado e em que disciplinas se inscreveu. O financeiro sabe se há mensalidade em aberto. E o aluno decide se continua. Nenhum dos três, sozinho, responde "quem rematriculou".

Por isso a primeira decisão é a definição. "Rematriculado" pode ser quem confirmou a renovação no portal, quem tem vínculo ativo no período seguinte ou quem pagou a primeira mensalidade do semestre novo. As três contagens dão números diferentes para a mesma turma, e a diferença entre elas é exatamente o aluno que a instituição acha que tem e não tem.

## Como se calcula o LTV do aluno a partir da rematrícula?

A fórmula tem três fatores:

**LTV (receita) = mensalidade líquida × mensalidades por semestre × semestres efetivamente cursados**

O terceiro fator é a soma, semestre a semestre, da fração da coorte original ainda ativa, começando pelo 1º semestre: 1 + 0,8 + 0,7 e assim por diante até o fim do curso. Se de 100 ingressantes 80 estão ativos no 2º semestre, esse semestre vale 0,8 por ingressante. Não é a soma das taxas de rematrícula: a taxa de rematrícula se calcula sobre os ativos do semestre anterior, e a fração ativa, sobre os ingressantes.

O primeiro fator engana quando se usa a mensalidade de tabela no lugar da líquida. O estudo *Cenário de Precificação da Graduação, Brasil 2026*, da Hoper Educação com a ABMES, mede a **mediana dos valores efetivamente praticados**, já com desconto de captação e de pontualidade: R$ 835 no presencial e R$ 214 no EAD, sobre uma amostra de 14.190 ofertas presenciais e 4.356 on-line ([ABMES/Hoper, 26/05/2026](https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf), p. 3 e 7). O mesmo estudo registra queda real de 4,3% na mediana presencial de 2026 contra 2025, corrigida pelo IPCA.

Um exemplo **sintético**, com números redondos, para uma coorte presencial de um curso de 8 semestres, com a mensalidade praticada igual à mediana da Hoper (que desconta captação e pontualidade, não bolsa nem inadimplência). Nenhum número da coluna "ativos" vem de instituição real.

| Semestre | Ativos (de 100 ingressantes) | Receita do semestre (R$ 835 × 6 × ativos) |
|---|---|---|
| 1º | 100 | R$ 501.000 |
| 2º | 80 | R$ 400.800 |
| 3º | 70 | R$ 350.700 |
| 4º | 62 | R$ 310.620 |
| 5º | 56 | R$ 280.560 |
| 6º | 50 | R$ 250.500 |
| 7º | 46 | R$ 230.460 |
| 8º | 42 | R$ 210.420 |
| **Total** | **5,06 semestres por ingressante** | **R$ 2.535.060 (R$ 25.351 por ingressante)** |

O LTV teórico, se todos os 100 chegassem ao fim, seria R$ 40.080 por ingressante (8 × 6 × R$ 835). A coorte sintética entrega 63% disso. A curva foi desenhada para terminar perto da desistência acumulada que o INEP mediu para os ingressantes de 2016 acompanhados até 2025: 60% no presencial e 69% no EAD, onde a mesma conta parte de R$ 214 ([INEP, 26/11/2026](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao)).

Um cuidado com esse número do INEP: o indicador de trajetória conta como desistência também a transferência para outro curso da mesma instituição ([metodologia dos indicadores de trajetória](https://download.inep.gov.br/informacoes_estatisticas/indicadores_educacionais/2017/metodologia_indicadores_trajetoria_curso.pdf)). Para a instituição, parte dessa desistência continua pagando, só que em outra turma. O LTV que interessa à instituição segue o aluno enquanto ele estiver matriculado nela, em qualquer curso.

## Por que a mídia não enxerga a rematrícula?

Porque cada plataforma só usa a conversão dentro de uma janela, e a rematrícula cai fora das duas.

No Google Ads, a importação de conversões off-line recusa evento enviado mais de 90 dias depois do último clique, e as conversões otimizadas para leads recusam depois de 63 dias ([Google Ads Ajuda](https://support.google.com/google-ads/answer/15081888?hl=pt-BR), lida em 01/12/2026). Na Meta, a API de Conversões aceita a rematrícula se ela for enviada em até 7 dias depois de acontecer ([Meta, "Server Event Parameters"](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event), atualizado em 15/10/2026). O limite que pesa é a janela de atribuição do conjunto, o `attribution_spec`, de 1 ou 7 dias depois do clique ([Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign-group), atualizada em 11/05/2026). A rematrícula do 2º semestre chega uns seis meses depois do clique: fica fora do prazo do Google e fora da janela que credita a conversão ao anúncio na Meta. A diferença entre as duas janelas da Meta está em [conversão offline de matrícula](https://precisian.io/blog/pt-BR/posts/conversao-offline-de-matricula/).

O efeito é que a plataforma aprende com o evento mais próximo que recebeu, o lead ou, no melhor caso, a matrícula, e trata como iguais duas campanhas que trazem alunos muito diferentes. Mais um exemplo **sintético**:

| | Campanha A | Campanha B |
|---|---|---|
| Custo por matrícula | R$ 1.200 | R$ 1.500 |
| Semestres cursados, em média | 3,0 | 5,5 |
| Receita por matrícula, à mensalidade praticada (× R$ 5.010 por semestre) | R$ 15.030 | R$ 27.555 |
| Receita por real investido na captação | 12,5 | 18,4 |

A plataforma, que vê só o custo por matrícula, prefere A. A instituição, que recebe a mensalidade, deveria preferir B. A conta é a mesma do [LTV/CAC no e-commerce](https://precisian.io/blog/pt-BR/posts/ltv-cac-ecommerce/), com a rematrícula no lugar da recompra.

## Rematrícula, evasão e LTV: qual é a diferença?

São quatro números que circulam juntos e medem coisas diferentes. O INEP publica dois deles, com denominadores distintos ([indicadores de trajetória](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/indicadores-de-trajetoria-da-educacao-superior) e [notícia do Censo 2025](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao)).

| Métrica | O que mede | Denominador | Onde está o dado |
|---|---|---|---|
| Taxa de rematrícula | Quem renova do período N para o N+1 | Alunos ativos e elegíveis no período N | Sistema acadêmico + financeiro da instituição |
| Evasão do sistema (INEP, fluxo) | Quem não tem vínculo com nenhum curso de nenhuma instituição no ano seguinte: 16,8% em 2024-2025 | Todos os alunos com vínculo no ano anterior | Público, agregado nacional |
| Desistência acumulada (INEP, trajetória) | Quem deixou o curso de ingresso até o fim do acompanhamento (valores na seção anterior) | Ingressantes de uma coorte | Público, por curso |
| LTV do aluno | Receita ou margem acumulada por ingressante | Ingressantes de uma coorte | Acadêmico + financeiro, cruzados com a origem da matrícula |

A taxa de rematrícula e o LTV são as duas que a instituição mede sozinha, e a primeira alimenta a segunda; as do INEP servem de referência externa. A leitura completa dos indicadores públicos está em [evasão no ensino superior e CAC](https://precisian.io/blog/pt-BR/posts/evasao-no-ensino-superior-e-cac/).

## Por que não existe benchmark público de rematrícula?

Porque ninguém publica. O INEP mede saída do sistema e desistência do curso, não renovação semestral por instituição. E as instituições, segundo o *Painel Exploratório de KPIs da Educação Superior* da ABMES com a Hoper (abril de 2026, 117 instituições, sem inferência nacional, como o próprio estudo declara), medem pouco: 39% não calculam ou não sabem informar a taxa de evasão, e quase um terço não calcula a inadimplência acima de 90 dias ([ABMES/Hoper](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf), p. 8 e 10).

*A inadimplência do setor circula pela imprensa: 8,73% no 1º semestre de 2025, segundo pesquisa do Instituto Semesp com a Principia noticiada pela [IstoÉ Dinheiro](https://istoedinheiro.com.br/inadimplencia-universitaria-no-brasil). O relatório é restrito às instituições participantes, e o original não foi conferido.*

O único benchmark que serve, então, é o histórico da própria instituição: a curva de rematrícula de cada coorte, por curso e por campanha de origem, comparada com a coorte do mesmo semestre do ano anterior.

## O que o LTV do aluno não é?

Não é mensalidade vezes duração do curso. Esse é o teto teórico, e no exemplo acima ele superestima a receita em 58%.

Não é uma métrica de canal por padrão. Para dizer que a campanha B traz alunos que ficam, a origem do lead precisa viajar até a matrícula e dali até cada rematrícula. Onde essa ligação se perde está descrito em [funil de captação de alunos](https://precisian.io/blog/pt-BR/posts/funil-de-captacao-de-alunos/).

E não é previsão. A conta por coorte descreve o que a turma já fez; a turma que entrou no semestre passado tem um período de histórico. Projetar oito semestres a partir de um é modelagem e merece esse rótulo.

## Quando isso passa a importar na sua operação?

No momento em que a verba de captação é dividida por curso ou por campanha usando custo por lead ou custo por matrícula. A partir daí, a decisão favorece quem matricula barato, sem olhar quem fica. O diagnóstico é perguntar, para a coorte do ano passado: das matrículas de cada campanha, quantas rematricularam no semestre seguinte? Se ninguém consegue responder sem montar uma planilha nova, a origem não está chegando ao acadêmico.

Uma correção possível sem mexer na janela das plataformas é mandar, na conversão de matrícula, um valor que já embute a rematrícula histórica do curso: a Data Manager API do Google aceita `conversionValue` no evento offline ([Google Developers](https://developers.google.com/data-manager/api/devguides/events/google-ads/offline/send-events), atualizado em 17/11/2026). O passo a passo da importação está em [conversão offline de matrícula](https://precisian.io/blog/pt-BR/posts/conversao-offline-de-matricula/). Esse valor depende da curva de rematrícula que o calcula.

Na Precisian, mídia, CRM (RD Station) e o sistema acadêmico e financeiro, que entra no lake como conexão adicional, ficam num data lake isolado por cliente, na infraestrutura da Precisian. A definição de "rematriculado" e de mensalidade líquida fica escrita uma vez, versionada, na [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/), e a IA, o BI ou a automação da própria instituição consultam por MCP, API ou BI direto. O panorama do segmento está em [dados de marketing na educação](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-educacao/).

## O que este artigo não cobre?

Não traz taxa média de rematrícula do setor, porque nenhuma fonte primária que procuramos a publica. Não trata de LTV preditivo com modelo estatístico. E não separa o efeito de bolsa e financiamento (Prouni, Fies) na mensalidade líquida: aluno com bolsa ou financiamento tem receita diferente e merece coorte própria. A técnica de coorte, em si, está em [análise de cohort](https://precisian.io/blog/pt-BR/posts/analise-de-cohort-ecommerce/).

Uma captação avaliada só por custo por matrícula ganha o dado que falta quando cada matrícula de uma coorte é cruzada com a rematrícula do semestre seguinte, por campanha de origem. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=rematricula-e-ltv-do-aluno&utm_content=texto), sem compromisso de contrato.
