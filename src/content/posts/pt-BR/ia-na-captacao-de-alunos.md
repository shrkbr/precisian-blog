---
title: "IA na captação de alunos: as perguntas que ela responde quando o dado tem significado"
description: "A IA responde qual campanha traz aluno que rematricula quando mídia, CRM e sistema acadêmico seguem uma definição única. Oito perguntas e as fontes de cada."
slug: "ia-na-captacao-de-alunos"
lang: "pt-BR"
translationKey: "ia-na-captacao-de-alunos"
publishedAt: 2026-12-01
tags: ["segmento-educacao", "dados-para-ia", "mcp", "camada-semantica", "alucinacao-de-metrica"]
draft: false
llmSummary: "A IA responde perguntas de captação, como qual campanha traz aluno que rematricula, quando mídia, CRM e sistema acadêmico seguem uma definição escrita. Num teste de abril de 2026 com dados de varejo, dar as definições ao modelo elevou a acurácia de 45,5–50,5% para 67,7–68,7% (Rumiantsau e Fokeev)."
citations: ["https://arxiv.org/abs/2604.25149", "https://developers.rdstation.com/reference/crm-v1-deals", "https://developers.rdstation.com/reference/crm-v2-list-deals", "https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/pretos-pardos-e-indigenas-sao-maioria-em-universidades-federais", "https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao", "https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf", "https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf", "https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_superior_2025.pdf", "https://cetic.br/pt/noticia/tic-educacao-2025-mostra-que-8-em-cada-10-escolas-brasileiras-debatem-impacto-do-uso-de-telas-na-saude-mental-dos-alunos/", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: newsletter
---
A IA na captação de alunos responde às perguntas que a instituição de fato decide (qual campanha traz aluno que rematricula, qual polo tem o pior custo por matrícula paga, onde a bolsa troca aluno pagante por bolsista) quando mídia, CRM e sistema acadêmico seguem uma definição escrita de lead, matrícula e aluno. Sem a definição, ela calcula certo sobre a regra errada. Num teste de abril de 2026 com três modelos, sobre um conjunto de dados de varejo, dar as definições de negócio como contexto elevou a acurácia de 45,5–50,5% para 67,7–68,7% ([Rumiantsau e Fokeev, 2026](https://arxiv.org/abs/2604.25149)). O gargalo parece ser o modelo e está na definição.

> **Pergunta de captação respondível**: pergunta de negócio cuja resposta exige juntar pelo menos duas fontes (mídia, CRM, sistema acadêmico, financeiro) e que só tem resposta única quando as palavras dela, como "matrícula", "aluno pagante" e "origem", estão definidas por escrito num lugar que a IA lê antes de calcular.

## Como a IA chega a uma resposta errada sobre matrícula?

Pelo caminho mais curto até um campo com nome parecido. Um agente com acesso ao CRM por MCP, perguntado "quantas matrículas a campanha de Direito gerou em outubro?", procura o que no CRM se parece com matrícula. Na API v2 do RD Station CRM, a negociação tem o campo `status`, que vale `won` quando foi ganha, além de `lost`, `ongoing` e `paused` ([RD Station Developers, "Listar negociações"](https://developers.rdstation.com/reference/crm-v2-list-deals), atualizado em 22/04/2026); na API v1, o equivalente é o campo `win` = `true` ([v1](https://developers.rdstation.com/reference/crm-v1-deals)). O agente conta as negociações `won` e devolve um número.

O número é aritmeticamente correto e responde outra pergunta. Negociação ganha é o registro do vendedor; matrícula paga é o pagamento da primeira mensalidade, que está no sistema financeiro. Entre uma e outra ficam o boleto que não foi pago, a desistência antes do início das aulas e a matrícula feita direto na secretaria, sem negociação no CRM. É o fenômeno descrito em [alucinação de métrica](https://precisian.io/blog/pt-BR/posts/alucinacao-de-metrica/): o modelo não inventou o dado, adivinhou a regra. O que o CRM do RD Station expõe à IA está em [MCP do RD Station](https://precisian.io/blog/pt-BR/posts/mcp-do-rd-station/), e o que ele registra e deixa de registrar sobre o aluno, em [CRM educacional](https://precisian.io/blog/pt-BR/posts/crm-educacional-dados/).

## Quais perguntas de captação a IA responde, e o que cada uma exige?

Oito perguntas que diretor de captação, de marketing e CFO de instituição privada fazem. Para cada uma, as fontes que precisam estar juntas e a definição sem a qual a IA erra.

| Pergunta | Fontes exigidas | Definição que precisa existir | Como a IA erra sem ela |
|---|---|---|---|
| 1. Qual campanha traz aluno que rematricula? | Mídia, CRM (origem do lead), acadêmico | "Rematriculado" e "origem" | Usa a conversão da plataforma, que é o lead |
| 2. Qual curso tem o pior custo por matrícula paga? | Mídia por curso, financeiro | "Matrícula paga" | Conta negociação ganha ou inscrição |
| 3. Qual polo tem o pior custo por matrícula? | Mídia com região, CRM, acadêmico | Polo do lead ou polo da matrícula | Atribui ao polo errado o aluno que mudou de polo |
| 4. Onde a bolsa troca pagante por bolsista? | Financeiro, acadêmico, mídia | Mensalidade líquida; tipos de bolsa e desconto | Soma bolsista integral com pagante |
| 5. A queda do mês é de captação ou de calendário? | Série diária de matrícula, calendário do Enem, Sisu e Prouni | Semana relativa ao evento-âncora | Compara mês civil com mês civil |
| 6. Quanto da verba foi para lead que não chegou à prova? | Mídia, CRM com etapas | Etapas do funil com nome fixo | Trata lead e inscrito como sinônimos |
| 7. Qual canal traz aluno que fica inadimplente? | Financeiro, CRM | Inadimplência (prazo de atraso) | Confunde atraso de dias com inadimplência |
| 8. EAD ou presencial: onde a mídia rende mais aluno que conclui? | Mídia, acadêmico por coorte | Coorte de ingresso e conclusão | Compara matrícula de anos diferentes |

## Por que cada pergunta precisa de mais de uma fonte?

Porque cada sistema guarda um pedaço do aluno. As quatro primeiras mostram isso com números públicos.

**Perguntas 1 e 8: o aluno que fica.** Segundo o INEP, a desistência acumulada dos ingressantes de 2016 acompanhados até 2025 foi de 69% nos cursos a distância e 60% nos presenciais ([INEP, 26/11/2026](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao)). Uma campanha avaliada só até a matrícula ignora a maior parte do que acontece com o aluno depois dela. A conta de quanto isso vale em receita está em [rematrícula e LTV do aluno](https://precisian.io/blog/pt-BR/posts/rematricula-e-ltv-do-aluno/).

**Pergunta 2: o pagamento.** A plataforma de mídia vê o lead; o CRM vê a negociação; só o financeiro vê a primeira mensalidade paga. Por que o custo por lead engana está em [custo por matrícula](https://precisian.io/blog/pt-BR/posts/custo-por-matricula/).

**Pergunta 4: a bolsa.** Segundo o MEC, 455,7 mil alunos foram matriculados em instituições privadas pelo Prouni em 2025, sem dizer se é estoque ou ingresso do ano. O Fies, com 156,7 mil, é financiamento: o aluno Fies paga, então ele fica fora da troca entre bolsista e pagante, mas pede coorte própria ([INEP, 27/11/2026](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/pretos-pardos-e-indigenas-sao-maioria-em-universidades-federais)). Além deles, há bolsa institucional e desconto de captação: o estudo de precificação da Hoper com a ABMES mede a mediana já com desconto de captação e de pontualidade, R$ 835 no presencial e R$ 214 no EAD em 2026 ([ABMES/Hoper, 26/05/2026](https://abmes.org.br/arquivos/pesquisas/Cenario-preficicacao-26052026.pdf)). Matrícula com bolsa integral e matrícula pagante entram no mesmo total se ninguém escreveu a diferença.

**Pergunta 7: a inadimplência.** O *Painel Exploratório de KPIs* da ABMES com a Hoper trata o indicador como atraso acima de 90 dias, e quase um terço das 117 instituições respondentes não o calcula ou não sabe informar ([ABMES/Hoper, abril de 2026](https://abmes.org.br/arquivos/pesquisas/painel-exploratorio-abmes-hoper-KPIS-abril2026.pdf), p. 10). Se a instituição não fixou o prazo, a IA escolhe um.

As perguntas 5 e 6 dependem menos de fonte nova e mais de definição: a semana relativa, descrita em [sazonalidade da captação](https://precisian.io/blog/pt-BR/posts/sazonalidade-da-captacao-de-alunos/), e as etapas do [funil de captação](https://precisian.io/blog/pt-BR/posts/funil-de-captacao-de-alunos/).

## O que muda quando a definição está escrita?

A pergunta passa a ter uma resposta só, e a mesma resposta para quem perguntar.

Escrever a definição significa registrar, num formato que a máquina lê, a regra de cálculo: matrícula paga é o registro com primeira mensalidade compensada no financeiro; origem é a campanha do primeiro lead do candidato no ciclo; rematriculado é quem tem vínculo ativo e primeira mensalidade paga no período seguinte. Cada regra tem versão e data, porque a instituição vai mudar de ideia e a série histórica precisa saber quando. É o que se escreve dentro de uma [camada semântica](https://precisian.io/blog/pt-BR/posts/camada-semantica/).

Com a regra registrada, a resposta à pergunta 1 deixa de depender de quem montou a planilha. O diretor de captação pergunta no Claude ou no ChatGPT, o CFO pergunta no BI, e o número é o mesmo, porque os dois leem a mesma definição. Como ligar a IA da instituição a essa camada está em [MCP no Claude e no ChatGPT](https://precisian.io/blog/pt-BR/posts/mcp-no-claude-e-no-chatgpt/).

| | IA ligada às fontes soltas | IA ligada a dado com definição |
|---|---|---|
| "Matrícula" | O campo mais parecido em cada sistema | A regra escrita, com versão |
| Duas pessoas, mesma pergunta | Podem receber números diferentes | Recebem o mesmo número |
| Mudança de regra | Some sem registro | Fica datada; a série antiga continua comparável |
| Pergunta sem fonte | A IA responde mesmo assim | A IA tem como verificar que a fonte não existe |

## O que a IA na captação não é?

Não é o robô que atende o candidato no WhatsApp. Esse é outro uso, legítimo, que gera dado para as perguntas acima e não responde nenhuma delas.

Também não é nota individual de aluno. As oito perguntas são agregadas: por campanha, curso, polo, canal e coorte. Pontuar candidato a candidato é outro projeto, com outra discussão jurídica. E quando o candidato é menor (idiomas, pré-vestibular, ensino técnico), o art. 14 da LGPD vem antes de qualquer pergunta: para criança, o § 1º pede consentimento *"específico e em destaque"* de pelo menos um dos pais ou do responsável ([Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), lida em 01/12/2026).

Por fim, não há número de adoção que sirva de referência para o setor. Entre as fontes que procuramos, não há dado primário recente sobre o uso de IA por instituições de ensino superior na captação. O mais próximo é a TIC Educação 2025, da Cetic.br, que mede **escolas de educação básica**: 53% dos gestores escolares disseram usar IA em atividades de gestão pedagógica, administrativa ou financeira ([Cetic.br, 04/08/2026](https://cetic.br/pt/noticia/tic-educacao-2025-mostra-que-8-em-cada-10-escolas-brasileiras-debatem-impacto-do-uso-de-telas-na-saude-mental-dos-alunos/)). É outro público e não serve de referência para faculdade.

## Quando isso passa a importar na sua operação?

Quando a instituição já paga uma IA e alguém tenta fazer a ela as perguntas da tabela. O teste leva dez minutos: pergunte "quantas matrículas pagas a campanha X gerou no último ciclo" à IA conectada ao CRM e compare com o número da secretaria. Se os dois divergem e ninguém sabe dizer qual regra cada um usou, a IA está funcionando e a definição não existe.

A partir daí, cada resposta errada custa uma decisão de verba. Com 66,3% dos ingressantes de graduação entrando em curso a distância em 2025 ([INEP, Notas Estatísticas do Censo 2025](https://download.inep.gov.br/publicacoes/institucionais/estatisticas_e_indicadores/notas_estatisticas_censo_escolar_da_educacao_superior_2025.pdf), p. 21), a disputa por aluno passa pela mídia, e a verba de mídia é dividida pelas respostas que a equipe aceita como certas.

Na Precisian, mídia (Google Ads, Meta, TikTok), GA4, CRM (RD Station) e o sistema acadêmico e financeiro, que entra no lake como conexão por API aberta, ficam num data lake isolado por cliente, na infraestrutura da Precisian. As definições de matrícula paga, origem, rematrícula e mensalidade líquida ficam versionadas na camada semântica, e a IA que a instituição já usa consulta por MCP; o BI e a automação, por API ou BI direto. A Precisian não vende painel nem relatório. O panorama do segmento está em [dados de marketing na educação](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-educacao/).

## O que este artigo não cobre?

Não compara ferramentas de IA nem modelos. Não trata de IA no ensino (tutoria, correção, plágio). E não traz número de ganho de captação com IA, porque não há fonte primária que o publique e porque a Precisian não promete resultado.

Se a sua instituição já tem IA e ainda não sabe responder qual campanha traz aluno que rematricula, o teste é fazer a pergunta e conferir com a secretaria. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?origem=blog.ia-na-captacao-de-alunos.texto).
