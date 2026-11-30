# 03 — Arquitetura de informação

> Como o conteúdo é organizado, como os dois modos se comportam e qual é o contrato de URL.

---

## 1. Princípio central

O site tem **um documento** e **três eixos de estado**:

```
modo   → leitor | recrutador        (densidade e intenção)
área   → ti | administrativo | financeiro   (ênfase e conteúdo específico)
seção  → #inicio … #contato         (posição e deep link)
```

Tudo é combinável e endereçável: `?modo=recrutador&area=financeiro#case-bpo` é um link válido e reproduzível.

**Regra de ouro:** nenhum dado existe em apenas um modo. O modo recrutador **condensa** e reordena; não esconde informação exclusiva. Isso evita link compartilhado que “perde” conteúdo.

---

## 2. Sitemap

```
/                         index.html
├── #inicio               Hero
├── #ficha                Ficha rápida (recrutador)
├── #sobre                Sobre / Resumo
├── #competencias         Competências (filtro por categoria)
├── #experiencia          Timeline
│   ├── #exp-totvs
│   ├── #exp-tivit
│   ├── #exp-company
│   ├── #exp-biscolla
│   └── #exp-sbk
├── #cases                Estudos de caso
│   ├── #case-rollout
│   ├── #case-afip
│   ├── #case-bpo
│   └── #case-ativos
├── #areas                Frentes de atuação
├── #metodo               Como eu trabalho
├── #terminal             Console interativo
└── #contato              Contato

/curriculo.html           Currículo ATS + impressão A4
/404.html                 Página de erro
```

---

## 3. Os dois modos

### 3.1 Modo Leitor (`?modo=leitor`, padrão)

**Intenção:** contar a trajetória para quem chegou por indicação, networking ou curiosidade.

| Característica | Implementação |
|----------------|---------------|
| Narrativa em primeira pessoa, frases completas | `.prose` visível |
| Cases completos (5 blocos) | `.case-prose` visível |
| Competências com nota de contexto (“onde apliquei”) | `.skill-evidence` visível |
| Timeline com contexto de cada empresa | parágrafos visíveis |
| Ficha rápida oculta | `#ficha` oculta |
| CTA suave (“Vamos conversar”) | topbar + contato |

### 3.2 Modo Recrutador (`?modo=recrutador`)

**Intenção:** permitir decisão em 30–60 segundos. É a “ficha técnica” do candidato.

| Característica | Implementação |
|----------------|---------------|
| Ficha rápida no topo (cargo-alvo, senioridade, modelo, disponibilidade, idiomas, formação) | `#ficha` visível + sticky em mobile |
| Resumo em bullets + diferencial em 1 linha | `.resume-bullets` visível; prosa oculta |
| Máximo 2 bullets por experiência (os mais fortes) | CSS `li:nth-child(n+3){display:none}` em `.exp-bullets` |
| Cases em versão “briefing”: Contexto + Resultado | blocos intermediários ocultos |
| Competências compactas, sem nota de contexto | `.skill-evidence` oculta |
| Cargos-alvo explícitos por área | bloco `cargos-alvo` com destaque |
| Barra fixa “Baixar CV · Copiar resumo · Contato” | `.sticky-cta` |
| Impressão limpa da página | `@media print` no `index.html` |

> O modo recrutador não é “o site feio”. Ele mantém a identidade visual, muda a **densidade** e a **ordem de leitura**: prova → saída.

---

## 4. As três áreas

Área não é uma página — é um **filtro de ênfase** aplicado ao mesmo documento. Cada área define:

1. **Headline do hero** (a frase que o recrutador lê primeiro).
2. **Cargos-alvo** (para busca e para o ATS humano).
3. **Pilha de competências priorizada**.
4. **Bullets de experiência** específicos (variantes por área).
5. **Cases visíveis** (tag de área em cada case).
6. **Resumo para copiar/colar** (texto corrido pronto para candidatura).

| Área | Chave | Headline (resumo) | Cargos-alvo |
|------|-------|-------------------|-------------|
| Tecnologia | `ti` | Field Support / N1–N3 / rollout e ciclo de vida de ativos | Analista de Suporte N2/N3 · Field Service · IT Support Analyst · Técnico de Infraestrutura · Deployment/Imaging |
| Administrativo | `administrativo` | Processos, facilities e operação administrativa com base técnica | Analista Administrativo · Assistente Administrativo Pleno · Facilities · Backoffice · Coordenação de rotinas |
| Financeiro | `financeiro` | Conciliação, contas a receber e relatórios com precisão de ERP | Analista Financeiro Jr/Pl · Contas a Receber · Conciliação · Backoffice Financeiro · BPO |

### 4.1 Matriz de conteúdo por área

