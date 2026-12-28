<p align="center">
  <img src="./images/emblem-vulgata-bethlemitica.png" alt="Marca da Vulgata Bethlemitica" width="300">
</p>

# Vulgata Bethlemitica

**Uma edição latina aberta, viva e auditável da Sagrada Escritura.**

*Continuando o trabalho de Belém: fiel à Tradição, enraizada nos originais e livre para circular.*

> **⚠️ Aviso de Independência e Disciplina Eclesial (Cânon 825 §1):**
>
> A **Vulgata Bethlemitica** é uma iniciativa leiga e independente. **Não possui *Imprimatur*, vínculo, patrocínio, revisão ou aprovação oficial da Santa Sé, da *Libreria Editrice Vaticana* (LEV) ou de qualquer Conferência Episcopal (como a CNBB).** Conforme o Cânon 825 §1 do Código de Direito Canônico, seu uso é **estritamente proibido** em missas, celebrações litúrgicas, ritos sacramentais, catequese, missões, grupos de estudo paroquiais, encontros eclesiais ou qualquer evento religioso oficial.

> **Situação: V0.a, versão corrente em teste.** Já estão aqui o [Novo Testamento](./nt) completo, [Rute, Tobias, Jó e Jonas](./at). Veja os números no [relatório do Novo Testamento](./nt/RELATORIO.md). O latim ainda não foi revisado por um latinista. **Se você lê latim, [comece por aqui](./nt/README.md).**

## Sobre o Projeto

A **Vulgata Bethlemitica** atualiza a **Vulgata Sixto-Clementina (1592)** seguindo o mesmo método crítico descrito nos *Praenotanda* da *Nova Vulgata*, mas apoiando cada leitura exclusivamente em **fontes em domínio público ou de licença aberta** (sem copiar o texto latino protegido da *Nova Vulgata*).

* **Base para traduções vernáculas:** Além de servir de texto-base para o projeto brasileiro **A Vernácula**, funciona como uma base latina única e livre que qualquer editora ou equipe pode usar para traduzir a Bíblia segundo os critérios recomendados pela Igreja — seja para iniciativas livres e independentes de estudo e leitura particular, seja para depois submeter sua edição ao pedido de *Imprimatur* oficial (algo altamente recomendável e indispensável para qualquer uso público na Igreja).

* **Para o método completo, regras por livro, tabelas de auditoria e referências acadêmicas:** leia o documento fundador [**`projeto_vulgata_bethlemitica.md`**](./projeto_vulgata_bethlemitica.md).

* **Para contribuir ou conferir uma correção:** veja as regras completas em [**`METODO.md`**](./METODO.md).

* **Para consultar os textos antigos, em latim, hebraico e grego:** leia o [guia da pasta `base-texts/`](./base-texts/README.md).

## Fontes Principais

Lista completa, com licenças e créditos: [`FONTES.md`](./FONTES.md).

| Função | Fonte Livre / Aberta | 
| ----- | ----- | 
| **Latim de partida** | Vulgata Sixto-Clementina (1592) — transcrição *VulSearch* (domínio público); apoio da Vulgata de Oxford (1911) no NT | 
| **Latim antigo (*Vetus Latina*)** | Sabatier (1743) e Peyron (1824), quando obtido | 
| **Hebraico e Aramaico** | Códice de Leningrado (1008) via UXLC (`tanach.us`) | 
| **Septuaginta e Deuterocanônicos** | Swete via OpenLXX (CC0) | 
| **Grego do Novo Testamento** | Westcott-Hort (1881), Tischendorf (8ª ed.) e [SBLGNT (2010)](https://github.com/LogosBible/SBLGNT) (CC BY 4.0) | 

## Versionamento

| Ciclo | Código | Finalidade | 
| ----- | ----- | ----- | 
| **Anual (Corrente)** | `V0.a`, `V0.b`, `V0.c` | Versão em teste, revisão aberta e auditoria da comunidade. | 
| **Quadrienal (Estável)** | `V1.0`, `V2.0` | Consolidada após 4 anos de revisão. Indicada para traduções, impressões e apps. | 

*(Regra de mão única: uma nova versão estável do latim obriga a revisão de projetos derivados como A Vernácula; ajustes nas traduções vernáculas não alteram o texto latino.)*

## Como Contribuir

Você pode ajudar abrindo uma *Issue* ou *Pull Request*. O passo a passo está em [`CONTRIBUTING.md`](./CONTRIBUTING.md). Conforme sua área:

* **Latinistas e filólogos:** Revisar trechos marcados como *provisórios* e validar o estilo jeronimiano.

* **Especialistas em grego, hebraico e aramaico:** Conferir o alinhamento verso a verso com as fontes abertas.

* **Desenvolvedores:** Apoiar na validação com o `structure-nova-vulgata.csv`, scripts de conversão (CSV/XML/USFM) e site do projeto.

* **Leitores:** Reportar erros de digitação, numeração ou notas incompletas.

## Licença e Créditos

O trabalho próprio do projeto é licenciado sob [**Creative Commons Atribuição 4.0 Internacional (CC BY 4.0)**](https://creativecommons.org/licenses/by/4.0/): as correções redigidas por nós, as notas, as tabelas de auditoria e a organização. A licença não se aplica aos textos antigos em domínio público, que continuam livres para todos. Você pode copiar, distribuir, traduzir e adaptar livremente, desde que dê os devidos créditos e indique alterações (versões modificadas devem usar outro nome). *(A restrição a usos litúrgicos, catequéticos e pastorais é uma orientação disciplinar em respeito ao Cânon 825 §1, não uma limitação jurídica da licença.)*

**Latim de partida:** *Biblia Sacra juxta Vulgatam Clementinam*, edição eletrônica de Michael Tweedale e colaboradores (Londres, 2005), [colocada em domínio público pelo editor](https://tohdee.github.io/Ynnn-Src/Y401-Vlg.pdf). O projeto modificou o texto; cada mudança está registrada nas tabelas de auditoria.

**Marca:** a [marca do projeto](./images/README.md) não está sob a CC BY 4.0. Versões alteradas não podem usá-la.

**Crédito obrigatório do SBLGNT:**

*SBL Greek New Testament (SBLGNT), editado por Michael W. Holmes. Copyright 2010, [Society of Biblical Literature](https://sbl-site.org/) e [Logos Bible Software](https://www.logos.com/). [Licença CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Texto original](https://github.com/LogosBible/SBLGNT). O projeto retirou os sinais de nota e ajustou a divisão dos versículos à formatação integral da Nova Vulgata, conforme orientação da Igreja.*
