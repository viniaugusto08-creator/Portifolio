# 06 — Implementação e deploy

> Stack, estrutura de arquivos, GitHub Pages e guia de edição para o titular.

---

## 1. Stack

| Camada | Escolha | Justificativa |
|--------|---------|---------------|
| Marcação | HTML5 semântico | SEO, ATS, leitor de tela, funciona sem JS |
| Estilo | CSS3 puro com custom properties | zero build, zero dependência, tema em 1 atributo |
| Comportamento | JavaScript ES2020, 1 arquivo, `defer` | sem framework, sem bundler |
| Fontes | pilha do sistema | zero requisição externa, zero FOUT |
| Ícones | SVG inline (sprite) | sem biblioteca, cor herdada |
| Build | **nenhum** | “arrastar para o repositório e funcionar” |

**Compatibilidade:** Chrome/Edge 111+, Firefox 113+, Safari 16.4+. Recursos usados: `:has()` (opcional), `clamp()`, `color-mix()` com fallback, `details/summary`, `IntersectionObserver`, `navigator.clipboard` com fallback.

---

## 2. Árvore de arquivos

```
Portifolio-Vinicius/
├── index.html                 # página principal (9 seções, 2 modos, 3 áreas)
├── curriculo.html             # currículo ATS + impressão A4
├── 404.html                   # erro
├── .nojekyll                  # desliga o Jekyll no Pages
├── robots.txt
├── sitemap.xml
├── README.md                  # como publicar e editar
├── assets/
│   ├── css/
│   │   ├── styles.css         # design system + layout + impressão
│   │   └── curriculo.css      # currículo (tela + A4)
│   ├── js/
│   │   └── app.js             # estado (modo/área/tema), terminal, filtros, permalinks
│   └── img/
│       ├── avatar.svg         # monograma (substituível por foto)
│       ├── favicon.svg
│       ├── favicon-32.png
│       ├── apple-touch-icon.png
│       └── og-cover.png       # 1200×630 para compartilhamento
├── tools/
│   └── make-images.ps1        # regera avatar/OG/favicons
├── docs/                      # esta documentação
└── research/                  # evidências do benchmark (não vai para o Pages)
```

> `docs/` e `research/` são inofensivos no Pages, mas podem ser excluídos do site publicado. Se quiser esconder, adicione ao `.gitignore` **ou** publique só a raiz. Ver §4.4.

---

## 3. Ordem de carregamento (performance)

```html
<head>
  <meta charset> <meta viewport> <title> <meta description>
  <link rel="icon">
  <link rel="preload" as="style" href="assets/css/styles.css">
  <link rel="stylesheet" href="assets/css/styles.css">
  <script>/* inline: aplica tema antes do paint, evita flash */</script>
  <script src="assets/js/app.js" defer></script>
</head>
```

- Sem `@import`, sem CSS bloqueante adicional.
- Tema aplicado por script inline de ~10 linhas antes do primeiro paint.
- `app.js` com `defer`: HTML renderiza antes de qualquer JS.
- Nenhuma imagem acima da dobra além do SVG do avatar (inline-friendly, ~2 KB).

**Medido:** HTML 67,9 KB · CSS 48,9 KB · JS 22,4 KB · SVG 1,6 KB ≈ **141 KB** · **30,2 KB gzip** (HTML+CSS+JS).

---

## 4. GitHub Pages

### 4.1 Publicar em 6 passos

```bash
# 1. na pasta do projeto
git init
git add .
git commit -m "feat: portfólio profissional — v1.0"

# 2. crie o repositório no GitHub (ex.: portifolio) e conecte
git remote add origin https://github.com/<usuario>/portifolio.git
git branch -M main
git push -u origin main
```

3. No GitHub: **Settings → Pages**.
4. *Source*: `Deploy from a branch` · *Branch*: `main` · *Folder*: `/ (root)`.
5. **Save** e aguarde ~1 min.
6. Acesse `https://<usuario>.github.io/portifolio/`.

> O arquivo `.nojekyll` (já incluído) impede o Jekyll de ignorar pastas que começam com `_` e acelera o deploy.

### 4.2 Se o repositório se chamar `<usuario>.github.io`

