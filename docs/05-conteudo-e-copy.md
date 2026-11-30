# 05 — Conteúdo e copy

> Texto final, tom de voz e SEO. Este documento é a fonte da verdade: o HTML implementa exatamente isto.
> Placeholders estão marcados com `{{ }}` e correspondem às pendências de `docs/01` §6.2.

---

## 1. Tom de voz

**Persona:** “Sênior Technical Project Manager & Infrastructure Lead” (definida no próprio material), com piso de humildade.

| Regra | Exemplo bom | Exemplo ruim |
|-------|-------------|--------------|
| Fato antes de adjetivo | “Rollout de 100% do parque da unidade Casa Verde” | “Profissional altamente capacitado” |
| Verbo no passado para entrega | “Padronizei imagem via PXE/SCCM” | “Responsável por padronização” |
| Vocabulário técnico preciso | “Sanitização lógica (DoD/NIST)” | “Limpeza de computador” |
| Impacto de negócio explícito | “Parque rastreável, sem ativo órfão” | “Trabalho com ativos” |
| Primeira pessoa, sem arrogância | “Aprendi ali que…” | “Sou expert em…” |
| Zero clichê | — | “Apaixonado por desafios”, “proativo e dinâmico” |

Idioma: **pt-BR**. Termos técnicos consagrados permanecem em inglês (rollout, imaging, SLA, ITAM, onboarding). Sem “corporativês” desnecessário.

---

## 2. Metadados (SEO / social)

```html
<title>Vinicius Augusto Rodrigues — Analista de TI N1–N3, Field Support e Administração</title>
<meta name="description" content="Portfólio de Vinicius Augusto Rodrigues: analista de TI N1–N3 e field support (TOTVS, TIVIT/AFIP), administrador com pós-graduação em Gestão de Projetos. Rollout, infraestrutura, gestão de ativos, conciliação e processos. São Paulo – SP.">
<meta property="og:title" content="Vinicius Augusto Rodrigues — TI, Field Support e Gestão">
<meta property="og:description" content="Mais de uma década entre infraestrutura corporativa e operação administrativa. Rollout, suporte N1–N3, ativos, conciliação e processos.">
<meta property="og:type" content="profile">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="{{URL_DO_SITE}}">
<meta property="og:image" content="{{URL_DO_SITE}}assets/img/og-cover.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{{URL_DO_SITE}}">
```

