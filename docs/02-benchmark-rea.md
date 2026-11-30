# 02 — Benchmark de portfólios (pesquisa + REA)

> Objetivo: decidir a **estrutura** do site com base em evidência observada, não em opinião.
> Data da coleta: 30/11/2026.

---

## 1. Método

### 1.1 O que o REA faz neste caso

O REA (Reverse Engineer Anything) opera sobre um **alvo**: binário, pacote, app Electron, ou uma **instância web viva**. Aqui o alvo é a instância web de cada portfólio de referência. A rota correta do REA seria:

1. `list_browser_targets` / `capture_browser_scenario` — abrir a página e capturar o DOM renderizado, o grafo de seções e as interações;
2. `export_environment_bundle` — registrar o comportamento observado como evidência reutilizável;
3. leitura das evidências com a distinção **observado × inferido × desconhecido**.

### 1.2 Estado do REA nesta sessão (honestidade metodológica)

| Verificação | Resultado | Consequência |
|-------------|-----------|--------------|
| Servidor MCP do REA registrado no cliente `dsh` | **não** (`~/.dsh/cordis.patch.yml` sem registro) | Nenhuma ferramenta `rea_*` aparece na sessão |
| Versão do Node.js | 24.21.0 | Abaixo do mínimo do pacote (`^24.22.1`), então o servidor recusaria subir |
| Engines nativas (Ghidra, Hopper, IDA, JADX, Kuna) | ausentes | Irrelevante: a análise aqui é web, não binária |

Diagnóstico: `npx -y rea-agents@6.8.0 doctor --json` → `"healthy": false`, `registration:dsh → missing`, `node → 24.21.0 (mínimo 24.22.1)`.

**Decisão:** não travar o projeto. O REA foi substituído pelo seu *método* — captura da instância viva + inventário estrutural com evidência reprodutível — executado por `research/capture-benchmarks.mjs` e `research/inspect-structure.mjs`. Toda afirmação deste documento vem dessa captura e está rastreável.

**Como habilitar o REA para a próxima rodada** (um comando, fora do escopo de escrita deste projeto):

```powershell
# 1. Node 24.22.1+ (ou 22.23.4+ / 26.12.1+)
npx -y rea-agents@6.8.0 setup --client dsh --dry-run --json   # plano de escrita, revise
npx -y rea-agents@6.8.0 setup --client dsh --yes               # aplica e reinicia o cliente
```

Com ele ativo, o próximo incremento pode capturar **layout renderizado, tempos de interação e comportamento real** (não só HTML servido) — útil para validar microinterações e estados de foco.

### 1.3 Corpus

- **25 indicações** do artigo da Hostinger `hostinger.com/br/tutoriais/sites-portfolio-exemplos` (baixado integralmente; 503.795 bytes; lista extraída por script → `research/benchmarks-from-article.json`).
- **8 sites** tentados para captura direta; **6 capturados com sucesso** (HTTP 200 e HTML íntegro).

Filtro de relevância: portfólios de pessoas físicas, com foco em **carreira profissional não-puramente visual** (o perfil do Vinicius não é design/ilustração). Descartei os 12 exemplos de arte, fotografia, loja e celebridade.

---

## 2. Evidências coletadas

| ID | Site | HTTP | Bytes | Estrutura observada |
|----|------|------|-------|---------------------|
| E1 | `brittanychiang.com` | 200 | 62.980 | 4 seções: `about`, `experience`, `projects`, `writing`; nav de 3 âncoras; coluna esquerda fixa com nome/cargo; `resume.pdf`; 6 experiências no formato `Cargo · Empresa`; 4 projetos; 4 artigos |
| E2 | `joshwcomeau.com` | 200 | 137.533 | Tema claro/escuro com toggle; filtros de categoria com `aria-selected`; 3 seções semânticas; cursos, artigos, depoimentos; interações ricas |
| E3 | `leerob.com` | 200 | 801.569 | 3 seções (`bio-section`, `notes`, `blogs`); `mailto:` direto; JSON-LD + Open Graph; minimalismo editorial |
| E4 | `stephsmith.io` | 200 | 38.416 | Credibilidade para trabalho não-visual; nav com 20+ links de projetos externos; e-mail ofuscado; CTA “LET'S CONNECT” |
| E5 | `bruno-simon.com` | 200 | 58.858 | **Zero `<section>`** — tudo em canvas WebGL; navegação por exploração; modelo “experiência”, não “documento” |
| E6 | `vanschneider.com` | 200 | 182.425 | `<h1>` é um manifesto (“I CREATE; THEREFORE I AM”); 12+ seções de projeto; identidade antes do currículo |
| E7 | `adhamdannaway.com` | 502 | 552 | Bloqueado por gateway (bot protection). Analisado apenas pela descrição do artigo |
| E8 | `robbyleonardi.com` | DNS | — | Domínio não resolveu. Analisado apenas pela descrição do artigo |

Capturas brutas: `research/captures/sites/*.html` · inventário: `research/benchmark-capture.json`.

