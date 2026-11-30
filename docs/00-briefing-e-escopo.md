# 00 — Briefing, escopo e decisões de projeto

> Portfólio profissional de **Vinicius Augusto Rodrigues**
> Documento de abertura · versão 1.0 · 30/11/2026

---

## 1. Pedido original (traduzido em requisitos)

O arquivo `Prompt-initial.md` pede, em resumo:

| # | Pedido | Como foi atendido |
|---|--------|-------------------|
| R1 | Ler `Sobremim.txt` e extrair tudo o que for necessário | `docs/01-perfil-extraido.md` — 100% dos dados mapeados, normalizados e com pendências explícitas |
| R2 | Fazer um plano de portfólio para o ramo de experiência do perfil | `docs/03-arquitetura-de-informacao.md` + `docs/07-qa-roadmap.md` |
| R3 | Navegar na internet e identificar o melhor modelo de portfólio | `docs/02-benchmark-rea.md` — 25 referências do artigo da Hostinger + 6 sites capturados e inventariados |
| R4 | Usar o **REA** para mapear os portfólios e extrair as melhores estruturas | `docs/02-benchmark-rea.md` §3–§6 (método, evidências, matriz de decisão) e `research/` com capturas e scripts reprodutíveis |
| R5 | Fazer documentação **bem completa** antes de desenvolver | 8 documentos em `docs/` (este incluso), escritos antes do código |
| R6 | Site pronto para **GitHub Pages**, “só jogar no repositório” | Site estático puro, sem build, na raiz: `index.html`, `curriculo.html`, `assets/` |
| R7 | **Modo leitor normal** e **modo recrutador** | `?modo=leitor` / `?modo=recrutador`, com CSS e conteúdo próprios para cada um |
| R8 | **Links direcionáveis** | Contrato de URL em `03-arquitetura` §5: modo, área, seção e âncora por experiência/case; botão de copiar link em cada bloco |
| R9 | Área principal **TI**, mas também **Administrativo, Financeiro e correlatos** | Três frentes (`ti`, `administrativo`, `financeiro`) que trocam conteúdo, cases, competências e cargos-alvo |
| R10 | “Faça o melhor possível logo de cara” | Design system próprio, acessibilidade AA, SEO técnico, terminal interativo, CV para impressão, zero dependências externas |

---

## 2. Diagnóstico do perfil → posicionamento

O material descreve um profissional **híbrido**, e é exatamente isso que o site precisa vender sem parecer indeciso. A leitura estratégica:

- **Não é** “um analista de TI que também fez administração”.
- **É** a pessoa que traduz **operação técnica** em **métrica de negócio** — formada em Administração, com pós em Gestão de Projetos, e mão na massa em infraestrutura corporativa crítica (TIVIT/AFIP) e rollout (TOTVS).
- O diferencial defensável é a **interseção**, não a soma. O site inteiro é construído sobre essa tese.

**Posicionamento (uma frase):**

> “Administrador com base técnica: transformo operação de TI e rotina administrativa em processo previsível, documentado e mensurável.”

**Arquétipo de marca:** analítico, pragmático, orientado a marcos e SLAs. O visual segue o mesmo princípio: engenharia + editorial, sem firula decorativa.

---

## 3. Público e jornadas

| Público | O que quer em 30 s | Onde o site entrega |
|---------|--------------------|---------------------|
| Recrutador de TI (RH/tech recruiter) | Cargo-alvo, senioridade, stack, tempo de casa, disponibilidade, CV | Modo Recrutador + Ficha rápida + `curriculo.html` |
| Recrutador de Administrativo/Financeiro | Provas de que a experiência é aplicável fora de TI | Aba da área + cases de BPO, conciliação e facilities |
| Gestor contrante | Evidência de método, não lista de tecnologias | Cases com Contexto → Desafio → Execução → Resultado |
| Cliente MEI (PME) | O que ele resolve, como contratar, contato | Hero + Áreas + Contato |
| Visitante “leitor” (indicação, networking) | História, trajetória, coerência | Modo Leitor + timeline narrativa |

Jornadas detalhadas em `docs/03-arquitetura-de-informacao.md` §6.

---

## 4. Decisões estruturantes (e por quê)

