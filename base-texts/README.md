# Guia da pasta `base-texts/`

*[English version](./README.en.md)*

Aqui estão os textos antigos em que a Vulgata Bethlemitica se apoia, todos livres. Com eles, qualquer pessoa pode conferir uma decisão sem confiar na nossa palavra: basta abrir o versículo em cada arquivo e comparar.

Nenhum destes arquivos é a Vulgata Bethlemitica. O nosso texto está em [`nt/`](../nt) e [`at/`](../at). As regras para usar as fontes estão no [`METODO.md`](../METODO.md).

## Como os arquivos se completam

Cada arquivo responde a uma pergunta diferente. Nenhum basta sozinho.

```mermaid
flowchart TD
    N["<b>structure-nova-vulgata</b><br/>Que versículos existem e com que número?"] --> R
    P["<b>latin-clementine-tweedale</b><br/><b>old-latin-…-sabatier</b><br/>De que latim partimos?"] --> R
    O["<b>hebrew-uxlc</b><br/><b>greek-westcott-hort, tischendorf, sblgnt</b><br/>O que o original diz?"] --> R
    V["<b>greek-septuagint-swete</b><br/><b>greek-daniel-theodotion-swete</b><br/>Como os antigos entenderam?<br/>Nos livros em grego: o que o original diz?"] --> R
    R["Uma linha da tabela<br/>em <b>nt/</b> ou <b>at/</b>"]
```

| Papel | Arquivos | O que fazem |
| --- | --- | --- |
| Numerar | `structure-nova-vulgata.csv` | Diz a ordem dos livros, os capítulos e os versículos. Não traz texto bíblico |
| Dar o ponto de partida | `latin-clementine-tweedale.csv`; `old-latin-tobias-sabatier.md`, `old-latin-judith-sabatier.md` e, nos acréscimos, `old-latin-esther-sabatier.md` | Trazem o latim que será mantido ou corrigido |
| Decidir a leitura | `hebrew-uxlc.csv`; `greek-westcott-hort.csv`, `greek-tischendorf.csv` e, em terceiro lugar, `greek-sblgnt.csv` | Trazem o original. Confirmam ou não a escolha da Nova Vulgata |
| Apoiar ou decidir, conforme o livro | `greek-septuagint-swete.csv`, `greek-daniel-theodotion-swete.csv` | Nos livros em hebraico, apoiam. Nos livros que temos só em grego, decidem |

## O que há em cada arquivo

| Arquivo | Conteúdo | Tamanho | O que saber antes de usar |
| --- | --- | --- | --- |
| `latin-clementine-tweedale.csv` | Vulgata Clementina completa | 73 livros, 35.809 versículos | Falta o prólogo do Eclesiástico. Tem alguns erros de digitação, mantidos aqui como no arquivo de origem: já achamos Rt 3,10 (“est” por “es”), 4,9 (“omnis” por “omnia”) e 4,17 (“mulieris” por “mulieres”); Jó 27,13 (“ob” por “ab”); Jn 4,7 (“vermen” por “vermem”); Mc 7,19 (“ventrum” por “ventrem”); 2Pd 2,19 (“corruptionem” por “corruptionis”). Nas nossas tabelas, eles estão corrigidos |
| `old-latin-tobias-sabatier.md` | Tobias na Vetus Latina, com a Vulgata, as notas e o prefácio de Sabatier | Livro completo | Transcrição nossa, provisória. A Vetus Latina é a **Parte 1** |
| `old-latin-judith-sabatier.md` | Judite na Vetus Latina, na mesma organização | Livro completo | Igual ao anterior |
| `old-latin-esther-sabatier.md` | Ester na Vetus Latina, na mesma organização | Livro completo | O manuscrito tem lacunas, marcadas com “*Vide Not.*” |
| `hebrew-uxlc.csv` | Códice de Leningrado: o Antigo Testamento em hebraico e aramaico | 39 livros, 23.213 versículos | Daniel e Ester vêm sem os acréscimos, que só existem em grego |
| `greek-septuagint-swete.csv` | Septuaginta: o Antigo Testamento em grego | 55 textos, 29.389 linhas | Traz livros fora do cânon católico, que o projeto não usa |
| `greek-daniel-theodotion-swete.csv` | Acréscimos de Daniel, no grego de Teodocião | 174 linhas: Dn 3,24–90, 13 e 14 | Transcrição nossa, ainda sem revisor de grego |
| `greek-westcott-hort.csv` | Novo Testamento em grego, edição de 1881 | 27 livros, 7.941 versículos | Sem acentos nem pontuação. Mostra as dúvidas entre colchetes |
| `greek-tischendorf.csv` | Novo Testamento em grego, 8ª edição | 27 livros, 7.939 versículos | É o texto da coluna `Original` das nossas tabelas |
| `greek-sblgnt.csv` | Novo Testamento em grego, edição de 2010 | 27 livros, 7.927 versículos | Não traz Jo 7,53–8,11 nem Rm 16,25–27. Os sinais ⸀, ⸂ e ⸃ remetem às notas da edição, que não estão aqui. **Exige crédito** |
| `structure-nova-vulgata.csv` | Ordem e números da Nova Vulgata | 73 livros, 35.762 linhas | A última coluna diz se a Nova Vulgata traz o texto ou só o número (32 versículos retirados) |

