# 04 — Design system

> Identidade visual, tokens, componentes e regras de acessibilidade.
> Implementação: `assets/css/styles.css` (CSS puro, sem framework, sem build).

---

## 1. Conceito

**“Engenharia com acabamento editorial.”**

O site representa alguém que opera infraestrutura crítica *e* entende de negócio. O visual traduz isso:

- **Precisão** → grades, réguas de 1px, números monoespaçados, labels em caixa alta.
- **Clareza** → muito espaço em branco, hierarquia tipográfica forte, nada decorativo sem função.
- **Dupla competência** → dois acentos cromáticos: **verde-água (tecnologia)** e **âmbar (gestão)**. O acento ativo muda conforme a área selecionada.
- **Nada de template** → sem cards flutuantes genéricos, sem gradiente roxo de IA, sem foto de banco de imagens.

### 1.1 Eixos visuais

| Eixo | Expressão | Onde aparece |
|------|-----------|--------------|
| Técnico | mono, teal, réguas, terminal | kickers, tags, stack, console |
| Editorial | display grande, entrelinha generosa, serifada ausente | hero, sobre, cases |
| Operacional | tabelas, timelines, checklists | ficha rápida, experiência |
| Humano | âmbar, primeira pessoa, contato direto | método, contato, CTA |

---

## 2. Tokens

### 2.1 Cor — tema escuro (padrão)

| Token | Valor | Uso | Contraste sobre `--bg` |
|-------|-------|-----|------------------------|
| `--bg` | `#070B0F` | fundo da página | — |
| `--bg-soft` | `#0A1118` | faixas alternadas | — |
| `--surface` | `#0E1720` | cards | — |
| `--surface-2` | `#121D27` | card elevado, inputs | — |
| `--line` | `#1C2A36` | divisórias | — |
| `--line-strong` | `#2A3B49` | bordas de foco/hover | — |
| `--text` | `#E8EFF5` | texto principal | 17.4:1 |
| `--text-soft` | `#B9C7D3` | texto secundário | 11.0:1 |
| `--muted` | `#8CA0B0` | legendas, metadados | 7.3:1 |
| `--tech` | `#3EE0C4` | acento tecnologia | 12.2:1 |
| `--biz` | `#F6B75B` | acento gestão | 10.6:1 |
| `--focus` | `#7CD8FF` | anel de foco | 11.5:1 |
| `--ok` | `#4ADE80` | status positivo | 10.9:1 |
| `--danger` | `#FF8A8A` | alerta | 8.0:1 |

### 2.2 Cor — tema claro

| Token | Valor | Contraste sobre `--bg` |
|-------|-------|------------------------|
| `--bg` | `#F5F8FA` | — |
| `--surface` | `#FFFFFF` | — |
| `--line` | `#DBE5EC` | — |
| `--text` | `#0B1620` | 16.3:1 |
| `--text-soft` | `#2B3E4D` | 11.2:1 |
| `--muted` | `#556B7C` | 5.3:1 |
| `--tech` | `#0B7F70` | 4.9:1 |
| `--biz` | `#9A5A00` | 5.4:1 |

> Todo par texto/fundo foi calculado para **≥ 4.5:1** (WCAG AA). Acentos em texto pequeno usam as versões escuras no tema claro.

### 2.3 Tipografia

| Token | Valor | Aplicação |
|-------|-------|-----------|
| `--font-sans` | `"Inter", "Segoe UI Variable Display", "Segoe UI", system-ui, -apple-system, sans-serif` | texto e títulos |
| `--font-mono` | `ui-monospace, "Cascadia Code", "SFMono-Regular", "JetBrains Mono", Consolas, monospace` | labels, tags, números, terminal |
| `--fs-display` | `clamp(2.4rem, 6.2vw, 4.6rem)` | h1 |
| `--fs-h2` | `clamp(1.7rem, 3.4vw, 2.5rem)` | títulos de seção |
| `--fs-h3` | `clamp(1.12rem, 1.7vw, 1.35rem)` | títulos de card |
| `--fs-body` | `clamp(0.98rem, 1.05vw, 1.06rem)` | parágrafos |
| `--fs-sm` | `0.9rem` | apoio |
| `--fs-xs` | `0.78rem` | metadados |
| `--fs-label` | `0.72rem` | labels mono, `letter-spacing: .16em` |

