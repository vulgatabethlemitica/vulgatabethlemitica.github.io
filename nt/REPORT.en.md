# New Testament report

*[Versão em português](./RELATORIO.md)* · Version V0.a, December 28, 2026

The New Testament is the first complete part of the Vulgata Bethlemitica: 27 books and 7,957 verses. We start from the Clementine Vulgate and correct it from the Greek at the points where the Nova Vulgata chose another reading. **It still needs review by people who read Latin and Greek.**

## In brief

- **5,121 verses kept** as in the Clementine (64.4%).
- **2,815 corrected** (35.4%), each with a source and a reason in the table.
- **1,206 with some wording of our own**, provisional. The words of the others come from free ancient Latin or from the Clementine itself.
- **16 verses only in a note**, because they are missing from the Greek and from the Nova Vulgata: Mt 17:21; 18:11; 23:14; Mk 7:16; 9:44, 46; 11:26; 15:28; Lk 17:36; 23:17; Jn 5:4; Acts 8:37; 15:34; 24:7; 28:29; Rom 16:24.
- **5 with no free equivalent:** Acts 13:33; 27:41; 2 Cor 5:3; 1 Thess 4:11; 1 Pet 4:3. No free source has the reading of the Nova Vulgata, and the Clementine stayed.

## Book by book

| Book | Verses | Kept | Corrected | With our own wording |
| --- | ---: | ---: | ---: | ---: |
| [Matthew](./01-matthaeus.csv) | 1,071 | 770 | 298 (28%) | 91 |
| [Mark](./02-marcus.csv) | 678 | 368 | 305 (45%) | 136 |
| [Luke](./03-lucas.csv) | 1,151 | 821 | 328 (28%) | 72 |
| [John](./04-joannes.csv) | 879 | 524 | 354 (40%) | 76 |
| [Acts](./05-actus.csv) | 1,006 | 672 | 328 (33%) | 188 |
| [Romans](./06-romanos.csv) | 433 | 262 | 170 (39%) | 90 |
| [1 Corinthians](./07-i_corinthios.csv) | 437 | 300 | 137 (31%) | 82 |
| [2 Corinthians](./08-ii_corinthios.csv) | 256 | 184 | 71 (28%) | 41 |
| [Galatians](./09-galatas.csv) | 149 | 106 | 43 (29%) | 28 |
| [Ephesians](./10-ephesios.csv) | 155 | 110 | 45 (29%) | 17 |
| [Philippians](./11-philippenses.csv) | 104 | 68 | 36 (35%) | 25 |
| [Colossians](./12-colossenses.csv) | 95 | 50 | 45 (47%) | 25 |
| [1 Thessalonians](./13-i_thessalonicenses.csv) | 89 | 57 | 31 (35%) | 18 |
| [2 Thessalonians](./14-ii_thessalonicenses.csv) | 47 | 19 | 28 (60%) | 14 |
| [1 Timothy](./15-i_timotheum.csv) | 113 | 75 | 38 (34%) | 23 |
| [2 Timothy](./16-ii_timotheum.csv) | 83 | 53 | 30 (36%) | 20 |
| [Titus](./17-titum.csv) | 46 | 31 | 15 (33%) | 8 |
| [Philemon](./18-philemonem.csv) | 25 | 14 | 11 (44%) | 5 |
| [Hebrews](./19-hebraeos.csv) | 303 | 202 | 101 (33%) | 72 |
| [James](./20-jacobi.csv) | 108 | 62 | 46 (43%) | 26 |
| [1 Peter](./21-i_petri.csv) | 105 | 46 | 58 (55%) | 38 |
| [2 Peter](./22-ii_petri.csv) | 61 | 24 | 37 (61%) | 30 |
| [1 John](./23-i_joannis.csv) | 105 | 53 | 52 (50%) | 25 |
| [2 John](./24-ii_joannis.csv) | 13 | 8 | 5 (38%) | 2 |
| [3 John](./25-iii_joannis.csv) | 15 | 7 | 8 (53%) | 4 |
| [Jude](./26-judae.csv) | 25 | 13 | 12 (48%) | 3 |
| [Apocalypse](./27-apocalypsis.csv) | 405 | 222 | 183 (45%) | 47 |
| **Total** | **7,957** | **5,121** | **2,815 (35%)** | **1,206** |

What is left over in some books are the verses only in a note and those with no free equivalent.

## How we decide

1. The Nova Vulgata shows where to look. Its text is not copied.
2. The reading must be in **Westcott-Hort (1881)** or in **Tischendorf (8th edition)**. One of the two is enough.
3. If neither has it, the **SBL Greek (SBLGNT, 2010)** counts. It decides alone in Jn 13:24; Rom 5:1; 1 Cor 15:28; 15:49; Phil 1:14; 1 Thess 3:2; Heb 11:37, and in part in Rev 13:10 and 18:2.
4. In the Gospels, as a last resort, a Latin manuscript from the notes of the Oxford Vulgate counts, as a doubtful reading.
5. The Latin words come from the Oxford Vulgate, from ancient manuscripts and authors, and from the Clementine itself. Only then do we write a phrase of our own.

The full rules are in [`METHOD.en.md`](../METHOD.en.md), and the sources, in [`FONTES.md`](../FONTES.md) (in Portuguese).

## Where we most need help

| If you… | You can start with |
| --- | --- |
| read Latin | Our own phrases. The books with most of them are Acts, Mark, and Matthew. In the table, search for `own wording` |
| read Greek | The verses decided by the SBLGNT (above), Mk 4:16, and the passages where the editions disagree, such as Rev 15:3 and 18:2 |
| know Latin manuscripts | The readings taken from the notes of the Oxford Vulgate and from ancient authors. Most were read in digital text and still have to be checked against the page image |
| like to read closely | Errors of typing, numbering, and punctuation, in the [`reading/`](./reading) folder |

To send a correction, see [`CONTRIBUTING.md`](../CONTRIBUTING.md).