## Que arquivos usar em cada livro

| Livros | Latim de partida | Original | Apoio |
| --- | --- | --- | --- |
| Gênesis a Neemias, Jó, Provérbios, Eclesiastes, Cântico, Profetas | Clementina | `hebrew-uxlc` | `greek-septuagint-swete` |
| Salmos | Clementina | `hebrew-uxlc` | `greek-septuagint-swete` (`ps`), de onde veio o Saltério latino |
| Ester, parte hebraica | Clementina | `hebrew-uxlc` | `greek-septuagint-swete` (`esth`) |
| Ester, acréscimos | `old-latin-esther-sabatier` | `greek-septuagint-swete` (`esth`) | Clementina |
| Tobias | `old-latin-tobias-sabatier` | `greek-septuagint-swete` (`tob-s`, o texto longo do Sinaítico) | O mesmo arquivo (`tob`, o texto curto); Clementina só para comparar |
| Judite | `old-latin-judith-sabatier` | `greek-septuagint-swete` (`jdt`) | Clementina só para comparar |
| Daniel, parte hebraica e aramaica | Clementina | `hebrew-uxlc` | `greek-septuagint-swete` (`dan`) |
| Daniel, acréscimos | Clementina | `greek-daniel-theodotion-swete` | `greek-septuagint-swete` (`dan`, `sus`, `bel`: o grego antigo) |
| Sabedoria | Clementina | `greek-septuagint-swete` (`wis`) | |
| Eclesiástico | Clementina, que já traz a Vetus Latina | Nenhum original completo | `greek-septuagint-swete` (`sir`, `sir-prol`) |
| Baruc | Clementina | `greek-septuagint-swete` (`bar`; o capítulo 6 é `epjer`) | |
| 1–2 Macabeus | Clementina | `greek-septuagint-swete` (`1macc`, `2macc`) | |
| Todo o Novo Testamento | Clementina | `greek-westcott-hort` e `greek-tischendorf` | `greek-sblgnt`, quando os dois não apoiam a Nova Vulgata |

Na Septuaginta, alguns nomes enganam:

| Código | Livro |
| --- | --- |
| `1kgdms`, `2kgdms` | 1 e 2 Samuel |
| `3kgdms`, `4kgdms` | 1 e 2 Reis |
| `2esd` | Esdras (capítulos 1–10) e Neemias (capítulos 11–23) |
| `1esd`, `3macc`, `4macc`, `odes`, `pssol` e o Salmo 151 | Fora do cânon católico; não usados |

## A numeração de cada arquivo

Cada arquivo guarda a numeração da própria fonte. Antes de comparar, veja se o livro está nesta lista:

| Livro | Nova Vulgata | Clementina | Hebraico | Septuaginta |
| --- | --- | --- | --- | --- |
| Salmos | Contagem hebraica | Contagem da Vulgata: o Salmo 23 é o 22 | Contagem hebraica | Contagem da Vulgata |
| Joel | 4 capítulos: 3,1 | 3 capítulos: 2,28 | 4 capítulos: 3,1 | 3 capítulos: 2,28 |
| Malaquias | 3 capítulos | 4 capítulos | 3 capítulos | 4 capítulos |
| Ester | 10 capítulos; acréscimos com letras | 16 capítulos; acréscimos em 10,4–16,24 | 10 capítulos, sem acréscimos | Acréscimos com letras, nem sempre as mesmas |
| Daniel | Acréscimos em 3,24–90, 13 e 14 | Igual | 12 capítulos; depois de 3,23, a numeração é outra | `dan`, `sus` e `bel` separados |
| Neemias | Livro próprio | Livro próprio | Livro próprio | `2esd` 11–23 |
| Baruc 6 | Capítulo de Baruc | Igual | Não existe | `epjer`, com um só capítulo |
| Jeremias | Ordem hebraica | Igual | Igual | Capítulos 25 a 51 em outra ordem |
| Eclesiástico | Ordem da Vulgata | Quase igual | Não está aqui | Capítulos 30 a 36 em outra ordem |
| Tobias e Judite | Divisão própria | Divisão própria | Não existe | Divisão própria |

Em outros livros, a passagem de um capítulo ao seguinte pode cair alguns versículos antes ou depois. **Se o conteúdo não bater, procure nos versículos vizinhos.**

Na Septuaginta há duas colunas de número. `Chapter` e `Verse` seguem uma numeração mais próxima da comum, e `Swete number` é a do livro impresso. As duas diferem em 2.209 linhas, sobretudo em Jeremias. Para citar a edição, use a de Swete.

Nas tabelas de `nt/` e `at/`, todas as fontes já estão na numeração da Nova Vulgata.

## Dois exemplos

### 1 Tessalonicenses 3,2: três edições gregas

| Arquivo | O que diz |
| --- | --- |
| `latin-clementine-tweedale.csv` | *ministrum Dei* (“ministro de Deus”) |
| `greek-westcott-hort.csv` | διακονον του θεου (“ministro de Deus”) |
| `greek-tischendorf.csv` | διάκονον τοῦ θεοῦ (“ministro de Deus”) |
| `greek-sblgnt.csv` | συνεργὸν τοῦ θεοῦ (“cooperador de Deus”) |

A Nova Vulgata diz “cooperador”. As duas primeiras edições gregas não a apoiam, mas a terceira apoia. A Bethlemitica diz *cooperatorem Dei*, com nota ao leitor.

### Jó 13,28: o hebraico e a Septuaginta discordam

| Arquivo | O que diz |
| --- | --- |
| `latin-clementine-tweedale.csv` | *quasi putredo* (“como podridão”) |
| `hebrew-uxlc.csv` | כְּרָקָב (“como podridão”) |
| `greek-septuagint-swete.csv` | ἴσα ἀσκῷ (“como um odre”) |

A Nova Vulgata diz “odre”. O hebraico não a apoia, mas a Septuaginta apoia. A Bethlemitica diz *quasi uter*, e a nota avisa que o hebraico diz “podridão”. A palavra *uter* vem da própria Clementina, no Salmo 118,83.

## Como consultar um versículo

**No LibreOffice Calc:** abra o arquivo `.csv`, escolha a codificação **Unicode (UTF-8)** e o separador **vírgula**. Depois use **Dados > AutoFiltro** e filtre o livro, o capítulo e o versículo.