- **Sem fontes externas.** Usa a pilha do sistema: carregamento instantâneo, zero requisição, zero FOUT. A identidade é sustentada por peso, escala e espaçamento — não por uma fonte importada.
- Títulos com `letter-spacing: -0.028em` e `text-wrap: balance`.
- Corpo com `max-width: 68ch`, `line-height: 1.65`.

### 2.4 Espaço, raio, sombra

| Token | Valor |
|-------|-------|
| `--s-1 … --s-12` | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 88, 120 px |
| `--r-sm / md / lg / full` | 8 / 14 / 22 / 999 px |
| `--shadow-1` | `0 1px 0 rgba(255,255,255,.03) inset, 0 8px 24px rgba(0,0,0,.18)` |
| `--shadow-2` | `0 24px 64px rgba(0,0,0,.32)` |
| `--w-page` | `min(1200px, 92vw)` |
| `--topbar-h` | `68px` |
| `--section-y` | `clamp(72px, 9vw, 120px)` |

### 2.5 Movimento

| Token | Valor |
|-------|-------|
| `--dur-fast` | `160ms` |
| `--dur` | `320ms` |
| `--dur-slow` | `560ms` |
| `--ease` | `cubic-bezier(.22,.68,.24,1)` |

Regras: movimento só comunica estado (hover, entrada, expansão). Nada pisca, nada roda em loop, nada bloqueia leitura. `prefers-reduced-motion: reduce` zera tudo.

---

## 3. Layout

- **Grade**: 12 colunas em ≥ 1024px; 1 coluna abaixo de 720px; 2 colunas entre 720 e 1024.
- **Ritmo vertical**: seções com `--section-y`; divisórias de 1px entre seções para reforçar o caráter técnico.
- **Topbar**: fixa, `backdrop-filter: blur(14px)`, altura 68px; `scroll-margin-top: calc(var(--topbar-h) + 16px)` em todos os alvos de âncora.
- **Hero**: 2 colunas assimétricas (7/5 no desktop), com painel de identidade à esquerda e “cartão de status” à direita.
- **Breakpoints**: `560px`, `720px`, `1024px`, `1280px`.

---

## 4. Componentes

| Componente | Classe | Função | Estados |
|------------|--------|--------|---------|
| Shell | `.shell` | largura e gutter | — |
| Topbar | `.topbar` | navegação fixa | `is-scrolled` |
| Marca | `.brand` | monograma + nome | hover |
| Nav | `.nav` | âncoras primárias | `aria-current="true"` |
| Seletor de modo | `.mode-switch` | Leitor ↔ Recrutador | `aria-pressed` |
| Seletor de área | `.area-tabs` | TI / ADM / FIN | `aria-pressed` |
| Toggle de tema | `.theme-toggle` | claro/escuro | `aria-pressed` |
| Botão | `.btn` `.btn--primary` `.btn--ghost` | CTA | hover, active, focus, disabled |
| Badge | `.badge` | status (MEI ativo) | `--ok`, `--biz` |
| Kicker | `.kicker` | label mono de seção | — |
| Card | `.card` | superfície genérica | hover (eleva 2px) |
| Métrica | `.metric` | número + rótulo | contador animado |
| Ficha | `.factgrid` | grade de pares rótulo/valor | — |
| Timeline | `.timeline` / `.exp` | 5 experiências | `details[open]` |
| Case | `.case` | estudo de caso numerado | hover, foco |
| Matriz | `.skills` / `.skill-card` | competências por categoria | filtro ativo |
| Chip | `.chip` | filtro | `aria-pressed` |
| Terminal | `.terminal` | console | foco, histórico |
| Prose | `.prose` | texto narrativo | — |
| Permalink | `.permalink` | copiar link | copiado |
| Toast | `.toast` | feedback | `aria-live="polite"` |
| Sticky CTA | `.sticky-cta` | barra fixa no modo recrutador (mobile) | oculta no topo |
| Banner | `.preview-banner` | checklist com `?preview=1` | só em preview |