**Reproduzir:**

```powershell
node research/capture-benchmarks.mjs   # baixa e inventaria
node research/inspect-structure.mjs    # imprime headings, nav, links de CV e redes
```

---

## 3. O que cada referência ensina (e o que foi aproveitado)

### E1 — Brittany Chiang · “identidade fixa, conteúdo rolável”
O padrão mais copiado do mundo dev: coluna esquerda **sticky** com nome, cargo, uma frase e redes; direita com Experiência → Projetos → Writing. Cada item de experiência é `Cargo · Empresa`, período, tecnologias e efeitos discretos. Existe `resume.pdf` a um clique. O site tem 4 seções e **não tenta ser um currículo completo**.

**Aproveitado:** hero com identidade persistente; experiência em formato `Cargo · Empresa`; clique único para o CV; âncoras por seção.
**Rejeitado:** esconder completamente o resumo (recrutador de ADM/FIN precisa de contexto que o dev não precisa).

### E2 — Josh W. Comeau · “densidade navegável”
Prova que filtro/segmentação funcionam em portfólio pessoal: categorias com estado acessível, tema claro/escuro real, muito conteúdo sem parecer lista telefônica.

**Aproveitado:** filtro de competências por categoria; alternância de tema; estados ARIA corretos.
**Rejeitado:** volume de conteúdo (blog, cursos) — o perfil não tem produção pública ainda.

### E3 — Lee Robinson · “mínimo com metadados perfeitos”
Página curta, `mailto` explícito, JSON-LD e Open Graph impecáveis. Prova que SEO técnico não exige site grande.

**Aproveitado:** JSON-LD `Person`, OG/Twitter, `mailto` como CTA primário, tom direto.
**Rejeitado:** ausência de currículo estruturado.

### E4 — Steph Smith · “credibilidade sem portfólio visual”
Resolve o problema central do Vinicius nas áreas Administrativo/Financeiro: como provar competência quando o trabalho **não é visual**. Solução: prova por associação (projetos, empresas, números, recomendações) e CTA de conexão óbvio.

**Aproveitado:** seção de “frentes de atuação” com cargos-alvo e entregas; cases escritos em vez de galeria; bloco de contato com personalidade.
**Rejeitado:** excesso de links externos (o perfil tem poucos).

### E5 — Bruno Simon · “experiência memorável”
3D navegável. Memorável, mas: pesado, ruim para ATS, péssimo para recrutador com 30 segundos e para acessibilidade.

**Aproveitado:** apenas o *princípio* de dar algo memorável e explorável — implementado como **terminal interativo** leve (~4 KB de JS), não como 3D.
**Rejeitado:** WebGL, canvas, interação que esconde conteúdo.

### E6 — Tobias van Schneider (via artigo) · “o briefing antes do resultado”
Estudos de caso que apresentam o problema, não só a imagem final. Exatamente o que falta em portfólio de operações: contexto → restrição → decisão → resultado.

**Aproveitado:** estrutura de case `Contexto → Desafio → Execução → Resultado → Competências`.

### E7 — Adham Dannaway (via artigo) · “duas habilidades, um herói”
Hero dividido ao meio mostrando as duas especialidades ao mesmo tempo. É a solução visual exata para “TI + Administração”.

**Aproveitado:** hero com eixo duplo (Tecnologia ↔ Gestão) e alternância de área que muda a inclinação do conteúdo, não a identidade.

### E8 — Robby Leonardi (via artigo) · “currículo como percurso”
Currículo em formato de jogo com rolagem lateral. Memorável, mas inacessível e impossível de imprimir.

**Aproveitado:** a ideia de **linha do tempo navegável** e de progressão visível de carreira.
**Rejeitado:** metáfora de jogo como estrutura principal.

### Outras referências do artigo (usadas como contra-exemplo)

| Referência | Padrão | Decisão |
|------------|--------|---------|
| Alice Lee | Minimalismo ilustrado | Não se aplica (sem portfólio visual) |
| Enrico Deiana | Microinterações criativas | Aproveitado em dose mínima (spotlight, reveal) |
| Duygu Mühürdar | Thumbnails para carreira multidisciplinar | Aproveitado na seção “Áreas” em cards |
| Caroline Li | Projetos acima de cargos | Aproveitado nos cases (peso maior que a lista de empregos) |
| Bill Gates / Cristiano Ronaldo | Editorial / momentos de carreira | Aproveitado só na ideia de marcos |
| Bruno Simon, Peter Tarka, Malika Favre | Imersivo / vitrine / loja | Rejeitado: conflita com leitura rápida e ATS |

---

## 4. Padrões transversais (anatomia observada)

Somando as 6 evidências + 25 referências, o que **se repete** em portfólio profissional que funciona:

