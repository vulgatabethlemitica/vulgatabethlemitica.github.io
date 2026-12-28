# Método da Vulgata Bethlemitica

*[English version](./METHOD.en.md)*

Este documento traz as regras completas para montar o texto em latim: como se decide cada versículo, de onde vêm as palavras, o que cada coluna das tabelas quer dizer e como propor uma correção. Para a história e o propósito do projeto, leia [`projeto_vulgata_bethlemitica.md`](./projeto_vulgata_bethlemitica.md). Se os dois divergirem numa regra, vale este.

| Se você quer… | Leia |
| --- | --- |
| entender o método em cinco minutos | [O método em resumo](#o-método-em-resumo) |
| conferir um versículo | [Como se decide cada versículo](#como-se-decide-cada-versículo) e [A linha de cada versículo](#a-linha-de-cada-versículo) |
| propor uma correção | [Como propor uma correção](#como-propor-uma-correção) |
| preparar um livro novo | [Regras por grupo de livros](#regras-por-grupo-de-livros), [Casos especiais](#casos-especiais) e [Como se faz um livro](#como-se-faz-um-livro) |
| consultar os textos antigos | [Guia da pasta `base-texts/`](./base-texts/README.md) |
| saber de onde vem cada regra | [De onde vem cada regra](#de-onde-vem-cada-regra) |

As palavras técnicas estão explicadas no [glossário](#glossário).

## O método em resumo

A Vulgata Bethlemitica parte da Vulgata Clementina (1592), que é livre, e a corrige nos pontos em que a Nova Vulgata (1979) escolheu outra leitura. A Nova Vulgata mostra **onde** olhar e **qual** leitura procurar. O **texto** vem sempre de uma fonte livre: o hebraico, o aramaico, o grego, uma versão antiga ou outro latim livre.

```mermaid
flowchart LR
    NV["Nova Vulgata<br/>(só consulta)"] -. "aponta a escolha" .-> D
    CL["Vulgata Clementina<br/>ou Vetus Latina<br/>(texto de partida)"] --> D
    OR["Hebraico, aramaico<br/>e grego"] -- "confirmam a leitura" --> D
    VA["Versões antigas<br/>e latim livre"] -- "apoiam a leitura<br/>e dão palavras" --> D
    D{"Decisão<br/>versículo a versículo"} --> T["Tabela do livro<br/>(texto, fontes e motivo)"]
    T --> L["Texto corrido<br/>em latim"]
    L --> V["A Vernácula<br/>(português)"]
```

Cinco princípios valem para a Bíblia inteira:

1. **A Nova Vulgata aponta a escolha.** O objetivo é chegar o mais perto possível das escolhas textuais dela. Uma diferença que sobra precisa de um motivo escrito.
2. **Só entra no texto o que uma fonte livre sustenta.** Sem ela, o texto de partida fica, e a diferença vai para a nota.
3. **O latim da Nova Vulgata não é copiado.** As tabelas dizem o que mudou e por quê, sem transcrever a frase dela.
4. **O latim de partida muda o mínimo possível.** Grafia, pontuação, ordem das palavras e troca por sinônimo não são motivo de correção. No Novo Testamento, o ajuste ao grego é mais rigoroso.
5. **A formatação é a da Nova Vulgata.** Ordem dos livros, capítulos, numeração e versículos retirados seguem a edição dela.

Os *Praenotanda*, citados várias vezes, são a introdução da Nova Vulgata. Neles, a comissão explica como corrigiu cada grupo de livros.

## Como se decide cada versículo

O trabalho em cada versículo tem quatro passos:

1. Ver que leitura a Nova Vulgata seguiu.
2. Comparar com o texto de partida do livro. Se os dois já dizem o mesmo, o texto de partida fica.
3. Se dizem coisas diferentes, procurar a leitura nas fontes livres, na ordem que vale para aquele livro.
4. Registrar a decisão na [linha do versículo](#a-linha-de-cada-versículo). Nas tabelas, “Sem equivalente livre” aparece como `No free equivalent`.

A ordem de procura muda de um Testamento para o outro.

### No Antigo Testamento

**Se o sentido da Nova Vulgata cabe no hebraico, a base segue a Nova Vulgata, mesmo que a leitura seja discutida.** Esta é a regra principal do Antigo Testamento. A pergunta não é “a Clementina também é possível?”, e sim “o original permite o que a Nova Vulgata escolheu?”.

```mermaid
flowchart TD
    A{"A Nova Vulgata e o texto<br/>de partida dizem o mesmo?"}
    A -- sim --> M["Manter o texto de partida"]
    A -- não --> B{"O sentido da Nova Vulgata<br/>cabe no hebraico ou no aramaico,<br/>mesmo em leitura discutida?"}
    B -- sim --> S["Corrigir pelo original"]
    B -- não --> C{"A Septuaginta ou outra versão<br/>antiga livre traz esse sentido?"}
    C -- sim --> N["Corrigir pela versão antiga.<br/>A nota ao leitor diz<br/>o que o hebraico traz"]
    C -- não --> E["Manter o texto de partida e marcar<br/>“Sem equivalente livre”, com nota"]
```

| Caso | O que fazer | Exemplo |
| --- | --- | --- |
| O sentido cabe no hebraico | Corrigir | Jn 1,8: o hebraico pergunta “de onde vens?”, como a Nova Vulgata. A Clementina diz “para onde vais?” |
| Só o grego, o siríaco ou outra versão antiga livre o traz | Corrigir, com nota | Jó 13,28: a Septuaginta diz “odre”, como a Nova Vulgata. O hebraico diz “podridão” |
| Nenhuma fonte livre o traz | Manter e marcar | Jó 20,17: a Nova Vulgata acrescenta “azeite”, que não está no hebraico nem no grego |

> **Erro a evitar:** manter a Clementina só porque ela também é uma tradução possível do hebraico. Isso aconteceu na primeira redação de Jó, e a revisão precisou mudar 80 versículos.

Nos livros que temos só em grego (Sabedoria, Baruc, Tobias, Judite, Macabeus e os acréscimos de Ester e Daniel), o grego ocupa o lugar do hebraico. Os Salmos, Ester, os Macabeus e o Eclesiástico têm ainda [regras próprias](#casos-especiais).

### No Novo Testamento

O original é o grego, lido em três edições livres. Westcott-Hort e Tischendorf vêm primeiro, e **basta que uma delas** traga a leitura da Nova Vulgata.

```mermaid
flowchart TD
    A{"A Nova Vulgata e a Clementina<br/>dizem o mesmo?"}
    A -- sim --> M["Manter a Clementina"]
    A -- não --> B{"Westcott-Hort ou Tischendorf<br/>traz a leitura?"}
    B -- sim --> S["Corrigir pelo grego"]
    B -- não --> C{"O grego da SBL<br/>(SBLGNT) traz?"}
    C -- sim --> S3["Corrigir e registrar que<br/>só o SBLGNT a sustenta"]
    C -- não --> D{"É um Evangelho, e um manuscrito<br/>latino das notas da Oxford traz?"}
    D -- sim --> L["Corrigir como leitura<br/>duvidosa, com nota"]
    D -- não --> E["Manter a Clementina e marcar<br/>“Sem equivalente livre”, com nota"]
```

| Caso | Exemplo |
| --- | --- |
| As duas edições trazem a leitura | Mc 1,14: “o Evangelho de Deus”, e não “do reino de Deus” |
| Só o SBLGNT a traz | 1Ts 3,2: “cooperador de Deus”; as outras duas edições dizem “ministro” |
| Só um manuscrito latino a traz | Mc 4,16: sem “do mesmo modo”, com apoio de um manuscrito citado nas notas da Vulgata de Oxford |
| Nenhuma fonte livre a traz | At 27,41: a Nova Vulgata completa “pela violência” com “das ondas”. O grego não diz de quê |

O **SBLGNT**, publicado pela Society of Biblical Literature em 2010, é a terceira fonte. Ele só decide quando as outras duas não apoiam a Nova Vulgata e ele apoia. Não conta como sinal de dúvida e nunca serve para se afastar dela.

### Outras situações

| Situação | O que fazer |
| --- | --- |
| A diferença é só de grafia, pontuação, ordem ou sinônimo | Manter o texto de partida |
| A pontuação muda o sentido, como em Rt 4,4 | Corrigir a pontuação pelo original |
| O arquivo digital da Clementina tem um erro de digitação, como em Rt 4,17 | Corrigir por uma edição impressa (no Antigo Testamento, a de Heyse e Tischendorf, 1873) e avisar na observação para o revisor. Só isso não muda a situação, que continua “Mantido” (`Kept`) |
| Um versículo da Clementina falta no grego e na Nova Vulgata | O número fica, sem texto. O versículo vai para a nota |
| Uma palavra da Clementina falta no original e na Nova Vulgata | Retirar a palavra |
| A leitura da Nova Vulgata é uma emenda moderna, sem manuscrito que a traga | Adotar só se o original livre bastar para justificá-la, como frase nossa provisória |

Exemplo de emenda: em Br 6,71, a Nova Vulgata fala de linho fino, e o grego de Swete, de mármore. Os Praenotanda explicam a troca por um provável original semítico.

### Quando a nota ao leitor é obrigatória

A nota é obrigatória em quatro casos:

- o versículo saiu do texto;
- a leitura vem de uma versão antiga, contra o original;
- a leitura é duvidosa, com apoio só de manuscrito latino;
- a escolha da Nova Vulgata ficou “Sem equivalente livre”.

Nos outros casos, a nota aparece quando a divergência interessa a quem lê.

## De onde vêm as palavras em latim

Decidida a leitura, falta escolher as palavras. A busca para na primeira linha que servir:

| Ordem | Situação | Latim usado |
| --- | --- | --- |
| 1 | Nada a corrigir | O do texto de partida |
| 2 | Sobram palavras que não estão no original | O do texto de partida, sem essas palavras |
| 3 | Um latim antigo livre já traz a leitura | O dessa fonte. No Novo Testamento, a Vulgata de Oxford, os manuscritos citados nas notas dela e autores antigos, como o Ambrosiáster e Santo Agostinho. No Antigo, a Vetus Latina, as traduções antigas de São Jerônimo e o Códice Amiatino, onde concordam com a leitura escolhida |
| 4 | A Clementina traduz a mesma expressão em outro lugar | As palavras da própria Clementina |
| 5 | No Antigo Testamento, uma tradução latina livre do século XIX, feita do hebraico, traz a leitura | As palavras dela: notas de Field (1875) ou comentários de Knabenbauer (1886) e Hummelauer (1888) |
| 6 | Nenhum latim livre serve | Frase nossa, escrita a partir do hebraico, do aramaico ou do grego |

A ordem 4 repete um princípio da Nova Vulgata: ao emendar o Pentateuco, ela escolheu palavras que ocorrem em outros livros da Bíblia latina.

A ordem 5 só fornece palavras e nunca decide a leitura. Quem decide é o original ou uma versão antiga, ainda que citada por meio desses autores. Por serem modernos, eles vêm depois do latim antigo livre e da própria Clementina.

**Toda correção das ordens 2, 4, 5 e 6 fica provisória** até a revisão de alguém que domine latim. Um versículo pode juntar palavras de mais de uma ordem, e a tabela diz de onde veio cada parte.

### Quando a nossa frase coincide com a da Nova Vulgata

Duas traduções fiéis do mesmo original muitas vezes chegam às mesmas palavras. O que importa é de onde a palavra veio:

| Situação | O que fazer |
| --- | --- |
| A palavra traduz o original ou está numa fonte livre | Aceitar, e registrar a coincidência em `Reviewer's note` |
| Só a Nova Vulgata traz a palavra | Não usar. Manter o texto de partida e marcar “Sem equivalente livre”, como em At 27,41 e 1Pd 4,3 |

A frase nossa é escrita a partir do original. Nunca se parte da frase da Nova Vulgata para mudar algumas palavras.

## O estilo do latim

O [Prefácio da Nova Vulgata](https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_praefatio_lt.html) dá nove normas gerais para o latim. A tabela as resume em português e diz como o projeto aplica cada uma.

| Norma do Prefácio (resumo nosso) | Na Bethlemitica |
| --- | --- |
| 1. Guardar a letra da Vulgata quando ela dá com fidelidade o sentido do original, se entende bem e não leva a erro | É o princípio 4: o latim muda o mínimo possível |
| 2. Preferir as palavras de São Jerônimo nos comentários, dos Padres ou da Vetus Latina, quando são mais claras e adequadas | É a ordem 3 da busca de palavras |
| 3. Respeitar a interpretação da Igreja, sem pôr no Antigo Testamento doutrinas do Novo | O texto não ganha explicações. Elas ficam para a nota |
| 4. Julgar pelo original os acréscimos explicativos das versões antigas, sobretudo os messiânicos | Uma versão antiga só decide quando traz a escolha da Nova Vulgata |
| 5. Cuidar do ritmo e do som nos livros poéticos | Critério de desempate entre duas redações igualmente fiéis |
| 6. Não exigir sempre a mesma palavra latina para a mesma palavra hebraica ou grega | O contexto decide. As escolhas fixas de cada livro ficam registradas |
| 7. Usar o latim cristão, com as construções próprias dele, como *quod* e *quia* depois de verbos de dizer | Essas construções ficam. Sai só a partícula que apenas abre uma fala |
| 8. Guardar os hebraísmos que o uso cristão aceitou e corrigir os ásperos ou obscuros | Igual |
| 9. Escrever os nomes próprios de modo uniforme e, na dúvida, seguir a Sixto-Clementina | Igual |

### Grafia

A grafia é a da Clementina na obra inteira. Trechos da Oxford, de Sabatier e de outras fontes são adaptados a ela.

| Escrevemos | E não |
| --- | --- |
| `cœna`, `pœnitentia`, `cælum` | `cena`, `paenitentia`, `caelum` |
| `epistola`, `ejicere`, `ascribere` | `epistula`, `eicere`, `adscribere` |
| `Jesus`, `Joannes`, `judicium` | `Iesus`, `Ioannes`, `iudicium` |

### *Quod*, *quia* e *quoniam*

O grego usa uma partícula (*hóti*) que às vezes só abre uma fala, como os nossos dois-pontos. Quando o latim a traduz por *quod*, *quia* ou *quoniam* sem sentido próprio, ela sai, como na Nova Vulgata: Mc 1,15 e 1,37. Quando quer dizer “que” ou “porque”, fica. Em 1Cor 12,15–16, as duas leituras são possíveis, e a nota avisa.

### Vocabulário fixo

Os Praenotanda fixam a tradução de alguns termos hebraicos do Pentateuco:

| Hebraico | Latim | Observação |
| --- | --- | --- |
| *miškān* | habitaculum | |
| *ʾōhel môʿēd* | tabernaculum conventus | |
| *tĕrûmâ* | primitiva | |
| *ḥuqqâ* | præceptum | e não *cæremoniæ* |
| *miṣwâ* | mandatum | e não *præceptum* |

Eles também mandam conservar expressões semíticas, como *cornu salutis*, *Deus justitiæ*, *semen* (no sentido de descendência) e *locutus est Dominus dicens*, e nomes hebraicos, como *Meriba*, *Massa*, *Mosoch* e *Misar*.

O projeto já fixou outras escolhas, em Jó e Jonas:

| Na Clementina | Na Bethlemitica | Quando |
| --- | --- | --- |
| hypocrita | impius | Em Jó, onde o hebraico diz “ímpio” |
| corruptio | fovea | Em Jó e Jonas, onde o hebraico diz “cova” |
| Dominus, Deus e outros | Omnipotens | Em Jó, onde o hebraico traz o nome *Šadday* e a Nova Vulgata diz “Onipotente” |

Um livro novo deve seguir estas escolhas ou explicar por que se afasta delas.

## Formatação: a da Nova Vulgata

As duas Bíblias do projeto, a Vulgata Bethlemitica e A Vernácula, seguem a formatação da Nova Vulgata, mesmo quando o texto vem de outra fonte. A Santa Sé recomenda essa numeração, sem obrigar, na instrução [*Liturgiam authenticam*, n. 37](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20010507_liturgiam-authenticam_en.html), que trata das traduções para a liturgia.

| Item | Regra |
| --- | --- |
| Ordem dos livros | A da Nova Vulgata, de Gênesis a Apocalipse, com 73 livros. 1 e 2 Macabeus ficam no fim do Antigo Testamento, depois de Malaquias, como na [lista do Concílio de Trento (1546)](https://bible-researcher.com/trent1.html) e na Clementina |
| Capítulos | Os da Nova Vulgata: Joel com 4, Malaquias com 3, Ester com 10 e Salmos com a contagem hebraica |
| Versículos | O número da Nova Vulgata é o principal. Quando a Clementina numera de outro modo, o número dela vem ao lado |
| Letras | Só onde a Nova Vulgata as usa, como nos acréscimos de Ester (1,1a–k) |
| Versículos retirados | O número fica, sem texto, e o versículo vai para a nota. São 32: 16 no Novo Testamento, 14 no Eclesiástico e 2 em Ezequiel (40,14.30) |

Cada livro pronto é comparado com o arquivo [`structure-nova-vulgata.csv`](./base-texts/structure-nova-vulgata.csv), que traz só a ordem e os números, sem o latim dela. Os 31 livros prontos já conferem por inteiro.

Estes livros pedem cuidado:

| Livro | Cuidado |
| --- | --- |
| Salmos | A Clementina difere do hebraico em 135 dos 150 Salmos. O número hebraico vem primeiro, e o da Vulgata, entre parênteses |
| Tobias e Judite | Sabatier, Clementina e Nova Vulgata dividem os versículos de modos diferentes. Casar os trechos pelo conteúdo |
| Ester | Acréscimos com letras, como na Nova Vulgata. As letras do OpenLXX nem sempre coincidem com elas |
| Daniel | Acréscimos sem letras: 3,24–90 e capítulos 13 e 14. Por isso, 3,24–33 do hebraico corresponde a 3,91–100 |
| Eclesiástico | Numeração da Nova Vulgata, quase igual à da Clementina. O grego traz os capítulos 30 a 36 em outra ordem |
| Baruc 6 | No OpenLXX, é um livro à parte: a Carta de Jeremias |

O [guia da pasta `base-texts/`](./base-texts/README.md#a-numeração-de-cada-arquivo) mostra a numeração de cada fonte.

## Regras por grupo de livros

As tabelas cobrem os 73 livros e seguem os Praenotanda. “Proposta” marca o que eles não regulam.

### Antigo Testamento

| Livros | Parte de | Corrige por | Regra |
| --- | --- | --- | --- |
| Gênesis, Êxodo, Levítico, Números, Deuteronômio | Clementina | Hebraico; depois Septuaginta e versões antigas | O hebraico é a norma. O latim fica sempre que dá o sentido com fidelidade. Quando muda, usa palavras de outros livros da Bíblia latina e o [vocabulário fixo](#vocabulário-fixo). Afastar-se do hebraico exige nota com o motivo |
| Josué, Juízes, Rute, 1–2 Samuel, 1–2 Reis, 1–2 Crônicas, Esdras, Neemias | Clementina | Hebraico e aramaico; depois Septuaginta | Proposta: a mesma regra do Pentateuco |
| Tobias | Vetus Latina | Grego longo do Sinaítico; depois outros códices gregos | Não parte da Vulgata, que São Jerônimo traduziu às pressas. A Vetus Latina está mais perto do Sinaítico |
| Judite | Vetus Latina | Grego de Swete | Não parte da Vulgata |
| Ester | Clementina na parte hebraica; Vetus Latina nos acréscimos | Hebraico; grego nos acréscimos | Regra própria, em [Casos especiais](#ester) |
| 1–2 Macabeus | Clementina | Grego de Swete; depois latim antigo livre | Regra própria, em [Casos especiais](#macabeus) |
| Jó, Provérbios, Eclesiastes, Cântico | Clementina | Hebraico; depois Septuaginta | Proposta: a mesma regra do Pentateuco |
| Salmos | Saltério Galicano (na Clementina) | Hebraico; depois Septuaginta | Normas próprias, em [Casos especiais](#salmos) |
| Sabedoria | Clementina | Grego | Proposta: o livro foi escrito em grego, e o grego é a norma |
| Eclesiástico | Latim antigo (na Clementina) | Grego, hebraico ou siríaco | O latim vale como texto próprio. Normas em [Casos especiais](#eclesiástico) |
| Isaías | Clementina | Hebraico; depois Qumran, Septuaginta e versões | Cautela com a Septuaginta, que às vezes é livre demais |
| Jeremias, Lamentações, Ezequiel | Clementina | Hebraico; depois Septuaginta e versões | Atenção aos últimos capítulos de Ezequiel, com muitos trechos corrompidos |
| Baruc | Clementina | Grego | Proposta, exceto em 6,71, que os Praenotanda emendam |
| Daniel | Clementina | Hebraico e aramaico; grego de Teodocião nos acréscimos | Proposta: os Praenotanda não tratam de Daniel |
| Habacuc | Clementina | Hebraico; depois Qumran, Septuaginta e versões | Qumran pesa em 1,11.17 e 2,5.6.16. O livro também tem trechos corrompidos |
| Oseias, Joel, Amós, Abdias, Jonas, Miqueias, Naum, Sofonias, Ageu, Zacarias, Malaquias | Clementina | Hebraico; depois Septuaginta e versões | Mais trechos corrompidos em Oseias, Miqueias e Zacarias. Em Mq 5,6, consulta-se a “Quinta”, uma antiga versão grega |

Em todos os Profetas, os Praenotanda pedem duas coisas: consultar os comentários de São Jerônimo e ter cautela com as versões cristãs mais antigas, que tendem a ampliar o sentido messiânico.

### Novo Testamento

| Livros | Parte de | Corrige por | Regra |
| --- | --- | --- | --- |
| Mateus, Marcos, Lucas, João | Clementina | Westcott-Hort e Tischendorf; depois, SBLGNT; por último, manuscrito latino das notas da Oxford | O latim se ajusta ao grego o máximo possível, com o estilo de cada evangelista |
| Atos | Clementina | Westcott-Hort e Tischendorf; depois, SBLGNT | A mesma regra, com revisão mais firme: São Jerônimo não revisou o livro |
| 14 cartas paulinas (com Hebreus) e 7 católicas | Clementina | Westcott-Hort e Tischendorf; depois, SBLGNT | A mesma regra dos Evangelhos. Corrige-se também quando a língua ou o sentido pedirem, com palavras dos códices latinos e dos Padres, sobretudo São Jerônimo |
| Apocalipse | Clementina | Westcott-Hort e Tischendorf; depois, SBLGNT | Revisão mais firme. O latim antigo já suaviza as durezas do grego; não acrescentar outras suavizações |

## Casos especiais

### Salmos

| Situação | O que fazer |
| --- | --- |
| O latim traduz bem o hebraico, ainda que palavra por palavra | Manter o latim |
| O latim não concorda com um hebraico confiável | Seguir o hebraico |
| O hebraico parece corrompido, e a Septuaginta conserva o sentido primitivo | Seguir a Septuaginta |
| O hebraico é ininteligível, e a versão antiga cabe no contexto | Aceitar a interpretação antiga, mesmo pouco clara: Sl 8,2c–3a; 9,7; 16,3–4; 17,13; 58,9–10; 141,7 |
| O hebraico está corrompido, e nenhuma versão ajuda | Emendar com o menor desvio possível das consoantes hebraicas, como frase nossa provisória |
| A emenda só deixaria o texto “melhor” | Recusar |
| O sentido de uma palavra vem de outra língua semítica | Aceitar só como exceção, quando o contexto pede |
| Deus é chamado “Rocha” ou “Pedra” | Seguir o uso grego e latino: Refúgio, lugar fortificado, Proteção, Auxílio, conforme o contexto |
| O latim imita o hebraico de modo áspero: feminino no lugar do neutro ou pronome repetido na oração relativa | Corrigir para o latim normal, como em Sl 27,4 e 68,17 |
| O perfeito latino pode ter valor de presente ou de verdade geral | Manter o perfeito |
| Expressão como *ante faciem* | Manter quando se refere a pessoas. Trocar quando se refere a coisas, como em “ante faciem venti” |
| A mesma palavra hebraica tem várias traduções | Preferir uma tradução constante, sem fazer disso uma lei |

O vocabulário e a sintaxe próprios do latim bíblico ficam: *confiteri*, *misericordia*, *in idipsum*, *cælum cælorum*. Na escolha das palavras, contam também os lugares paralelos e as figuras poéticas, como o quiasmo.

### Ester

| Parte | Fonte |
| --- | --- |
| 1,1–10,3 | Hebraico, pela tradução de São Jerônimo |
| Acréscimos gregos (na Vulgata, 10,4–16,24) | Vetus Latina, na ordem da narrativa. Onde o manuscrito de Sabatier tem lacuna, frase nossa a partir do grego |
| Decretos do rei: 3,13a–g e 8,12a–cc | Frase nossa a partir do grego, porque os tradutores latinos antigos não entenderam bem a retórica. A Vetus Latina não serve de partida aqui |
| Data em 3,13f e 8,12y | 14 de Adar no primeiro decreto e 13 de Adar no segundo; registrar em nota |
| Batalha: 9,1–2.5–19 | Fica no texto pelo hebraico. A Vetus Latina a omite, e isso vai para a nota |

### Daniel

A parte em hebraico e aramaico segue a regra geral. Os acréscimos (3,24–90, Susana no capítulo 13 e Bel e o dragão no 14) partem da Clementina e se corrigem pelo grego de Teodocião. O OpenLXX traz só o grego antigo de Daniel, por isso Teodocião foi transcrito do volume 3 de Swete.

### Macabeus

O ponto de partida é a Clementina. Onde a Nova Vulgata muda o texto, as fontes entram nesta ordem:

1. **Grego de Swete**, quando concorda com a escolha da Nova Vulgata.
2. **Latim antigo livre**, quando o grego de Swete não concorda: Sabatier em 1 Macabeus 1–13 e Peyron em 2 Macabeus.
3. **“Sem equivalente livre”**, quando nenhum dos dois traz a leitura.

Essa ordem decide a leitura. As palavras seguem a [ordem geral](#de-onde-vêm-as-palavras-em-latim), e o latim antigo livre tem preferência sobre uma frase nossa. Assim nos aproximamos da Nova Vulgata, que tirou a maior parte das emendas de outras versões latinas antigas.

Os estudiosos divergem sobre o valor do latim antigo nesses livros. Os Praenotanda seguem os estudos de De Bruyne, para quem houve uma só tradução antiga, conhecida em várias revisões. Schwartz, no comentário a 2 Macabeus, [aceita menos esse testemunho](https://bmcr.brynmawr.edu/2009/2009.05.51/) do que outros autores.

### Eclesiástico

Nenhuma das formas antigas do livro vem direto do original, e não é possível reconstruí-lo. Por isso, a Nova Vulgata toma o latim como texto próprio.

| Situação | O que fazer |
| --- | --- |
| O latim difere do grego ou do hebraico, mas faz sentido | Manter o latim. Não é preciso igualá-los |
| Versículo só do latim ou vindo do grego longo | Manter e marcar “La” ou “Gr II” |
| Versículo ou trecho claramente repetido | Apagar a repetição. A Nova Vulgata deixa 14 números sem texto; conferir um a um |
| Uma palavra traduzida por dois ou mais sinônimos | Manter o latim, salvo se o sentido exigir correção |
| Latim claramente corrompido | Corrigir pelo grego, pelo hebraico ou por outros códices latinos |
| Latim obscuro e com sentido pior | Corrigir pelo grego, pelo hebraico ou pelo siríaco |
| Nomes de Deus | Manter como no latim: Deus, Senhor, Altíssimo, Santo, Excelso |

### Qumran em Isaías e Habacuc

Os manuscritos de Qumran só estão disponíveis para consulta. A leitura entra no texto apenas quando outra fonte livre também a traz.

| Uso na Nova Vulgata | Passagens | O que fazer |
| --- | --- | --- |
| Qumran é mais seguro que o hebraico tradicional | Is 11,6; 14,30; 21,8; 23,10; 29,5; 33,8; 37,20.25.27; 40,17; 48,11; 49,17; 53,9.11 | Procurar apoio nas versões livres; sem ele, marcar “Sem equivalente livre” |
| Qumran concorda com quase todas as versões antigas | Is 16,4; 18,7; 19,18; 21,9 e outras | Corrigir pela Septuaginta ou por outra versão livre |
| Consulta à transcrição da Hexapla | Is 26,3 | Procurar em Field |
| Comentário de Habacuc (1QpHab) | Hab 1,11.17; 2,5.6.16 | Procurar apoio nas versões livres; sem ele, marcar “Sem equivalente livre” |

### Situações do Novo Testamento

| Passagem ou situação | O que fazer |
| --- | --- |
| Palavra que falta nas duas edições gregas e na Nova Vulgata | Retirar do texto |
| *Quod*, *quia* ou *quoniam* que só abre uma fala | Retirar, como a Nova Vulgata |
| Expressão semítica, como *filii sponsi* | Manter, salvo se ficar obscura |
| Leitura duvidosa no grego, mas firme na Vulgata (Mc 1,1) | Manter a leitura da Vulgata, com nota |
| Leitura duvidosa no grego e ausente dos códices da Vulgata (Mc 15,12) | Deixar fora, como a Vulgata |
| Mc 16,9–20; Lc 22,43–44; Jo 7,53–8,11 (os Praenotanda citam 8,1–11) | Manter no texto, com nota sobre a dúvida crítica |
| Mt 9,38; Mc 4,7; Lc 11,28 | Manter a expressão da Clementina, que a própria Nova Vulgata preferiu |

O sinal de dúvida vem de duas fontes livres: os colchetes de Westcott-Hort e as discordâncias entre essa edição e Tischendorf.

Estes 16 versículos da Clementina faltam nas duas edições gregas e na Nova Vulgata. Eles saem do texto e vão para a nota: Mt 17,21; 18,11; 23,14; Mc 7,16; 9,44.46; 11,26; 15,28; Lc 17,36; 23,17; Jo 5,4; At 8,37; 15,34; 24,7; 28,29; Rm 16,24. O mesmo vale para parte de Lc 9,55–56 e para as três testemunhas do céu em 1Jo 5,7. As referências seguem a numeração da Nova Vulgata.

**Exceção registrada.** Em 2Pd 2,13, o responsável pelo projeto preferiu “sofrendo agravo”, de Westcott-Hort e do SBLGNT, à leitura da Nova Vulgata, “recebendo”. A escolha está explicada na linha do versículo e não muda a regra geral.

### Onde entra a Vetus Latina

| Livro | Uso da Vetus Latina | Já está na Clementina? |
| --- | --- | --- |
| Tobias e Judite | Texto de partida | Não; a Clementina traz a tradução de São Jerônimo |
| Ester | Acréscimos gregos, exceto os dois decretos | Não |
| 1–2 Macabeus | Outras versões da mesma tradução antiga corrigem a Vulgata | Em parte: a Clementina traz só uma delas |
| Eclesiástico | Texto de partida do livro inteiro | Sim |
| Rute | Palavras em latim para as correções, na ordem 3 (ed. Berger, 1895) | Não |
| Sabedoria e Baruc | Os Praenotanda não dizem, mas o texto da Vulgata nesses livros [é a Vetus Latina](https://en.wikipedia.org/wiki/Vulgate) | Sim |
| Salmo 45,14b | Os Praenotanda citam a “Itala” como apoio | A conferir |

## O papel da Vulgata de Stuttgart

A Vulgata de Stuttgart é a edição crítica moderna de que a comissão da Nova Vulgata partiu. Aqui, ela serve só para comparar, e o trabalho anda sem ela. O texto dela não entra na base nem na tradução. Até agora, ela não foi usada.

| O que a comparação mostra | O que significa | O que fazer |
| --- | --- | --- |
| Os três textos são iguais | Nada mudou | Manter a Clementina |
| Stuttgart e Clementina são iguais, e a Nova Vulgata é diferente | A comissão corrigiu o latim | Procurar a leitura no hebraico, no grego ou nas outras fontes livres |
| Stuttgart e Nova Vulgata são iguais, e a Clementina é diferente | A comissão não mudou nada; a diferença está entre duas edições da Vulgata | Seguir os passos abaixo |
| Os três são diferentes | Há as duas coisas ao mesmo tempo | Procurar primeiro no hebraico ou no grego e depois seguir os passos abaixo |

Quando a diferença vem de Stuttgart, ela mostra onde olhar, e uma fonte livre fornece o texto:

1. **A diferença muda o sentido?** Se não muda, fica a Clementina.
2. **O hebraico ou o grego traz a mesma leitura?** Se traz, a base a recebe.
3. **Outra Vulgata livre traz a mesma leitura?** No Novo Testamento, consulta-se a [Vulgata de Oxford](https://en.wikipedia.org/wiki/Oxford_Vulgate). No Antigo, o Códice Amiatino, na edição de Heyse e Tischendorf (1873).
4. **Nenhuma fonte livre a traz?** Fica a Clementina, marcada “Sem equivalente livre”, com a diferença descrita em nota.

## A linha de cada versículo

Cada versículo ocupa uma linha das tabelas em [`nt/`](./nt) e [`at/`](./at). Os títulos e as expressões repetidas estão em inglês, para que mais gente possa colaborar. Os motivos e as notas estão em português.

| Coluna | O que guarda |
| --- | --- |
| `Book`, `Chapter`, `Verse` | Livro, capítulo e versículo, na numeração da Nova Vulgata. Os [nomes dos livros](./base-texts/README.md#nomes-dos-livros) estão em latim, como em `base-texts/` |
| `Starting text` | O texto de partida: o latim antes da correção. É a Clementina em quase todos os livros e a Vetus Latina em Tobias e Judite |
| `Bethlemitica` | **O texto final do versículo** |
| `Original` | O hebraico, o aramaico ou o grego (de Tischendorf, no Novo Testamento), só onde o texto mudou ou ficou sem equivalente livre. Entre colchetes, outra edição, quando é ela que decide |
| `Status` | O resultado |
| `Witness` | A testemunha: a fonte que sustenta a leitura |
| `Latin source` | A origem do latim: de onde vieram as palavras |
| `Reason` | O motivo, obrigatório quando o texto de partida muda |
| `Reader's note` | A nota ao leitor |
| `Reviewer's note` | A observação para o revisor: coincidência com a Nova Vulgata, número diferente na fonte ou dúvida a conferir |

Nos versículos mantidos, `Original`, `Witness` e `Latin source` ficam em geral vazias, porque nada mudou. Os originais completos estão em [`base-texts/`](./base-texts/README.md).

`Latin source` e `Witness` respondem a perguntas diferentes. A testemunha diz **por que a leitura está certa**. A origem diz **de quem são as palavras**. Em 1Ts 3,2, a testemunha é o SBLGNT, e a palavra latina é nossa.

Quem quiser só ler encontra o texto e as notas, em português, na pasta `reading/` de cada Testamento.

### O que cada valor quer dizer

| Coluna | Valor | Significado |
| --- | --- | --- |
| `Status` | Kept | Mantido: o texto de partida ficou como estava, salvo erro de digitação do arquivo |
| | Corrected | Corrigido: o texto mudou |
| | Note only | Só em nota: o versículo saiu do texto; o número ficou |
| | No free equivalent | Sem equivalente livre: a Nova Vulgata traz algo que nenhuma fonte livre sustenta |
| `Witness` | Tischendorf and Westcott-Hort | As duas edições trazem a leitura |
| | Tischendorf, ou Westcott-Hort | Só essa edição a traz |
| | (with doubt) | Com dúvida: a palavra está entre colchetes nessa edição |
| | in part, only … | Só uma parte da correção depende dessa edição |
| | Hebrew … and Septuagint | O hebraico e o grego concordam |
| | the Septuagint supports it in part | O hebraico sustenta tudo, e o grego, só um pedaço |
| | the Hebrew says something else | A leitura vem de uma versão antiga |
| | Long Greek text; Short Greek text | Em Tobias: o Códice Sinaítico e o Códice Vaticano |
| `Latin source` | Clementine, without the words missing from the Greek | Só houve corte |
| | Oxford Vulgate; Old Latin; Codex Gigas; Saint Jerome; Codex Amiatinus | Palavras de latim antigo livre, com a edição usada |
| | Clementine elsewhere, Pr 30,30 “leo” | A palavra é da Clementina nesse outro lugar |
| | Translation from the Hebrew … Field, Knabenbauer ou Hummelauer | Palavras de um latim livre do século XIX |
| | Our own wording (provisional) | Frase nossa, provisória até a revisão, escrita a partir do original |
| | ; | O versículo junta palavras de origens diferentes |

### Seis casos, um de cada caminho

| Versículo | Clementina | O que as fontes dizem | Bethlemitica | Situação |
| --- | --- | --- | --- | --- |
| Mc 1,14 | Evangelium **regni** Dei | Tischendorf e Westcott-Hort não trazem “do reino” | Evangelium Dei | Corrigido pelo grego |
| 1Ts 3,2 | **ministrum** Dei | Só o SBLGNT traz “cooperador” | **cooperatorem** Dei | Corrigido pelo SBLGNT |
| Mc 4,16 | Et hi sunt **similiter** | O grego traz “do mesmo modo”; um manuscrito latino, não | Et hi sunt | Corrigido, como leitura duvidosa |
| Jn 1,8 | et **quo vadis** | O hebraico e a Septuaginta perguntam “de onde vens?” | et **unde venis** | Corrigido pelo hebraico |
| Jó 13,28 | quasi **putredo** | O hebraico diz “podridão”; a Septuaginta, “odre” | quasi **uter** | Corrigido por versão antiga |
| Jó 20,17 | torrentes mellis et butyri | Nem o hebraico nem o grego trazem “azeite” | torrentes mellis et butyri | Sem equivalente livre |

### Uma linha completa: Mc 1,14

| Coluna | Conteúdo |
| --- | --- |
| `Book` | Marcus |
| `Chapter` | 1 |
| `Verse` | 14 |
| `Starting text` | Postquam autem traditus est Joannes, venit Jesus in Galilæam, prædicans Evangelium regni Dei, |
| `Bethlemitica` | Postquam autem traditus est Joannes, venit Jesus in Galilæam, prædicans Evangelium Dei, |
| `Original` | Μετὰ δὲ τὸ παραδοθῆναι τὸν Ἰωάννην ἦλθεν ὁ Ἰησοῦς εἰς τὴν Γαλιλαίαν, κηρύσσων τὸ εὐαγγέλιον τοῦ θεοῦ, |
| `Status` | Corrected |
| `Witness` | Tischendorf, Westcott-Hort and Latin manuscripts |
| `Latin source` | Latin manuscripts cited in the notes of the Oxford Vulgate, in agreement with the Greek |
| `Reason` | As duas edições gregas trazem “o Evangelho de Deus”, sem “do reino”. |
| `Reader's note` | A Clementina lê “o Evangelho do reino de Deus”. |
| `Reviewer's note` | Oxford notes, p. 191, Latin support: MT, b, c, ff2, t. |

## Como se faz um livro

1. **Preparar.** Ler a regra do grupo, os casos especiais e o trecho dos Praenotanda sobre o livro. Abrir os arquivos indicados no [guia da pasta `base-texts/`](./base-texts/README.md#que-arquivos-usar-em-cada-livro).
2. **Casar a numeração.** Pôr todas as fontes na numeração da Nova Vulgata, com a `structure-nova-vulgata.csv`.
3. **Comparar.** Marcar os versículos em que a Nova Vulgata e o texto de partida dizem coisas diferentes.
4. **Decidir.** Seguir o diagrama do Testamento e registrar testemunha, regra e motivo.
5. **Escolher o latim.** Seguir a [ordem das palavras](#de-onde-vêm-as-palavras-em-latim) e registrar a origem.
6. **Conferir.** Passar pela lista abaixo.
7. **Publicar.** Gravar a tabela, gerar o texto de leitura e acrescentar as fontes novas ao [`FONTES.md`](./FONTES.md).

Lista de conferência antes de dar o livro por pronto:

- [ ] Capítulos e versículos conferem com a `structure-nova-vulgata.csv`.
- [ ] Cada versículo ainda diferente da Nova Vulgata foi relido, e o motivo da diferença está claro.
- [ ] Nenhuma leitura da Clementina ficou só porque “também é possível”.
- [ ] Toda correção tem testemunha, origem e motivo.
- [ ] No Novo Testamento, a testemunha diz quando só uma das duas edições gregas traz a leitura.
- [ ] Não sobrou *quod*, *quia* ou *quoniam* que só abre uma fala.
- [ ] A grafia é a da Clementina, também nas palavras novas.
- [ ] As formas que não aparecem em nenhum lugar da Clementina foram listadas para o latinista.
- [ ] As coincidências com a Nova Vulgata estão na observação para o revisor.
- [ ] As notas obrigatórias foram escritas.
- [ ] Os trechos lidos em texto digital com erro ou dúvida foram conferidos na imagem da página.

Os números de cada livro estão no [relatório do Novo Testamento](./nt/RELATORIO.md) e no [guia do Antigo](./at/README.md). Quando uma leitura já publicada muda, a anterior continua no histórico do GitHub.

## Como propor uma correção

O passo a passo, por *Issue* ou *Pull Request*, está em [`CONTRIBUTING.md`](./CONTRIBUTING.md). O mais simples: abra uma [*Issue*](https://github.com/vulgatabethlemitica/vulgatabethlemitica.github.io/issues/new) com a referência no título. Pode escrever em português, inglês ou italiano. Um modelo:

```
Título: Mc 1,43

Texto atual:   (copie da coluna "Bethlemitica")
Proposta:      (a frase como deveria ficar)
Fonte:         (edição, página e, se houver, link)
Motivo:        (uma ou duas frases)
```

| Ajuda muito | Não dá para aceitar |
| --- | --- |
| Erro de latim numa “frase nossa”, com a forma certa | Troca por gosto, quando o texto atual está correto |
| Latim antigo livre que substitua uma frase nossa | Palavra que só a Nova Vulgata ou outra edição protegida traz |
| Leitura do hebraico ou do grego que não vimos | Correção sem fonte |
| Erro de numeração, de digitação ou de letra | Explicação doutrinal dentro do texto |

Quem lê latim pode começar pelas frases nossas: em cada tabela, filtre a coluna `Latin source` por `own wording`.

## Fontes

O [guia da pasta `base-texts/`](./base-texts/README.md) explica os textos que já estão no repositório e como eles se completam. Licenças e créditos estão em [`FONTES.md`](./FONTES.md).

### O que substitui cada edição da Nova Vulgata

A Nova Vulgata usou edições modernas protegidas. Cada uma recebe um substituto livre, com limites que convém conhecer.

| Papel | Nova Vulgata usou | A Bethlemitica usa | Limite do substituto |
| --- | --- | --- | --- |
| Latim | Vulgata de Stuttgart (Weber, 1969) | Vulgata Sixto-Clementina (1592); Oxford como apoio no Novo Testamento | Traz leituras que a Nova Vulgata deixa fora do texto, como Mt 23,14 |
| Hebraico e aramaico | Biblia Hebraica Stuttgartensia | Códice de Leningrado (UXLC) | Mesmo manuscrito, sem o aparato crítico |
| Grego do AT | Rahlfs (1962) | Swete | Segue um manuscrito principal, enquanto Rahlfs combina vários |
| Grego dos Macabeus | Kappler e Hanhart (1959/1967) e, nas dúvidas, Rahlfs | Swete | O Códice Vaticano não contém Macabeus; o texto depende de outros manuscritos |
| Grego do NT | Aland e outros (1966) | Westcott-Hort (1881) e Tischendorf (8ª ed.); depois, SBLGNT (2010) | Westcott-Hort marca as dúvidas com colchetes, mas nem sempre onde Aland as marca. O SBLGNT difere da edição acadêmica padrão em [mais de 540 pontos](https://github.com/LogosBible/SBLGNT/blob/master/About.md) |
| Latim antigo de Tobias | Vetus Latina, códice Vercellense XXII | Sabatier, volume 1 (1743) | Usa outros manuscritos |
| Latim antigo de Judite | Vetus Latina, códice Bernense | Sabatier, volume 1 (1743) | Usa outros manuscritos |
| Latim antigo de Ester | Vetus Latina, nos acréscimos | Sabatier, volume 1 (1743) | Segue o manuscrito de Corbie, que tem lacunas |
| Latim antigo dos Macabeus | Recensões de Lyon (L) e Ambrosiana (P) | Sabatier, volume 2, em 1 Macabeus 1–13; Peyron (1824), em 2 Macabeus | A versão de Lyon continua sem edição livre; o arquivo de Peyron ainda não foi localizado |
| Hebraico do Eclesiástico | Fragmentos do Cairo, de Qumran e de Massada | Schechter e Taylor (1899) | Só parte dos fragmentos do Cairo; nada de Qumran nem de Massada |
| Qumran, Isaías e Habacuc | 1QIsa, 1QIsb e 1QpHab | Nenhum, por enquanto | As fontes localizadas só permitem consulta |
| Áquila, Símaco e Teodocião | Consultados | Hexapla de Field | Só fragmentos |
| Siríaco e Targum | Consultados | Peshitta de Mossul (1887–1888) e Targuns do Sefaria | Não são edições críticas; falta confirmar o Eclesiástico na Peshitta |
| Comentários de São Jerônimo | Consultados, sobretudo nos Profetas | Edições antigas livres: Vallarsi, usada em Jonas, e Migne, *Patrologia Latina* 24 e 25 | Falta o link direto dos volumes de Migne |

### Fontes de apoio

Ajudam em versículos difíceis e não estão na pasta `base-texts/`.

| Fonte | Serve para | Licença | Observação |
| --- | --- | --- | --- |
| Vulgata de Oxford, edição menor (1911) e edição grande, volume 1 (Evangelhos) | Palavras em latim no Novo Testamento, na ordem 3; manuscritos latinos dos Evangelhos | Livre no Brasil desde 2005 | O texto digital tem erros a conferir na imagem |
| Padres e manuscritos latinos antigos: Ambrosiáster, São Jerônimo, Santo Agostinho, Primásio, Códice Gigas e outros | Palavras em latim nas cartas e no Apocalipse, na ordem 3 | Domínio público | As edições estão em [`FONTES.md`](./FONTES.md#outras-fontes-usadas). A maioria foi lida só em texto digital |
| Vetus Latina de Rute, Códice Complutense (ed. Berger, 1895) | Palavras em latim, na ordem 3 | Domínio público | Traduzida do grego. Usar só onde concorda com a leitura escolhida |
| São Jerônimo: tradução antiga de Jó (ed. Lagarde, 1887) e comentário a Jonas (ed. Vallarsi) | Palavras em latim, na ordem 3 | Domínio público | Feitos em parte a partir do grego. Usar só onde concordam com a leitura escolhida |
| Códice Amiatino e outros manuscritos da Vulgata (ed. Heyse e Tischendorf, 1873) | Palavras em latim, na ordem 3, em todo o Antigo Testamento | Domínio público | As diferenças aparecem em notas à Clementina |
| [Field, Hexapla (1875)](https://archive.org/details/hexapla) | Áquila, Símaco e Teodocião; palavras em latim, na ordem 5 | Domínio público | Conferir na imagem |
| Knabenbauer, comentários a Jó e aos Profetas Menores (1886) | Palavras em latim, na ordem 5; interpretação de trechos difíceis | Domínio público: o autor morreu em 1911 | Não é testemunha do texto antigo. As versões antigas que ele cita são de segunda mão |
| Hummelauer, comentário a Juízes e Rute (1888) | Palavras em latim, na ordem 5; interpretação de trechos difíceis | Domínio público: o autor morreu em 1914 | Não é testemunha do texto antigo. Usado em Rute; serve também para Juízes |
| [Sabatier, volume 2](https://archive.org/details/bibliorumsacroru02saba) | 1 Macabeus 1–13 | Edição antiga | Ainda não transcrito |
| Peyron (1824) | 2 Macabeus | Edição antiga | Arquivo ainda não localizado |
| [Schechter e Taylor (1899)](https://archive.org/details/wisdomofbensirap00scheuoft) | Eclesiástico em hebraico | Livre nos EUA; no Brasil, falta conferir a morte de Taylor | Só parte dos fragmentos do Cairo |
| Kahana (1912) | Eclesiástico em hebraico | Domínio público, a confirmar | O texto é reconstruído |
| [Peshitta de Mossul](https://huggingface.co/datasets/NuBerea/peshitta) | Siríaco | CC BY 4.0 | Excluir os 534 versículos com texto de Leiden |
| [Targum Jônatas](https://fontes.page/texts/targum-jonathan-jonah/) e Onqelos | Aramaico | Texto de Jônatas em domínio público, conferido em Jonas | Usar só o texto, sem as análises |

### Só para consulta

O texto destas fontes não entra na base, na tradução nem neste repositório.

| Fonte | Para que se consulta | Motivo da restrição |
| --- | --- | --- |
| Nova Vulgata | Âncora: a escolha de cada versículo e a numeração | Direitos da Santa Sé |
| Vulgata de Stuttgart | Ver o que a Nova Vulgata mudou | Edição moderna protegida |
| [Manuscritos do Mar Morto, ETCBC](https://github.com/ETCBC/dss/) | Isaías e Habacuc | Uso não comercial |
| Peshitta de Leiden, ETCBC | Eclesiástico em siríaco | Uso não comercial, a confirmar |
| [Septuagint Research Library](https://septuagint-research-library.pages.dev/vetus-latina?book=esther&ch=8) | Sabatier já digitado, para conferir a nossa transcrição | Nenhuma licença para o latim |
| Vulgata de Oxford, edição grande, volumes 2 e 3 | Conferir Atos, cartas e Apocalipse | Parte dos editores morreu há menos de 70 anos, ou falta confirmar |
| De Bruyne e Sodar (1932) | Versão de Lyon dos Macabeus | Direitos a conferir; nenhum arquivo localizado |
| Vetus Latina de Judite (Herder); Ben Sira de Rey e Reymond | Conferência | Edições modernas protegidas |

A Glossa Ordinaria, a Douay-Rheims e a Glaire entram só como apoio de interpretação: não são testemunhas do texto antigo. A tradução de Figueiredo fica para a etapa do português. As traduções modernas protegidas ficam fora.

## Pendências

| Pendência | O que afeta | Próximo passo | Enquanto isso |
| --- | --- | --- | --- |
| Revisor de latim | Todas as correções provisórias | Encontrar alguém que domine latim | As correções continuam provisórias |
| Revisor de grego | Acréscimos de Daniel | Encontrar alguém que leia grego | A transcrição continua provisória |
| Revisão de Sabatier | Tobias, Judite e acréscimos de Ester | Reler as letras nas imagens | Conferir cada trecho usado |
| Prólogo do Eclesiástico | Eclesiástico | Procurar o latim em outra Clementina livre | O grego já está em `base-texts/` |
| Qumran de uso livre | Isaías e Habacuc | Procurar edição antiga em domínio público | Regra de [Qumran em Isaías e Habacuc](#qumran-em-isaías-e-habacuc) |
| Peyron e versão de Lyon | Macabeus | Localizar os arquivos e conferir os direitos | Grego de Swete e Sabatier |
| Siríaco livre do Eclesiástico | Eclesiástico | Conferir a Peshitta de Mossul | Corrigir pelo grego |
| Quem valida a versão estável | V1.0 | Definir antes do fim dos quatro anos | O texto continua em V0 |

## Versões e atualizações

O projeto publica duas Bíblias livres, abertas à contribuição de todos: a Vulgata Bethlemitica, que é a base, e A Vernácula, que depende dela. A versão **corrente** (em teste) reúne as correções de cada ano, como V0.a, V0.b e V0.c. Depois de pelo menos quatro anos de revisão, ela se torna **estável** (fechada), como V1.0.

| O que muda | O que acontece |
| --- | --- |
| Melhoria só no português | Entra na versão corrente de A Vernácula, a qualquer momento |
| Versão corrente do latim | Não obriga a mudar A Vernácula |
| Nova versão estável do latim | A Vernácula é obrigatoriamente revista nos versículos que mudaram |
| Erro no latim achado durante a tradução | Vira proposta de correção e só vale depois de aprovada no latim |

Cada versão de A Vernácula informa de que versão do latim veio, por exemplo “A Vernácula V1.a, baseada na Vulgata Bethlemitica V1.0”. A versão anterior continua válida enquanto a revisão não termina.

O primeiro ciclo é uma exceção: A Vernácula começa pelo latim corrente (V0.a), sem esperar o estável, e passa pela revisão obrigatória quando sair o V1.0.

## Aviso de licença

Este aviso acompanha toda publicação do projeto:

> Tradução, notas, organização e frases latinas escritas pelo projeto: Vulgata Bethlemitica e A Vernácula, sob CC BY 4.0. Os textos antigos em domínio público continuam em domínio público. As fontes com licença própria estão indicadas na lista de fontes.

Toda publicação que traga o texto do SBLGNT, ou uma leitura decidida por ele, leva também este crédito:

> SBL Greek New Testament (SBLGNT), editado por Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) e [Logos Bible Software](https://www.logos.com/). [Licença CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Texto original](https://github.com/LogosBible/SBLGNT). O projeto retirou os sinais de nota e ajustou a divisão de alguns versículos à numeração da Nova Vulgata.

A CC BY cobre só o que o projeto cria. A [Creative Commons](https://creativecommons.org/faq/) orienta a não aplicar suas licenças a obras que já estão em domínio público no mundo todo.

## Glossário

| Termo | O que quer dizer |
| --- | --- |
| Âncora | A edição que orienta as escolhas, sem que o texto dela seja copiado. Aqui, a Nova Vulgata |
| Aparato crítico | As notas de uma edição que mostram o que cada manuscrito traz |
| Códice | Manuscrito antigo em forma de livro |
| Emenda | Correção proposta por estudiosos sem manuscrito que a traga |
| Frase nossa | Latim escrito pelo projeto a partir do original, provisório até a revisão |
| Hebraísmo, semitismo | Expressão que imita o modo de falar do hebraico ou do aramaico |
| Hexapla | Obra de Orígenes que punha várias versões gregas do Antigo Testamento lado a lado. Restam fragmentos |
| *Ketiv* e *qere* | No hebraico, a palavra escrita no manuscrito e a que se deve ler |
| Leitura, variante | Cada uma das formas em que um trecho chegou até nós |
| Original | O texto na língua em que o livro foi escrito, ou na mais antiga que temos |
| Peshitta | Tradução antiga da Bíblia em siríaco |
| Recensão | Revisão antiga de um texto, que deu origem a uma família de manuscritos |
| Saltério Galicano | A revisão dos Salmos feita por São Jerônimo a partir do grego, usada na Vulgata |
| Sem equivalente livre | A Nova Vulgata traz uma leitura que nenhuma fonte livre sustenta |
| Septuaginta | Tradução grega antiga do Antigo Testamento |
| Targum | Tradução aramaica antiga, com partes explicativas |
| Teodocião | Tradutor grego antigo. A versão dele de Daniel é a usada pela Igreja |
| Testemunha | Manuscrito, versão ou edição que sustenta uma leitura |
| Vetus Latina | As traduções latinas anteriores a São Jerônimo |
| Vulgata Clementina | A edição da Vulgata publicada pelo papa Clemente VIII em 1592. Também se diz Sixto-Clementina |

## De onde vem cada regra

| Regra | Origem |
| --- | --- |
| Seguir as escolhas da Nova Vulgata sem copiar o latim dela, só com fontes livres | Decisão do projeto |
| Hebraico como norma, e o latim fica quando é fiel | Praenotanda, Pentateuco |
| A mesma regra de Josué a Neemias, em Jó, Provérbios, Eclesiastes, Cântico e Daniel; o grego como norma em Sabedoria e Baruc | Proposta do projeto. Os Praenotanda não tratam desses pontos |
| No Antigo Testamento, seguir a Nova Vulgata sempre que o sentido dela cabe no hebraico; depois, versão antiga; depois, “Sem equivalente livre” | Decisão do projeto |
| Tobias e Judite pela Vetus Latina; as partes de Ester; Eclesiástico; Salmos | Praenotanda, na seção de cada livro |
| Macabeus: corrigir com o grego e com outras versões latinas | Praenotanda. A ordem entre elas é decisão do projeto |
| Passagens em que Qumran pesa | Praenotanda, Profetas. Usá-lo só com apoio de outra fonte livre é decisão do projeto |
| Ajustar o latim ao grego no Novo Testamento; Mc 1,1 e 15,12; trechos longos duvidosos; *quod* e *quia* | Praenotanda, Evangelhos |
| Bastar uma edição grega; SBLGNT em terceiro lugar; manuscrito latino em último, só nos Evangelhos | Decisão do projeto |
| As nove normas de estilo | Prefácio da Nova Vulgata |
| Grafia da Clementina | Decisão do projeto. A Nova Vulgata usa grafia moderna |
| Ordem das palavras em latim | Decisão do projeto, a partir do Prefácio (norma 2) e dos Praenotanda (Pentateuco e Cartas) |
| Ordem dos livros e numeração | Nova Vulgata; *Liturgiam authenticam*, n. 37, a recomenda |
| Ciclo de versões | Decisão do projeto |

## Referências

**Documentos da Igreja**
- [*Praenotanda*](https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_praenotanda_lt.html) da Nova Vulgata: regras por grupo de livros.
- [*Praefatio ad lectorem*](https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_praefatio_lt.html) da Nova Vulgata: as nove normas de estilo.
- João Paulo II, constituição apostólica [*Scripturarum thesaurus*](https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_19790425_scripturarum-thesaurus.html), 25 de abril de 1979: promulga a Nova Vulgata.
- Congregação para o Culto Divino, instrução [*Liturgiam authenticam*](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20010507_liturgiam-authenticam_en.html), 2001, n. 37 e 41.
- Concílio de Trento, sessão IV, 8 de abril de 1546: [lista dos livros da Bíblia](https://bible-researcher.com/trent1.html).

**Edições usadas**
- Michael Tweedale e colaboradores, *Biblia Sacra juxta Vulgatam Clementinam*, edição eletrônica, Londres, 2005. [Declaração de domínio público](https://tohdee.github.io/Ynnn-Src/Y401-Vlg.pdf), reproduzida em francês.
- *Unicode/XML Leningrad Codex*, [Tanach.us](https://tanach.us/License.html).
- H. B. Swete, *The Old Testament in Greek*, pela transcrição [OpenLXX](https://openlxx.org/); volume 3, para Daniel.
- P. Sabatier, [*Bibliorum Sacrorum Latinæ Versiones Antiquæ*](https://archive.org/details/bibliorumsacroru01saba), tomo I, 1743.
- B. F. Westcott e F. J. A. Hort, *The New Testament in the Original Greek*, 1881, [preparado por Maurice A. Robinson](https://github.com/byztxt/greektext-westcott-hort).
- C. von Tischendorf, *Novum Testamentum Graece*, 8ª edição, 1869–1872, [preparada por Ulrik Sandborg-Petersen](https://github.com/morphgnt/tischendorf-data).
- M. W. Holmes (ed.), [*SBL Greek New Testament*](https://github.com/LogosBible/SBLGNT), 2010.
- J. Wordsworth e H. J. White, [Evangelhos (1889–1898)](https://archive.org/details/nouumtestamentum01whit) e [edição menor (1911)](https://archive.org/details/nouumtestamentu00goog).
- Os autores latinos antigos e as fontes próprias de Rute, Tobias, Jó e Jonas estão em [`FONTES.md`](./FONTES.md#outras-fontes-usadas).

**Estudos e direito**
- Resenha de D. R. Schwartz, *2 Maccabees* (2008), na [*Bryn Mawr Classical Review*](https://bmcr.brynmawr.edu/2009/2009.05.51/): valor do latim antigo nos Macabeus.
- [Lei n. 9.610, de 1998](https://planalto.gov.br/ccivil_03/leis/l9610.htm), art. 41: no Brasil, os direitos do autor duram 70 anos, contados de 1º de janeiro do ano seguinte à morte.
- A bibliografia acadêmica do projeto está em [`projeto_vulgata_bethlemitica.md`](./projeto_vulgata_bethlemitica.md).