**JSON-LD**

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Vinicius Augusto Rodrigues",
  "alternateName": "Vini",
  "jobTitle": "Analista de TI (N1–N3) e Field Support | Administrador de Empresas",
  "address": { "@type": "PostalAddress", "addressLocality": "São Paulo", "addressRegion": "SP", "addressCountry": "BR" },
  "alumniOf": ["Universidade Paulista (UNIP)", "SENAI", "ETEC Lauro Gomes"],
  "knowsAbout": ["Suporte de TI N1–N3", "Field Support", "Imaging (PXE/SCCM)", "Active Directory", "Gestão de ativos de TI", "Gestão de Projetos", "Conciliação financeira", "Excel avançado"],
  "sameAs": ["{{LINKEDIN}}", "{{GITHUB}}"]
}
```

---

## 3. Hero

**Kicker:** `São Paulo · SP — disponível para novos projetos`

**Nome:** `Vinicius Augusto Rodrigues`

**Linha de cargo:** `Administrador de Empresas · Analista de TI N1–N3 · Field Support & Rollout`

### 3.1 Headline por área

| Área | Headline |
|------|----------|
| `ti` | **Infraestrutura que não para.** Do rollout ao atendimento VIP, com processo, padrão e documentação. |
| `administrativo` | **Operação sob controle.** Processos, facilities e ciclo de vida de ativos com base técnica. |
| `financeiro` | **Número conferido, prazo cumprido.** Conciliação, contas a receber e relatórios que sustentam decisão. |

### 3.2 Apoio (modo leitor)

> Há mais de uma década transito entre a mesa de suporte e a mesa de gestão. Traduzo falha técnica em impacto de negócio — e processo em previsibilidade.

### 3.3 Apoio (modo recrutador)

> Field support na TOTVS · Suporte N1–N3 na TIVIT (conta AFIP) · BPO bancário no Santander · Administração (UNIP) + pós em Gestão de Projetos.

### 3.4 Chips de foco por área

| Área | Chips |
|------|-------|
| `ti` | Rollout · PXE/SCCM · Active Directory · Redes & VoIP · ITAM · Sanitização DoD/NIST |
| `administrativo` | Facilities · Processos (BPMN) · SLA/KPI · Gestão de ativos · Documentação |
| `financeiro` | Conciliação · Contas a receber · ERP · Excel avançado · Relatórios gerenciais |

### 3.5 CTAs

Primário: `Ver como recrutador` (ou `Voltar ao modo leitor` quando ativo)
Secundário: `Baixar currículo`
Terciário: `Falar comigo`

### 3.6 Badges

`MEI ativo` · `10+ anos` · `N1–N3` · `São Paulo · SP`

---

## 4. Ficha rápida (modo recrutador)

| Rótulo | Valor |
|--------|-------|
| Cargo-alvo | *varia por área* (ver §9) |
| Senioridade | Júnior–Pleno (com atuação N3 em suporte) |
| Modelo | CLT · PJ · Projetos via MEI — {{P9: confirmar}} |
| Disponibilidade | {{P9: confirmar}} |
| Localidade | São Paulo – SP · presencial, híbrido ou remoto — {{P9: confirmar}} |
| Idiomas | Português (nativo) · Inglês técnico — {{P6: confirmar}} |
| Formação | Administração (UNIP) · Pós em Gestão de Projetos |
| CNPJ / MEI | {{P2: opcional}} |

**Números:** `10+` anos de trajetória · `5` experiências · `3` frentes · `N1–N3` suporte

---

## 5. Sobre

### 5.1 Modo leitor (narrativa)

> Comecei em 2014 no BPO do Banco Santander, conferindo evidências de processos e conciliando lançamentos em ERP bancário. Aprendi ali uma coisa que carrego até hoje: **número errado não é detalhe, é risco.**
>
> Vieram facilities, logística de ativos, suporte N1–N3 em ambiente de pesquisa médica e, agora, rollout corporativo. Cada etapa me aproximou mais da infraestrutura — e me afastou da ideia de que TI é só tecnologia.
>
> Formado em Administração, com pós-graduação em Gestão de Projetos e formação técnica em Eletromecânica e Logística, trabalho na interseção: **quem entende a operação técnica e a métrica de negócio ao mesmo tempo** consegue priorizar um chamado pelo impacto real, documentar um processo que sobrevive à própria saída e conversar com diretoria sem tradução.

### 5.2 Modo recrutador (bullets)

- Mais de uma década entre administração e TI: BPO bancário, facilities, suporte corporativo N1–N3 e field support.
- **TOTVS:** rollout de hardware, imaging (PXE/SCCM), sanitização (DoD/NIST) e ciclo de vida de ativos.
- **TIVIT/AFIP:** suporte dedicado a ambiente de pesquisa médica — AD, DNS, DHCP, LAN/WLAN, VoIP, parque de impressão e atendimento VIP.
- **Santander/SBK:** triagem de evidências, conciliação em ERP e relatórios de SLA em Excel avançado.
- Formação em Administração (UNIP) + pós em Gestão de Projetos; técnicos em Eletromecânica (SENAI) e Logística (ETEC).

**Diferencial (1 linha):** traduzo operação técnica em processo documentado e indicador de SLA — o elo entre o técnico e o negócio.

---

## 6. Competências

| # | Categoria | Itens | Intensidade | Evidência |
|---|-----------|-------|-------------|-----------|
| 1 | Infraestrutura & Field Support | SCCM, WDS, PXE, Blancco, DBAN, Active Directory, DNS, DHCP, Windows Server, hardware PC/notebook, suporte N1–N3 | rotina | TOTVS · TIVIT |
| 2 | Redes & Telecom | LAN/WLAN, switch, patch panel, telefonia IP/VoIP, diagnóstico de conectividade, análise básica de pacotes | rotina | TIVIT/AFIP |
| 3 | Projetos & Processos | Scrum, Kanban, framework ARCA, BPMN, SLA/KPI, gestão de marcos | projeto | TOTVS · TIVIT · formação |
| 4 | Dados & Sistemas | Excel avançado (PROCV, ÍNDICE/CORRESP, tabela dinâmica, VBA), ERP (TOTVS, SAP básico), análise financeira, BPO | rotina | SBK · Biscolla |
| 5 | Ativos & Facilities | Inventário físico/lógico, ITAM, manutenção predial/preventiva, logística reversa | rotina | Company Work · TOTVS |
| 6 | Negócios & Conformidade | Gestão de MEI, emissão de NFS-e, contratos de manutenção de TI, políticas de segurança | fundamento | MEI ativo |

> **Nota de honestidade:** “intensidade” é uma classificação editorial (rotina / projeto / fundamento), não uma nota percentual. Não existe barra de proficiência em % neste site — seria falsa precisão.

**Filtros (chips):** Todas · Infraestrutura · Redes · Projetos · Dados · Ativos · Negócios

---

## 7. Experiência

### 7.1 TOTVS (via DB4SERV) — Analista de Field Júnior
`set/2026 – atual · Casa Verde, São Paulo` · Tags: `PXE/SCCM` `DoD/NIST` `ITAM` `Windows`

**TI**
- Rollout de hardware corporativo na unidade Casa Verde: substituição, configuração e devolução controlada.
- Deployment de imagem de SO pela rede (PXE/SCCM), conforme a política de segurança da informação.
- Sanitização lógica (DoD/NIST) e física de HDD/SSD antes de desfazimento ou remanejamento.
- Ciclo de vida de ativos: recebimento, catalogação, auditoria, provisionamento para onboarding e garantia.

**Administrativo**
- Controle de inventário e rastreabilidade de ativos em rollout de grande volume.
- Interface com áreas internas e fornecedores para cumprir janelas de entrega.

**Financeiro**
- Conferência de movimentações e baixas de ativos, com registro para auditoria e controle de custo.

### 7.2 TIVIT — Técnico de Suporte de TI (N1, N2 e N3)
`out/2022 – dez/2025 · Conta AFIP / Sompo` · Tags: `AD` `DNS/DHCP` `VoIP` `Impressão` `VIP`

**TI**
- Suporte N1–N3 em ambiente de pesquisa e unidades médicas, com SLA e disponibilidade críticos.
- Diagnóstico de hardware e software, perfis corporativos, Active Directory, DNS e DHCP.
- Redes LAN/WLAN, cabeamento estruturado e telefonia IP (VoIP).
- Administração de parque de impressão, incluindo impressoras térmicas e de laudos médicos.

**Administrativo**
- Atendimento executivo e VIP (diretoria e pesquisadores), com comunicação adaptada ao público.
- Priorização de fila por impacto na operação, e não por ordem de chegada.
- Documentação de procedimentos e orientação a usuários.

**Financeiro**
- Controle de ativos e insumos do parque de impressão, com registro de consumo e reposição.

### 7.3 Company Work (alocado na Sompo Seguros) — Assistente Administrativo Pleno
`ago/2021 – ago/2022 · São Paulo` · Tags: `Facilities` `Estoque` `Logística reversa`

**Administrativo**
- Facilities: acompanhamento de manutenção preventiva e corretiva de infraestrutura predial.
- Gestão de estoque de equipamentos de TI, garantias e requisições de suprimentos.
- Logística de envio e recolhimento de hardware para colaboradores híbridos e remotos.

**TI**
- Ciclo de vida de ativos em modelo híbrido: preparação, entrega, devolução e baixa.

**Financeiro**
- Controle de requisições e de custos de manutenção e insumos.

### 7.4 Biscolla Box / Delta — Auxiliar Administrativo
`nov/2021 – abr/2022 · São Paulo` · Tags: `B2B` `NFS-e` `Contas a receber`

**Administrativo**
- Atendimento administrativo a clientes corporativos (B2B), documentação fiscal e ordens de serviço.

**Financeiro**
- Contas a receber, conciliação e fechamento de caixa diário e mensal.
- Relatórios gerenciais de apoio à decisão.

**TI**
- Organização de dados operacionais em planilhas e sistemas para acompanhamento de OS.

### 7.5 SBK BPO (projeto Banco Santander) — Analista Administrativo
`abr/2014 – out/2018 · São Paulo` · Tags: `ERP banking` `Conciliação` `Excel avançado`

**Financeiro**
- Triagem, auditoria e conferência de documentos físicos e digitais de processos judiciais e operacionais.
- Lançamentos de alta precisão em ERP bancário e cruzamento de bases massivas.
- Identificação de inconsistências em movimentações e apoio à correção.
- Dashboards e planilhas dinâmicas para volume, produtividade e SLA.

**Administrativo**
- Análise de evidências e conformidade documental em ambiente de BPO regulado.
- Rotina de produtividade com metas e SLA.

**TI**
- Operação de ERP e Excel avançado como ferramentas centrais de análise.

---

## 8. Estudos de caso

### Case 01 — Rollout corporativo na Casa Verde
`TOTVS · 2026 · TI + Administrativo` · `#case-rollout`

