# Guide to the `base-texts/` folder

*[Versão em português](./README.md)*

These are the ancient texts that support the Vulgata Bethlemitica, all of them free. With them, anyone can check a decision without having to trust our word: open the verse in each file and compare.

None of these files is the Vulgata Bethlemitica. Our text is in [`nt/`](../nt) (New Testament) and [`at/`](../at) (Old Testament). The rules for using the sources are in [`METHOD.en.md`](../METHOD.en.md).

File names and column names are in English. Book names are in Latin: the [full list](#names-of-the-books) is at the end.

## How the files complement each other

Each file answers a different question. None is enough on its own.

```mermaid
flowchart TD
    N["<b>structure-nova-vulgata</b><br/>Which verses exist, and with what number?"] --> R
    P["<b>latin-clementine-tweedale</b><br/><b>old-latin-…-sabatier</b><br/>Which Latin do we start from?"] --> R
    O["<b>hebrew-uxlc</b><br/><b>greek-westcott-hort, tischendorf, sblgnt</b><br/>What does the original say?"] --> R
    V["<b>greek-septuagint-swete</b><br/><b>greek-daniel-theodotion-swete</b><br/>How did the ancients understand it?<br/>In the Greek books: what does the original say?"] --> R
    R["One row of the table<br/>in <b>nt/</b> or <b>at/</b>"]
```

| Role | Files | What they do |
| --- | --- | --- |
| Number | `structure-nova-vulgata.csv` | Gives the order of the books, the chapters, and the verses. It has no biblical text |
| Give the starting point | `latin-clementine-tweedale.csv`; `old-latin-tobias-sabatier.md`, `old-latin-judith-sabatier.md` and, for the additions, `old-latin-esther-sabatier.md` | Contain the Latin that will be kept or corrected |
| Decide the reading | `hebrew-uxlc.csv`; `greek-westcott-hort.csv`, `greek-tischendorf.csv` and, in third place, `greek-sblgnt.csv` | Contain the original. They confirm the choice of the Nova Vulgata or do not |
| Support or decide, depending on the book | `greek-septuagint-swete.csv`, `greek-daniel-theodotion-swete.csv` | In the Hebrew books, they support. In the books that we have only in Greek, they decide |

## What is in each file

| File | Content | Size | What to know before using it |
| --- | --- | --- | --- |
| `latin-clementine-tweedale.csv` | Complete Clementine Vulgate | 73 books, 35,809 verses | The prologue of Ecclesiasticus is missing. It has some typing errors, kept here as in the source file. So far we have found Ruth 3:10 (“est” for “es”), 4:9 (“omnis” for “omnia”), and 4:17 (“mulieris” for “mulieres”); Job 27:13 (“ob” for “ab”); Jon 4:7 (“vermen” for “vermem”); Mk 7:19 (“ventrum” for “ventrem”); 2 Pet 2:19 (“corruptionem” for “corruptionis”). They are corrected in our tables |
| `old-latin-tobias-sabatier.md` | Tobit in the Old Latin, with Sabatier’s Vulgate, notes, and preface | Complete book | Our own transcription, provisional. The Old Latin is **Part 1** |
| `old-latin-judith-sabatier.md` | Judith in the Old Latin, arranged the same way | Complete book | Same as above |
| `old-latin-esther-sabatier.md` | Esther in the Old Latin, arranged the same way | Complete book | The manuscript has gaps, marked “*Vide Not.*” |
| `hebrew-uxlc.csv` | Leningrad Codex: the Old Testament in Hebrew and Aramaic | 39 books, 23,213 verses | Daniel and Esther come without the additions, which exist only in Greek |
| `greek-septuagint-swete.csv` | Septuagint: the Old Testament in Greek | 55 texts, 29,389 rows | Includes books outside the Catholic canon, which the project does not use |
| `greek-daniel-theodotion-swete.csv` | Additions to Daniel, in Theodotion’s Greek | 174 rows: Dan 3:24–90, 13, and 14 | Our own transcription, not yet reviewed by a reader of Greek |
| `greek-westcott-hort.csv` | New Testament in Greek, 1881 edition | 27 books, 7,941 verses | Without accents or punctuation. Shows doubts in brackets |
| `greek-tischendorf.csv` | New Testament in Greek, 8th edition | 27 books, 7,939 verses | It is the text of the `Original` column in our tables |
| `greek-sblgnt.csv` | New Testament in Greek, 2010 edition | 27 books, 7,927 verses | Does not have Jn 7:53–8:11 or Rom 16:25–27. The signs ⸀, ⸂, and ⸃ refer to the notes of the edition, which are not here. **Attribution required** |
| `structure-nova-vulgata.csv` | Order and numbers of the Nova Vulgata | 73 books, 35,762 rows | The last column says whether the Nova Vulgata has the text or only the number (32 removed verses) |

## Which files to use for each book

| Books | Starting Latin | Original | Support |
| --- | --- | --- | --- |
| Genesis to Nehemiah, Job, Proverbs, Ecclesiastes, Song of Songs, Prophets | Clementine | `hebrew-uxlc` | `greek-septuagint-swete` |
| Psalms | Clementine | `hebrew-uxlc` | `greek-septuagint-swete` (`ps`), the source of the Latin Psalter |
| Esther, Hebrew part | Clementine | `hebrew-uxlc` | `greek-septuagint-swete` (`esth`) |
| Esther, additions | `old-latin-esther-sabatier` | `greek-septuagint-swete` (`esth`) | Clementine |
| Tobit | `old-latin-tobias-sabatier` | `greek-septuagint-swete` (`tob-s`, the long text of Sinaiticus) | The same file (`tob`, the short text); Clementine for comparison only |
| Judith | `old-latin-judith-sabatier` | `greek-septuagint-swete` (`jdt`) | Clementine for comparison only |
| Daniel, Hebrew and Aramaic part | Clementine | `hebrew-uxlc` | `greek-septuagint-swete` (`dan`) |
| Daniel, additions | Clementine | `greek-daniel-theodotion-swete` | `greek-septuagint-swete` (`dan`, `sus`, `bel`: the Old Greek) |
| Wisdom | Clementine | `greek-septuagint-swete` (`wis`) | |
| Ecclesiasticus | Clementine, which already has the Old Latin | No complete original | `greek-septuagint-swete` (`sir`, `sir-prol`) |
| Baruch | Clementine | `greek-septuagint-swete` (`bar`; chapter 6 is `epjer`) | |
| 1–2 Maccabees | Clementine | `greek-septuagint-swete` (`1macc`, `2macc`) | |
| The whole New Testament | Clementine | `greek-westcott-hort` and `greek-tischendorf` | `greek-sblgnt`, when the other two do not support the Nova Vulgata |

Some names in the Septuagint are misleading:

| Code | Book |
| --- | --- |
| `1kgdms`, `2kgdms` | 1 and 2 Samuel |
| `3kgdms`, `4kgdms` | 1 and 2 Kings |
| `2esd` | Ezra (chapters 1–10) and Nehemiah (chapters 11–23) |
| `1esd`, `3macc`, `4macc`, `odes`, `pssol`, and Psalm 151 | Outside the Catholic canon; not used |

## The numbering of each file

Each file keeps the numbering of its own source. Before comparing, check whether the book is on this list:

| Book | Nova Vulgata | Clementine | Hebrew | Septuagint |
| --- | --- | --- | --- | --- |
| Psalms | Hebrew count | Vulgate count: Psalm 23 is 22 | Hebrew count | Vulgate count |
| Joel | 4 chapters: 3:1 | 3 chapters: 2:28 | 4 chapters: 3:1 | 3 chapters: 2:28 |
| Malachi | 3 chapters | 4 chapters | 3 chapters | 4 chapters |
| Esther | 10 chapters; additions with letters | 16 chapters; additions in 10:4–16:24 | 10 chapters, without additions | Additions with letters, not always the same ones |
| Daniel | Additions in 3:24–90, 13, and 14 | Same | 12 chapters; after 3:23 the numbering is different | `dan`, `sus`, and `bel` separate |
| Nehemiah | A book of its own | A book of its own | A book of its own | `2esd` 11–23 |
| Baruch 6 | A chapter of Baruch | Same | Does not exist | `epjer`, with a single chapter |
| Jeremiah | Hebrew order | Same | Same | Chapters 25 to 51 in another order |
| Ecclesiasticus | Vulgate order | Almost the same | Not here | Chapters 30 to 36 in another order |
| Tobit and Judith | Its own division | Its own division | Does not exist | Its own division |

In other books, the break between one chapter and the next may fall a few verses earlier or later. **If the content does not match, look in the neighboring verses.**

The Septuagint has two sets of numbers. `Chapter` and `Verse` follow a numbering closer to the common one, and `Swete number` is that of the printed book. They differ in 2,209 rows, above all in Jeremiah. To cite the edition, use Swete’s.

In the tables in `nt/` and `at/`, all the sources are already in the numbering of the Nova Vulgata.

## Two examples

### 1 Thessalonians 3:2: three Greek editions

| File | What it says |
| --- | --- |
| `latin-clementine-tweedale.csv` | *ministrum Dei* (“minister of God”) |
| `greek-westcott-hort.csv` | διακονον του θεου (“minister of God”) |
| `greek-tischendorf.csv` | διάκονον τοῦ θεοῦ (“minister of God”) |
| `greek-sblgnt.csv` | συνεργὸν τοῦ θεοῦ (“God’s coworker”) |

The Nova Vulgata says “coworker”. The first two Greek editions do not support it, but the third does. The Bethlemitica says *cooperatorem Dei*, with a reader’s note.

### Job 13:28: the Hebrew and the Septuagint disagree

| File | What it says |
| --- | --- |
| `latin-clementine-tweedale.csv` | *quasi putredo* (“like rottenness”) |
| `hebrew-uxlc.csv` | כְּרָקָב (“like rottenness”) |
| `greek-septuagint-swete.csv` | ἴσα ἀσκῷ (“like a wineskin”) |

The Nova Vulgata says “wineskin”. The Hebrew does not support it, but the Septuagint does. The Bethlemitica says *quasi uter*, and the note tells the reader that the Hebrew says “rottenness”. The word *uter* comes from the Clementine itself, in Psalm 118:83.

## How to look up a verse

**In LibreOffice Calc:** open the `.csv` file and choose the **Unicode (UTF-8)** encoding and the **comma** separator. Then use **Data > AutoFilter** and filter by book, chapter, and verse.

**In a Linux terminal:** go to the project folder and search several files at once. Write the name of the book in Latin, as in the tables:

```
grep '^Marcus,1,14,' base-texts/*.csv
```

In the Septuagint, use the code of the book:

```
grep '^job,.*,13,28,' base-texts/greek-septuagint-swete.csv
```

**The `.md` files** open directly on GitHub. Go to Part 1 and look for the chapter.

## Signs used

| File | Sign | Meaning |
| --- | --- | --- |
| Westcott-Hort | `[word]` | The edition itself doubts the word |
| Westcott-Hort | `[3,20]` | The verse number in that edition, when it is different |
| Westcott-Hort | `\| αλλα \| αλλ \|` | Two forms of the same word. Only in Mk 1:45 |
| Hebrew | `[word]` followed by another | The word in brackets is the one written in the codex (*ketiv*); the next is the one to be read (*qere*) |
| SBLGNT | ⸀ ⸂ ⸃ | References to the notes of the edition |
| Sabatier | `[sic]`, `[?]` | So on the page; uncertain reading |
| Sabatier | `[p. 797, imagem 0903]` | Printed page and image at the Internet Archive |

## What is not here, and why

| Source | Reason |
| --- | --- |
| Nova Vulgata | Protected text. Only the numbering is here. **Do not add it to this folder** |
| Stuttgart Vulgate and other modern critical editions | Protected texts. **Do not add them to this folder** |
| Oxford Vulgate | Free in Brazil since 2005, but our digital text still has errors to check. It is at the Internet Archive: [Gospels](https://archive.org/details/nouumtestamentum01whit) and [minor edition](https://archive.org/details/nouumtestamentu00goog) |
| Qumran manuscripts | The transcriptions we found do not allow free use |
| Sabatier, volume 2 (1 Maccabees) | Free, not transcribed yet |
| Peyron (2 Maccabees) | File not located yet |
| Ecclesiasticus in Hebrew and Syriac | A free edition still has to be chosen and checked |
| Other ancient Latin authors and manuscripts; Field, Knabenbauer, and Hummelauer | Free. They supply Latin words and were consulted passage by passage, without a complete transcription. The list is in [`FONTES.md`](../FONTES.md#outras-fontes-usadas) |

## How to help here

- **If you find a typing error in the Clementine:** open an *Issue* with the reference and the right word.
- **If you read Greek:** review `greek-daniel-theodotion-swete.csv`. The page columns say where to check in volume 3 of Swete.
- **If you read Latin:** reread Sabatier against the images, using the page numbers in the text.
- **If you want to add a source:** open an [*Issue*](https://github.com/vulgatabethlemitica/vulgatabethlemitica.github.io/issues/new) with the link and the license before sending the file.

## Licenses and credits

The full list is in [`FONTES.md`](../FONTES.md) (in Portuguese). `greek-sblgnt.csv` is the only file with mandatory attribution:

> *SBL Greek New Testament (SBLGNT)*, edited by Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) and [Logos Bible Software](https://www.logos.com/). [CC BY 4.0 License](https://creativecommons.org/licenses/by/4.0/). [Original text](https://github.com/LogosBible/SBLGNT). In this file, the project changed only the format.

## Names of the books

The books have Latin names, in the spelling of the Clementine Vulgate, with `J` and `æ`. In file names, `æ` becomes `ae`, and the number of the book is in Roman numerals: `22-ii_petri.csv` is the Second Letter of Peter, the 22nd book of the New Testament.

**Be careful with Samuel and Kings.** We follow the division of the Nova Vulgata: `I Regum` is the First Book of Kings. In old editions of the Vulgate, that name meant 1 Samuel, and 1 Kings was called *III Regum*.

The Septuagint is not part of this list: it keeps the code, the English name, and the Greek name of its edition. In the table of Daniel, the texts are called `Daniel 3`, `Susanna`, and `Bel et Draco`.

<details>
<summary>See the 73 names</summary>

| Latin | Portuguese | English |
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
