---
title: "Dados na educação: captação, evasão e o número que o CRM não fecha"
description: "A captação de alunos é medida em lead e a instituição vive de aluno que fica: 69% dos ingressantes de 2016 no EAD desistiram do curso até 2025 (INEP)."
slug: "dados-de-marketing-na-educacao"
lang: "pt-BR"
translationKey: "dados-de-marketing-na-educacao"
publishedAt: 2026-12-01
tags: ["segmento-educacao", "camada-semantica", "data-lake", "divergencia-de-dados", "dados-para-ia"]
draft: false
llmSummary: "IES privadas medem a captação em lead e vivem de aluno que paga e fica. Pelo INEP, 69% dos ingressantes de 2016 no EAD e 60% no presencial desistiram do curso até 2025; num painel ABMES/Hoper (abr/2026, 117 IES), 70% não calculam ou não sabem informar a captação contra o mesmo mês do ano anterior."
citations: ["https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_superior_2025.pdf", "https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao", "https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/pretos-pardos-e-indigenas-sao-maioria-em-universidades-federais", "https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/indicadores-de-fluxo-da-educacao-superior", "https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf", "https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf", "https://www.semesp.org.br/wp-content/uploads/2026/03/mapa-do-ensino-superior-2026.pdf", "https://support.google.com/google-ads/answer/15081888?hl=pt-BR", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign-group", "https://www.gov.br/mec/pt-br/assuntos/noticias/2026/janeiro/resultados-do-enem-2025-serao-divulgados-em-16-1", "https://developers.rdstation.com/reference/crm-v1-deals", "https://developers.rdstation.com/reference/crm-v2-list-deals", "https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/censo-da-educacao-superior", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"]
about: ["https://pt.wikipedia.org/wiki/Ensino_superior_no_Brasil", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
Dados de marketing na educação medem a captação em lead, e a instituição privada vive de aluno que paga e fica. Segundo o INEP, dos ingressantes de 2016 acompanhados até 2025, 69% desistiram do curso de ingresso no ensino a distância e 60% no presencial ([INEP, 26/11/2026](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao)). O número que o CRM não fecha é a matrícula paga e a rematrícula, que vivem no sistema acadêmico e no financeiro. O problema que parece de captação começa na ligação entre sistemas.

> **Dados de marketing na educação**: o conjunto formado por mídia, site, CRM e sistema acadêmico e financeiro de uma instituição de ensino, ligado por definições escritas de lead, matrícula paga, rematrícula e mensalidade líquida, de modo que o custo de captar possa ser comparado com o aluno que de fato paga e permanece.

## Quais números do setor um diretor de captação precisa conhecer?

São uma dúzia, quase todos do Censo da Educação Superior 2025, que o INEP divulgou em 26/11/2026 ([Notas Estatísticas](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_superior_2025.pdf) e [notícia de divulgação](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao)), mais o estudo de preço da Hoper com a ABMES ([26/05/2026](https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf)) e o Mapa do Ensino Superior do Instituto Semesp ([2026](https://www.semesp.org.br/wp-content/uploads/2026/03/mapa-do-ensino-superior-2026.pdf)).

| Indicador | Número | O que mede | Fonte |
|---|---|---|---|
| Matrículas na graduação, 2025 | 10.639.174 | Vínculos em curso de graduação (uma pessoa pode ter dois) | INEP, Censo 2025 |
| Participação da rede privada | 80,5% das matrículas | Graduação, 2025 | INEP, Notas, p. 25 |
| Ingressantes, 2025 | 5.176.829 (4.589.046 na rede privada) | Ingresso total na graduação no ano | INEP, Censo 2025 |
| Ingressantes a distância | 66,3% (eram 23,8% em 2015) | Participação do EAD no ingresso | INEP, Notas, p. 21 |
| Vagas na rede privada | 24.905.526 (96,1% das vagas) | Vagas de graduação oferecidas, 2025 | INEP, Notas, p. 17 |
| Ocupação de vagas novas | 22,2% (privada com fins) · 18,8% (sem fins) | Vagas novas ocupadas, 2025 | INEP, Notas, p. 18 |
| Evasão do sistema | 16,8% (2024-2025) | Alunos sem vínculo com nenhum curso no ano seguinte | INEP, indicadores de fluxo |
| Desistência acumulada | 60% presencial · 69% EAD | Ingressantes de 2016 que deixaram o curso de ingresso até 2025 | INEP, notícia de 26/11/2026 |
| Conclusão acumulada | 43% pública · 35% privada | Mesma coorte | INEP, notícia de 26/11/2026 |
| Prouni e Fies | 455,7 mil e 156,7 mil em 2025 | Matriculados na rede privada pelo programa, segundo o MEC (a notícia não diz se é estoque ou ingresso) | INEP, notícia de 27/11/2026 |
| Mensalidade mediana praticada | R$ 835 presencial · R$ 214 EAD (2026) | Mediana com desconto de captação e de pontualidade | ABMES/Hoper |
| Concentração | 1,4% das mantenedoras reúnem 47,1% dos estudantes | Base Censo 2024 | Semesp, Mapa 2026, p. 4 |

A tabela diz três coisas. A rede privada ocupou cerca de um quinto das vagas novas, então a disputa é por aluno; o detalhe está em [Censo da Educação Superior: os números que importam para quem capta alunos](https://precisian.io/blog/pt-BR/posts/censo-da-educacao-superior-numeros/). A captação migrou para o EAD, que tem a mensalidade mais baixa (R$ 214, segundo a [Hoper](https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf)) e a maior desistência. E a maior parte dos ingressantes não termina o curso em que entrou, o que decide se o custo de captar se paga.

Os números de Prouni e Fies vêm do texto do MEC na [notícia de 27/11/2026](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/pretos-pardos-e-indigenas-sao-maioria-em-universidades-federais), sem tabela de apoio; a evasão do sistema vem da série de [indicadores de fluxo](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/indicadores-de-fluxo-da-educacao-superior) do INEP.

## Quais são os problemas de dado na captação de alunos?

Cinco, e nenhum deles se resolve dentro de um sistema só.

**1. O CPL elege a campanha errada.** O custo por lead premia a campanha que traz contato barato, e o contato barato pode ser o que não matricula. O custo que importa é por matrícula paga, que está em outro sistema. Não existe benchmark público primário de custo por matrícula no Brasil; procuramos em INEP, Semesp, ABMES e Hoper e não encontramos.

**2. O funil perde a chave.** Lead, inscrição, prova, matrícula e primeira mensalidade vivem em sistemas diferentes, cada um com seu identificador. Parte da queda entre uma etapa e outra é registro que não casou, não candidato que desistiu.

**3. O CRM mede esforço de venda.** No RD Station CRM, a negociação ganha é marcada pelo campo `win` = `true` na API v1 ([RD Station Developers](https://developers.rdstation.com/reference/crm-v1-deals), atualizado em 30/09/2025) e pelo `status` = `won` na API v2 ([RD Station Developers](https://developers.rdstation.com/reference/crm-v2-list-deals), atualizado em 22/04/2026). Ganha, para o CRM, é a venda que o consultor fechou; o pagamento da mensalidade fica no financeiro. O que a IA lê desse CRM está em [MCP do RD Station](https://precisian.io/blog/pt-BR/posts/mcp-do-rd-station/).

**4. A evasão encurta a receita que paga a captação.** A matrícula vale os semestres que o aluno cursa, e a desistência acumulada da tabela acima mostra que a maioria não cursa todos. A taxa do INEP inclui a troca de curso dentro da mesma instituição, então superestima a perda de receita, mas não muda a direção. Um custo de captação "barato" com aluno que sai no primeiro semestre é caro.

**5. O calendário engana a comparação.** A captação anda pelo Enem, pelo Sisu e pelo Prouni, que mudam de data a cada ano. O resultado do Enem 2025 saiu numa sexta-feira, 16/01/2026 ([MEC](https://www.gov.br/mec/pt-br/assuntos/noticias/2026/janeiro/resultados-do-enem-2025-serao-divulgados-em-16-1)); o do Enem 2026 sai numa segunda, 18/01/2027 ([INEP](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/resultados-do-enem-serao-divulgados-em-18-de-janeiro)). Comparar janeiro com janeiro compara pontos diferentes do ciclo.

## O que as instituições ainda não medem?

O *Painel Exploratório de KPIs da Educação Superior*, da ABMES com a Hoper Educação, ouviu 117 instituições entre novembro de 2025 e janeiro de 2026 e declara que é exploratório, sem inferência para o país ([ABMES/Hoper, abril de 2026](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf), p. 3). Nessa amostra:

- 70% não calculam ou não sabem informar a variação da captação contra o mesmo mês do ano anterior ([p. 6](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf));
- 39% não calculam ou não sabem informar a taxa de evasão ([p. 8](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf));
- quase um terço não calcula ou não sabe informar a inadimplência acima de 90 dias ([p. 10](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf)).

A leitura do próprio painel é que as instituições respondentes *"estão mais estruturadas para o monitoramento de perdas (evasão e inadimplência) do que para indicadores de crescimento"* ([p. 14](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf)). Para quem decide verba de mídia, a pergunta de crescimento, "quanto a captação deste ciclo rende em relação ao anterior", é, nessa amostra, a que tem menos dado por trás.

E há números que ninguém publica. Não encontramos fonte primária para custo por matrícula, custo por lead, taxa de lead para matrícula ou taxa de rematrícula na educação brasileira. O que circula vem de consultoria ou fornecedor, sem metodologia que se possa conferir. A consequência prática é que o único benchmark útil para uma instituição é o próprio histórico, comparado ciclo com ciclo.

Até a evasão, que tem número público, chega em três medidas que não se comparam: 16,8% de saída do sistema em um ano ([INEP, fluxo](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/indicadores-de-fluxo-da-educacao-superior)), 41,6% de evasão anual no EAD em 2024 segundo o Semesp, com fórmula não publicada ([Mapa 2026](https://www.semesp.org.br/wp-content/uploads/2026/03/mapa-do-ensino-superior-2026.pdf), p. 57), e a desistência acumulada da coorte do INEP, na tabela do início. Os três estão certos e respondem perguntas diferentes.

## Quais perguntas passam a ter resposta quando as fontes se ligam?

As que diretor de captação, de marketing e CFO fazem toda semana e hoje respondem por planilha:

| Pergunta | Fontes que precisam estar juntas |
|---|---|
| Qual campanha traz aluno que rematricula? | Mídia, CRM (origem), sistema acadêmico |
| Qual curso tem o pior custo por matrícula paga? | Mídia por curso, financeiro |
| Qual polo tem o pior custo por matrícula? | Mídia com região, CRM, sistema acadêmico |
| Onde a bolsa troca aluno pagante por bolsista? | Financeiro, sistema acadêmico, mídia |
| A queda do mês é de captação ou de calendário? | Série diária de matrícula, calendário do Enem, Sisu e Prouni |
| A matrícula paga está chegando às plataformas de mídia? | CRM, financeiro, Google Ads, Meta |

A última pergunta tem resposta documentada e limites duros. O Google Ads não importa conversão offline enviada mais de 90 dias depois do último clique, ou 63 dias nas conversões otimizadas para leads ([Google Ads Ajuda](https://support.google.com/google-ads/answer/15081888?hl=pt-BR), lida em 01/12/2026). Na API de Conversões da Meta, o prazo de 7 dias conta da matrícula até o envio: o `event_time` *"can be up to 7 days before you send an event"* ([Meta](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event), atualizada em 15/10/2026). Uma matrícula paga 40 dias depois do lead e enviada no mesmo dia é aceita. O que decide se ela é creditada ao anúncio é a janela de atribuição do conjunto, o `attribution_spec`, que combina *"click-through or view-through windows of 1 day or 7 days"* ([Marketing API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign-group), atualizada em 11/05/2026); e a otimização por etapa de CRM, que alcança 28 dias, vale só para Lead Ads. A matrícula paga cabe no Google; na Meta, chega, mas fica fora da janela que credita a conversão ao anúncio.

## Como é a solução, sem trocar de CRM nem de sistema acadêmico?

Ligando as fontes que já existem e escrevendo, uma vez, o que cada palavra quer dizer.

**As fontes.** Mídia (Google Ads, Meta, TikTok), GA4, CRM (RD Station ou outro) e o sistema acadêmico e financeiro, onde estão matrícula paga, rematrícula, bolsa e inadimplência. O CRM e o acadêmico não precisam ser trocados; precisam compartilhar uma chave, como CPF ou e-mail normalizado, registrada no momento do lead.

**As definições.** Matrícula paga é o registro com primeira mensalidade compensada. Origem é a campanha do primeiro lead do candidato no ciclo. Rematriculado é quem tem vínculo ativo e mensalidade paga no período seguinte. Mensalidade líquida desconta bolsa, desconto de captação e inadimplência. Cada regra tem versão e data, para que a série histórica saiba quando a regra mudou. Esse registro é o que se escreve numa [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/).

**O consumo.** A pergunta é feita na IA, no BI ou na automação que a instituição já usa. A IA que lê a definição devolve o mesmo número para o diretor de captação e para o CFO; a que não lê escolhe o campo mais parecido com "matrícula" em cada sistema.

Na Precisian, essas fontes ficam num data lake isolado por cliente, na infraestrutura da Precisian, com o sistema acadêmico e o financeiro entrando como conexão adicional. As definições do segmento ficam versionadas na camada semântica, e a IA, o BI ou a automação da instituição consultam por MCP, API ou BI direto. A Precisian não vende painel, relatório nem leitura, e não opera mídia. A infraestrutura é nossa, o dado é seu. Você acessa a qualquer momento e, se sair, leva tudo.

## O que dados de marketing na educação não são?

Não são o relatório do Censo. O Censo mede o sistema inteiro, uma vez por ano. Ele conta inscritos por curso (nos microdados, `QT_INSCRITO_TOTAL`), mas não tem lead e não liga inscrito a pagante; a captação acontece dentro de cada instituição, toda semana.

Não são dado pedagógico. Nota, frequência e desempenho por disciplina são outro domínio, com outro dono, ainda que a evasão ligue os dois.

E não são nota individual de candidato. As perguntas acima são agregadas por campanha, curso, polo, canal e coorte. Quando a instituição capta menores (idiomas, pré-vestibular, ensino técnico), a LGPD manda tratar o dado de criança e de adolescente *"em seu melhor interesse"* e exige, para criança, consentimento específico de pelo menos um dos pais ou do responsável (art. 14, [Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), lida em 01/12/2026).

## O que cada texto desta série responde?

Esta página é o ponto de partida da série sobre dados na educação. Cada texto responde uma pergunta:

- [Custo por matrícula](https://precisian.io/blog/pt-BR/posts/custo-por-matricula/): por que o CPL baixo e o custo por matrícula paga elegem campanhas diferentes, e como calcular o segundo sem benchmark público.
- [Funil de captação de alunos](https://precisian.io/blog/pt-BR/posts/funil-de-captacao-de-alunos/): em que sistema mora cada uma das cinco etapas, do lead à primeira mensalidade, e por que parte do vazamento é chave perdida.
- [Censo da Educação Superior em números](https://precisian.io/blog/pt-BR/posts/censo-da-educacao-superior-numeros/): os números do Censo 2025 que pesam na captação, com a sobra de vagas da rede privada no centro.
- [Evasão no ensino superior e CAC](https://precisian.io/blog/pt-BR/posts/evasao-no-ensino-superior-e-cac/): por que as três taxas de evasão publicadas (fluxo do INEP, anual do Semesp e trajetória do INEP) não são o mesmo indicador, e como a evasão encurta o tempo em que o aluno paga o custo de captá-lo.
- [CRM educacional](https://precisian.io/blog/pt-BR/posts/crm-educacional-dados/): o que o CRM registra pela documentação, e por que negociação ganha não é aluno.
- [Rematrícula e LTV do aluno](https://precisian.io/blog/pt-BR/posts/rematricula-e-ltv-do-aluno/): como a rematrícula define a receita de cada matrícula, e por que ela chega depois do prazo do Google e fora da janela de atribuição da Meta.
- [Sazonalidade da captação](https://precisian.io/blog/pt-BR/posts/sazonalidade-da-captacao-de-alunos/): por que comparar mês com mês engana, e como comparar ciclo com ciclo na mesma semana relativa ao resultado do Enem.
- [Conversão offline de matrícula](https://precisian.io/blog/pt-BR/posts/conversao-offline-de-matricula/): como mandar a matrícula paga ao Google Ads e à Meta, com os prazos e campos de cada documentação.
- [IA na captação de alunos](https://precisian.io/blog/pt-BR/posts/ia-na-captacao-de-alunos/): oito perguntas de captação que a IA responde quando a definição está escrita, e as fontes que cada uma exige.

## Quando isso passa a importar na sua operação?

Quando a verba de captação é dividida por curso, polo ou campanha olhando custo por lead, e a matrícula paga e a rematrícula não aparecem na mesma tabela. O teste é uma pergunta: das matrículas pagas do último ciclo, quantas vieram de cada campanha, e quantas rematricularam? Quando a resposta depende de quem monta a planilha, a ligação entre os sistemas não existe.

O peso disso cresce com o EAD. Com dois terços dos ingressantes entrando a distância em 2025 ([INEP, Notas Estatísticas](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_superior_2025.pdf), p. 21), mensalidade mediana de R$ 214 em 2026 ([ABMES/Hoper](https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf)) e a maior desistência entre os formatos, a margem entre o custo de captar e a receita do aluno é estreita, e cada erro de medida pesa nela.

## O que este artigo não cobre?

Não trata da educação básica, cuja captação segue outro calendário e outro comprador. Não traz benchmark de custo por matrícula, porque não há fonte primária que o publique. Não discute regulação do EAD além do que o Censo registra. E não traz case com número: os exemplos numéricos da série são sintéticos e declarados como tal.

Para quem vende curso pela Hotmart, venda, comissão e reembolso saem da API explicada em [API da Hotmart](https://precisian.io/blog/pt-BR/posts/api-da-hotmart/).

Para uma captação avaliada por custo por lead, o começo é pôr matrícula paga e rematrícula na mesma linha da campanha que trouxe o aluno. [Veja a pergunta deste post respondida sobre um lake de verdade](https://precisian.io/demonstracao?utm_source=blog&utm_medium=cta&utm_campaign=dados-de-marketing-na-educacao&utm_content=texto), sem compromisso de contrato.