| Decisão | Alternativa descartada | Motivo |
|---------|------------------------|--------|
| **HTML/CSS/JS puro**, sem build | Next.js/Astro + deploy Actions | GitHub Pages “jogar no repositório” sem Node, sem CI, sem quebra de build. Zero dependência = zero apodrecimento. |
| **Conteúdo no HTML**, não em JSON renderizado por JS | SPA com `data.js` | SEO, ATS, leitores de tela e “funciona sem JS”. O JS só melhora. |
| **Modo e área via query string** | Rotas em arquivos separados | Links curtos, compartilháveis, sem duplicar páginas; `#secao` continua nativo. |
| **Tema escuro padrão + claro opcional** | Só claro | Público tech; contraste AA garantido nos dois. |
| **Sem foto profissional (não fornecida)** | Foto de banco de imagens | Banco de imagem em portfólio pessoal destrói credibilidade. Monograma geométrico até o titular enviar a foto. |
| **CV em página imprimível** | PDF binário | PDF gerado pelo próprio navegador fica sempre atualizado e é ATS-friendly; PDF pode ser anexado depois. |
| **Zero métricas inventadas** | Números chamativos (“+40% SLA”) | Não há números no material. Inventar em portfólio é risco reputacional. Onde métrica ajuda, há marcador explícito para o titular preencher. |

---

## 5. Escopo entregue (v1.0)

**Em escopo**

- `index.html` — one-page com 9 seções, dois modos, três áreas, terminal interativo.
- `curriculo.html` — currículo ATS com CSS de impressão A4 e variação por área.
- Design system em CSS puro (tokens, componentes, temas claro/escuro, movimento reduzido).
- SEO técnico: title/description/OG/Twitter, JSON-LD `Person`, `robots.txt`, `sitemap.xml`.
- Acessibilidade: skip link, foco visível, ARIA, contraste AA, navegação por teclado no terminal.
- Suporte GitHub Pages: `.nojekyll`, `404.html`, caminhos relativos.
- Documentação completa em `docs/` e evidências de benchmark em `research/`.

**Fora de escopo (consciente)**

- Back-end, formulário com envio de e-mail, analytics, CMS, blog, versão em inglês, PDF assinado, domínio próprio (instruções prontas, execução depende do titular).

---

## 6. Riscos e mitigação

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Dados de contato ausentes no material | Site sai com placeholder | Bloco único de contato + checklist `?preview=1` + `README` com passo a passo |
| Datas inconsistentes no `Sobremim.txt` | Recrutador desconfia | Documentado em `01-perfil` §6; site exibe apenas o que é defensável e sinaliza o que precisa de confirmação |
| Sobreposição Biscolla × Company Work | Pergunta incômoda em entrevista | Recomendação de ajuste no texto-base (não “corrigi” o dado por conta própria) |
| Ausência de métricas | Cases fracos | Estrutura de case já pronta para receber números; marcadores `<!-- MÉTRICA -->` |
| Excesso de informação em uma página | Recrutador não acha o que quer | Modo Recrutador condensado + âncoras + índice |
| Fonte de imagem/foto ausente | Visual genérico | Monograma desenhado em SVG, coerente com a identidade, substituível em 1 arquivo |

---

## 7. Critérios de aceite

1. Abrir `index.html` por duplo clique (file://) **e** via GitHub Pages funciona.
2. `?modo=recrutador&area=financeiro#experiencia` abre exatamente no estado pedido.
3. Trocar modo/área atualiza a URL e o conteúdo sem recarregar a página.
4. Cada seção, experiência e case tem link copiável e âncora estável.
5. Navegação completa por teclado; foco sempre visível; contraste mínimo 4.5:1 em texto.
6. `curriculo.html` imprime em 1–2 páginas A4, sem menu, sem fundo escuro.
7. Sem requisições externas obrigatórias (funciona offline após o primeiro load).
8. Peso total da home < 300 KB (sem imagens de terceiros).
9. Zero erros no console; HTML válido; links internos sem 404.
10. Documentação permite que o titular edite contato, cases e CV sem ler código.

---

## 8. Como navegar a documentação

```
docs/00-briefing-e-escopo.md      ← você está aqui
docs/01-perfil-extraido.md        ← dados do Sobremim.txt, normalizados + pendências
docs/02-benchmark-rea.md          ← pesquisa, REA, evidências, matriz de decisão
docs/03-arquitetura-de-informacao.md ← sitemap, modos, áreas, contrato de URL
docs/04-design-system.md          ← tokens, componentes, movimento, acessibilidade
docs/05-conteudo-e-copy.md        ← copy final, tom de voz, SEO
docs/06-implementacao-deploy.md   ← arquivos, GitHub Pages, como editar
docs/07-qa-roadmap.md             ← checklist de QA e próximos passos
```