- **Contexto:** programa de renovação do parque de hardware da unidade Casa Verde.
- **Desafio:** trocar equipamentos sem parar a operação, mantendo conformidade de segurança e rastreabilidade de cada ativo.
- **Execução:** imagem padronizada via PXE/SCCM; substituição por lote; sanitização DoD/NIST; catalogação e baixa no inventário.
- **Resultado:** parque padronizado e rastreável, descarte e remanejamento seguros e onboarding mais rápido. `{{P7: inserir métrica (ex.: nº de máquinas, prazo)}}`
- **Competências:** imaging, sanitização, ITAM, rollout.

### Case 02 — Missão crítica em ambiente de pesquisa médica
`TIVIT · conta AFIP · 2022–2025 · TI + Administrativo` · `#case-afip`

- **Contexto:** atendimento dedicado a laboratórios e unidades médicas da AFIP.
- **Desafio:** disponibilidade e SLA com pesquisadores e diretoria, em ambiente onde parada impacta coleta e laudo.
- **Execução:** suporte N1–N3, AD/DNS/DHCP, redes LAN/WLAN, VoIP, parque de impressão (incluindo laudos) e atendimento VIP.
- **Resultado:** chamados complexos resolvidos com comunicação executiva e continuidade operacional. `{{P7: inserir métrica (ex.: volume de chamados, SLA)}}`
- **Competências:** suporte N3, redes, VoIP, impressão, atendimento VIP.

