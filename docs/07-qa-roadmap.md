# 07 — QA, resultados e roadmap

> O que foi testado, o que quebrou no caminho, o que ficou fora do escopo e o que vem depois.

---

## 1. Como foi testado

Ferramentas (executadas localmente, fora do site publicado):

| Ferramenta | Uso |
|-----------|-----|
| Chrome 131 headless + Puppeteer | renderização real, screenshots desktop/mobile, fluxos de interação |
| `html-validate` 9.7.1 | validade do HTML (conteúdo permitido, ARIA, landmarks) |
| `axe-core` 4.10.2 | auditoria WCAG 2.0/2.1 A e AA |
| `System.Drawing` (PowerShell) | geração de OG/favicons |
| Chrome `printToPDF` | conferência de paginação A4 do currículo |

Os scripts ficam em `tools/qa/` (com `package.json` próprio) e não fazem parte do site: `npm run qa`, `npm run a11y` e `npm run html`.

**Limitação:** não houve teste com leitor de tela real (NVDA/VoiceOver) nem em dispositivo físico. A verificação foi automatizada + inspeção visual.

---

## 2. Resultado por dimensão

| Dimensão | Critério | Resultado |
|----------|----------|-----------|
| HTML | 0 erros em `index.html`, `curriculo.html`, `404.html` | ✅ 0 erros |
| Acessibilidade | axe WCAG A/AA em 4 páginas/estados | ✅ 0 violações |
| Console | nenhum erro ou request falho | ✅ limpo |
| Âncoras | todo `href="#..."` resolve para um `id` existente | ✅ 0 quebradas |
| IDs | sem duplicidade | ✅ |
| Imagens | todas com `alt` | ✅ |
| Overflow horizontal | 1440 px e 390 px | ✅ nenhum (scrollWidth = viewport) |
| Modo/área | URL, atributos e visibilidade sincronizados | ✅ |
| Terminal | `help`, `whoami`, `exp` com saída correta | ✅ |
| Filtro de competências | 1 card visível ao filtrar “Dados” | ✅ |
| Tema | alterna, persiste em `localStorage` | ✅ |
| Currículo | impressão em A4 | ✅ 1 página, 3 variantes |
| Performance | HTML+CSS+JS comprimidos | ✅ 30,2 KB gzip |

### 2.1 Números medidos

| Arquivo | Bruto | Gzip |
|---------|-------|------|
| `index.html` | 67,9 KB | 13,9 KB |
| `assets/css/styles.css` | 48,9 KB | 9,7 KB |
| `assets/js/app.js` | 22,4 KB | 6,6 KB |
| `assets/img/avatar.svg` | 1,1 KB | — |
| `assets/img/og-cover.png` | 78,2 KB | (só no compartilhamento) |
| **Total da home** | **~141 KB** | **~30 KB** |

O `index.html` é maior do que o previsto no briefing porque contém as **três áreas** de conteúdo (o que garante SEO e funcionamento sem JS). A compressão resolve o custo de rede.

### 2.2 Currículo

| Área | Altura na largura útil A4 (718 px) | Páginas |
|------|-----------------------------------|---------|
| TI | 952 px | 1 |
| Administrativo | 969 px | 1 |
| Financeiro | 969 px | 1 |

---

## 3. Defeitos encontrados e corrigidos

Registro real de engenharia — cada item foi reproduzido, corrigido e revalidado.

| # | Sintoma | Causa | Correção |
|---|---------|-------|----------|
| D1 | URL nunca refletia modo/área (`?modo=` ausente) | `const history = []` do terminal **sombreava** `window.history`; `history.replaceState` não era função e o erro era engolido pelo `try/catch` | renomeado para `cmdHistory`; exceção de URL passou a ser silenciosa só no caso real |
| D2 | Scroll horizontal de 72 px no desktop | `.hero__spotlight` com `inset: -10% -5% auto` estourava a viewport | `inset: 0` |
| D3 | Cabeçalho do cartão de status com nome e cargo na mesma linha | `<span>` sem `display:block` | regra de bloco para `.identity__name/__role` |
| D4 | Currículo imprimia em 2 páginas | tipografia de impressão folgada | escala reduzida (9,5pt corpo, 8,3pt bullets) e margens de 9/10 mm → **1 página** |
| D5 | `<p>` dentro de `<summary>` (HTML inválido) | estrutura herdada do primeiro rascunho | trocado por `<span class="exp__company">` |
| D6 | Notas “a confirmar” apareciam para o visitante | `.factgrid dd small` tinha especificidade maior que `.todo` | `.todo { display:none !important }` + visibilidade só em `?preview=1` |
| D7 | “404” cinza em vez de teal | `.notfound p` vencia `.notfound__code` | seletor `.notfound .notfound__code` |
| D8 | Destaque da nav travado em “Contato” | `IntersectionObserver` não limpava estado entre seções | troca por mapeamento por `offsetTop` no scroll |
| D9 | Barra fixa do recrutador cobria os CTAs do hero | sempre visível no mobile | aparece após 560 px de rolagem |
| D10 | Contraste 3,83:1 no título do terminal | cinza muito escuro sobre `#080d12` | `#9aacba` (≈6:1) |
| D11 | Abas de área quebravam em duas linhas desiguais | largura insuficiente | grid de 3 colunas abaixo de 560 px |
| D12 | `aria-label` em elementos não interativos e 4 `aside` sem nome único | marcação apressada | labels removidos, `role="group"` e nomes únicos; `<button type="submit">` oculto no formulário do terminal |
| D13 | Separadores `/` pendurados no fim das linhas da faixa de palavras-chave | pseudo-elemento após cada termo | separadores removidos, espaçamento assume a função |
| D14 | Coluna esquerda do terminal com vazio grande | `align-items: center` | `start` + bloco de atalhos |

