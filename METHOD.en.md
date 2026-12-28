# Method of the Vulgata Bethlemitica

*[Versão em português](./METODO.md). If the two versions differ, the Portuguese one prevails.*

This document contains the full rules for building the Latin text: how each verse is decided, where the words come from, what each column of the tables means, and how to propose a correction. For the history and purpose of the project, read [`project_vulgata_bethlemitica.en.md`](./project_vulgata_bethlemitica.en.md). If the two disagree on a rule, this one prevails.

| If you want to… | Read |
| --- | --- |
| understand the method in five minutes | [The method in brief](#the-method-in-brief) |
| check a verse | [How each verse is decided](#how-each-verse-is-decided) and [The row for each verse](#the-row-for-each-verse) |
| propose a correction | [How to propose a correction](#how-to-propose-a-correction) |
| prepare a new book | [Rules by group of books](#rules-by-group-of-books), [Special cases](#special-cases), and [How a book is made](#how-a-book-is-made) |
| consult the ancient texts | [Guide to the `base-texts/` folder](./base-texts/README.en.md) |
| know where each rule comes from | [Where each rule comes from](#where-each-rule-comes-from) |

Technical words are explained in the [glossary](#glossary). In the tables, headings and repeated expressions are in English; reasons and notes are in Portuguese. See [The row for each verse](#the-row-for-each-verse).

## The method in brief

The Vulgata Bethlemitica starts from the Clementine Vulgate (1592), which is free, and corrects it at the points where the Nova Vulgata (1979) chose another reading. The Nova Vulgata shows **where** to look and **which** reading to look for. The **text** always comes from a free source: the Hebrew, the Aramaic, the Greek, an ancient version, or another free Latin text.

```mermaid
flowchart LR
    NV["Nova Vulgata<br/>(consultation only)"] -. "points to the choice" .-> D
    CL["Clementine Vulgate<br/>or Old Latin<br/>(starting text)"] --> D
    OR["Hebrew, Aramaic,<br/>and Greek"] -- "confirm the reading" --> D
    VA["Ancient versions<br/>and free Latin"] -- "support the reading<br/>and supply words" --> D
    D{"Decision,<br/>verse by verse"} --> T["Table of the book<br/>(text, sources, and reason)"]
    T --> L["Running text<br/>in Latin"]
    L --> V["A Vernácula<br/>(Portuguese)"]
```

Five principles apply to the whole Bible:

1. **The Nova Vulgata points to the choice.** The aim is to come as close as possible to its textual choices. Any difference that remains needs a written reason.
2. **Only what a free source supports enters the text.** Without one, the starting text stays, and the difference goes into a note.
3. **The Latin of the Nova Vulgata is not copied.** The tables say what changed and why, without transcribing its phrase.
4. **The starting Latin changes as little as possible.** Spelling, punctuation, word order, and replacement by a synonym are not grounds for correction. In the New Testament, the adjustment to the Greek is stricter.
5. **The formatting is that of the Nova Vulgata.** Order of the books, chapters, numbering, and removed verses follow its edition.

The *Praenotanda*, cited several times below, are the introduction to the Nova Vulgata. In them, the commission explains how it corrected each group of books.

## How each verse is decided

The work on each verse has four steps:

1. See which reading the Nova Vulgata followed.
2. Compare it with the starting text of the book. If the two already say the same thing, the starting text stays.
3. If they say different things, look for the reading in the free sources, in the order that applies to that book.
4. Record the decision in the [row for the verse](#the-row-for-each-verse).

The search order is different in each Testament.

### In the Old Testament

**If the meaning of the Nova Vulgata fits the Hebrew, the base follows the Nova Vulgata, even when the reading is disputed.** This is the main rule of the Old Testament. The question is not “is the Clementine also possible?” but “does the original allow what the Nova Vulgata chose?”.

```mermaid
flowchart TD
    A{"Do the Nova Vulgata and the<br/>starting text say the same thing?"}
    A -- yes --> M["Keep the starting text"]
    A -- no --> B{"Does the meaning of the Nova Vulgata<br/>fit the Hebrew or the Aramaic,<br/>even in a disputed reading?"}
    B -- yes --> S["Correct from the original"]
    B -- no --> C{"Does the Septuagint or another<br/>free ancient version have it?"}
    C -- yes --> N["Correct from the ancient version.<br/>The reader’s note says<br/>what the Hebrew has"]
    C -- no --> E["Keep the starting text and mark it<br/>“No free equivalent”, with a note"]
```

| Case | What to do | Example |
| --- | --- | --- |
| The meaning fits the Hebrew | Correct | Jon 1:8: the Hebrew asks “where do you come from?”, like the Nova Vulgata. The Clementine says “where are you going?” |
| Only the Greek, the Syriac, or another free ancient version has it | Correct, with a note | Job 13:28: the Septuagint says “wineskin”, like the Nova Vulgata. The Hebrew says “rottenness” |
| No free source has it | Keep and mark | Job 20:17: the Nova Vulgata adds “oil”, which is in neither the Hebrew nor the Greek |

> **Mistake to avoid:** keeping the Clementine only because it is also a possible translation of the Hebrew. This happened in the first draft of Job, and the revision had to change 80 verses.

In the books that we have only in Greek (Wisdom, Baruch, Tobit, Judith, Maccabees, and the additions to Esther and Daniel), the Greek takes the place of the Hebrew. The Psalms, Esther, Maccabees, and Ecclesiasticus also have [rules of their own](#special-cases).

### In the New Testament

The original is the Greek, read in three free editions. Westcott-Hort and Tischendorf come first, and **one of them is enough** if it has the reading of the Nova Vulgata.

```mermaid
flowchart TD
    A{"Do the Nova Vulgata and the<br/>Clementine say the same thing?"}
    A -- yes --> M["Keep the Clementine"]
    A -- no --> B{"Does Westcott-Hort or<br/>Tischendorf have the reading?"}
    B -- yes --> S["Correct from the Greek"]
    B -- no --> C{"Does the SBL Greek<br/>(SBLGNT) have it?"}
    C -- yes --> S3["Correct, and record that<br/>only the SBLGNT supports it"]
    C -- no --> D{"Is it a Gospel, and does a Latin<br/>manuscript in the Oxford notes have it?"}
    D -- yes --> L["Correct as a doubtful<br/>reading, with a note"]
    D -- no --> E["Keep the Clementine and mark it<br/>“No free equivalent”, with a note"]
```

| Case | Example |
| --- | --- |
| Both editions have the reading | Mk 1:14: “the Gospel of God”, not “of the kingdom of God” |
| Only the SBLGNT has it | 1 Thess 3:2: “God’s coworker”; the other two editions say “minister” |
| Only a Latin manuscript has it | Mk 4:16: without “likewise”, supported by one manuscript cited in the notes of the Oxford Vulgate |
| No free source has it | Acts 27:41: the Nova Vulgata completes “by the violence” with “of the waves”. The Greek does not say of what |

The **SBLGNT**, published by the Society of Biblical Literature in 2010, is the third source. It decides only when the other two do not support the Nova Vulgata and it does. It does not count as a sign of doubt and never serves as a reason to depart from the Nova Vulgata.

### Other situations

| Situation | What to do |
| --- | --- |
| The difference is only spelling, punctuation, word order, or a synonym | Keep the starting text |
| The punctuation changes the sense, as in Ruth 4:4 | Correct the punctuation from the original |
| The digital file of the Clementine has a typing error, as in Ruth 4:17 | Correct it from a printed edition (in the Old Testament, that of Heyse and Tischendorf, 1873) and say so in the remark for the reviewer. This alone does not change the status, which stays “Kept” |
| A verse of the Clementine is missing from the Greek and from the Nova Vulgata | The number stays, without text. The verse goes into a note |
| A word of the Clementine is missing from the original and from the Nova Vulgata | Remove the word |
| The reading of the Nova Vulgata is a modern emendation that no manuscript has | Adopt it only if the free original is enough to justify it, as a provisional phrase of ours |

Example of an emendation: in Bar 6:71, the Nova Vulgata speaks of fine linen, and Swete’s Greek, of marble. The Praenotanda explain the change by a probable Semitic original.

### When the reader’s note is mandatory

The note is mandatory in four cases:

- the verse was removed from the text;
- the reading comes from an ancient version, against the original;
- the reading is doubtful, supported only by a Latin manuscript;
- the choice of the Nova Vulgata was marked “No free equivalent”.

In other cases, the note appears when the difference matters to the reader.

## Where the Latin words come from

Once the reading is decided, the words have to be chosen. The search stops at the first line that works:

| Order | Situation | Latin used |
| --- | --- | --- |
| 1 | Nothing to correct | The starting text |
| 2 | There are words that are not in the original | The starting text without those words |
| 3 | A free ancient Latin text already has the reading | That source. In the New Testament, the Oxford Vulgate, the manuscripts cited in its notes, and ancient authors such as Ambrosiaster and Saint Augustine. In the Old, the Old Latin, Saint Jerome’s early translations, and Codex Amiatinus, where they agree with the chosen reading |
| 4 | The Clementine translates the same expression elsewhere | The Clementine’s own words |
| 5 | In the Old Testament, a free 19th-century Latin translation made from the Hebrew has the reading | Its words: the notes of Field (1875) or the commentaries of Knabenbauer (1886) and Hummelauer (1888) |
| 6 | No free Latin works | A phrase of ours, written from the Hebrew, the Aramaic, or the Greek |

Line 4 repeats a principle of the Nova Vulgata: when correcting the Pentateuch, it chose words that occur in other books of the Latin Bible.

Line 5 only supplies words and never decides the reading. What decides is the original or an ancient version, even when it is cited through these authors. Because they are modern, they come after the free ancient Latin and after the Clementine itself.

**Every correction from lines 2, 4, 5, and 6 is provisional** until it is reviewed by someone proficient in Latin. One verse may combine words from more than one line, and the table says where each part came from.

### When our phrase coincides with that of the Nova Vulgata

Two faithful translations of the same original often arrive at the same words. What matters is where the word came from:

| Situation | What to do |
| --- | --- |
| The word translates the original or is in a free source | Accept it, and record the coincidence in the reviewer’s remarks |
| Only the Nova Vulgata has the word | Do not use it. Keep the starting text and mark it “No free equivalent”, as in Acts 27:41 and 1 Pet 4:3 |

Our phrase is written from the original. We never start from the phrase of the Nova Vulgata and change a few words.

## The style of the Latin

The [Preface of the Nova Vulgata](https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_praefatio_lt.html) gives nine general norms for the Latin. The table summarizes them and says how the project applies each one.

| Norm of the Preface (our summary) | In the Bethlemitica |
| --- | --- |
| 1. Keep the wording of the Vulgate when it faithfully gives the sense of the original, is easy to understand, and does not mislead | This is principle 4: the Latin changes as little as possible |
| 2. Prefer the words of Saint Jerome’s commentaries, of the Fathers, or of the Old Latin when they are clearer and more fitting | This is line 3 of the search for words |
| 3. Respect the interpretation of the Church, without putting doctrines of the New Testament into the Old | The text receives no explanations. They stay in the notes |
| 4. Judge by the original the explanatory additions of the ancient versions, above all the messianic ones | An ancient version decides only when it has the choice of the Nova Vulgata |
| 5. Take care of rhythm and sound in the poetic books | Used to choose between two equally faithful wordings |
| 6. Do not always require the same Latin word for the same Hebrew or Greek word | The context decides. The fixed choices of each book are recorded |
| 7. Use Christian Latin, with its own constructions, such as *quod* and *quia* after verbs of saying | These constructions stay. Only the particle that merely opens a speech is removed |
| 8. Keep the Hebraisms that Christian usage accepted, and correct the harsh or obscure ones | The same |
| 9. Write proper names consistently and, in doubt, follow the Sixto-Clementine | The same |

### Spelling

The spelling is that of the Clementine throughout. Passages from the Oxford Vulgate, Sabatier, and other sources are adapted to it.

| We write | Not |
| --- | --- |
| `cœna`, `pœnitentia`, `cælum` | `cena`, `paenitentia`, `caelum` |
| `epistola`, `ejicere`, `ascribere` | `epistula`, `eicere`, `adscribere` |
| `Jesus`, `Joannes`, `judicium` | `Iesus`, `Ioannes`, `iudicium` |

### *Quod*, *quia*, and *quoniam*

Greek uses a particle (*hóti*) that sometimes only opens a speech, like a colon. When the Latin renders it as *quod*, *quia*, or *quoniam* with no meaning of its own, it is removed, as in the Nova Vulgata: Mk 1:15 and 1:37. When it means “that” or “because”, it stays. In 1 Cor 12:15–16 both readings are possible, and the note says so.

### Fixed vocabulary

The Praenotanda fix the translation of some Hebrew terms of the Pentateuch:

| Hebrew | Latin | Remark |
| --- | --- | --- |
| *miškān* | habitaculum | |
| *ʾōhel môʿēd* | tabernaculum conventus | |
| *tĕrûmâ* | primitiva | |
| *ḥuqqâ* | præceptum | not *cæremoniæ* |
| *miṣwâ* | mandatum | not *præceptum* |

They also keep Semitic expressions, such as *cornu salutis*, *Deus justitiæ*, *semen* (in the sense of offspring), and *locutus est Dominus dicens*, and Hebrew names, such as *Meriba*, *Massa*, *Mosoch*, and *Misar*.

The project has already fixed other choices, in Job and Jonah:

| In the Clementine | In the Bethlemitica | When |
| --- | --- | --- |
| hypocrita | impius | In Job, where the Hebrew says “godless” |
| corruptio | fovea | In Job and Jonah, where the Hebrew says “pit” |
| Dominus, Deus, and others | Omnipotens | In Job, where the Hebrew has the name *Šadday* and the Nova Vulgata says “Almighty” |

A new book must follow these choices or explain why it departs from them.

## Formatting: that of the Nova Vulgata

Both Bibles of the project, the Vulgata Bethlemitica and A Vernácula, follow the formatting of the Nova Vulgata, even when the text comes from another source. The Holy See recommends this numbering, without requiring it, in the instruction [*Liturgiam authenticam*, no. 37](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20010507_liturgiam-authenticam_en.html), which concerns liturgical translations.

| Item | Rule |
| --- | --- |
| Order of the books | That of the Nova Vulgata, from Genesis to the Apocalypse, with 73 books. 1 and 2 Maccabees stand at the end of the Old Testament, after Malachi, as in the [list of the Council of Trent (1546)](https://bible-researcher.com/trent1.html) and in the Clementine |
| Chapters | Those of the Nova Vulgata: Joel with 4, Malachi with 3, Esther with 10, and the Psalms with the Hebrew count |
| Verses | The number of the Nova Vulgata is the main one. When the Clementine numbers differently, its number appears alongside |
| Letters | Only where the Nova Vulgata uses them, as in the additions to Esther (1:1a–k) |
| Removed verses | The number stays, without text, and the verse goes into a note. There are 32: 16 in the New Testament, 14 in Ecclesiasticus, and 2 in Ezekiel (40:14, 30) |

Each finished book is compared with the file [`structure-nova-vulgata.csv`](./base-texts/structure-nova-vulgata.csv), which contains only the order and the numbers, without its Latin. The 31 finished books already match completely.

These books need care:

| Book | Care |
| --- | --- |
| Psalms | The Clementine differs from the Hebrew in 135 of the 150 Psalms. The Hebrew number comes first, and the Vulgate’s, in parentheses |
| Tobit and Judith | Sabatier, the Clementine, and the Nova Vulgata divide the verses differently. Match the passages by content |
| Esther | Additions with letters, as in the Nova Vulgata. The letters of OpenLXX do not always match them |
| Daniel | Additions without letters: 3:24–90 and chapters 13 and 14. So 3:24–33 in the Hebrew corresponds to 3:91–100 |
| Ecclesiasticus | Numbering of the Nova Vulgata, almost the same as the Clementine. The Greek has chapters 30 to 36 in another order |
| Baruch 6 | In OpenLXX it is a separate book: the Letter of Jeremiah |

The [guide to the `base-texts/` folder](./base-texts/README.en.md#the-numbering-of-each-file) shows the numbering of each source.

## Rules by group of books

The tables cover the 73 books and follow the Praenotanda. “Proposal” marks what the Praenotanda do not regulate.

### Old Testament

| Books | Starts from | Corrected from | Rule |
| --- | --- | --- | --- |
| Genesis, Exodus, Leviticus, Numbers, Deuteronomy | Clementine | Hebrew; then Septuagint and ancient versions | The Hebrew is the norm. The Latin stays whenever it gives the sense faithfully. When it changes, it uses words from other books of the Latin Bible and the [fixed vocabulary](#fixed-vocabulary). Departing from the Hebrew requires a note with the reason |
| Joshua, Judges, Ruth, 1–2 Samuel, 1–2 Kings, 1–2 Chronicles, Ezra, Nehemiah | Clementine | Hebrew and Aramaic; then Septuagint | Proposal: the same rule as the Pentateuch |
| Tobit | Old Latin | Long Greek text of Sinaiticus; then other Greek codices | Does not start from the Vulgate, which Saint Jerome translated in haste. The Old Latin is closer to Sinaiticus |
| Judith | Old Latin | Swete’s Greek | Does not start from the Vulgate |
| Esther | Clementine in the Hebrew part; Old Latin in the additions | Hebrew; Greek in the additions | Its own rule, in [Special cases](#esther) |
| 1–2 Maccabees | Clementine | Swete’s Greek; then free Old Latin | Its own rule, in [Special cases](#maccabees) |
| Job, Proverbs, Ecclesiastes, Song of Songs | Clementine | Hebrew; then Septuagint | Proposal: the same rule as the Pentateuch |
| Psalms | Gallican Psalter (in the Clementine) | Hebrew; then Septuagint | Its own norms, in [Special cases](#psalms) |
| Wisdom | Clementine | Greek | Proposal: the book was written in Greek, and the Greek is the norm |
| Ecclesiasticus | Old Latin (in the Clementine) | Greek, Hebrew, or Syriac | The Latin stands as a text in its own right. Norms in [Special cases](#ecclesiasticus) |
| Isaiah | Clementine | Hebrew; then Qumran, Septuagint, and versions | Caution with the Septuagint, which is sometimes too free |
| Jeremiah, Lamentations, Ezekiel | Clementine | Hebrew; then Septuagint and versions | Attention to the last chapters of Ezekiel, with many corrupt passages |
| Baruch | Clementine | Greek | Proposal, except in 6:71, which the Praenotanda emend |
| Daniel | Clementine | Hebrew and Aramaic; Theodotion’s Greek in the additions | Proposal: the Praenotanda do not discuss Daniel |
| Habakkuk | Clementine | Hebrew; then Qumran, Septuagint, and versions | Qumran carries weight in 1:11, 17 and 2:5, 6, 16. The book also has corrupt passages |
| Hosea, Joel, Amos, Obadiah, Jonah, Micah, Nahum, Zephaniah, Haggai, Zechariah, Malachi | Clementine | Hebrew; then Septuagint and versions | More corrupt passages in Hosea, Micah, and Zechariah. In Mic 5:6, the “Quinta”, an ancient Greek version, is consulted |

In all the Prophets, the Praenotanda ask for two things: to consult the commentaries of Saint Jerome, and to be cautious with the oldest Christian versions, which tend to broaden the messianic sense.

### New Testament

| Books | Starts from | Corrected from | Rule |
| --- | --- | --- | --- |
| Matthew, Mark, Luke, John | Clementine | Westcott-Hort and Tischendorf; then SBLGNT; last, a Latin manuscript from the Oxford notes | The Latin is adjusted to the Greek as closely as possible, with the style of each evangelist |
| Acts | Clementine | Westcott-Hort and Tischendorf; then SBLGNT | The same rule, with a firmer revision: Saint Jerome did not revise the book |
| 14 Pauline letters (with Hebrews) and 7 Catholic letters | Clementine | Westcott-Hort and Tischendorf; then SBLGNT | The same rule as the Gospels. Corrections are also made when the language or the sense requires them, with words from the Latin codices and the Fathers, above all Saint Jerome |
| Apocalypse | Clementine | Westcott-Hort and Tischendorf; then SBLGNT | Firmer revision. The ancient Latin already softens the harshness of the Greek; do not add more softening |

## Special cases

### Psalms

| Situation | What to do |
| --- | --- |
| The Latin translates the Hebrew well, even if word for word | Keep the Latin |
| The Latin does not agree with a reliable Hebrew text | Follow the Hebrew |
| The Hebrew seems corrupt, and the Septuagint keeps the original sense | Follow the Septuagint |
| The Hebrew is unintelligible, and the ancient version fits the context | Accept the ancient interpretation, even if not very clear: Ps 8:2c–3a; 9:7; 16:3–4; 17:13; 58:9–10; 141:7 |
| The Hebrew is corrupt, and no version helps | Emend with the least possible departure from the Hebrew consonants, as a provisional phrase of ours |
| The emendation would only make the text “better” | Refuse it |
| The sense of a word comes from another Semitic language | Accept it only as an exception, when the context calls for it |
| God is called “Rock” or “Stone” | Follow Greek and Latin usage: refuge, fortified place, protection, help, according to the context |
| The Latin imitates the Hebrew harshly: feminine in place of neuter, or a repeated pronoun in the relative clause | Correct to normal Latin, as in Ps 27:4 and 68:17 |
| The Latin perfect may have the value of a present or of a general truth | Keep the perfect |
| An expression such as *ante faciem* | Keep it when it refers to persons. Change it when it refers to things, as in “ante faciem venti” |
| The same Hebrew word has several translations | Prefer a constant translation, without making it a law |

The vocabulary and syntax proper to biblical Latin stay: *confiteri*, *misericordia*, *in idipsum*, *cælum cælorum*. Parallel passages and poetic figures, such as chiasmus, also count in the choice of words.

### Esther

| Part | Source |
| --- | --- |
| 1:1–10:3 | Hebrew, in Saint Jerome’s translation |
| Greek additions (in the Vulgate, 10:4–16:24) | Old Latin, in the order of the story. Where Sabatier’s manuscript has a gap, a phrase of ours from the Greek |
| The king’s decrees: 3:13a–g and 8:12a–cc | A phrase of ours from the Greek, because the ancient Latin translators did not fully understand the rhetoric. The Old Latin is not the starting point here |
| Date in 3:13f and 8:12y | 14 Adar in the first decree and 13 Adar in the second; record it in a note |
| Battle: 9:1–2, 5–19 | Stays in the text on the strength of the Hebrew. The Old Latin omits it, and this goes into a note |

### Daniel

The part in Hebrew and Aramaic follows the general rule. The additions (3:24–90, Susanna in chapter 13, and Bel and the Dragon in chapter 14) start from the Clementine and are corrected from Theodotion’s Greek. OpenLXX has only the Old Greek of Daniel, so Theodotion was transcribed from volume 3 of Swete.

### Maccabees

The starting point is the Clementine. Where the Nova Vulgata changes the text, the sources come in this order:

1. **Swete’s Greek**, when it agrees with the choice of the Nova Vulgata.
2. **Free Old Latin**, when Swete’s Greek does not agree: Sabatier in 1 Maccabees 1–13 and Peyron in 2 Maccabees.
3. **“No free equivalent”**, when neither has the reading.

This order decides the reading. The words follow the [general order](#where-the-latin-words-come-from), and the free Old Latin is preferred to a phrase of ours. This brings us closer to the Nova Vulgata, which took most of its corrections from other ancient Latin versions.

Scholars disagree about the value of the Old Latin in these books. The Praenotanda follow the studies of De Bruyne, for whom there was a single ancient translation, known in several revisions. Schwartz, in his commentary on 2 Maccabees, [is less ready to accept this testimony](https://bmcr.brynmawr.edu/2009/2009.05.51/) than other authors.

### Ecclesiasticus

None of the ancient forms of the book comes directly from the original, and it cannot be reconstructed. For this reason, the Nova Vulgata takes the Latin as a text in its own right.

| Situation | What to do |
| --- | --- |
| The Latin differs from the Greek or the Hebrew but makes sense | Keep the Latin. They do not have to match |
| A verse found only in the Latin, or coming from the long Greek text | Keep it and mark it “La” or “Gr II” |
| A verse or passage that is clearly repeated | Delete the repetition. The Nova Vulgata leaves 14 numbers without text; check them one by one |
| One word translated by two or more synonyms | Keep the Latin, unless the sense requires a correction |
| Clearly corrupt Latin | Correct from the Greek, the Hebrew, or other Latin codices |
| Obscure Latin with a worse sense | Correct from the Greek, the Hebrew, or the Syriac |
| Names of God | Keep them as in the Latin: *Deus, Dominus, Altissimus, Sanctus, Excelsus* |

### Qumran in Isaiah and Habakkuk

The Qumran manuscripts are available only for consultation. A reading enters the text only when another free source also has it.

| Use in the Nova Vulgata | Passages | What to do |
| --- | --- | --- |
| Qumran is more reliable than the traditional Hebrew | Is 11:6; 14:30; 21:8; 23:10; 29:5; 33:8; 37:20, 25, 27; 40:17; 48:11; 49:17; 53:9, 11 | Look for support in the free versions; without it, mark “No free equivalent” |
| Qumran agrees with almost all the ancient versions | Is 16:4; 18:7; 19:18; 21:9, and others | Correct from the Septuagint or another free version |
| Consultation of the transcription of the Hexapla | Is 26:3 | Look in Field |
| Commentary on Habakkuk (1QpHab) | Hab 1:11, 17; 2:5, 6, 16 | Look for support in the free versions; without it, mark “No free equivalent” |

### Special cases in the New Testament

| Passage or situation | What to do |
| --- | --- |
| A word missing from both Greek editions and from the Nova Vulgata | Remove it from the text |
| *Quod*, *quia*, or *quoniam* that only opens a speech | Remove it, like the Nova Vulgata |
| A Semitic expression, such as *filii sponsi* | Keep it, unless it becomes obscure |
| A reading that is doubtful in the Greek but firm in the Vulgate (Mk 1:1) | Keep the reading of the Vulgate, with a note |
| A reading that is doubtful in the Greek and absent from the Vulgate codices (Mk 15:12) | Leave it out, like the Vulgate |
| Mk 16:9–20; Lk 22:43–44; Jn 7:53–8:11 (the Praenotanda cite 8:1–11) | Keep in the text, with a note on the critical doubt |
| Mt 9:38; Mk 4:7; Lk 11:28 | Keep the expression of the Clementine, which the Nova Vulgata itself preferred |

The sign of doubt comes from two free sources: the brackets of Westcott-Hort and the disagreements between that edition and Tischendorf.

These 16 verses of the Clementine are missing from both Greek editions and from the Nova Vulgata. They leave the text and go into a note: Mt 17:21; 18:11; 23:14; Mk 7:16; 9:44, 46; 11:26; 15:28; Lk 17:36; 23:17; Jn 5:4; Acts 8:37; 15:34; 24:7; 28:29; Rom 16:24. The same applies to part of Lk 9:55–56 and to the three heavenly witnesses in 1 Jn 5:7. The references follow the numbering of the Nova Vulgata.

**Recorded exception.** In 2 Pet 2:13, the person responsible for the project preferred “suffering wrong”, from Westcott-Hort and the SBLGNT, to the reading of the Nova Vulgata, “receiving”. The choice is explained in the row for the verse and does not change the general rule.

### Where the Old Latin comes in

| Book | Use of the Old Latin | Already in the Clementine? |
| --- | --- | --- |
| Tobit and Judith | Starting text | No; the Clementine has Saint Jerome’s translation |
| Esther | Greek additions, except the two decrees | No |
| 1–2 Maccabees | Other versions of the same ancient translation correct the Vulgate | In part: the Clementine has only one of them |
| Ecclesiasticus | Starting text of the whole book | Yes |
| Ruth | Latin words for the corrections, line 3 (ed. Berger, 1895) | No |
| Wisdom and Baruch | The Praenotanda do not say, but the Vulgate text of these books [is the Old Latin](https://en.wikipedia.org/wiki/Vulgate) | Yes |
| Psalm 45:14b | The Praenotanda cite the “Itala” as support | To be checked |

## The role of the Stuttgart Vulgate

The Stuttgart Vulgate is the modern critical edition from which the commission of the Nova Vulgata started. Here it serves only for comparison, and the work can go on without it. Its text does not enter the base or the translation. So far, it has not been used.

| What the comparison shows | What it means | What to do |
| --- | --- | --- |
| The three texts are the same | Nothing changed | Keep the Clementine |
| Stuttgart and the Clementine agree, and the Nova Vulgata differs | The commission corrected the Latin | Look for the reading in the Hebrew, the Greek, or the other free sources |
| Stuttgart and the Nova Vulgata agree, and the Clementine differs | The commission changed nothing; the difference is between two editions of the Vulgate | Follow the steps below |
| All three differ | Both things happen at once | Look first in the Hebrew or the Greek, and then follow the steps below |

When the difference comes from Stuttgart, it shows where to look, and a free source supplies the text:

1. **Does the difference change the sense?** If not, the Clementine stays.
2. **Does the Hebrew or the Greek have the same reading?** If so, the base receives it.
3. **Does another free Vulgate have the same reading?** In the New Testament, consult the [Oxford Vulgate](https://en.wikipedia.org/wiki/Oxford_Vulgate). In the Old, Codex Amiatinus, in the edition of Heyse and Tischendorf (1873).
4. **No free source has it?** The Clementine stays, marked “No free equivalent”, with the difference described in a note.

## The row for each verse

Each verse takes one row in the tables in [`nt/`](./nt) (New Testament) and [`at/`](./at) (Old Testament). Headings and repeated expressions are in English. Reasons and notes are in Portuguese.

| Column | What it holds |
| --- | --- |
| `Book`, `Chapter`, `Verse` | Book, chapter, and verse, in the numbering of the Nova Vulgata. The [names of the books](./base-texts/README.en.md#names-of-the-books) are in Latin, as in `base-texts/` |
| `Starting text` | The Latin before the correction. It is the Clementine in almost all books and the Old Latin in Tobit and Judith |
| `Bethlemitica` | **The final text of the verse** |
| `Original` | The Hebrew, the Aramaic, or the Greek (of Tischendorf, in the New Testament), only where the text changed or has no free equivalent. In brackets, another edition, when it is the one that decides |
| `Status` | The result |
| `Witness` | The source that supports the reading |
| `Latin source` | Where the Latin words came from |
| `Reason` | The reason, mandatory when the starting text changes |
| `Reader's note` | The notice that accompanies the verse in reading |
| `Reviewer's note` | Coincidence with the Nova Vulgata, a different number in the source, or a doubt to check |

In kept verses, `Original`, `Witness`, and `Latin source` are usually empty, because nothing changed. The complete originals are in [`base-texts/`](./base-texts/README.en.md).

`Latin source` and `Witness` answer different questions. The witness says **why the reading is right**. The source says **whose words they are**. In 1 Thess 3:2, the witness is the SBLGNT, and the Latin word is ours.

Those who only want to read will find the text with notes, in Portuguese, in the `reading/` folder of each Testament.

### What each value means

| Column | Value | Meaning |
| --- | --- | --- |
| `Status` | Kept | The starting text stayed as it was, except for a typing error in the file |
| | Corrected | The text changed |
| | Note only | The verse left the text; the number stayed |
| | No free equivalent | The Nova Vulgata has something that no free source supports |
| `Witness` | Tischendorf and Westcott-Hort | Both editions have the reading |
| | Tischendorf, or Westcott-Hort | Only that edition has it |
| | (with doubt) | The word is in brackets in that edition |
| | in part, only … | Just one part of the correction depends on that edition |
| | Hebrew … and Septuagint | The Hebrew and the Greek agree |
| | the Septuagint supports it in part | The Hebrew supports everything, and the Greek only a part |
| | the Hebrew says something else | The reading comes from an ancient version |
| | Long Greek text; Short Greek text | In Tobit: Codex Sinaiticus and Codex Vaticanus |
| `Latin source` | Clementine, without the words missing from the Greek | Words were only removed |
| | Oxford Vulgate; Old Latin; Codex Gigas; Saint Jerome; Codex Amiatinus | Words of a free ancient Latin text, with the edition used |
| | Clementine elsewhere, Pr 30,30 “leo” | The word is the Clementine’s own in that other place |
| | Translation from the Hebrew … Field, Knabenbauer, or Hummelauer | Words of a free 19th-century Latin translation |
| | Our own wording (provisional) | Written by the project from the original, provisional until reviewed |
| | ; | The verse combines words of different origins |

### Six cases, one for each path

| Verse | Clementine | What the sources say | Bethlemitica | Status |
| --- | --- | --- | --- | --- |
| Mk 1:14 | Evangelium **regni** Dei | Tischendorf and Westcott-Hort do not have “of the kingdom” | Evangelium Dei | Corrected from the Greek |
| 1 Thess 3:2 | **ministrum** Dei | Only the SBLGNT has “coworker” | **cooperatorem** Dei | Corrected from the SBLGNT |
| Mk 4:16 | Et hi sunt **similiter** | The Greek has “likewise”; one Latin manuscript does not | Et hi sunt | Corrected, as a doubtful reading |
| Jon 1:8 | et **quo vadis** | The Hebrew and the Septuagint ask “where do you come from?” | et **unde venis** | Corrected from the Hebrew |
| Job 13:28 | quasi **putredo** | The Hebrew says “rottenness”; the Septuagint, “wineskin” | quasi **uter** | Corrected from an ancient version |
| Job 20:17 | torrentes mellis et butyri | Neither the Hebrew nor the Greek has “oil” | torrentes mellis et butyri | No free equivalent |

### A complete row: Mk 1:14

The reason says: “Both Greek editions have ‘the Gospel of God’, without ‘of the kingdom’.” The reader’s note says: “The Clementine reads ‘the Gospel of the kingdom of God’.”

| Column | Content |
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

## How a book is made

1. **Prepare.** Read the rule for the group, the special cases, and the passage of the Praenotanda about the book. Open the files listed in the [guide to the `base-texts/` folder](./base-texts/README.en.md#which-files-to-use-for-each-book).
2. **Match the numbering.** Put all the sources into the numbering of the Nova Vulgata, using `structure-nova-vulgata.csv`.
3. **Compare.** Mark the verses where the Nova Vulgata and the starting text say different things.
4. **Decide.** Follow the diagram for the Testament and record witness, rule, and reason.
5. **Choose the Latin.** Follow the [order of the words](#where-the-latin-words-come-from) and record the origin.
6. **Check.** Go through the list below.
7. **Publish.** Save the table, generate the reading text, and add any new sources to [`FONTES.md`](./FONTES.md).

Checklist before a book is considered finished:

- [ ] Chapters and verses match `structure-nova-vulgata.csv`.
- [ ] Every verse that still differs from the Nova Vulgata was reread, and the reason for the difference is clear.
- [ ] No reading of the Clementine stayed only because it “is also possible”.
- [ ] Every correction has a witness, an origin, and a reason.
- [ ] In the New Testament, the witness says when only one of the two Greek editions has the reading.
- [ ] No *quod*, *quia*, or *quoniam* that only opens a speech remains.
- [ ] The spelling is that of the Clementine, also in the new words.
- [ ] Forms that appear nowhere in the Clementine were listed for the Latinist.
- [ ] Coincidences with the Nova Vulgata are in the remark for the reviewer.
- [ ] The mandatory notes were written.
- [ ] Passages read in a digital text with an error or a doubt were checked against the page image.

The numbers of each book are in the [New Testament report](./nt/REPORT.en.md) and in the [guide to the Old Testament](./at/README.md). When a published reading changes, the earlier one stays in the GitHub history.

## How to propose a correction

The step-by-step guide, by *Issue* or *Pull Request*, is in [`CONTRIBUTING.md`](./CONTRIBUTING.md#english). The simplest way: open an [*Issue*](https://github.com/vulgatabethlemitica/vulgatabethlemitica.github.io/issues/new) with the reference in the title. You may write in Portuguese, English, or Italian. A template:

```
Title: Mk 1:43

Current text:  (copy from the column "Bethlemitica")
Proposal:      (the phrase as it should be)
Source:        (edition, page, and link, if any)
Reason:        (one or two sentences)
```

| Very helpful | Cannot be accepted |
| --- | --- |
| An error of Latin in a phrase of ours (“our own wording”), with the right form | A change of taste, when the current text is correct |
| Free ancient Latin that can replace a phrase of ours | A word that only the Nova Vulgata or another protected edition has |
| A reading of the Hebrew or the Greek that we missed | A correction without a source |
| An error of numbering, typing, or lettering | A doctrinal explanation inside the text |

If you read Latin, you can start with our own phrases: in each table, filter the column `Latin source` by `own wording`.

## Sources

The [guide to the `base-texts/` folder](./base-texts/README.en.md) explains the texts that are already in the repository and how they complement each other. Licenses and credits are in [`FONTES.md`](./FONTES.md) (in Portuguese).

### What replaces each edition used by the Nova Vulgata

The Nova Vulgata used modern protected editions. Each one receives a free substitute, with limits worth knowing.

| Role | The Nova Vulgata used | The Bethlemitica uses | Limit of the substitute |
| --- | --- | --- | --- |
| Latin | Stuttgart Vulgate (Weber, 1969) | Sixto-Clementine Vulgate (1592); Oxford as support in the New Testament | It has readings that the Nova Vulgata leaves out of the text, such as Mt 23:14 |
| Hebrew and Aramaic | Biblia Hebraica Stuttgartensia | Leningrad Codex (UXLC) | The same manuscript, without the critical apparatus |
| Greek of the OT | Rahlfs (1962) | Swete | Follows one main manuscript, while Rahlfs combines several |
| Greek of Maccabees | Kappler and Hanhart (1959/1967) and, in doubtful places, Rahlfs | Swete | Codex Vaticanus does not contain Maccabees; the text depends on other manuscripts |
| Greek of the NT | Aland and others (1966) | Westcott-Hort (1881) and Tischendorf (8th ed.); then SBLGNT (2010) | Westcott-Hort marks doubts with brackets, but not always where Aland does. The SBLGNT differs from the standard academic edition in [more than 540 places](https://github.com/LogosBible/SBLGNT/blob/master/About.md) |
| Old Latin of Tobit | Old Latin, Codex Vercellensis XXII | Sabatier, volume 1 (1743) | Uses other manuscripts |
| Old Latin of Judith | Old Latin, Codex Bernensis | Sabatier, volume 1 (1743) | Uses other manuscripts |
| Old Latin of Esther | Old Latin, in the additions | Sabatier, volume 1 (1743) | Follows the Corbie manuscript, which has gaps |
| Old Latin of Maccabees | Lyon (L) and Ambrosian (P) recensions | Sabatier, volume 2, in 1 Maccabees 1–13; Peyron (1824), in 2 Maccabees | The Lyon version still has no free edition; Peyron’s file has not been located yet |
| Hebrew of Ecclesiasticus | Fragments from Cairo, Qumran, and Masada | Schechter and Taylor (1899) | Only part of the Cairo fragments; nothing from Qumran or Masada |
| Qumran, Isaiah and Habakkuk | 1QIsa, 1QIsb, and 1QpHab | None, for now | The sources we found allow consultation only |
| Aquila, Symmachus, and Theodotion | Consulted | Field’s Hexapla | Only fragments |
| Syriac and Targum | Consulted | Mosul Peshitta (1887–1888) and the Sefaria Targums | Not critical editions; Ecclesiasticus in the Peshitta still has to be confirmed |
| Commentaries of Saint Jerome | Consulted, above all in the Prophets | Free old editions: Vallarsi, used in Jonah, and Migne, *Patrologia Latina* 24 and 25 | The direct link to Migne’s volumes is still missing |

### Supporting sources

They help in difficult verses and are not in the `base-texts/` folder.

| Source | Used for | License | Remark |
| --- | --- | --- | --- |
| Oxford Vulgate, minor edition (1911) and major edition, volume 1 (Gospels) | Latin words in the New Testament, line 3; Latin manuscripts of the Gospels | Free in Brazil since 2005 | The digital text has errors to be checked against the image |
| Ancient Latin Fathers and manuscripts: Ambrosiaster, Saint Jerome, Saint Augustine, Primasius, Codex Gigas, and others | Latin words in the Letters and the Apocalypse, line 3 | Public domain | The editions are listed in [`FONTES.md`](./FONTES.md#outras-fontes-usadas). Most were read only in digital text |
| Old Latin of Ruth, Codex Complutensis (ed. Berger, 1895) | Latin words, line 3 | Public domain | Translated from the Greek. Use only where it agrees with the chosen reading |
| Saint Jerome: early translation of Job (ed. Lagarde, 1887) and commentary on Jonah (ed. Vallarsi) | Latin words, line 3 | Public domain | Made in part from the Greek. Use only where they agree with the chosen reading |
| Codex Amiatinus and other manuscripts of the Vulgate (ed. Heyse and Tischendorf, 1873) | Latin words, line 3, in the whole Old Testament | Public domain | The differences appear in notes to the Clementine |
| [Field, Hexapla (1875)](https://archive.org/details/hexapla) | Aquila, Symmachus, and Theodotion; Latin words, line 5 | Public domain | Check against the image |
| Knabenbauer, commentaries on Job and the Minor Prophets (1886) | Latin words, line 5; interpretation of difficult passages | Public domain: the author died in 1911 | Not a witness to the ancient text. The ancient versions he cites are second-hand |
| Hummelauer, commentary on Judges and Ruth (1888) | Latin words, line 5; interpretation of difficult passages | Public domain: the author died in 1914 | Not a witness to the ancient text. Used in Ruth; also useful for Judges |
| [Sabatier, volume 2](https://archive.org/details/bibliorumsacroru02saba) | 1 Maccabees 1–13 | Old edition | Not transcribed yet |
| Peyron (1824) | 2 Maccabees | Old edition | File not located yet |
| [Schechter and Taylor (1899)](https://archive.org/details/wisdomofbensirap00scheuoft) | Ecclesiasticus in Hebrew | Free in the US; in Brazil, the date of Taylor’s death is still to be checked | Only part of the Cairo fragments |
| Kahana (1912) | Ecclesiasticus in Hebrew | Public domain, to be confirmed | The text is a reconstruction |
| [Mosul Peshitta](https://huggingface.co/datasets/NuBerea/peshitta) | Syriac | CC BY 4.0 | Exclude the 534 verses with the Leiden text |
| [Targum Jonathan](https://fontes.page/texts/targum-jonathan-jonah/) and Onkelos | Aramaic | Text of Jonathan in the public domain, checked in Jonah | Use only the text, without the analyses |

### Consultation only

The text of these sources does not enter the base, the translation, or this repository.

| Source | Consulted for | Reason for the restriction |
| --- | --- | --- |
| Nova Vulgata | Anchor: the choice in each verse and the numbering | Rights of the Holy See |
| Stuttgart Vulgate | Seeing what the Nova Vulgata changed | Modern protected edition |
| [Dead Sea Scrolls, ETCBC](https://github.com/ETCBC/dss/) | Isaiah and Habakkuk | Non-commercial use |
| Leiden Peshitta, ETCBC | Ecclesiasticus in Syriac | Non-commercial use, to be confirmed |
| [Septuagint Research Library](https://septuagint-research-library.pages.dev/vetus-latina?book=esther&ch=8) | Sabatier already typed, to check our transcription | No license for the Latin |
| Oxford Vulgate, major edition, volumes 2 and 3 | Checking Acts, the Letters, and the Apocalypse | Some editors died less than 70 years ago, or this is still to be confirmed |
| De Bruyne and Sodar (1932) | The Lyon version of Maccabees | Rights to be checked; no file located |
| Vetus Latina of Judith (Herder); Ben Sira by Rey and Reymond | Checking | Modern protected editions |

The Glossa Ordinaria, the Douay-Rheims, and Glaire’s translation serve only as support for interpretation: they are not witnesses to the ancient text. Figueiredo’s translation is reserved for the Portuguese stage. Modern protected translations stay out.

## Open points

| Open point | What it affects | Next step | Meanwhile |
| --- | --- | --- | --- |
| Latin reviewer | All provisional corrections | Find someone proficient in Latin | The corrections stay provisional |
| Greek reviewer | Additions to Daniel | Find someone who reads Greek | The transcription stays provisional |
| Revision of Sabatier | Tobit, Judith, and the additions to Esther | Reread the letters in the images | Check each passage used |
| Prologue of Ecclesiasticus | Ecclesiasticus | Look for the Latin in another free Clementine | The Greek is already in `base-texts/` |
| Qumran for free use | Isaiah and Habakkuk | Look for an old edition in the public domain | The rule in [Qumran in Isaiah and Habakkuk](#qumran-in-isaiah-and-habakkuk) |
| Peyron and the Lyon version | Maccabees | Locate the files and check the rights | Swete’s Greek and Sabatier |
| Free Syriac of Ecclesiasticus | Ecclesiasticus | Check the Mosul Peshitta | Correct from the Greek |
| Who validates the stable version | V1.0 | Decide before the end of the four years | The text stays in V0 |

## Versions and updates

The project publishes two free Bibles, open to everyone’s contribution: the Vulgata Bethlemitica, which is the base, and A Vernácula, which depends on it. The **current** version (under testing) gathers the corrections of each year, as V0.a, V0.b, and V0.c. After at least four years of revision, it becomes **stable** (closed), as V1.0.

| What changes | What happens |
| --- | --- |
| An improvement only in the Portuguese | It enters the current version of A Vernácula at any time |
| The current version of the Latin | It does not require a change in A Vernácula |
| A new stable version of the Latin | A Vernácula must be reviewed in the verses that changed |
| An error in the Latin found during translation | It becomes a proposal of correction and is valid only after approval in the Latin |

Each version of A Vernácula states which version of the Latin it came from, for example “A Vernácula V1.a, based on Vulgata Bethlemitica V1.0”. The earlier version remains valid until the review is finished.

The first cycle is an exception: A Vernácula starts from the current Latin (V0.a), without waiting for the stable one, and goes through the mandatory review when V1.0 is released.

## License notice

This notice accompanies every publication of the project:

> Translation, notes, arrangement, and Latin phrases written by the project: Vulgata Bethlemitica and A Vernácula, under CC BY 4.0. The ancient texts in the public domain remain in the public domain. Sources with their own license are indicated in the list of sources.

Every publication that includes the text of the SBLGNT, or a reading decided by it, also carries this credit:

> SBL Greek New Testament (SBLGNT), edited by Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) and [Logos Bible Software](https://www.logos.com/). [CC BY 4.0 License](https://creativecommons.org/licenses/by/4.0/). [Original text](https://github.com/LogosBible/SBLGNT). The project removed the note markers and adjusted the division of some verses to the numbering of the Nova Vulgata.

CC BY covers only what the project creates. [Creative Commons](https://creativecommons.org/faq/) advises against applying its licenses to works that are already in the public domain worldwide.

## Glossary

| Term | Meaning |
| --- | --- |
| Anchor | The edition that guides the choices, without its text being copied. Here, the Nova Vulgata |
| Clementine Vulgate | The edition of the Vulgate published by Pope Clement VIII in 1592. Also called Sixto-Clementine |
| Codex | An ancient manuscript in book form |
| Critical apparatus | The notes of an edition that show what each manuscript has |
| Emendation | A correction proposed by scholars without a manuscript that has it |
| Gallican Psalter | Saint Jerome’s revision of the Psalms from the Greek, used in the Vulgate |
| Hebraism, Semitism | An expression that imitates the way Hebrew or Aramaic speaks |
| Hexapla | Origen’s work that set several Greek versions of the Old Testament side by side. Fragments survive |
| *Ketiv* and *qere* | In the Hebrew, the word written in the manuscript and the one to be read |
| No free equivalent | The Nova Vulgata has a reading that no free source supports |
| Old Latin (*Vetus Latina*) | The Latin translations earlier than Saint Jerome |
| Original | The text in the language in which the book was written, or in the oldest one we have |
| Peshitta | The ancient translation of the Bible into Syriac |
| Phrase of ours, our own wording | Latin written by the project from the original, provisional until reviewed |
| Reading, variant | Each of the forms in which a passage has come down to us |
| Recension | An ancient revision of a text, which gave rise to a family of manuscripts |
| Septuagint | The ancient Greek translation of the Old Testament |
| Targum | An ancient Aramaic translation, with explanatory parts |
| Theodotion | An ancient Greek translator. His version of Daniel is the one used by the Church |
| Witness | A manuscript, version, or edition that supports a reading |

## Where each rule comes from

| Rule | Origin |
| --- | --- |
| Follow the choices of the Nova Vulgata without copying its Latin, using only free sources | Decision of the project |
| The Hebrew as the norm, and the Latin stays when it is faithful | Praenotanda, Pentateuch |
| The same rule from Joshua to Nehemiah and in Job, Proverbs, Ecclesiastes, the Song of Songs, and Daniel; the Greek as the norm in Wisdom and Baruch | Proposal of the project. The Praenotanda do not discuss these points |
| In the Old Testament, follow the Nova Vulgata whenever its meaning fits the Hebrew; then an ancient version; then “No free equivalent” | Decision of the project |
| Tobit and Judith from the Old Latin; the parts of Esther; Ecclesiasticus; Psalms | Praenotanda, in the section on each book |
| Maccabees: correct with the Greek and with other Latin versions | Praenotanda. The order between them is a decision of the project |
| Passages where Qumran carries weight | Praenotanda, Prophets. Using it only with the support of another free source is a decision of the project |
| Adjust the Latin to the Greek in the New Testament; Mk 1:1 and 15:12; long doubtful passages; *quod* and *quia* | Praenotanda, Gospels |
| One Greek edition is enough; SBLGNT in third place; a Latin manuscript last, in the Gospels only | Decision of the project |
| The nine norms of style | Preface of the Nova Vulgata |
| Spelling of the Clementine | Decision of the project. The Nova Vulgata uses modern spelling |
| Order of the Latin words | Decision of the project, based on the Preface (norm 2) and the Praenotanda (Pentateuch and Letters) |
| Order of the books and numbering | Nova Vulgata; *Liturgiam authenticam*, no. 37, recommends it |
| Version cycle | Decision of the project |

## References

**Church documents**
- [*Praenotanda*](https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_praenotanda_lt.html) of the Nova Vulgata: rules by group of books.
- [*Praefatio ad lectorem*](https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_praefatio_lt.html) of the Nova Vulgata: the nine norms of style.
- John Paul II, apostolic constitution [*Scripturarum thesaurus*](https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_19790425_scripturarum-thesaurus.html), April 25, 1979: promulgates the Nova Vulgata.
- Congregation for Divine Worship, instruction [*Liturgiam authenticam*](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20010507_liturgiam-authenticam_en.html), 2001, nos. 37 and 41.
- Council of Trent, session IV, April 8, 1546: [list of the books of the Bible](https://bible-researcher.com/trent1.html).

**Editions used**
- Michael Tweedale and collaborators, *Biblia Sacra juxta Vulgatam Clementinam*, electronic edition, London, 2005. [Public-domain statement](https://tohdee.github.io/Ynnn-Src/Y401-Vlg.pdf), reproduced in French.
- *Unicode/XML Leningrad Codex*, [Tanach.us](https://tanach.us/License.html).
- H. B. Swete, *The Old Testament in Greek*, in the [OpenLXX](https://openlxx.org/) transcription; volume 3 for Daniel.
- P. Sabatier, [*Bibliorum Sacrorum Latinæ Versiones Antiquæ*](https://archive.org/details/bibliorumsacroru01saba), volume I, 1743.
- B. F. Westcott and F. J. A. Hort, *The New Testament in the Original Greek*, 1881, [prepared by Maurice A. Robinson](https://github.com/byztxt/greektext-westcott-hort).
- C. von Tischendorf, *Novum Testamentum Graece*, 8th edition, 1869–1872, [prepared by Ulrik Sandborg-Petersen](https://github.com/morphgnt/tischendorf-data).
- M. W. Holmes (ed.), [*SBL Greek New Testament*](https://github.com/LogosBible/SBLGNT), 2010.
- J. Wordsworth and H. J. White, [Gospels (1889–1898)](https://archive.org/details/nouumtestamentum01whit) and [minor edition (1911)](https://archive.org/details/nouumtestamentu00goog).
- The ancient Latin authors and the sources specific to Ruth, Tobit, Job, and Jonah are in [`FONTES.md`](./FONTES.md#outras-fontes-usadas).

**Studies and law**
- Review of D. R. Schwartz, *2 Maccabees* (2008), in the [*Bryn Mawr Classical Review*](https://bmcr.brynmawr.edu/2009/2009.05.51/): the value of the Old Latin in Maccabees.
- [Brazilian Law no. 9,610 of 1998](https://planalto.gov.br/ccivil_03/leis/l9610.htm), art. 41: in Brazil, author’s rights last 70 years, counted from January 1 of the year after death.
- The academic bibliography of the project is in [`project_vulgata_bethlemitica.en.md`](./project_vulgata_bethlemitica.en.md).
