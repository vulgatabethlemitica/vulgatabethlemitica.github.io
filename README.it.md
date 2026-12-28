<p align="center">
  <img src="./images/emblem-vulgata-bethlemitica.png" alt="Emblema della Vulgata Bethlemitica" width="300">
</p>

# Vulgata Bethlemitica

**Un'edizione latina aperta, viva e verificabile della Sacra Scrittura.**

*Continuando l'opera di Betlemme: fedele alla Tradizione, radicata negli originali e libera di circolare.*

> **⚠️ Avviso di Indipendenza e Disciplina Ecclesiale (Canone 825 §1):**
>
> La **Vulgata Bethlemitica** è un'iniziativa laica e indipendente. **Non possiede *Imprimatur*, legame, patrocinio, revisione o approvazione ufficiale della Santa Sede, della *Libreria Editrice Vaticana* (LEV) o di qualsiasi Conferenza Episcopale (come la CNBB).** In conformità al Canone 825 §1 del Codice di Diritto Canonico, il suo uso è **strettamente vietato** nelle Messe, celebrazioni liturgiche, riti sacramentali, catechesi, missioni, gruppi di studio parrocchiali, incontri ecclesiali o qualsiasi evento religioso ufficiale.

> **Stato: V0.a, versione corrente in fase di test.** Sono già qui il [Nuovo Testamento](./nt) completo, [Rut, Tobia, Giobbe e Giona](./at). I numeri sono nella [relazione sul Nuovo Testamento](./nt/REPORT.en.md) (in inglese). Il latino non è ancora stato rivisto da un latinista. **Se leggi il latino, [comincia da qui](./nt/README.md)** (in inglese).

## Informazioni sul Progetto

La **Vulgata Bethlemitica** aggiorna la **Vulgata Sisto-Clementina (1592)** seguendo lo stesso metodo critico descritto nei *Praenotanda* della *Nova Vulgata*, ma sostenendo ogni lettura esclusivamente con **fonti di pubblico dominio o con licenza aperta** (senza copiare il testo latino protetto della *Nova Vulgata*).

* **Base per traduzioni vernacolari:** Oltre a servire come testo base per il progetto brasiliano **A Vernácula**, funge da base latina unica e libera che qualsiasi editore o gruppo può utilizzare per tradurre la Bibbia secondo i criteri raccomandati dalla Chiesa — sia per iniziative libere e indipendenti di studio e lettura privata, sia per sottoporre successivamente la propria edizione alla richiesta di *Imprimatur* ufficiale (scelta vivamente raccomandata e indispensabile per qualsiasi uso pubblico nella Chiesa).

* **Per il metodo completo, le regole per ciascun libro, le tabelle di verifica e i riferimenti accademici:** leggere il documento fondativo [**`project_vulgata_bethlemitica.en.md`**](./project_vulgata_bethlemitica.en.md) (in inglese).

* **Per contribuire o verificare una correzione:** vedere le regole complete in [**`METHOD.en.md`**](./METHOD.en.md) (in inglese).

* **Per consultare i testi antichi, in latino, ebraico e greco:** leggere la [guida alla cartella `base-texts/`](./base-texts/README.en.md) (in inglese).

## Fonti Principali

Elenco completo, con licenze e crediti: [`FONTES.md`](./FONTES.md) (in portoghese).

| Ruolo | Fonte Libera / Aperta |
| --- | --- |
| **Latino di partenza** | Vulgata Sisto-Clementina (1592) — trascrizione *VulSearch* (pubblico dominio); supporto della Vulgata di Oxford (1911) nel NT |
| **Latino antico (*Vetus Latina*)** | Sabatier (1743) e Peyron (1824), quando disponibile |
| **Ebraico e Aramaico** | Codice di Leningrado (1008) tramite UXLC (`tanach.us`) |
| **Settanta e Deuterocanonici** | Swete tramite OpenLXX (CC0) |
| **Greco del Nuovo Testamento** | Westcott-Hort (1881), Tischendorf (8ª ed.) e [SBLGNT (2010)](https://github.com/LogosBible/SBLGNT) (CC BY 4.0) |

## Versionamento

| Ciclo | Codice | Finalità |
| --- | --- | --- |
| **Annuale (Corrente)** | `V0.a`, `V0.b`, `V0.c` | Versione in fase di test, revisione aperta e verifica della comunità. |
| **Quadriennale (Stabile)** | `V1.0`, `V2.0` | Consolidata dopo 4 anni di revisione. Indicata per traduzioni, stampe e app. |

*(Regola unidirezionale: una nuova versione stabile del testo latino richiede la revisione dei progetti derivati come A Vernácula; le modifiche nelle traduzioni vernacolari non alterano il testo latino.)*

## Come Contribuire

È possibile aiutare aprendo una *Issue* o una *Pull Request*. La guida è in [`CONTRIBUTING.md`](./CONTRIBUTING.md#english) (in inglese). In base al proprio ambito:

* **Latinisti e filologi:** Revisionare i passi contrassegnati come *provvisori* e validare lo stile geronimiano.
* **Specialisti in greco, ebraico e aramaico:** Verificare l'allineamento versetto per versetto con le fonti aperte.
* **Sviluppatori:** Collaborare alla validazione con `structure-nova-vulgata.csv`, agli script di conversione (CSV/XML/USFM) e al sito del progetto.
* **Lettori:** Segnalare refusi, discrepanze di numerazione o note incomplete.

## Licenza e Crediti

Il lavoro proprio del progetto è distribuito con licenza [**Creative Commons Attribuzione 4.0 Internazionale (CC BY 4.0)**](https://creativecommons.org/licenses/by/4.0/): le correzioni redatte da noi, le note, le tabelle di verifica e l'organizzazione. La licenza non si applica ai testi antichi di pubblico dominio, che restano liberi per tutti. È possibile copiare, distribuire, tradurre e adattare liberamente il testo, a condizione di attribuire i dovuti crediti e indicare le eventuali modifiche (le versioni modificate devono adottare un altro nome). *(La restrizione relativa all'uso liturgico, catechetico e pastorale è un orientamento disciplinare in rispetto del Canone 825 §1, non una limitazione giuridica aggiunta alla licenza.)*

**Latino di partenza:** *Biblia Sacra juxta Vulgatam Clementinam*, edizione elettronica di Michael Tweedale e collaboratori (Londra, 2005), [posta nel pubblico dominio dal suo curatore](https://tohdee.github.io/Ynnn-Src/Y401-Vlg.pdf). Il progetto ha modificato il testo; ogni modifica è registrata nelle tabelle di verifica.

**Emblema:** l’[emblema del progetto](./images/README.md) non è coperto dalla CC BY 4.0. Le versioni modificate non possono usarlo.

**Attribuzione obbligatoria SBLGNT:**

*SBL Greek New Testament (SBLGNT), a cura di Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) e [Logos Bible Software](https://www.logos.com/). [Licenza CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Testo originale](https://github.com/LogosBible/SBLGNT). Il progetto ha rimosso i segni di nota e adattato la divisione dei versetti alla formattazione integrale della Nova Vulgata, secondo l'orientamento della Chiesa.*