**No terminal do Linux:** entre na pasta do projeto e procure o versículo em cinco arquivos de uma vez. O nome do livro vai em latim, como está nas tabelas ([lista completa](#nomes-dos-livros)):

```
grep '^Marcus,1,14,' base-texts/*.csv
```

Na Septuaginta, use o código do livro:

```
grep '^job,.*,13,28,' base-texts/greek-septuagint-swete.csv
```

**Os arquivos `.md`** abrem direto no GitHub. Vá à Parte 1 e procure o capítulo.

## Sinais usados

| Arquivo | Sinal | Significado |
| --- | --- | --- |
| Westcott-Hort | `[palavra]` | A própria edição tem dúvida sobre a palavra |
| Westcott-Hort | `[3,20]` | Número do versículo nessa edição, quando é outro |
| Hebraico | `[palavra]` seguida de outra | A palavra entre colchetes é a escrita no códice (*ketiv*); a seguinte é a que se lê (*qere*) |
| Westcott-Hort | `\| αλλα \| αλλ \|` | Duas formas da mesma palavra. Só em Mc 1,45 |
| SBLGNT | ⸀ ⸂ ⸃ | Chamadas para as notas da edição |
| Sabatier | `[sic]`, `[?]` | Está assim na página; leitura incerta |
| Sabatier | `[p. 797, imagem 0903]` | Página impressa e imagem no Internet Archive |

## O que não está aqui, e por quê

| Fonte | Motivo |
| --- | --- |
| Nova Vulgata | Texto protegido. Só a numeração está aqui. **Não a acrescente a esta pasta** |
| Vulgata de Stuttgart e outras edições críticas modernas | Textos protegidos. **Não as acrescente a esta pasta** |
| Vulgata de Oxford | Livre no Brasil desde 2005, mas o nosso texto digital ainda tem erros a conferir. Está no Internet Archive: [Evangelhos](https://archive.org/details/nouumtestamentum01whit) e [edição menor](https://archive.org/details/nouumtestamentu00goog) |
| Manuscritos de Qumran | As transcrições que achamos não permitem uso livre |
| Sabatier, volume 2 (1 Macabeus) | Livre, ainda não transcrito |
| Peyron (2 Macabeus) | Arquivo ainda não localizado |
| Eclesiástico em hebraico e em siríaco | Falta escolher e conferir uma edição livre |
| Outros autores e manuscritos latinos antigos; Field, Knabenbauer e Hummelauer | Livres. Dão palavras em latim e foram consultados por trechos, sem transcrição completa. A lista está em [`FONTES.md`](../FONTES.md#outras-fontes-usadas) |

## Como ajudar aqui

- **Se você achar um erro de digitação na Clementina:** abra uma *Issue* com a referência e a palavra certa.
- **Quem lê grego:** revisar `greek-daniel-theodotion-swete.csv`. As colunas de página dizem onde conferir no volume 3 de Swete.
- **Quem lê latim:** reler Sabatier nas imagens, a partir dos números de página que estão no texto.
- **Quem quiser acrescentar uma fonte:** abra uma [*Issue*](https://github.com/vulgatabethlemitica/vulgatabethlemitica.github.io/issues/new) com o link e a licença antes de enviar o arquivo.

## Licenças e créditos

A lista completa está em [`FONTES.md`](../FONTES.md). O `greek-sblgnt.csv` é o único arquivo com crédito obrigatório:

> *SBL Greek New Testament (SBLGNT)*, editado por Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) e [Logos Bible Software](https://www.logos.com/). [Licença CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Texto original](https://github.com/LogosBible/SBLGNT). Neste arquivo, o projeto mudou só o formato.

## Nomes dos livros

Os livros têm nome em latim, na grafia da Vulgata Clementina, com `J` e `æ`. Nos nomes dos arquivos, `æ` vira `ae`, e o número do livro vem em romanos: `22-ii_petri.csv` é a Segunda Carta de Pedro, o 22º livro do Novo Testamento.

**Cuidado com Samuel e Reis.** Seguimos a divisão da Nova Vulgata: `I Regum` é o Primeiro Livro dos Reis. Nas edições antigas da Vulgata, esse nome indicava 1 Samuel, e 1 Reis se chamava *III Regum*.

A Septuaginta fica de fora desta lista: ela conserva o código, o nome em inglês e o nome em grego da sua edição. Na tabela de Daniel, os textos se chamam `Daniel 3`, `Susanna` e `Bel et Draco`.

<details>
<summary>Ver os 73 nomes</summary>

| Latim | Português | Inglês |
| --- | --- | --- |
| Genesis | Gênesis | Genesis |
| Exodus | Êxodo | Exodus |
| Leviticus | Levítico | Leviticus |
| Numeri | Números | Numbers |
| Deuteronomium | Deuteronômio | Deuteronomy |
| Josue | Josué | Joshua |
| Judicum | Juízes | Judges |
| Ruth | Rute | Ruth |
| I Samuelis | 1 Samuel | 1 Samuel |
| II Samuelis | 2 Samuel | 2 Samuel |
| I Regum | 1 Reis | 1 Kings |
| II Regum | 2 Reis | 2 Kings |
| I Paralipomenon | 1 Crônicas | 1 Chronicles |
| II Paralipomenon | 2 Crônicas | 2 Chronicles |
| Esdras | Esdras | Ezra |
| Nehemias | Neemias | Nehemiah |
| Tobias | Tobias | Tobit |
| Judith | Judite | Judith |
| Esther | Ester | Esther |
| Job | Jó | Job |
| Psalmi | Salmos | Psalms |
| Proverbia | Provérbios | Proverbs |
| Ecclesiastes | Eclesiastes | Ecclesiastes |
| Canticum Canticorum | Cântico dos Cânticos | Song of Songs |
| Sapientia | Sabedoria | Wisdom |
| Ecclesiasticus | Eclesiástico | Ecclesiasticus |
| Isaias | Isaías | Isaiah |
| Jeremias | Jeremias | Jeremiah |
| Lamentationes | Lamentações | Lamentations |
| Baruch | Baruc | Baruch |
| Ezechiel | Ezequiel | Ezekiel |
| Daniel | Daniel | Daniel |
| Osee | Oseias | Hosea |
| Joel | Joel | Joel |
| Amos | Amós | Amos |
| Abdias | Abdias | Obadiah |
| Jonas | Jonas | Jonah |
| Michæas | Miqueias | Micah |
| Nahum | Naum | Nahum |
| Habacuc | Habacuc | Habakkuk |
| Sophonias | Sofonias | Zephaniah |
| Aggæus | Ageu | Haggai |
| Zacharias | Zacarias | Zechariah |
| Malachias | Malaquias | Malachi |
| I Machabæorum | 1 Macabeus | 1 Maccabees |
| II Machabæorum | 2 Macabeus | 2 Maccabees |
| Matthæus | Mateus | Matthew |
| Marcus | Marcos | Mark |
| Lucas | Lucas | Luke |
| Joannes | João | John |
| Actus | Atos dos Apóstolos | Acts |
| Romanos | Romanos | Romans |
| I Corinthios | 1 Coríntios | 1 Corinthians |
| II Corinthios | 2 Coríntios | 2 Corinthians |
| Galatas | Gálatas | Galatians |
| Ephesios | Efésios | Ephesians |
| Philippenses | Filipenses | Philippians |
| Colossenses | Colossenses | Colossians |
| I Thessalonicenses | 1 Tessalonicenses | 1 Thessalonians |
| II Thessalonicenses | 2 Tessalonicenses | 2 Thessalonians |
| I Timotheum | 1 Timóteo | 1 Timothy |
| II Timotheum | 2 Timóteo | 2 Timothy |
| Titum | Tito | Titus |
| Philemonem | Filêmon | Philemon |
| Hebræos | Hebreus | Hebrews |
| Jacobi | Tiago | James |
| I Petri | 1 Pedro | 1 Peter |
| II Petri | 2 Pedro | 2 Peter |
| I Joannis | 1 João | 1 John |
| II Joannis | 2 João | 2 John |
| III Joannis | 3 João | 3 John |
| Judæ | Judas | Jude |
| Apocalypsis | Apocalipse | Apocalypse |

</details>
