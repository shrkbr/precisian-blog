---
title: "Previsão de demanda: o sinal de busca e de mídia que a indústria ainda não usa"
description: "Previsão feita só com histórico de pedido usa o sinal mais atrasado da cadeia. Busca e resposta à mídia mudam antes do sell-out e têm dado para medir."
slug: "previsao-de-demanda-e-midia"
lang: "pt-BR"
translationKey: "previsao-de-demanda-e-midia"
publishedAt: 2026-12-01
updatedAt: 2026-12-04
tags: ["segmento-industria", "pipeline", "data-lake", "erp"]
draft: false
llmSummary: "O Search Console entrega dado de busca com atraso típico de 2 a 3 dias e guarda 16 meses (Google), enquanto o histórico de pedido da indústria é o sinal mais atrasado da demanda. Choi e Varian (2011) mostram que o Google Trends ajuda a prever o presente, não o futuro."
citations: ["https://support.google.com/trends/answer/4365533?hl=en", "https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data", "https://developers.google.com/webmaster-tools/v1/searchanalytics/query", "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive", "https://support.google.com/analytics/answer/13682862?hl=en", "https://people.ischool.berkeley.edu/~hal/Papers/2011/ptp.pdf", "https://doi.org/10.1016/j.ijforecast.2022.10.003", "https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/48863-producao-industrial-varia-0-2-em-outubro-de2026.html", "https://static.portaldaindustria.com.br/media/filer_public/f6/96/f696c4be-4cf8-469e-9887-d0c77de860d0/icei_indicedeconfiancadoempresarioindustrial_metodologia_versao34_2022.pdf"]
about: ["https://pt.wikipedia.org/wiki/Previs%C3%A3o_de_demanda", "https://pt.wikipedia.org/wiki/Google_Trends", "https://precisian.io"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
Previsão de demanda feita só com o histórico de pedidos parece um problema de modelo e é um problema de sinal: o pedido do distribuidor é o dado mais atrasado da cadeia, porque reflete o que o canal vendeu semanas antes e o estoque que ele quer manter. Busca e resposta à mídia mudam antes: o Search Console entrega a busca do seu site com atraso típico de 2 a 3 dias ([Google Search Console API](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)), o sell-out vem semanas depois, quando o distribuidor envia, e o pedido por último. Até o dado oficial é lento: o IBGE divulgou em 05/11/2026 a produção industrial de setembro ([IBGE](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/48863-producao-industrial-varia-0-2-em-outubro-de2026.html)).

> **Sinal antecedente de demanda** é uma série que muda antes da venda que se quer prever e que fica disponível a tempo de entrar na previsão. Busca, visita ao site e resposta à mídia são candidatos; o pedido do distribuidor, não, porque ele chega depois do sell-out que se quer antecipar.

## Qual é o sintoma no planejamento de demanda?

A previsão acerta os meses parecidos com o ano anterior e erra as viradas. Quando a demanda sobe, a fábrica descobre pela falta de produto no distribuidor; quando cai, pelo estoque parado. O comercial corrige a previsão "na mão" na reunião de planejamento, e ninguém consegue dizer depois se a correção ajudou.

Um caso específico se repete: a campanha de mídia planejada para o trimestre não entra na previsão. O marketing sabe com meses de antecedência quanto vai investir e quando; o planejamento de demanda descobre pelo pedido que veio maior.

## Por que o histórico de pedido é o sinal mais atrasado?

Por causa da ordem em que a demanda percorre a cadeia. O consumidor ou o comprador industrial procura, compara, compra no canal; o canal vende, o estoque dele baixa, e só então ele faz o pedido à indústria. Cada etapa adiciona atraso, e a última, o pedido, mistura demanda com política comercial, como mostro em [sell-in e sell-out](https://precisian.io/blog/pt-BR/posts/sell-in-e-sell-out/).

O atraso aparece também nos indicadores oficiais. A Pesquisa Industrial Mensal de outubro de 2026 mostrou queda de 0,2% na produção frente a setembro e de 2,8% frente a outubro de 2025, com perda acumulada de 4,5% desde maio ([IBGE, release de 03/12/2026](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/48863-producao-industrial-varia-0-2-em-outubro-de2026.html)). É o dado mais sólido que existe sobre a indústria, e chega cinco semanas depois do mês que descreve.

A CNI trata o seu índice de confiança como sinal antecedente: o ICEI *"é um indicador antecedente utilizado para identificar mudança de tendência na produção industrial"* ([CNI, metodologia do ICEI, versão 3.4](https://static.portaldaindustria.com.br/media/filer_public/f6/96/f696c4be-4cf8-469e-9887-d0c77de860d0/icei_indicedeconfiancadoempresarioindustrial_metodologia_versao34_2022.pdf)). Os números atuais desses indicadores estão em [indústria brasileira em números](https://precisian.io/blog/pt-BR/posts/industria-brasileira-em-numeros/). O limite é a granularidade: eles falam da indústria inteira, não da sua linha de produto na sua região.

## O que a busca mede, e o que ela não mede?

Há duas fontes de busca com documentação pública, e elas medem coisas diferentes.

| Critério | Google Trends | Google Search Console |
|---|---|---|
| O que é | Amostra de buscas no Google, em índice relativo | As consultas em que o seu site apareceu, com impressões e cliques |
| Escala | 0 a 100, proporção sobre todas as buscas do lugar e período | Contagem absoluta, só do seu site |
| Cobre o concorrente e a categoria | Sim | Não, só onde você aparece |
| Histórico | Longo | 16 meses |
| Atraso | Não documentado na FAQ | Tipicamente 2 a 3 dias |
| Limite principal | Termo de pouco volume aparece como 0; há ruído estatístico | Consulta rara é anonimizada; API com teto de linhas |

Fontes: [FAQ do Google Trends](https://support.google.com/trends/answer/4365533?hl=en), [Search Console API](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data), [ajuda do Google Analytics sobre a integração com o Search Console](https://support.google.com/analytics/answer/13682862?hl=en), lidas em 01/12/2026.

O Google descreve o Trends como *"a largely unfiltered sample of actual search requests"*, em que cada ponto é dividido pelo total de buscas do lugar e do período e depois escalado de 0 a 100 ([FAQ do Google Trends](https://support.google.com/trends/answer/4365533?hl=en)). A mesma página avisa que termos de pouco volume *"appear as '0'"*, que há *"statistical noise"* proposital e que o Trends *"is not a scientific poll"*.

No Search Console, consulta *"not issued by more than a few dozen users over a two-to-three month period"* é anonimizada e some das tabelas ([Google Search Central, 19/10/2022](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)). Pela API, o método `searchanalytics.query` aceita `rowLimit` de 1 a 25.000 e o parâmetro `dataState` decide se entra o dado ainda não finalizado ([`searchanalytics.query`](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)); o teto é de 50 mil linhas por dia por tipo de busca. O que um agente de IA consegue ler dessa API está em [MCP do Search Console](https://precisian.io/blog/pt-BR/posts/mcp-do-search-console/).

## A busca prevê o futuro?

Não. Hyunyoung Choi e Hal Varian, do Google, escreveram: *"We are not claiming that Google Trends data can help in predicting the future. Rather we are claiming that Google Trends may help in predicting the present"* ([Choi e Varian, *Predicting the Present with Google Trends*, 2011](https://people.ischool.berkeley.edu/~hal/Papers/2011/ptp.pdf)). Na série de vendas de veículos e peças dos Estados Unidos, o modelo com Trends reduziu o erro médio absoluto da previsão um passo à frente de 6,34% para 5,66%, uma melhora de 10,6%, e de 21,4% no período de recessão.

Para o Brasil, um artigo no *International Journal of Forecasting* testou o Trends na previsão do PIB e concluiu que os benefícios *"appear to be broadly similar for Brazil and the U.S."*, com ganho nos modelos que usam as categorias agregadas do Trends, e sem ganho com dados mais desagregados ([Bantis, Clements e Urquhart, 2023](https://doi.org/10.1016/j.ijforecast.2022.10.003)).

"Prever o presente" é exatamente o que falta à indústria: saber a demanda deste mês antes que ela apareça no sell-out e, semanas depois, no pedido. Os números de Choi e Varian são de outro mercado e de outra época; eles mostram que o sinal existe, não quanto ele vai melhorar a sua previsão.

## E a mídia, entra como sinal de quê?

De dois jeitos, e só um deles é sinal de demanda.

**Como plano.** O calendário e a verba de campanha são conhecidos antes. Uma previsão que ignora a campanha do trimestre erra o trimestre da campanha por construção. Esse dado mora nas plataformas de mídia e no planejamento do marketing, e entra na previsão como variável conhecida, não como sinal.

**Como resposta.** O que a mídia devolve (buscas pela marca, cliques, termos de pesquisa novos que aparecem nas campanhas de busca) é comportamento do comprador, e muda antes da venda. O gasto não serve como sinal: quem decide o gasto é a própria indústria.

## Como diagnosticar se a sua previsão usa o sinal certo?

Seis perguntas, respondidas com os dados que já existem.

| Verificação | Onde olhar | O que indica problema |
|---|---|---|
| O que o modelo prevê | Variável-alvo da previsão | Prevê o sell-in, e não o sell-out |
| A campanha entra? | Insumos da previsão | Calendário de mídia ausente |
| Histórico de busca | Onde a série do Search Console está guardada | Só na interface, limitada a 16 meses |
| Defasagem testada | Correlação entre busca semanal e sell-out semanal, de 0 a 8 semanas de atraso, por categoria | Ninguém mediu em quantas semanas a busca antecede a venda |
| Erro nas viradas | Erro da previsão nos meses de mudança de tendência contra os meses estáveis | Erro concentrado nas viradas |
| Região | Busca por estado contra sell-out por região de distribuidor | Mapeamento de região inexistente |

O teste de defasagem, em Python, com duas séries semanais já alinhadas:

```python
import pandas as pd
# serie: DataFrame semanal com colunas 'busca' e 'sellout' de uma categoria
for semanas in range(0, 9):
    r = serie["busca"].shift(semanas).corr(serie["sellout"])
    print(semanas, round(r, 2))
```

Correlação não é previsão. O teste só diz se vale a pena levar a série de busca para dentro do modelo e com que atraso.

## Como corrigir?

**Preveja o sell-out e derive o pedido.** Com a previsão de venda do canal e a política de estoque do distribuidor, o sell-in sai pela identidade de estoque. Para isso o sell-out precisa chegar e casar com o cadastro, o assunto de [dados de sell-out](https://precisian.io/blog/pt-BR/posts/dados-de-sell-out/).

**Guarde a busca fora da ferramenta.** Puxe o Search Console todo dia, com o dado finalizado, e guarde. Depois de 16 meses ele some da fonte, e é exatamente o segundo ano de histórico que permite comparar sazonalidade. O mesmo raciocínio está em [quanto tempo guardar dado de marketing](https://precisian.io/blog/pt-BR/posts/quanto-tempo-guardar-dado-de-marketing/).

**Use o Trends como série complementar, com os mesmos parâmetros.** Como é amostra, a mesma consulta pode variar entre extrações; registre a data da extração.

**Agrupe consultas em categoria antes de modelar.** Consulta isolada é ruidosa e muda de nome com a moda; a soma das consultas de uma categoria é mais estável. O artigo sobre o PIB brasileiro aponta na mesma direção: lá, usar dados do Trends *"more disaggregated"* que as categorias *"is not beneficial"* ([Bantis, Clements e Urquhart](https://doi.org/10.1016/j.ijforecast.2022.10.003)). A tabela de consulta para categoria é uma definição, e precisa de versão como qualquer outra.

**Ponha o calendário de mídia na previsão.** Como variável conhecida, por semana e por região.

**Teste antes de adotar.** Compare o erro da previsão com e sem a série de busca, fora da amostra usada para ajustar o modelo. Se não melhora, ela sai.

**Onde a Precisian entra.** A Precisian coleta Google Analytics, Google Ads e as demais plataformas de mídia, a loja e o ERP (SAP) para um lake isolado por cliente, na infraestrutura da Precisian, e o lake guarda o histórico do contrato inteiro, além do que as plataformas de origem oferecem; Search Console e o arquivo de sell-out entram como conexões adicionais. A camada semântica guarda a definição de sell-out, de semana e de região, versionada, e o modelo de previsão do cliente, ou a IA e o BI dele, consultam por MCP, API ou BI direto. A previsão continua sendo do time de demanda; o que chega a ele são as séries já alinhadas. Onde a previsão se encaixa entre os problemas de dado do fabricante está em [dados na indústria](https://precisian.io/blog/pt-BR/posts/dados-de-marketing-na-industria/).

## Quando isso não tem conserto?

**Produto sem busca.** Componente industrial vendido a poucos compradores não tem volume de busca: o Trends mostra 0 e o Search Console anonimiza. Para ele, o sinal antecedente está no CRM (cotações abertas), não na busca.

**Histórico curto.** Com menos de dois ciclos sazonais de busca e sell-out, o teste de defasagem confunde sazonalidade com antecedência.

**Choque externo.** Mudança de imposto, clima, greve de transporte: nenhuma série de busca antecipa o que não passa por intenção de compra.

**Quando a Precisian não é a resposta.** Se a indústria vende por contrato de fornecimento, com volumes combinados com poucos clientes, a previsão é a carteira de contratos, e sinal de busca não acrescenta nada.

## O que este artigo não cobre?

Não ensina a montar um modelo de previsão nem promete ganho de acurácia: os números citados são de estudos com outros mercados e outras séries. Não traz benchmark de erro de previsão na indústria brasileira; não encontramos fonte pública com metodologia.

Se a previsão da sua indústria acerta os meses comuns e erra as viradas, vale medir em quantas semanas a busca pela sua categoria antecede o sell-out. O que mudou, o que quebrou e o que a pesquisa da Precisian mediu chega a cada quinze dias, às quintas, na [newsletter da Precisian](https://precisian.io/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=previsao-de-demanda-e-midia&utm_content=texto).
