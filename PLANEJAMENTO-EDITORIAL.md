# Planejamento Editorial & Protocolo do Blog ENSUC

Este documento governa a esteira de pesquisa, redação, geração de imagens e publicação do Blog da ENSUC, garantindo rigor técnico, otimização para o Google Search Console (GSC) e **proteção ativa contra duplicidade e canibalização de conteúdo**.

---

## 1. Calendário e Frequência Editorial (Segundas e Quintas-feiras)

A esteira de publicação no Blog da ENSUC opera em cadência bissemanal fixa, agrupando as 10 categorias oficiais em dois macro-eixos complementares:

| Dia da Semana        | Macro-Eixo Editorial                                  | Categorias Oficiais Vinculadas                                                               | Tópicos Prioritários & Tecnologias                                                                                                                                                                                         | Destinos de Conversão                                                                                   |
| :------------------- | :---------------------------------------------------- | :------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------ |
| **🗓️ Segunda-feira** | **Finanças Climáticas, Mercado & Regulação**          | `Mercado`, `Financiamento`, `Regulação & SBCE`, `ESG`, `Mercado Voluntário`                  | Cotação spot/futura tCO₂e, CRVEs, Green Bonds, CRAs Verdes, Fiagros sustentáveis, SBCE (Lei 15.042/2024), limites de 25k tCO₂e, CBAM e descarbonização corporativa.                                                        | [Simulador](/simulador), [Financiamento](/financiamento), [Marco Legal](/marco) e [Mercado](/mercado)   |
| **🗓️ Quinta-feira**  | **Campo, Biomas, Agro Regenerativo & Inovação Limpa** | `Guia Rural`, `Biomas`, `Agro Regenerativo`, `Tecnologia & Inovação`, `Biodiversidade & PSA` | Monetização de fazendas (PAA), regularização fundiária, preservação florestal (Cerrado, Caatinga, Pantanal, Mata Atlântica), carbono no solo, ILPF, SAF (aviação sustentável), Data Centers Verdes (ReData) e Blue Carbon. | [PAA - Projetos em Fazendas](/paa), [Biomas](/biomas), [Simulador](/simulador) e [/#contato](/#contato) |

### 1.1 Categorias Oficiais do Blog (Taxonomia do Frontmatter)

Todo artigo publicado deve ter o campo `category` associado a uma das 10 categorias consolidadas:

|  #  | Categoria (`category`)      | Foco Editorial e Temático                                               | Destino Principal de Conversão |
| :-: | :-------------------------- | :---------------------------------------------------------------------- | :----------------------------- |
|  1  | **`Mercado`**               | Cotação global, preços e liquidez tCO₂e                                 | `/simulador`                   |
|  2  | **`Financiamento`**         | CRA Verde, Fiagro, BNDES, ABC Ambiental e fundos climáticos             | `/financiamento`               |
|  3  | **`Guia Rural`**            | PAA, regularização fundiária e geração de renda para fazendas           | `/paa`                         |
|  4  | **`ESG`**                   | Estratégia corporativa, descarbonização e relatórios auditados          | `/#contato`                    |
|  5  | **`Biomas`**                | Conservação florestal, REDD+ e restauração ecológica por bioma          | `/biomas`                      |
|  6  | **`Regulação & SBCE`**      | Marco regulatório, Lei nº 15.042/2024 e compliance                      | `/marco`                       |
|  7  | **`Agro Regenerativo`**     | Carbono no solo, ILPF, bioinsumos e pecuária sustentável                | `/paa`                         |
|  8  | **`Tecnologia & Inovação`** | SAF, Data Centers Verdes (ReData), hidrogênio e indústria limpa         | `/simulador`                   |
|  9  | **`Biodiversidade & PSA`**  | Créditos de biodiversidade, serviços ecossistêmicos e recursos hídricos | `/biomas`                      |
| 10  | **`Mercado Voluntário`**    | Verra, Gold Standard, ICVCM, integridade e compradores globais          | `/mercado`                     |

---

## 2. Protocolo Anti-Duplicidade e Anti-Canibalização (Obrigatório)

Para evitar conteúdo repetido e penalizações de SEO no Google:

1. **Varredura Prévia Obrigatória:** Antes de criar qualquer novo artigo, o agente DEVE listar e ler os títulos, palavras-chave e slugs já existentes em `src/content/blog/` e consultar a tabela de histórico abaixo.
2. **Palavra-Chave Primária Única:** Não podem existir dois artigos disputando a mesma palavra-chave exata como foco principal. Se a palavra principal já foi usada, o novo artigo deve obrigatoriamente focar em uma variação _long-tail_ ou ângulo derivado.
3. **Diferenciação de Ângulo Editorial:**
   - Se já existe um post sobre regulação geral, o próximo deve focar em um setor específico (ex: agronegócio, siderurgia) ou numa data/marco temporal novo.
   - Se já existe um post sobre cotação, o próximo deve comparar valores entre biomas ou metodologias (reflorestamento vs. conservação).
4. **Proteção de Slug:** O arquivo `.md` em `src/content/blog/` deve ter slug inédito (ex: `artigo-[tema-especifico]-[ano-ou-foco].md`).
5. **Atualização do Registro:** Assim que um artigo for publicado, ele deve ser imediatamente registrado na tabela abaixo.

---

## 3. Histórico de Publicações Realizadas

| Data       | Slug                                                                                            | Palavra-Chave Primária                                                                       | Título do Artigo                                                                                                                          | Categoria / Foco                               |
| :--------- | :---------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------- |
| 2026-06-30 | `artigo-redd-panorama-biomas`                                                                   | `REDD+ biomas brasileiros`                                                                   | REDD+ e o potencial dos biomas brasileiros                                                                                                | Biomas / Conservação                           |
| 2026-07-14 | `artigo-esg-e-creditos-de-carbono-na-pratica`                                                   | `ESG e créditos de carbono`                                                                  | ESG e créditos de carbono na prática: do inventário ao relatório                                                                          | ESG / Empresas                                 |
| 2026-07-28 | `artigo-mercado-de-carbono-brasil-2026`                                                         | `mercado de carbono brasil 2026`                                                             | Mercado de carbono no Brasil em 2026: o que mudou e o que esperar                                                                         | Mercado / SBCE                                 |
| 2026-08-27 | `artigo-guia-mercado-credito-carbono-brasil`                                                    | `guia crédito de carbono propriedades rurais`                                                | Mercado de Crédito de Carbono: Guia para Propriedades Rurais                                                                              | Produtores / PAA                               |
| 2026-09-30 | `artigo-cotacao-credito-carbono-2026`<br>_(+ versões `-en` e `-es`)_                            | `cotação credito de carbono` / `carbon credit price` / `cotización`                          | Cotação do Crédito de Carbono: Quanto Vale 1 tCO₂e em 2026? _(Trilíngue PT/EN/ES)_                                                        | Mercado / Cotação Global                       |
| 2026-10-02 | `artigo-venda-de-carbono-propriedades-rurais-florestas`<br>_(+ versões `-en` e `-es`)_          | `venda de carbono` / `crédito de carbono propriedades rurais`                                | Venda de Carbono em Áreas Rurais: Guia de Monetização Florestal _(Trilíngue PT/EN/ES)_                                                    | Produtores & Terras / PAA                      |
| 2026-10-05 | `artigo-cra-verde-fiagro-sustentavel`<br>_(+ versões `-en` e `-es`)_                            | `cra verde carbono` / `fiagro sustentavel` / `financiamento verde agro`                      | CRA Verde e Fiagro: Como Financiar a Restauração com Juros Baixos _(Trilíngue PT/EN/ES)_                                                  | Financiamento / Títulos Verdes                 |
| 2026-10-08 | `artigo-regulamentacao-sbce-mercado-regulado-carbono-brasil`<br>_(+ versões `-en` e `-es`)_     | `regulamentacao sbce` / `mercado regulado de carbono` / `lei 15042`                          | Adeus ESG de Fachada: Como a Regulamentação do SBCE Obriga 17 Setores a Auditar Emissões _(Trilíngue PT/EN/ES - Cross-post Onda Conecta)_ | Regulação & SBCE / Link Building               |
| 2026-10-08 | `artigo-biomas-alem-amazonia-caatinga-cerrado-carbono`<br>_(+ versões `-en` e `-es`)_           | `credito de carbono caatinga cerrado` / `biomas alem da amazonia`                            | Biomas Além da Amazônia: Por Que Caatinga e Cerrado São a Nova Fronteira do Carbono _(Trilíngue PT/EN/ES)_                                | Biomas / Floresta Invertida & PAA              |
| 2026-10-12 | `artigo-green-bonds-titulos-verdes-b3-restauracao`<br>_(+ versões `-en` e `-es`)_               | `green bonds brasil` / `titulos verdes b3`                                                   | Green Bonds na B3: Captações para Restauração Florestal _(Trilíngue PT/EN/ES)_                                                            | Finanças Climáticas / Títulos B3               |
| 2026-10-19 | `artigo-crves-preco-conformidade-sbce-mercado-carbono`<br>_(+ versões `-en` e `-es`)_           | `crve mercado regulado` / `preco de conformidade sbce`                                       | CRVEs e o Preço da Conformidade: O Valor do Carbono no SBCE _(Trilíngue PT/EN/ES)_                                                        | Mercado / Finanças Climáticas                  |
| 2026-10-22 | `artigo-carbono-no-solo-plantio-direto-agro-regenerativo`<br>_(+ versões `-en` e `-es`)_        | `carbono no solo agronegocio` / `plantio direto carbono`                                     | Carbono no Solo: Como o Agro Monetiza Plantio Direto e Bioinsumos _(Trilíngue PT/EN/ES)_                                                  | Agro Regenerativo / Solo & VM0042              |
| 2026-10-27 | `artigo-sbce-empresas-25k-calendario-fiscalizacao-compliance`<br>_(+ versões `-en` e `-es`)_    | `compliance sbce 25k tco2e` / `mercado regulado de carbono` / `lei 15042`                    | Empresas Acima de 25k tCO₂e: Calendário e Compliance SBCE _(Trilíngue PT/EN/ES)_                                                          | Regulação & SBCE / Compliance                  |
| 2026-10-29 | `artigo-carbono-azul-blue-carbon-manguezais-costas-brasil`<br>_(+ versões `-en` e `-es`)_       | `carbono azul brasil` / `blue carbon manguezais`                                             | Carbono Azul: A Nova Corrida Pelos Manguezais e Costas Brasileiras _(Trilíngue PT/EN/ES)_                                                 | Biomas / Blue Carbon Costeiro                  |
| 2026-11-09 | `artigo-blended-finance-fundos-climaticos-restauracao-florestal`<br>_(+ versões `-en` e `-es`)_ | `blended finance restauracao florestal` / `fundos climaticos bndes`                          | Blended Finance e Fundos Climáticos na Restauração Florestal _(Trilíngue PT/EN/ES)_                                                       | Finanças Climáticas / Fundo Clima & PAA        |
| 2026-11-12 | `artigo-creditos-biodiversidade-psa-servicos-ecossistemicos`<br>_(+ versões `-en` e `-es`)_     | `creditos de biodiversidade brasil` / `nature credit` / `PSA`                                | Créditos de Biodiversidade no Brasil: Além do Carbono _(Trilíngue PT/EN/ES)_                                                              | Biodiversidade & PSA / PAA & Biomas            |
| 2026-11-16 | `artigo-cra-verde-fiagro-estruturacao-renda-fixa-sustentavel`<br>_(+ versões `-en` e `-es`)_    | `cra verde restauracao biomas` / `emissao renda fixa sustentavel` / `titulos verdes agro`    | CRAs Verdes e Fiagros de Restauração: A Engenharia de Emissões de Renda Fixa no Brasil _(Trilíngue PT/EN/ES)_                             | Finanças Climáticas / Renda Fixa Verde & B3    |
| 2026-11-19 | `artigo-bioinsumos-recarbonizacao-solos-cerrado`<br>_(+ versões `-en` e `-es`)_                 | `bioinsumos carbono agricultura` / `recarbonizacao solos` / `bioinputs soil recarbonization` | Bioinsumos e Recarbonização de Solos no Cerrado: Guia 2027 _(Trilíngue PT/EN/ES)_                                                         | Agro Regenerativo / Fixação Biológica & VM0042 |
| 2026-11-23 | `artigo-portaria-semc-3199-mrv-sbce-2027`<br>_(+ versões `-en` e `-es`)_                        | `portaria semc 3199` / `sbce 2027` / `mrv obrigatorio carbono`                               | Portaria SEMC 3.199: Cronograma MRV do SBCE Começa em 2027 _(Trilíngue PT/EN/ES)_                                                         | Regulação & SBCE / PB-MRV & Diretrizes CIM     |
| 2026-11-26 | `artigo-excedente-reserva-legal-cra-carbono-fazendas`<br>_(+ versões `-en` e `-es`)_            | `monetizacao excedente reserva legal` / `paa fazendas` / `cota de reserva ambiental`         | Excedente de Reserva Legal: Renda Passiva com CRA e Carbono _(Trilíngue PT/EN/ES)_                                                        | Guia Rural / PAA, CRA & Código Florestal       |
| 2026-11-30 | `artigo-combustivel-futuro-2027-biometano-saf-ccs-cbios-sbce`<br>_(+ versões `-en` e `-es`)_    | `combustivel futuro saf biometano` / `probioqav 2027` / `cgob cs-saf sbce`                   | Combustível do Futuro 2027: SAF, Biometano, CCS e SBCE _(Trilíngue PT/EN/ES)_                                                             | Tecnologia & Inovação / Lei 14.993 & SBCE      |
| 2026-12-03 | `artigo-eudr-rastreabilidade-poligono-soja-pecuaria-cafe`<br>_(+ versões `-en` e `-es`)_       | `eudr brasil dezembro 2026` / `rastreabilidade poligono soja cafe`                           | EUDR 30 de Dezembro: Rastreabilidade por Polígono no Agro _(Trilíngue PT/EN/ES)_                                                          | Guia Rural / EUDR, TRACES & PAA                |
| 2026-12-07 | `artigo-artigo-6-itmos-corsia-exportacao-creditos-carbono`<br>_(+ versões `-en` e `-es`)_    | `artigo 6 itmos brasil` / `corsia ajuste correspondente` / `lei 15042 art 51`                | Artigo 6.2, ITMOs e CORSIA: Exportação de Carbono no Brasil _(Trilíngue PT/EN/ES)_                                                        | Mercado Voluntário / Artigo 6.2 & CORSIA       |
| 2026-12-10 | `artigo-biochar-cdr-brasil-cana-cafe-icvcm`<br>_(+ versões `-en` e `-es`)_                    | `biochar credito carbono brasil` / `cdr icvcm ccp` / `puro earth vm0044`                     | Biochar e CDR no Brasil: Remoção Durável com Cana e Café _(Trilíngue PT/EN/ES)_                                                           | Tecnologia & Inovação / Biochar, CDR & ICVCM   |

---

## 4. Fila Expandida de Próximas Pautas (Radar de Alta Oportunidade)

| Prioridade                                 | Eixo Temático          | Palavra-Chave GSC Alvo                                             | Pauta Proposta & Ângulo Inédito                                                                                                                                                                                              | CTA de Conversão                    |
| :----------------------------------------- | :--------------------- | :----------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------- |
| ✅ **Pauta 1 (Quinta 19/11) — PUBLICADA**  | Agro Regenerativo      | `bioinsumos carbono agricultura` / `recarbonizacao solos`          | **Bioinsumos e Recarbonização de Solos no Cerrado: Guia 2027**<br>_(Ângulo: fixação biológica, redução de fertilizantes químicos e mensuração via VM0042)._                                                                  | `/simulador` e `/paa`               |
| ✅ **Pauta 2 (Segunda 23/11) — PUBLICADA** | Regulação & SBCE       | `portaria semc 3199` / `mrv obrigatorio 2027`                      | **Portaria SEMC 3.199: Cronograma MRV do SBCE Começa em 2027**<br>_(Ângulo: 8 setores pioneiros, ciclo trifásico A1–A3 > 10k tCO₂e, PB-MRV, CAREG e diretrizes do CIM)._                                                     | `/marco`, `/mercado`, `/#contato`   |
| ✅ **Pauta 3 (Quinta 26/11) — PUBLICADA**  | Guia Rural & PAA       | `monetizacao excedente reserva legal` / `paa fazendas`             | **Excedente de Reserva Legal: Renda Passiva com CRA e Carbono**<br>_(Ângulo: monetização de passivos e excedentes sob o Código Florestal, CRA no SICAR e sinergia sem dupla contagem no SBCE)._                              | `/paa` e `/simulador`               |
| ✅ **Pauta 4 (Segunda 30/11) — PUBLICADA** | Inovação & Indústria   | `combustivel futuro saf biometano` / `probioqav 2027`              | **Combustível do Futuro 2027: SAF, Biometano, CCS e SBCE**<br>_(Ângulo: mandato de 1% de SAF e biometano em 2027, CS-SAF, CGOB, Book & Claim, BECCS e integração sem dupla contagem com o SBCE)._                            | `/simulador`, `/marco`, `/#contato` |
| ✅ **Pauta 5 (Quinta 03/12) — PUBLICADA**  | Guia Rural & ESG       | `eudr brasil dezembro 2026` / `rastreabilidade poligono soja cafe` | **EUDR 30 de Dezembro: Rastreabilidade por Polígono no Agro**<br>_(Ângulo: prazo final para grandes/médias exportadoras, polígonos > 4 ha, Due Diligence Statement no TRACES e AgroBrasil+Sustentável)._                    | `/paa`, `/biomas`, `/#contato`      |
| ✅ **Pauta 6 (Segunda 07/12) — PUBLICADA** | Mercado Voluntário     | `artigo 6 itmos brasil` / `corsia ajuste correspondente`           | **Artigo 6.2, ITMOs e CORSIA: Exportação de Carbono no Brasil**<br>_(Ângulo: Art. 51 da Lei 15.042/2024, consulta pública do MMA, teto de 50M tCO₂e no CIM, ajuste correspondente e CORSIA Fase 2 em 2027)._                  | `/mercado` e `/marco`               |
| ✅ **Pauta 7 (Quinta 10/12) — PUBLICADA**  | Tecnologia & Inovação  | `biochar credito carbono brasil` / `cdr icvcm ccp`                 | **Biochar e CDR no Brasil: Remoção Durável com Cana e Café**<br>_(Ângulo: pirólise de biomassa agroindustrial, selo CCP do ICVCM na Puro.earth e Verra VM0044, e contratos de offtake em dólar)._                             | `/simulador` e `/paa`               |
| **Pauta 8 (Segunda 14/12)**                | Financiamento & Biomas | `tfff fundo florestas tropicais` / `financiamento floresta em pe`  | **TFFF: Como US$ 8,3 Bilhões Criam Pagamento Perpétuo por Floresta em Pé no Brasil**<br>_(Ângulo: lógica de spread financeiro, aportes de Holanda/Reino Unido/Canadá, Banco Mundial e repasse por resultados)._              | `/financiamento` e `/biomas`        |
| **Pauta 9 (Quinta 17/12)**                 | Financiamento & Agro   | `eco invest brasil pastagens degradadas` / `fundo clima bndes`     | **Eco Invest Brasil e Fundo Clima (R$ 27 bi): Hedge Cambial na Recuperação de Pastagens**<br>_(Ângulo: leilões de blended finance, proteção cambial de longo prazo e conexão com CRAs verdes)._                              | `/financiamento` e `/paa`           |

---

## 5. Portfólio de Fontes para Pesquisa

- **Regulação & Política:** Agência Senado, Agência Câmara, Diário Oficial da União, Ministério da Fazenda, Ministério do Meio Ambiente.
- **Mercado Nacional & Agro:** EPBR, Valor Econômico (ESG), Notícias Agrícolas, Canal Rural, CEBDS, FGVces, B3.
- **Padrões Globais & Preços:** Ecosystem Marketplace, Carbon Pulse, Verra (VCS), Gold Standard, BloombergNEF, S&P Global Platts.

---

## 6. Padrão Visual das Capas (Imagens)

- **Proporção:** 1200x630 pixels.
- **Armazenamento:** `public/images/blog/` com nome semântico (ex.: `cotacao-credito-carbono-2026.png`).
- **Estilo:** Imagem conceitual cinematográfica (dossel de florestas brasileiras em vista aérea, tons de verde escuro floresta `#060e09` e dourado `#c9a84c`, névoa matinal sutil, sem tipografia desenhada na imagem).