1. **Identidade fixa e curta** — nome, cargo, uma frase, links. Sempre no topo ou sticky.
2. **Prova antes de adjetivo** — empresa, período, tecnologia, resultado. Nunca “profissional dinâmico”.
3. **Navegação por âncora** — 4 a 6 seções, no máximo.
4. **CV a um clique** — PDF ou página imprimível (E1).
5. **CTA de contato explícito** — `mailto` ou formulário (E3, E4).
6. **Densidade controlada** — quem tem muito conteúdo segmenta (E2).
7. **Metadados** — OG/JSON-LD em todos os capturados com estrutura (E3, E1).
8. **Movimento discreto** — reveal e hover; nenhum site capturado depende de animação para ler.

E o que **quase ninguém resolve bem**: servir **dois públicos com necessidades opostas** (recrutador quer densidade e saída rápida; leitor quer narrativa). É aí que este projeto se diferencia.

---

## 5. Matriz de decisão — o que entra no site

| Padrão | Origem | Adotado? | Como |
|--------|--------|----------|------|
| Identidade fixa no topo | E1 | ✅ | Topbar + hero com nome/cargo/status |
| Hero de duas habilidades | E7 | ✅ | Eixo “Tecnologia ↔ Gestão” com área alternável |
| Seções por âncora, 4–6 | E1/E3 | ✅ | 9 seções, mas nav com 6 âncoras principais |
| CV a um clique | E1 | ✅ | `curriculo.html` + impressão A4 |
| Estudos de caso com briefing | E6 | ✅ | 4 cases em 5 blocos |
| Linha do tempo navegável | E8 | ✅ | Timeline com `<details>` (funciona sem JS) |
| Filtro de competências | E2 | ✅ | Chips por categoria + área |
| Tema claro/escuro | E2 | ✅ | Toggle + `prefers-color-scheme` |
| Metadados ricos | E3 | ✅ | JSON-LD, OG, sitemap, robots |
| Credibilidade sem visual | E4 | ✅ | Cases escritos + cargos-alvo por área |
| Terminal interativo | prompt original + E5 | ✅ | Leve, acessível, com `help` |
| 3D / WebGL | E5 | ❌ | Custo > benefício; quebra ATS |
| Blog/CMS | E2 | ❌ (v1) | Sem conteúdo publicado; previsto no roadmap |
| Múltiplas páginas por área | — | ❌ | Duplicação e SEO fraco; área é estado, não rota |
| Depoimentos | E2 | ❌ | Não há depoimentos reais; inventar é inaceitável |
| Formulário de contato | E3/E4 | ❌ (v1) | Sem back-end; `mailto` + copiar e-mail resolvem |

---

## 6. Modelo final escolhido

> **Híbrido “duas colunas de leitura + ficha de recrutamento”.**
> Base: E1 (identidade fixa, âncoras, CV a um clique) + E7 (hero de dupla competência) + E6 (cases com briefing), com a camada de segmentação de E2 e a credibilidade de E4.

Estrutura de seções:

```
1. Hero (dupla identidade + status MEI + CTAs)
2. Ficha rápida (números + disponibilidade)      ← modo recrutador
3. Sobre / Resumo profissional                   ← narrativa vs. bullets
4. Competências (filtro por categoria)
5. Experiência (timeline com 5 posições)
6. Estudos de caso (4 cases, filtrados por área)
7. Áreas de atuação (TI · Administrativo · Financeiro + cargos-alvo)
8. Método de trabalho (4 princípios)
9. Terminal (exploração + easter egg)
10. Contato
```

Dois **modos** alteram densidade, não conteúdo essencial: nenhum dado existe só em um modo (evita link “quebrado” ao compartilhar).

---

## 7. Anti-padrões evitados (e por quê)

| Anti-padrão | Por que evitar |
|-------------|----------------|
| “Apaixonado por tecnologia” | Zero informação; todo mundo escreve |
| Barra de proficiência em % | Falsa precisão; não há base no material |
| Carrossel de projetos | Esconde conteúdo, quebra teclado |
| Texto cinza claro sobre fundo colorido | Reprova em contraste AA |
| Animação de entrada que esconde conteúdo | Quebra SEO, no-JS e leitor de tela |
| Múltiplas fontes decorativas | Peso e inconsistência; o perfil pede precisão |
| Foto genérica de banco de imagens | Destrói confiança em site pessoal |
| Currículo só em PDF | ATS e mobile perdem; HTML imprimível é superior |

---

## 8. Limitações desta pesquisa

- **Sem busca web**: o endpoint de busca desta sessão está sem credencial válida (HTTP 401). A pesquisa usou o artigo indicado pelo usuário + captura direta dos sites.
- **2 de 8 sites** não puderam ser capturados (E7 bloqueado por gateway, E8 sem DNS). Foram avaliados só pela descrição do artigo.
- **Sem renderização real**: a captura lê o HTML servido. Layout final, movimento e interação de E1–E6 foram inferidos do DOM/CSS, não observados em tela. Com o REA habilitado (§1.2), isso passa a ser observável.
- **Amostra enviesada para dev/design** — por isso o peso dado a E4 (trabalho não-visual) e aos cases escritos.
