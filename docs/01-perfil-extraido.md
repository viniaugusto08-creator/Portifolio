# 01 — Perfil extraído e normalizado

> Fonte primária: `Sobremim.txt` (relatório de ingestão, 146 linhas).
> Fonte secundária: `Prompt-initial.md`.
> Nada aqui foi inventado; o que não existe na fonte está marcado como **pendência**.

---

## 1. Identidade

| Campo | Valor extraído | Uso no site |
|-------|----------------|-------------|
| Nome completo | Vinicius Augusto Rodrigues | `<h1>`, `<title>`, JSON-LD |
| Apelido | Vini | Assinatura/brand discreta |
| Localização | São Paulo – SP, Brasil | Hero, ficha rápida, contato |
| Título primário | Administrador de Empresas · Analista de TI (Suporte N1/N2/N3 & Rollout) · Gestor de Projetos Jr. | Hero (varia por área) |
| Status empresarial | MEI ativo — prestação de serviços, manutenção e suporte em TI | Badge de credibilidade + bloco de contato PJ |
| Arquétipo | Analítico, pragmático, orientado a frameworks, execução por marcos | Tom de voz e seção “Método” |
| Metodologia | Gestão visual, otimização de SLA, transparência, eficiência operacional | Seção “Método” |

> O `Sobremim.txt` é, ele mesmo, um documento gerado por IA (“relatório técnico de ingestão”). Por isso o texto é denso e cheio de jargão. A copy do site **reescreve** o conteúdo em linguagem humana — sem copiar parágrafos, sem repetir “matriz de competências” a cada linha.

---

## 2. Formação acadêmica

| Curso | Instituição | Ênfase declarada | Ano |
|-------|-------------|------------------|-----|
| Bacharelado em Administração de Empresas | UNIP — Campus Anchieta | Finanças corporativas, processos, logística, direito aplicado, gestão de RH | não informado |
| Pós-graduação em Gestão de Projetos | **conflito** (ver §6) | Governança, marcos, previsibilidade | não informado |
| Técnico em Eletromecânica | SENAI | Automação industrial, comandos elétricos, mecânica de precisão, manutenção preventiva | não informado |
| Técnico em Logística | ETEC Lauro Gomes | Supply chain, estoque, inventário, distribuição, modais | não informado |

**Leitura estratégica:** a formação não é “TI” — é Administração + dois técnicos industriais. Isso explica o perfil de **operação e processo**, e é o que sustenta a narrativa de “base técnica + visão de negócio”.

---

## 3. Experiência profissional (5 posições)

### 3.1 TOTVS (alocado via DB4SERV) — Analista de Field Júnior
**Período:** setembro/2026 – atual · **Local:** unidade Casa Verde (SP)

- Rollout corporativo de TI: substituição e atualização de hardware na unidade Casa Verde.
- Deployment de sistemas operacionais por imagem pré-configurada em rede (PXE/SCCM).
- Sanitização lógica (wiping seguro — padrões DoD/NIST) e física de HDD/SSD para desfazimento e remanejamento.
- Ciclo de vida de ativos: recebimento, catalogação, auditoria, configuração e provisionamento de notebooks, desktops e periféricos para onboarding e garantia.

### 3.2 TIVIT — Técnico de Suporte de TI (N1, N2 e N3)
**Período:** outubro/2022 – dezembro/2025 · **Contas:** AFIP e Sompo

- Atendimento dedicado à AFIP (Associação Fundo de Incentivo à Pesquisa): laboratórios e unidades médicas, alta exigência de disponibilidade.
- Suporte N1–N3: chamados complexos, diagnóstico hardware/software, perfis corporativos, atendimento executivo/VIP.
- Infraestrutura e redes: LAN/WLAN, cabeamento estruturado, roteamento básico, Active Directory, DNS, DHCP, VoIP.
- Gestão de parques de impressão: servidores de impressão, impressoras térmicas e de produção de laudos médicos.

### 3.3 Company Work (alocado na Sompo Seguros) — Assistente Administrativo Pleno
**Período:** agosto/2021 – agosto/2022

- Facilities: supervisão de manutenção preventiva e corretiva de infraestrutura predial e equipamentos.
- Ciclo de vida de TI e ativos: estoque de equipamentos, garantias, requisições, logística de envio/recolhimento para colaboradores híbridos/remotos.

### 3.4 Biscolla Box / Delta — Auxiliar Administrativo
**Período:** novembro/2021 – abril/2022

- Suporte financeiro e comercial B2B: atendimento a clientes corporativos, documentação fiscal, ordens de serviço.
- Conciliação e fluxo de caixa: contas a receber, fechamento diário/mensal, relatórios gerenciais.

### 3.5 SBK BPO (projeto Banco Santander) — Analista Administrativo
**Período:** abril/2014 – outubro/2018

- Análise de evidências operacionais e jurídicas: triagem, auditoria e conferência de documentos físicos e digitais de processos do Banco Santander.
- Reconciliação financeira e ERP: lançamentos de alta precisão em ERP bancário, cruzamento de bases massivas, identificação de inconsistências.
- Relatórios: dashboards e planilhas dinâmicas em Excel avançado para volume, produtividade e SLA.

> **Este é o ativo mais antigo e mais forte para as áreas Administrativo e Financeiro.** Quatro anos e meio em BPO bancário com exigência de precisão documental — vale mais do que qualquer curso.

---

## 4. Matriz de competências (hard skills)