Funciona igual, mas a URL fica `https://<usuario>.github.io/` — o caminho raiz muda. **Nenhum ajuste é necessário**, porque todos os caminhos internos são relativos (`assets/...`, `curriculo.html`).

### 4.3 Domínio próprio (opcional)

1. Crie `CNAME` na raiz com o domínio: `viniciusrodrigues.com.br`.
2. No DNS do provedor: `A` para `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`; `CNAME www → <usuario>.github.io`.
3. Settings → Pages → *Custom domain* → marque **Enforce HTTPS**.

### 4.4 Publicar sem a pasta `research/`

Duas opções:

- **Manter** (recomendado para transparência da pesquisa) — são arquivos estáticos, não afetam o site.
- **Separar**: mover `docs/` e `research/` para um repositório privado ou adicionar um `.gitignore` antes do primeiro commit:

```gitignore
research/
docs/
*.mjs
```

> O site não referencia nada de `research/` nem de `docs/`.

### 4.5 Atualizar

```bash
git add . && git commit -m "chore: atualiza contato" && git push
# Pages rebuilda sozinho em ~40 s
```

---

## 5. Guia de edição (para o titular)

### 5.1 Contatos (obrigatório antes de divulgar)

Abra `index.html`, procure `<!-- CONTATO -->`. Cada link tem o padrão:

```html
<a class="contact__link" href="mailto:contato@viniciusrodrigues.dev" data-placeholder="email">
  <span>contato@viniciusrodrigues.dev</span>
</a>
```

Troque **href e texto** e **remova `data-placeholder`**. O mesmo vale para `curriculo.html`.

> Enquanto `data-placeholder` existir, abrir o site via `file://` ou `localhost` mostra uma faixa de checklist no topo. Em produção a faixa não aparece — por isso o `README` reforça a troca.

### 5.2 Foto

1. Salve a foto como `assets/img/avatar.jpg` (400×400, rosto centralizado).
2. Em `index.html`, no hero, troque:

```html
<img src="assets/img/avatar.svg" alt="..." width="176" height="176">
```

por:

```html
<img src="assets/img/avatar.jpg" alt="Vinicius Augusto Rodrigues" width="176" height="176">
```

### 5.3 Adicionar experiência

Copie um bloco `<details class="exp" id="exp-...">` inteiro em `#experiencia`, ajuste `id`, cargo, empresa, período, tags e os três blocos de bullets (`data-area`).

### 5.4 Adicionar case

Copie um `<article class="case" id="case-...">`, ajuste número, título, tags de área (`data-area="ti administrativo"`), os 5 blocos e as competências.

### 5.5 Ajustar o currículo

`curriculo.html` é independente; edite os mesmos dados lá. A variação por área usa `?area=`.

### 5.6 Trocar a URL canônica

Ao publicar, substitua em `index.html` e `curriculo.html`:

- `{{URL_DO_SITE}}` em `og:url`, `og:image`, `canonical` e JSON-LD;
- `sitemap.xml` (`<loc>`);
- `robots.txt` (linha `Sitemap:`).

---

## 6. Decisões técnicas registradas

| Decisão | Motivo |
|---------|--------|
| Estado em `<html data-modo data-area data-theme>` | CSS resolve visibilidade sem re-render; 1 atributo muda tudo |
| Conteúdo duplicado por área no HTML | SEO e no-JS; volume aceitável (~35 KB) |
| `details/summary` na timeline | expandir sem JS, acessível por teclado, `Ctrl+F` acha o texto |
| `history.replaceState` | troca de modo não enche o histórico do navegador |
| `localStorage` com fallback em `try/catch` | modo privado do Safari não quebra o site |
| Terminal em JS puro | ~4 KB; sem lib de terminal |
| Clipboard API + `execCommand` fallback | funciona em http local e navegadores antigos |
| `data-placeholder` + banner local | impede publicar contato falso sem aviso |

---

## 7. Manutenção de longo prazo

- **Revisão trimestral** de conteúdo (datas, cargos, disponibilidade).
- **Ao trocar de emprego**, atualizar TOTVS em `index.html` + `curriculo.html` + JSON-LD.
- **Ao ganhar certificação**, adicionar em Competências e no comando `skills` do terminal.
- **Nunca** renomear `id` de seção (quebra links compartilhados).
- Rodar o checklist de `docs/07-qa-roadmap.md` antes de cada release.