### Case 03 — Evidência, conciliação e ERP no BPO bancário
`SBK BPO · Banco Santander · 2014–2018 · Financeiro + Administrativo` · `#case-bpo`

- **Contexto:** operação de BPO para o Banco Santander, com processos judiciais e movimentações financeiras.
- **Desafio:** volume alto e exigência de precisão documental; erro impacta jurídico e financeiro.
- **Execução:** triagem e auditoria de evidências, lançamentos em ERP banking, cruzamento de bases e relatórios em Excel avançado.
- **Resultado:** rotina de conferência padronizada e visibilidade de volume, produtividade e SLA. `{{P7: inserir métrica}}`
- **Competências:** conciliação, ERP, Excel avançado, conformidade.

### Case 04 — Ciclo de vida de ativos e facilities
`Company Work / Sompo · 2021–2022 · Administrativo + Financeiro` · `#case-ativos`

- **Contexto:** suporte administrativo aos sites da seguradora em modelo híbrido.
- **Desafio:** manter parque e infraestrutura predial funcionando com controle de garantia, estoque e logística.
- **Execução:** manutenção preventiva e corretiva, controle de estoque, requisições e logística reversa de hardware.
- **Resultado:** continuidade da operação e rastreabilidade de ativos e custos. `{{P7: inserir métrica}}`
- **Competências:** facilities, ITAM, logística reversa, controle de custos.

---

## 9. Áreas de atuação

### 9.1 Tecnologia (`ti`)

- **Frase:** “Operação de TI que aguenta o dia a dia e o projeto.”
- **O que entrego:** field support e suporte N1–N3 com padrão de documentação; rollout e imaging; sanitização e descarte seguro; gestão de ativos e parque de impressão; redes e telefonia IP.
- **Ferramentas:** SCCM/WDS/PXE, Active Directory, DNS, DHCP, Windows Server, Blancco/DBAN, VoIP, Excel avançado.
- **Valor gerado:** menos chamado repetido, ativo rastreável, ambiente padronizado.
- **Cargos-alvo:** Analista de Suporte N2/N3 · Field Service / Field Support · IT Support Analyst · Técnico de Infraestrutura · Deployment/Imaging Technician.

### 9.2 Administrativo (`administrativo`)

