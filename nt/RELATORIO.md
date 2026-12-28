# Relatório do Novo Testamento

*[English version](./REPORT.en.md)* · Versão V0.a, 28 de dezembro de 2026

O Novo Testamento é a primeira parte completa da Vulgata Bethlemitica: 27 livros e 7.957 versículos. Partimos da Vulgata Clementina e a corrigimos pelo grego nos pontos em que a Nova Vulgata escolheu outra leitura. **Falta a revisão de quem lê latim e grego.**

## Em resumo

- **5.121 versículos mantidos** como na Clementina (64,4%).
- **2.815 corrigidos** (35,4%), cada um com fonte e motivo na tabela.
- **1.206 com alguma frase nossa**, provisória. As palavras dos outros vêm de latim antigo livre ou da própria Clementina.
- **16 versículos só em nota**, porque faltam no grego e na Nova Vulgata: Mt 17,21; 18,11; 23,14; Mc 7,16; 9,44.46; 11,26; 15,28; Lc 17,36; 23,17; Jo 5,4; At 8,37; 15,34; 24,7; 28,29; Rm 16,24.
- **5 sem equivalente livre:** At 13,33; 27,41; 2Cor 5,3; 1Ts 4,11; 1Pd 4,3. Nenhuma fonte livre traz a leitura da Nova Vulgata, e ficou a Clementina.

## Livro por livro

| Livro | Versículos | Mantidos | Corrigidos | Com frase nossa |
| --- | ---: | ---: | ---: | ---: |
| [Mateus](./01-matthaeus.csv) | 1.071 | 770 | 298 (28%) | 91 |
| [Marcos](./02-marcus.csv) | 678 | 368 | 305 (45%) | 136 |
| [Lucas](./03-lucas.csv) | 1.151 | 821 | 328 (28%) | 72 |
| [João](./04-joannes.csv) | 879 | 524 | 354 (40%) | 76 |
| [Atos dos Apóstolos](./05-actus.csv) | 1.006 | 672 | 328 (33%) | 188 |
| [Romanos](./06-romanos.csv) | 433 | 262 | 170 (39%) | 90 |
| [1 Coríntios](./07-i_corinthios.csv) | 437 | 300 | 137 (31%) | 82 |
| [2 Coríntios](./08-ii_corinthios.csv) | 256 | 184 | 71 (28%) | 41 |
| [Gálatas](./09-galatas.csv) | 149 | 106 | 43 (29%) | 28 |
| [Efésios](./10-ephesios.csv) | 155 | 110 | 45 (29%) | 17 |
| [Filipenses](./11-philippenses.csv) | 104 | 68 | 36 (35%) | 25 |
| [Colossenses](./12-colossenses.csv) | 95 | 50 | 45 (47%) | 25 |
| [1 Tessalonicenses](./13-i_thessalonicenses.csv) | 89 | 57 | 31 (35%) | 18 |
| [2 Tessalonicenses](./14-ii_thessalonicenses.csv) | 47 | 19 | 28 (60%) | 14 |
| [1 Timóteo](./15-i_timotheum.csv) | 113 | 75 | 38 (34%) | 23 |
| [2 Timóteo](./16-ii_timotheum.csv) | 83 | 53 | 30 (36%) | 20 |
| [Tito](./17-titum.csv) | 46 | 31 | 15 (33%) | 8 |
| [Filêmon](./18-philemonem.csv) | 25 | 14 | 11 (44%) | 5 |
| [Hebreus](./19-hebraeos.csv) | 303 | 202 | 101 (33%) | 72 |
| [Tiago](./20-jacobi.csv) | 108 | 62 | 46 (43%) | 26 |
| [1 Pedro](./21-i_petri.csv) | 105 | 46 | 58 (55%) | 38 |
| [2 Pedro](./22-ii_petri.csv) | 61 | 24 | 37 (61%) | 30 |
| [1 João](./23-i_joannis.csv) | 105 | 53 | 52 (50%) | 25 |
| [2 João](./24-ii_joannis.csv) | 13 | 8 | 5 (38%) | 2 |
| [3 João](./25-iii_joannis.csv) | 15 | 7 | 8 (53%) | 4 |
| [Judas](./26-judae.csv) | 25 | 13 | 12 (48%) | 3 |
| [Apocalipse](./27-apocalypsis.csv) | 405 | 222 | 183 (45%) | 47 |
| **Total** | **7.957** | **5.121** | **2.815 (35%)** | **1.206** |

O que sobra em alguns livros são os versículos só em nota e os sem equivalente livre.

## Como decidimos

1. A Nova Vulgata mostra onde olhar. O texto dela não é copiado.
2. A leitura precisa estar em **Westcott-Hort (1881)** ou em **Tischendorf (8ª edição)**. Basta uma das duas.
3. Se nenhuma a traz, vale o **grego da SBL (SBLGNT, 2010)**. Ele decide sozinho em Jo 13,24; Rm 5,1; 1Cor 15,28; 15,49; Fl 1,14; 1Ts 3,2; Hb 11,37, e em parte em Ap 13,10 e 18,2.
4. Nos Evangelhos, em último caso, vale um manuscrito latino das notas da Vulgata de Oxford, como leitura duvidosa.
5. As palavras em latim vêm da Vulgata de Oxford, de manuscritos e autores antigos e da própria Clementina. Só depois disso escrevemos uma frase nossa.

As regras completas estão em [`METODO.md`](../METODO.md), e as fontes, em [`FONTES.md`](../FONTES.md).

## Onde mais precisamos de ajuda

| Se você… | Pode começar por |
| --- | --- |
| lê latim | As frases nossas. Os livros com mais delas são Atos, Marcos e Mateus. Na tabela, busque `own wording` |
| lê grego | Os versículos em que o SBLGNT decide (acima), Mc 4,16 e as passagens em que as edições divergem, como Ap 15,3 e 18,2 |
| conhece manuscritos latinos | As leituras tiradas das notas da Vulgata de Oxford e de autores antigos. A maioria foi lida em texto digital, e falta conferir na imagem da página |
| gosta de ler com atenção | Erros de digitação, numeração e pontuação, na pasta [`reading/`](./reading) |

Para enviar uma correção, veja [`CONTRIBUTING.md`](../CONTRIBUTING.md).