> Defeitos do **harness de teste** (não do produto) também apareceram: screenshot capturado durante o scroll suave, contador no meio da animação e clique em elemento coberto pelo topbar. Foram corrigidos no script para não gerar falso negativo.

---

## 4. O que ficou de fora (consciente)

| Item | Por quê | Impacto |
|------|---------|---------|
| Contatos reais | não constavam no material | **bloqueante de publicação** (checklist) |
| Métricas de resultado | não existem na fonte | cases qualitativos, com marcador para preenchimento |
| Foto profissional | não fornecida | monograma SVG no lugar |
| PDF binário do CV | impressão pelo navegador é superior e sempre atual | usuário gera em 2 cliques |
| Formulário de contato | exige back-end ou serviço terceiro | `mailto` + copiar e-mail |
| Analytics | decisão de privacidade | nenhum rastreamento por padrão |
| Versão em inglês | sem conteúdo traduzido ainda | roadmap v1.2 |
| Blog | sem produção pública | roadmap v2 |
| Depoimentos | inexistentes; inventar seria inaceitável | roadmap quando houver reais |
| Domínio próprio | depende do titular | instruções prontas |
| Teste em leitor de tela real | ambiente sem NVDA/VoiceOver | recomendado antes do lançamento |

---

## 5. Roadmap

### v1.1 — Publicação (dias, não semanas)

- [ ] Preencher contatos reais e remover `data-placeholder`
- [ ] Confirmar datas da TOTVS e sobreposição Biscolla × Company Work
- [ ] Confirmar instituição da pós-graduação
- [ ] Adicionar métricas reais aos 4 cases
- [ ] Substituir monograma por foto (opcional)
- [ ] Atualizar `canonical`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`
- [ ] Publicar no Pages e validar com PageSpeed Insights
- [ ] Testar prévia social (LinkedIn Post Inspector, WhatsApp)
- [ ] Submeter `sitemap.xml` ao Google Search Console

### v1.2 — Profundidade (2–4 semanas)

- [ ] Versão em inglês (`en/index.html`) com seletor de idioma e `hreflang`
- [ ] Página dedicada por case (`/cases/rollout.html`) com âncora longa e imagem de capa
- [ ] Certificações (quando houver) na matriz e no terminal
- [ ] Depoimentos reais (2–3) com nome, cargo e empresa
- [ ] Botão “copiar currículo em Markdown” para candidaturas em ATS
- [ ] `manifest.webmanifest` + ícones maskable (instalável no celular)

### v2.0 — Produto (se fizer sentido)

- [ ] Blog técnico estático (Markdown → HTML no build local)
- [ ] Analytics privacy-first (GoatCounter/Plausible) com consentimento
- [ ] Busca interna (Command Palette `Ctrl+K`) sobre seções e cases
- [ ] Tema “alto contraste” além de claro/escuro
- [ ] Testes automatizados de regressão visual (Playwright snapshots)
- [ ] i18n com conteúdo em JSON e fallback sem JS

---

## 6. Checklist de publicação (pré-flight)

```text
[ ] Nenhum [data-placeholder] restante          (busca no index.html)
[ ] Nenhuma anotação .todo visível em ?preview=1
[ ] Datas conferidas em index.html e curriculo.html
[ ] canonical/og:url apontam para a URL final
[ ] sitemap.xml e robots.txt com a URL final
[ ] CV imprime em 1 página (Ctrl+P)
[ ] Testado em Chrome, Firefox e Safari (ou Edge)
[ ] Testado em 390 px e 1440 px
[ ] Navegação só com teclado (Tab/Shift+Tab/Enter/Esc)
[ ] ?modo=recrutador&area=financeiro#case-bpo abre o estado correto
[ ] Console sem erros
[ ] Preview do link no LinkedIn/WhatsApp com título e imagem
```

---

## 7. Manutenção

| Frequência | Ação |
|------------|------|
| Ao mudar de emprego | atualizar timeline, CV, JSON-LD e `lastmod` do sitemap |
| Trimestral | revisar disponibilidade, links e datas |
| Anual | revisar texto, remover o que envelheceu, atualizar cases |
| A cada release | rodar o checklist §6 e o validador HTML |

**Regra de ouro:** não renomear `id` de seção nem parâmetro de URL (`modo`, `area`). Links compartilhados em candidaturas e mensagens quebram silenciosamente.