### 4.1 Regras visuais dos componentes

- **Cards**: fundo `--surface`, borda `1px --line`, raio `--r-md`, sem sombra em repouso; no hover, borda `--line-strong` + `translateY(-2px)` + sombra suave.
- **Botão primário**: fundo `--text`, texto `--bg` (inversão), raio `--r-full`, altura mínima 44px.
- **Botão de acento**: fundo `--tech-soft`, texto `--tech`, borda 1px `--tech`.
- **Timeline**: trilho vertical de 1px `--line`; marcador circular 10px com anel `--tech`; cartão à direita; em mobile, trilho à esquerda de 2px.
- **Case**: número grande em mono (`01`), título display, grade de 5 blocos com rótulos mono; borda superior de 2px na cor da área.
- **Terminal**: fundo `#05080B`, borda `--line`, três “bolinhas” de janela, prompt `vini@portfolio:~$`, saída em mono 0.85rem, cursor piscando (desligado em reduced-motion).
- **Chips**: pílula, `aria-pressed`, ativo com fundo `--tech-soft` e texto `--tech`.

---

## 5. Acessibilidade (não negociável)

| Requisito | Implementação |
|-----------|---------------|
| Contraste AA | tokens validados (§2) |
| Foco visível | `:focus-visible` com anel 2px `--focus` + offset 3px em **todos** os interativos |
| Alvos de toque | mínimo 44×44px |
| Skip link | primeiro elemento focável, visível ao focar |
| Landmarks | `header`, `nav[aria-label]`, `main#conteudo`, `footer` |
| Hierarquia | um `<h1>` por página; `h2` por seção; `h3` por card |
| Conteúdo sem JS | tudo no HTML; `hidden` por estado aplicado por JS |
| Movimento | `prefers-reduced-motion` desliga reveal/spotlight/cursor |
| Terminal | `label` visível, `aria-live="polite"`, navegação por histórico ↑ ↓, `Esc` limpa |
| Alto contraste forçado | `@media (forced-colors: active)` garante bordas |
| Zoom 200% | layout em `rem`/`clamp`, sem scroll horizontal |
| Idioma | `<html lang="pt-BR">`; termos técnicos mantidos em inglês |

---

## 6. Impressão

```css
@page { size: A4; margin: 14mm 12mm; }
```

- Oculta topbar, nav, terminal, botões, toast, sticky CTA, fundos escuros.
- Texto preto sobre branco, 11pt, entrelinha 1.35.
- Cards sem sombra, bordas 0.5pt cinza.
- `break-inside: avoid` em experiências e blocos de formação.
- `curriculo.html`: links externos com URL visível (`a[href^="http"]::after`), o resto sem.

---

## 7. Microinterações (orçamento e intenção)

| Efeito | Onde | Custo | Intenção |
|--------|------|-------|----------|
| Spotlight que segue o cursor | hero | CSS var + rAF | presença, não distração |
| Reveal em cascata | seções | IntersectionObserver | ritmo de leitura |
| Contadores | ficha rápida | rAF ~900ms | destacar números |
| Cursor do terminal | console | CSS steps | familiaridade técnica |
| Underline animada | nav | transform | feedback de alvo |
| Toast de cópia | permalinks | Web Animations | confirmação |

Total de JS para tudo isso: **um arquivo, sem dependências, ~18 KB**.

---

## 8. O que este design recusa

- Gradiente roxo/azul de “site gerado por IA”.
- Foto de banco de imagens no lugar do titular.
- Ícones coloridos de tecnologia em grade (o clássico “skill icons”).
- Barra de progresso em % para skills.
- Carrossel.
- Texto em cinza claro sobre fundo escuro (contraste 2:1).
- Animação de entrada que atrasa a leitura.
- Menu hambúrguer com animação de 3 linhas — o menu mobile é um painel simples e acessível.
