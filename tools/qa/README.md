# QA do portfólio

Harness local para validar o site publicado/estático. **Não faz parte do site** — nada aqui é carregado pelo `index.html`.

## Instalar

```bash
cd tools/qa
npm install
```

Requer Chrome ou Edge instalado. O caminho está fixo em `qa.mjs` (`C:/Program Files/Google/Chrome/Application/chrome.exe`); ajuste se necessário.

## Rodar

```bash
npm run qa      # sobe um servidor local, captura screenshots e testa os fluxos
npm run a11y    # axe-core: WCAG 2.0/2.1 A e AA
npm run html    # html-validate nos três arquivos HTML
```

- Screenshots em `tools/qa/shots/` (desktop, mobile, modos, áreas, currículo).
- Relatório bruto em `tools/qa/report.json`.
- `qa.mjs` verifica: erros de console, âncoras quebradas, IDs duplicados, `alt` ausente, overflow horizontal, sincronização de URL (modo/área), contadores, terminal, filtro de competências, tema e paginação do currículo.

## O que ele cobre

| Arquivo | Verificação |
|---------|-------------|
| `qa.mjs` | renderização e interação em Chrome headless |
| `a11y.mjs` | 0 violações WCAG A/AA nas 4 páginas/estados |
| `package.json` | scripts `qa`, `a11y`, `html` |

> Os scripts usam `puppeteer-core` (sem baixar navegador) e `axe-core` injetado na página.