| Categoria | Itens | Onde há evidência |
|-----------|-------|-------------------|
| Infraestrutura & Field Support | Imaging (SCCM, WDS, PXE), Blancco/DBAN, Active Directory, DNS, DHCP, Windows Server, hardware PC/notebook, suporte N1–N3 | TOTVS, TIVIT |
| Redes & Telecom | LAN/WLAN, switch básico, patch panel, telefonia IP/VoIP, diagnóstico de conectividade, análise básica de pacotes | TIVIT |
| Projetos & Processos | Scrum, Kanban, framework ARCA, BPMN, SLA/KPI, gestão de marcos | TOTVS, TIVIT, formação |
| Dados & Sistemas | Excel avançado (PROCV, ÍNDICE/CORRESP, tabela dinâmica, macros VBA), ERP (TOTVS, SAP básico), análise financeira, BPO | SBK, Biscolla, TOTVS |
| Ativos & Facilities | Inventário físico/lógico, ITAM, manutenção predial/preventiva, logística reversa | Company Work, TOTVS |
| Negócios & Conformidade | Gestão de MEI, emissão de NFS-e, contratos de manutenção de TI, políticas de segurança | MEI ativo |

### Soft skills (com tradução operacional)

| Competência | Tradução prática (usada na copy) |
|-------------|----------------------------------|
| Resolução analítica de problemas | Decompor falha complexa em etapas até a causa raiz |
| Comunicação transparente & VIP | Transitar entre o técnico e o executivo sem ruído |
| Foco em entregáveis e marcos | Prazo, ciclo, documentação — não “quase pronto” |
| Adaptabilidade & resiliência | Volume alto, SLA apertado, rollout massivo |

---

## 5. O que o site NÃO pode dizer (e por quê)

- **Anos exatos de experiência em TI** como “12 anos”: a trajetória tem lacunas (2018–2021). O correto é “mais de uma década de trajetória entre administração e TI”, como no próprio material.
- **Métricas de resultado** (“reduzi 40% dos tickets”): não existem na fonte. Há marcadores para preenchimento.
- **Certificações**: não há nenhuma listada. O terminal do prompt original sugeria `get --certifications`; a versão implementada **não** inventa certificados e deixa o comando mapeado para quando houver.
- **Inglês avançado**: a fonte fala em “suporte corporativo multilíngue”, o que sugere inglês técnico — não fluência. Ver pendência P6.

---

## 6. Inconsistências e pendências (bloqueantes de publicação)

### 6.1 Inconsistências nos dados

| # | Problema | Evidência | Recomendação |
|---|----------|-----------|--------------|
| I1 | Instituição da pós-graduação | Resumo diz “Pós-Graduado em Gestão de Projetos” sem instituição; o system prompt diz “Faculdade Iguaçu”; a formação lista UNIP | Confirmar. Site exibe “Pós-graduação em Gestão de Projetos” **sem** instituição até confirmação |
| I2 | Sobreposição Biscolla (nov/2021–abr/2022) × Company Work (ago/2021–ago/2022) | Duas seções do mesmo documento | Confirmar se foi concomitante (plausível: uma delas meio período) ou erro de digitação |
| I3 | Lacuna 2018–2021 | SBK termina em out/2018; Company Work começa em ago/2021 | Não é obrigatório explicar, mas convém ter resposta pronta para entrevista |
| I4 | Data projetada na TOTVS | “Setembro/2026 – Presente (Data projetada no modelo)” | Se a data real for outra, ajustar `index.html` e `curriculo.html` |
| I5 | “AFIP e Sompo” na TIVIT vs. “Company Work (Sompo)” | Duas alocações na Sompo em períodos distintos | Não é contradição; o site trata como momentos diferentes |
| I6 | Nível de inglês | “Suporte corporativo multilíngue” | Confirmar; site usa “Inglês técnico” com nota de validação |

### 6.2 Pendências de conteúdo (preencher antes de publicar)

| # | Pendência | Onde editar |
|---|-----------|-------------|
| P1 | E-mail, telefone/WhatsApp, LinkedIn, GitHub | `index.html` → seção `#contato` e bloco `CONTATO` no topo; `curriculo.html` |
| P2 | CNPJ / razão social do MEI (opcional) | `index.html` → card MEI |
| P3 | Instituição da pós-graduação (I1) | `index.html` `#sobre` e `curriculo.html` |
| P4 | Datas reais (I2, I4) | timeline |
| P5 | Certificações (se houver) | `#competencias` + terminal |
| P6 | Nível de idiomas | ficha rápida |
| P7 | Métricas reais dos cases | marcadores `<!-- MÉTRICA -->` nos cases |
| P8 | Foto profissional | `assets/img/avatar.svg` → trocar por `avatar.jpg` (instruções no README) |
| P9 | Disponibilidade (CLT/PJ/MEI, remoto/híbrido, início) | ficha rápida |
| P10 | Link do repositório / URL final do Pages | `<link rel="canonical">`, `og:url`, `sitemap.xml` |

> O site tem um checklist embutido: abra `index.html?preview=1` para ver a faixa de pendências e o destaque visual dos contatos ainda não configurados.

---

## 7. Dados derivados (usados nos números do site)

| Indicador | Cálculo | Valor exibido |
|-----------|---------|---------------|
| Trajetória | 2014 → 2026 | “10+ anos” |
| Posições | 5 empregos listados | “5 experiências” |
| Frentes | TI, Administrativo, Financeiro | “3 frentes” |
| Nível de suporte | N1, N2 e N3 | “N1–N3” |

Nada além disso é afirmado numericamente.