| Elemento | TI | Administrativo | Financeiro |
|----------|----|----------------|------------|
| Hero — linha de apoio | Infraestrutura crítica, rollout, ativos | Rotina, processos e facilities | Números, conciliação, ERP |
| Chips de foco | PXE/SCCM, AD, redes, ITAM | BPMN, facilities, SLA, documentação | Conciliação, contas a receber, Excel, ERP |
| Competências priorizadas | Infraestrutura, Redes | Processos, Ativos, Negócios | Dados, Negócios, Processos |
| Cases visíveis | Rollout, AFIP | AFIP, Ativos/Facilities | BPO/Santander, Ativos/Facilities |
| Ênfase na timeline | TOTVS, TIVIT | Company Work, Biscolla | SBK BPO, Biscolla |

**Implementação:** blocos com `data-area="ti administrativo"`. CSS mostra apenas os que contêm a área ativa. `<html data-area="...">`.

---

## 5. Contrato de URL (links direcionáveis)

### 5.1 Formato

```
index.html?modo=<leitor|recrutador>&area=<ti|administrativo|financeiro>#<secao>
```

| Parâmetro | Valores | Padrão | Persistência |
|-----------|---------|--------|--------------|
| `modo` | `leitor`, `recrutador` | `leitor` | `localStorage` + URL |
| `area` | `ti`, `administrativo`, `financeiro` | `ti` | `localStorage` + URL |
| hash | id de seção/experiência/case | — | — |

**Precedência:** URL > `localStorage` > padrão. Valor inválido cai no padrão sem erro.

### 5.2 Exemplos canônicos

```
index.html?modo=recrutador&area=ti#ficha
index.html?modo=recrutador&area=financeiro#experiencia
index.html?area=administrativo#case-ativos
index.html#exp-totvs                     ← funciona sem JS, só rola até a âncora
curriculo.html?area=financeiro           ← CV já na ênfase certa
```

### 5.3 Comportamento

- Trocar modo/área → `history.replaceState` (não polui o histórico), conteúdo atualiza em < 1 frame, hash preservado.
- Navegar pelo menu → apenas `#hash` muda (modo/área persistem na URL).
- Botão “copiar link” em cada seção/experiência/case → copia URL absoluta **com** modo, área e âncora + toast de confirmação.
- Ao abrir com `#id`, a página rola até o alvo respeitando `scroll-margin-top` da topbar fixa.
- `.no-js`: âncoras continuam funcionando (o `hidden` por estado é aplicado por JS; o CSS base mostra o modo/área padrão).

### 5.4 Por que query string e não rota `/recrutador/`

GitHub Pages é estático. Rotas bonitas exigiriam pastas com `index.html` duplicado (ou 404 hack), multiplicando manutenção e quebrando o “jogar no repositório”. Query string resolve tudo, é indexável e não exige servidor.

---

## 6. Jornadas

### J1 — Recrutador de TI (30 s)

`chega por link do LinkedIn` → hero (cargo + status MEI + 10+ anos) → `Ver modo recrutador` → ficha rápida (cargo-alvo, modelo, disponibilidade) → 2 bullets da TOTVS → `Baixar CV` → contato.
**Métrica de sucesso:** 1 clique até o CV, ≤ 3 rolagens até contato.

### J2 — Recrutador de Administrativo/Financeiro

`chega pela busca` → hero → aba **Administrativo** → cargos-alvo → case Santander (conciliação) → timeline SBK → contato.
**Métrica:** troca de área em 1 clique, visível no topo e na nav.

### J3 — Leitor / indicação

`chega por indicação` → hero → Sobre (narrativa) → timeline → cases completos → método → terminal (curiosidade) → contato.

### J4 — Cliente MEI / PME

`chega por indicação comercial` → hero (badge MEI) → Áreas → “o que eu resolvo” → Contato (e-mail/WhatsApp).

### J5 — Impressão / ATS

`curriculo.html?area=ti` → Ctrl+P → A4 em 1–2 páginas → PDF.

---

## 7. Hierarquia de conteúdo (o que é essencial)

| Nível | Conteúdo | Se some, o site falha? |
|-------|----------|------------------------|
| N1 — Essencial | Nome, cargo, área, contato, CV, experiência com empresas e períodos | Sim |
| N2 — Decisivo | Cases, competências, cargos-alvo, status MEI | Perde competitividade |
| N3 — Diferencial | Terminal, método, microinterações, timeline detalhada | Perde memorabilidade |

A construção respeita essa ordem: se o JS falhar, N1 e N2 continuam legíveis.

---

## 8. Regras de manutenção

1. Novo case → copiar bloco `<article class="case">`, ajustar `id`, `data-area`, ordem e tags.
2. Nova experiência → copiar `<details class="exp">` dentro de `#experiencia`, `id="exp-<slug>"`.
3. Nova competência → adicionar `<li>` no card da categoria correspondente.
4. Contato → editar apenas o bloco `#contato` + `curriculo.html`.
5. Nunca editar id de seção existente: quebra links compartilhados.
