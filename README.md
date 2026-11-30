# Portfólio — Vinicius Augusto Rodrigues

Site profissional estático, pronto para **GitHub Pages**, com **modo leitor** e **modo recrutador**, três frentes de atuação (TI, Administrativo, Financeiro) e links direcionáveis.

Sem framework, sem build, sem dependência externa: HTML, CSS e JavaScript puro.

![Página inicial do portfólio](docs/img/home-desktop.png)

*Modo recrutador: [`docs/img/modo-recrutador.png`](docs/img/modo-recrutador.png) · Mobile: [`docs/img/home-mobile.png`](docs/img/home-mobile.png) · Currículo: [`docs/img/curriculo.png`](docs/img/curriculo.png)*

---

## Começar em 30 segundos

```bash
# abrir localmente
start index.html        # Windows
# ou
python -m http.server 8000   # qualquer servidor estático
```

O site funciona por duplo clique (`file://`), mas para testar links com `?modo=` abra por um servidor local.

### Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "feat: portfólio v1.0"
git remote add origin https://github.com/<usuario>/<repo>.git
git branch -M main
git push -u origin main
```

1. **Settings → Pages**
2. Source: `Deploy from a branch` · Branch: `main` · Folder: `/ (root)`
3. **Save** e aguarde ~1 minuto.
4. Acesse `https://<usuario>.github.io/<repo>/`.

O arquivo `.nojekyll` já está incluído. Todos os caminhos são relativos, então funciona tanto em `<usuario>.github.io` quanto em `<usuario>.github.io/<repo>/`.

---

## Antes de divulgar — checklist obrigatório

| # | O que fazer | Onde |
|---|-------------|------|
| 1 | Trocar e-mail, WhatsApp, LinkedIn e GitHub | `index.html` → procure `<!-- CONTATO -->`; `curriculo.html` |
| 2 | Remover os atributos `data-placeholder` dos contatos já preenchidos | mesmo bloco |
| 3 | Confirmar datas (início na TOTVS) e a sobreposição Biscolla × Company Work | `index.html` `#experiencia` |
| 4 | Confirmar instituição da pós-graduação | `index.html` `#sobre` |
| 5 | Inserir métricas reais nos cases (nº de máquinas, SLA, volume) | `#cases` — procure `MÉTRICA` |
| 6 | (Opcional) adicionar foto profissional | veja “Trocar a foto” abaixo |
| 7 | Atualizar a URL final | `index.html` (`canonical`, `og:url`, `og:image`), `sitemap.xml`, `robots.txt` |

**Dica:** abra `index.html?preview=1` para ver, destacado em âmbar, tudo o que ainda precisa de atenção. Em produção, essas marcas não aparecem.

---

## O que o site tem

- **Modo leitor** (`?modo=leitor`) — narrativa, cases completos, contexto.
- **Modo recrutador** (`?modo=recrutador`) — ficha rápida, bullets condensados, CV a um clique, barra fixa de ações no mobile.
- **Três áreas** (`?area=ti`, `?area=administrativo`, `?area=financeiro`) — muda headline, competências, cases, cargos-alvo e a ênfase da experiência.
- **Links direcionáveis** — `?modo=recrutador&area=financeiro#case-bpo` abre exatamente naquele estado. Botão de copiar link em cada seção, experiência e case.
- **Timeline** com `<details>` (abre sem JavaScript).
- **Filtro de competências** por categoria.
- **Terminal interativo** com `help`, `whoami`, `exp`, `skills`, `cases`, `contact`, `cv`, `modo`, `area`, `theme`.
- **Tema claro/escuro** persistido no navegador.
- **Currículo ATS** em `curriculo.html`, com impressão A4 em 1 página e variação por área.
- **Acessibilidade** — 0 violações WCAG A/AA (axe-core), navegação completa por teclado, `prefers-reduced-motion`.
- **SEO técnico** — JSON-LD `Person`, Open Graph, `sitemap.xml`, `robots.txt`.

---

## Estrutura

```
index.html              página principal
curriculo.html          currículo para impressão/PDF
404.html                página de erro
.nojekyll               desliga o Jekyll no Pages
robots.txt / sitemap.xml
assets/
  css/styles.css        design system + layout
  css/curriculo.css     currículo (tela e impressão)
  js/app.js             estado, terminal, filtros, permalinks
  img/                  avatar, favicons, capa OG
docs/                   documentação completa do projeto
research/               evidências do benchmark (opcional publicar)
tools/make-images.ps1   regera avatar/OG/favicons
tools/qa/               harness de QA (screenshots, axe, html-validate)
```

---

## Trocar a foto

1. Salve a foto em `assets/img/avatar.jpg` (400×400, rosto centralizado, fundo neutro).
2. Em `index.html`, no hero:

```html
<img src="assets/img/avatar.svg" alt="Monograma de Vinicius Augusto Rodrigues" width="74" height="74">
```

troque para:

```html
<img src="assets/img/avatar.jpg" alt="Vinicius Augusto Rodrigues" width="74" height="74">
```

---

## Editar conteúdo

- **Nova experiência:** copie um `<details class="exp">` inteiro em `#experiencia` e ajuste `id`, cargo, empresa, período, tags e os blocos por área (`<div class="area-block" data-area="ti">`).
- **Novo case:** copie um `<article class="case">`, ajuste `id`, número, título, `data-area` e os cinco blocos.
- **Nova competência:** adicione um `<li>` ou `<span class="tag">` no card da categoria.
- **Nunca renomeie** os `id` das seções: eles são links compartilháveis.

Guia detalhado: [`docs/06-implementacao-deploy.md`](docs/06-implementacao-deploy.md).

---

## Qualidade verificada

| Item | Resultado |
|------|-----------|
| HTML válido (`html-validate`) | 0 erros em `index.html`, `curriculo.html`, `404.html` |
| WCAG A/AA (`axe-core`) | 0 violações em leitor, recrutador, currículo e 404 |
| Console do navegador | sem erros |
| Âncoras internas | 0 quebradas |
| Overflow horizontal | nenhum em 1440 px e 390 px |
| Currículo impresso | 1 página A4 |
| Dependências de produção | nenhuma |

Documentação completa em [`docs/`](docs/00-briefing-e-escopo.md) — inclui briefing, perfil extraído, benchmark com REA, arquitetura de informação, design system, copy, deploy e roadmap.

---

## Notas

- O material de origem (`Sobremim.txt`) tinha lacunas e inconsistências (contatos, instituição da pós, datas sobrepostas). Elas estão documentadas em [`docs/01-perfil-extraido.md`](docs/01-perfil-extraido.md) §6 — nada foi inventado no site.
- As pastas `docs/` e `research/` não são necessárias para o site funcionar. Se preferir não publicá-las, adicione ao `.gitignore` ou remova antes do push.
- Para voltar a usar o REA na próxima iteração: `npx -y rea-agents@6.8.0 setup --client dsh` (requer Node ≥ 24.22.1 e reinício do cliente).