- **Frase:** “Rotina administrativa com método, não com heroísmo.”
- **O que entrego:** rotinas administrativas e facilities; controle de ativos e estoque; documentação e conformidade; atendimento a clientes corporativos; apoio a projetos e SLAs.
- **Ferramentas:** Excel avançado, ERP, BPMN, Kanban, controles de estoque e inventário.
- **Valor gerado:** processo que não depende da memória de uma pessoa; operação previsível.
- **Cargos-alvo:** Analista Administrativo · Assistente Administrativo Pleno · Facilities / Administração Predial · Backoffice · Analista de Processos Jr · PMO Jr.

### 9.3 Financeiro (`financeiro`)

- **Frase:** “Conferir duas vezes para decidir uma.”
- **O que entrego:** conciliação e contas a receber; fechamento de caixa; lançamentos em ERP; relatórios gerenciais; análise de inconsistências.
- **Ferramentas:** Excel (PROCV, ÍNDICE/CORRESP, tabela dinâmica, VBA), ERP banking e TOTVS, dashboards.
- **Valor gerado:** número conferido, prazo cumprido, decisão com base em dado.
- **Cargos-alvo:** Analista Financeiro Jr/Pl · Contas a Receber · Conciliação · Backoffice Financeiro · BPO Financeiro.

---

## 10. Método

1. **Diagnóstico antes da ferramenta.** Entender o processo e a causa raiz antes de escolher a solução.
2. **Documentação como entrega.** O que não está registrado não escala; procedimento replicável vale mais que herói.
3. **SLA e prioridade explícitos.** Impacto no negócio define a fila — não a ordem de chegada.
4. **Tradução técnica ↔ negócio.** A mesma informação em linguagem de suporte e de diretoria.

---

## 11. Terminal

**Prompt:** `vini@portfolio:~$`

**Saída de `help`:**

```
Comandos disponíveis
  help ................ esta lista
  whoami .............. resumo do perfil
  exp ................. experiências
  skills .............. competências principais
  cases ............... estudos de caso
  areas ............... frentes de atuação
  contact ............. como falar comigo
  cv .................. abre o currículo
  modo recrutador ..... alterna o modo
  area financeiro ..... alterna a área
  theme ............... alterna tema claro/escuro
  clear ............... limpa a tela
```

**`whoami`:**

```
Vinicius Augusto Rodrigues — São Paulo/SP
Administrador de Empresas · Analista de TI N1–N3 · Field Support & Rollout
10+ anos entre infraestrutura corporativa e operação administrativa
MEI ativo (serviços de TI) · disponível para novos projetos
```

**`contact`:** e-mail, LinkedIn, localização, “respondo em até 1 dia útil” (só se o titular confirmar).

---

## 12. Contato

**Título:** `Vamos conversar.`

**Texto:** Aberto a posições em TI, administrativo e financeiro — e a projetos de suporte, manutenção e rollout via MEI.

**Canais:**

| Canal | Valor |
|-------|-------|
| E-mail | `{{P1: vini.augusto08@…}}` |
| WhatsApp | `{{P1: +55 11 …}}` |
| LinkedIn | `{{P1: linkedin.com/in/…}}` |
| GitHub | `{{P1: github.com/…}}` |
| Localização | São Paulo – SP · atendimento remoto e presencial |

**Microcopy do botão de e-mail:** `Copiar e-mail` → toast `E-mail copiado`.

---

## 13. Rodapé

> Portfólio de Vinicius Augusto Rodrigues. Feito em HTML, CSS e JavaScript puro — sem framework, sem build, sem rastreamento.
> `Modo leitor` · `Modo recrutador` · `Currículo` · `Voltar ao topo`
> Atualizado em novembro de 2026.

---

## 14. Textos de interface (microcopy)

| Contexto | Texto |
|----------|-------|
| Toggle de tema | `Tema claro` / `Tema escuro` |
| Modo | `Leitor` / `Recrutador` |
| Área | `TI` / `Administrativo` / `Financeiro` |
| Copiar link | `Copiar link desta seção` → `Link copiado` |
| Copiar resumo | `Copiar resumo profissional` → `Resumo copiado` |
| Expandir experiência | `Ver detalhes` / `Ocultar detalhes` |
| Filtro de skills | `Filtrar por categoria` |
| Terminal | `Digite um comando e pressione Enter. Use ↑ ↓ para o histórico.` |
| Skip link | `Ir para o conteúdo` |
| 404 | `Página não encontrada.` / `Voltar ao portfólio` |
| Preview | `Checklist de publicação: substitua os contatos e dados marcados antes de divulgar.` |
