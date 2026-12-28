<p align="center">
  <img src="./images/emblem-vulgata-bethlemitica.png" alt="Emblem of the Vulgata Bethlemitica" width="300">
</p>

# Vulgata Bethlemitica

**An open, living, and auditable Latin edition of Sacred Scripture.**

*Continuing the work of Bethlehem: faithful to Tradition, rooted in the originals, and free to circulate.*

> **⚠️ Notice of Independence and Ecclesiastical Discipline (Canon 825 §1):**
>
> The **Vulgata Bethlemitica** is a lay, independent initiative. **It holds no *Imprimatur*, affiliation, sponsorship, review, or official approval from the Holy See, the *Libreria Editrice Vaticana* (LEV), or any Episcopal Conference (such as the CNBB).** In accordance with Canon 825 §1 of the Code of Canon Law, its use is **strictly prohibited** in Masses, liturgical celebrations, sacramental rites, catechesis, missions, parish study groups, ecclesial gatherings, or any official religious event.

> **Status: V0.a, current version under testing.** The complete [New Testament](./nt) and [Ruth, Tobit, Job, and Jonah](./at) are already here. See the numbers in the [New Testament report](./nt/REPORT.en.md). The Latin has not yet been reviewed by a Latinist. **If you read Latin, [start here](./nt/README.md).**

## About the Project

The **Vulgata Bethlemitica** updates the **Sixto-Clementine Vulgate (1592)** following the same critical method described in the *Praenotanda* of the *Nova Vulgata*, while supporting every reading exclusively with **public-domain or open-license sources** (without copying the copyrighted Latin text of the *Nova Vulgata*).

* **Foundation for vernacular translations:** In addition to serving as the base text for the Brazilian project **A Vernácula**, it provides a single, free Latin text that any publisher or translation team can use to translate the Bible according to the criteria recommended by the Church — whether for free, independent study and private-reading initiatives, or to subsequently submit their edition to seek an official *Imprimatur* (which is highly recommended and indispensable for any public use in the Church).

* **For the full methodology, book-by-book rules, audit tables, and academic references:** read the founding document [**`project_vulgata_bethlemitica.en.md`**](./project_vulgata_bethlemitica.en.md).

* **To contribute or check a correction:** see the full rules in [**`METHOD.en.md`**](./METHOD.en.md).

* **To consult the ancient texts, in Latin, Hebrew, and Greek:** read the [guide to the `base-texts/` folder](./base-texts/README.en.md).


## Primary Sources

Full list, with licenses and credits: [`FONTES.md`](./FONTES.md) (in Portuguese).

| Role | Free / Open Source |
| --- | --- |
| **Base Latin** | Sixto-Clementine Vulgate (1592) — *VulSearch* transcription (public domain); Oxford Vulgate (1911) support in the NT |
| **Old Latin (*Vetus Latina*)** | Sabatier (1743) and Peyron (1824), once obtained |
| **Hebrew and Aramaic** | Leningrad Codex (1008) via UXLC (`tanach.us`) |
| **Septuagint and Deuterocanonicals** | Swete via OpenLXX (CC0) |
| **Greek New Testament** | Westcott-Hort (1881), Tischendorf (8th ed.), and [SBLGNT (2010)](https://github.com/LogosBible/SBLGNT) (CC BY 4.0) |

## Versioning

| Cycle | Code | Purpose |
| --- | --- | --- |
| **Annual (Current)** | `V0.a`, `V0.b`, `V0.c` | Testing, open revision, and community audit. |
| **Quadrennial (Stable)** | `V1.0`, `V2.0` | Consolidated after 4 years of review. Recommended for translations, print, and apps. |

*(One-way rule: a new stable Latin version requires reviewing derivative projects such as A Vernácula; adjustments in vernacular translations do not alter the Latin text.)*

## How to Contribute

You can help by opening an *Issue* or *Pull Request*. The step-by-step guide is in [`CONTRIBUTING.md`](./CONTRIBUTING.md#english). According to your expertise:

* **Latinists and philologists:** Review passages marked as *provisional* and validate Jeromian style.
* **Greek, Hebrew, and Aramaic specialists:** Verify verse-by-verse alignment against the open sources.
* **Developers:** Assist with validation against `structure-nova-vulgata.csv`, conversion scripts (CSV/XML/USFM), and the project website.
* **Readers:** Report typos, numbering discrepancies, or incomplete notes.

## License and Credits

The project's own work is licensed under [**Creative Commons Attribution 4.0 International (CC BY 4.0)**](https://creativecommons.org/licenses/by/4.0/): the corrections we wrote, the notes, the audit tables, and the arrangement. The license does not apply to the ancient texts in the public domain, which remain free for everyone. You are free to copy, distribute, translate, and adapt the text, provided you give appropriate credit and indicate changes (modified versions must use a different name). *(The restriction against liturgical, catechetical, and pastoral use is a disciplinary guideline in respect for Canon 825 §1, not a legal restriction added to the license.)*

**Base Latin:** *Biblia Sacra juxta Vulgatam Clementinam*, electronic edition by Michael Tweedale and collaborators (London, 2005), [placed in the public domain by its editor](https://tohdee.github.io/Ynnn-Src/Y401-Vlg.pdf). The project modified the text; every change is recorded in the audit tables.

**Emblem:** the [project emblem](./images/README.md) is not covered by CC BY 4.0. Modified versions may not use it.

**Mandatory SBLGNT attribution:**

*SBL Greek New Testament (SBLGNT), edited by Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) and [Logos Bible Software](https://www.logos.com/). [CC BY 4.0 License](https://creativecommons.org/licenses/by/4.0/). [Original text](https://github.com/LogosBible/SBLGNT). Note markers were removed and verse divisions were adjusted to match the full formatting of the Nova Vulgata, according to the Church's guidelines.*
