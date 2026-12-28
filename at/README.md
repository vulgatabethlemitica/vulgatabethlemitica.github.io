# Antigo Testamento · Old Testament

Livros prontos em **V0.a (versão corrente, em teste)**: Rute, Tobias, Jó e Jonas. O latim ainda não passou pela revisão de um latinista. O número no nome do arquivo é a posição do livro na ordem da Nova Vulgata.

*Books ready in **V0.a (current version, under testing)**: Ruth, Tobit, Job, and Jonah. The Latin has not yet been reviewed by a Latinist. The number in the file name is the position of the book in the order of the Nova Vulgata.*

| Para · To | Abra · Open |
| --- | --- |
| Ler o latim com as notas · Read the Latin with notes | [`reading/`](./reading) |
| Conferir ou corrigir · Check or correct | As tabelas · The tables |
| Enviar uma correção · Send a correction | [`CONTRIBUTING.md`](../CONTRIBUTING.md) |

## De que texto cada livro parte · What each book starts from

| Livro · Book | Texto de partida · Starting text | Por quê · Why |
| --- | --- | --- |
| Rute, Jó, Jonas · Ruth, Job, Jonah | Vulgata Clementina (1592) · Clementine Vulgate (1592) | É a tradução de São Jerônimo a partir do hebraico · Saint Jerome's translation from the Hebrew |
| **Tobias · Tobit** | **Vetus Latina**, o latim antigo, na edição de Sabatier (1743) · **Old Latin**, edition of Sabatier (1743) | A Nova Vulgata também partiu do latim antigo, porque São Jerônimo traduziu este livro às pressas · The Nova Vulgata also started from the Old Latin, because Saint Jerome translated this book in haste |

## Os números · The numbers

| Livro | Versículos | Mantidos | Corrigidos | Com frase nossa |
| --- | ---: | ---: | ---: | ---: |
| [Rute](./08-ruth.csv) | 85 | 50 | 35 (41%) | 3 |
| [Tobias](./17-tobias.csv) | 244 | 82 | 162 (66%) | 53 |
| [Jó](./20-job.csv) | 1.069 | 742 | 322 (30%) | 142 |
| [Jonas](./37-jonas.csv) | 48 | 25 | 23 (48%) | 12 |
| **Total** | **1.446** | **899** | **542 (37%)** | **210** |

Os 210 versículos com frase nossa são os que mais precisam de revisão. Abra a tabela no GitHub e escreva `own wording` na busca acima dela. Em Jó, cinco versículos ficaram sem equivalente livre: 20,17; 22,29; 32,14; 38,36; 41,3.

*The last column counts the verses with a phrase written by us, which need review the most. Open the table on GitHub and type `own wording` in the search bar above it. In Job, five verses have no free equivalent: 20:17; 22:29; 32:14; 38:36; 41:3.*

## As colunas das tabelas · The columns of the tables

| Coluna · Column | O que guarda | What it holds |
| --- | --- | --- |
| `Book`, `Chapter`, `Verse` | Livro (em latim), capítulo e versículo, na numeração da Nova Vulgata | Book (in Latin), chapter, and verse, in the numbering of the Nova Vulgata |
| `Starting text` | O latim de que o livro parte, antes da correção | The Latin the book starts from, before the correction |
| `Bethlemitica` | **O nosso texto** | **Our text** |
| `Original` | O hebraico (em Tobias, o grego longo do Códice Sinaítico), só nos versículos que mudaram ou ficaram sem equivalente livre. Entre colchetes, outro texto grego, quando é ele que decide | The Hebrew (in Tobit, the long Greek text of Codex Sinaiticus), only in verses that changed or have no free equivalent. In brackets, another Greek text, when it is the one that decides |
| `Status` | `Kept`: mantido. `Corrected`: corrigido. `Note only`: o versículo saiu do texto e o número ficou. `No free equivalent`: a Nova Vulgata traz algo que nenhuma fonte livre sustenta | Kept, corrected, verse removed from the text (the number stays), or a reading of the Nova Vulgata that no free source supports |
| `Witness` | A fonte que prova a leitura | The source that supports the reading |
| `Latin source` | De onde vieram as palavras em latim. `Our own wording` é frase nossa, provisória | Where the Latin words come from. `Our own wording` is provisional |
| `Reason` | Por que mudou | Why it changed |
| `Reader's note` | Aviso para quem lê | Notice for the reader |
| `Reviewer's note` | O que falta conferir | What still has to be checked |

Nos versículos mantidos, as colunas `Original`, `Witness` e `Latin source` ficam em geral vazias, porque nada mudou. Os textos completos nas línguas originais estão em [`base-texts/`](../base-texts/README.md). Os títulos e as expressões repetidas estão em inglês; os motivos e as notas, em português.

*In kept verses, `Original`, `Witness`, and `Latin source` are usually empty, because nothing changed. The complete texts in the original languages are in [`base-texts/`](../base-texts/README.en.md). Headings and repeated expressions are in English; reasons and notes are in Portuguese.*
