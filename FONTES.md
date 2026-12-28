# Fontes e créditos

A licença CC BY 4.0 do projeto cobre só o nosso trabalho: correções, notas, tabelas e organização. A [marca do projeto](./images/README.md) fica fora dela. Cada fonte abaixo mantém a sua própria situação. Para saber o que há em cada arquivo e como eles se completam, leia o [guia da pasta `base-texts/`](./base-texts/README.md).

## Textos na pasta `base-texts/`

As tabelas do latim, do Novo Testamento grego e do hebraico têm as mesmas quatro colunas: `Book`, `Chapter`, `Verse` e `Text`. Os [nomes dos livros](./base-texts/README.md#nomes-dos-livros) estão em latim. A numeração é a de cada fonte, e pode diferir da numeração da Vulgata Bethlemitica.

| Arquivo | Fonte | Situação | O que o projeto mudou |
| --- | --- | --- | --- |
| `latin-clementine-tweedale.csv` | *Biblia Sacra juxta Vulgatam Clementinam*, edição eletrônica de Michael Tweedale e colaboradores (Londres, 2005) | [Colocada em domínio público pelo editor](https://tohdee.github.io/Ynnn-Src/Y401-Vlg.pdf) | Formato de tabela, nomes dos livros em latim, no padrão do projeto, e a letra œ recuperada onde faltava |
| `greek-tischendorf.csv` | Tischendorf, 8ª edição (1869–1872), [preparada por Ulrik Sandborg-Petersen](https://github.com/morphgnt/tischendorf-data), versão 2.8 | Domínio público | Só o texto, sem a análise gramatical |
| `greek-westcott-hort.csv` | Westcott-Hort (1881), [preparado por Maurice A. Robinson](https://github.com/byztxt/greektext-westcott-hort) | Domínio público | Convertido de letras latinas para gregas, sem acentos |
| `greek-sblgnt.csv` | *SBL Greek New Testament* (2010) | **CC BY 4.0**, com o crédito abaixo | Só o formato de tabela |
| `hebrew-uxlc.csv` | Códice de Leningrado (1008), transcrição UXLC 2.6 de [Tanach.us](https://tanach.us/) | Cópia sem restrição, com pedido de citação | Formato de tabela, sem os sinais de nota e de parágrafo |
| `greek-septuagint-swete.csv` | Swete, *The Old Testament in Greek*, transcrição [OpenLXX](https://openlxx.org/) | CC0 | Formato de tabela |
| `greek-daniel-theodotion-swete.csv` | Acréscimos de Daniel no texto de Teodocião, de Swete, volume 3 | Domínio público | Transcrição nossa, ainda sem revisão de um leitor de grego |
| `old-latin-esther-sabatier.md`, `old-latin-judith-sabatier.md`, `old-latin-tobias-sabatier.md` | [Sabatier, *Bibliorum Sacrorum Latinæ Versiones Antiquæ*, tomo I (1743)](https://archive.org/details/bibliorumsacroru01saba) | Domínio público | Transcrição nossa, provisória; pode ter erros de letra, sobretudo no grego das notas |
| `structure-nova-vulgata.csv` | Ordem dos livros e numeração da Nova Vulgata | Só números, sem o texto dela | Tabela nossa |

**Sinais usados**
- **Westcott-Hort:** colchetes em volta de palavras são dúvidas da própria edição. Números entre colchetes, como `[3,20]`, mostram a numeração de Westcott-Hort quando ela difere da principal.
- **Hebraico:** entre colchetes está a palavra escrita no códice (*ketiv*), seguida da forma que se lê (*qere*).

### Crédito do SBLGNT

*SBL Greek New Testament (SBLGNT)*, editado por Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) e [Logos Bible Software](https://www.logos.com/). [Licença CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Texto original](https://github.com/LogosBible/SBLGNT). Em `base-texts/`, o projeto mudou só o formato. Nas tabelas do Novo Testamento, retirou os sinais de nota e ajustou a divisão de alguns versículos à numeração da Nova Vulgata.

## Outras fontes usadas

Em domínio público, consultadas em imagem ou em texto digital, e não incluídas aqui. No Antigo Testamento, as palavras em latim vêm primeiro do latim antigo (Vetus Latina, São Jerônimo, Códice Amiatino), depois da própria Clementina e só então das traduções do século XIX (Field, Knabenbauer e Hummelauer). Estas nunca decidem a leitura.

- **Vulgata de Oxford**, de Wordsworth e White: [Evangelhos (1889–1898)](https://archive.org/details/nouumtestamentum01whit) e [edição menor (1911)](https://archive.org/details/nouumtestamentu00goog).
- **Cartas e Apocalipse, autores latinos antigos:** Ambrosiáster (Migne, *Patrologia Latina*, volume 17); São Jerônimo, comentários às cartas, edição de Vallarsi, tomo VII; Tertuliano (CSEL, volume 47); Lúcifer de Cagliari (CSEL, volume 14); Santo Agostinho, cartas (CSEL, volume 44), *Speculum* e o *De divinis scripturis* atribuído a ele (CSEL, volume 12); *De rebaptismate* (CSEL, volume 3); Primásio, sobre o Apocalipse (*Patrologia Latina*, volume 68).
- **Cartas e Apocalipse, manuscritos latinos antigos:** Códice Gigas, edição de Belsheim (1879); Códice Corbeiense, na Carta de Tiago, edição de J. Wordsworth (*Studia Biblica* I, 1885); códices Toletano, Fuldense e de Beza, citados nas notas de Tischendorf, 8ª edição.
- **Rute:** tradução latina antiga (Vetus Latina) do Códice Complutense, edição de Samuel Berger, “Notice sur quelques textes latins inédits de l’Ancien Testament”, em *Notices et extraits des manuscrits*, volume 34, parte 2 (1895); Franz von Hummelauer, *Commentarius in libros Iudicum et Ruth* (1888); Frederick Field, *Origenis Hexaplorum quae supersunt*, volume 1 (1875); manuscritos da Vulgata citados na edição de Heyse e Tischendorf (1873).
- **Tobias:** o texto de partida é a Vetus Latina de Sabatier (1743), que está em [`base-texts/`](./base-texts/old-latin-tobias-sabatier.md). As notas dele citam também os códices Sangermanenses 4 e 15, o códice do Vaticano (Regin. Suec.), São Cipriano e Santo Ambrósio. Só para conferência: Giuseppe Bianchini, *Vindiciae canonicarum scripturarum* (1740).
- **Jó:** tradução latina antiga de São Jerônimo a partir do grego, edição de Paul de Lagarde, *Mittheilungen*, volume 2 (1887); Joseph Knabenbauer, *Commentarius in librum Iob* (1886), também para a Peshitta, citada por meio dele; Frederick Field, *Origenis Hexaplorum quae supersunt*, volume 2 (1875).
- **Jonas:** São Jerônimo, *Comentário a Jonas*, edição de Vallarsi; Fragmentos de Weingarten, edição de Ranke (1868); Códice Amiatino, edição de Heyse e Tischendorf (1873); Lúcifer de Cagliari, CSEL, volume 14; Joseph Knabenbauer, *Commentarius in prophetas minores*, volume 1 (1886); Frederick Field, *Origenis Hexaplorum quae supersunt*, volume 2 (1875).

## Só para consulta

A **Nova Vulgata** indica que escolha seguir em cada versículo. O texto dela é protegido, não está neste repositório e não é fonte das nossas palavras.
