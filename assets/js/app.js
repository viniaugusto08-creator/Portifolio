/* ============================================================
   PortfÃ³lio â€” Vinicius Augusto Rodrigues
   Estado (modo/Ã¡rea/tema), terminal, filtros, permalinks, reveal.
   Sem dependÃªncias. Todo o conteÃºdo vive no HTML.
   ============================================================ */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const MODES = ['leitor', 'recrutador'];
  const AREAS = ['ti', 'administrativo', 'financeiro'];
  const AREA_ALIASES = {
    ti: 'ti',
    tech: 'ti',
    tecnologia: 'ti',
    adm: 'administrativo',
    admin: 'administrativo',
    administrativo: 'administrativo',
    fin: 'financeiro',
    financeiro: 'financeiro',
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- estado ---------------- */
  const params = new URLSearchParams(location.search);

  const safeGet = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  };
  const safeSet = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* modo privado / storage bloqueado */
    }
  };

  const state = {
    modo: MODES.includes(params.get('modo')) ? params.get('modo') : MODES.includes(safeGet('var-modo')) ? safeGet('var-modo') : 'leitor',
    area: AREAS.includes(params.get('area'))
      ? params.get('area')
      : AREAS.includes(safeGet('var-area'))
        ? safeGet('var-area')
        : 'ti',
    theme: root.dataset.theme === 'light' ? 'light' : 'dark',
  };

  function syncUrl(push = false) {
    try {
      const url = new URL(location.href);
      url.searchParams.set('modo', state.modo);
      url.searchParams.set('area', state.area);
      const next = url.pathname + url.search + url.hash;
      if (push) history.pushState({ modo: state.modo, area: state.area }, '', next);
      else history.replaceState({ modo: state.modo, area: state.area }, '', next);
    } catch (e) {
      /* URL não atualizável (file:// ou contexto restrito) */
    }
  }

  /* ---------------- tema ---------------- */
  const themeBtn = $('#theme-btn');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    state.theme = theme;
    root.dataset.theme = theme;
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#f5f8fa' : '#070b0f');
    if (persist) safeSet('var-theme', theme);
  }

  themeBtn?.addEventListener('click', () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light', true);
  });

  /* ---------------- modo ---------------- */
  const modeLabel = $('[data-mode-label]');

  function applyMode(modo, opts = {}) {
    state.modo = MODES.includes(modo) ? modo : 'leitor';
    root.dataset.modo = state.modo;
    safeSet('var-modo', state.modo);

    $$('[data-mode-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.modeBtn === state.modo));
    });
    if (modeLabel) {
      modeLabel.textContent = state.modo === 'leitor' ? 'Ver como recrutador' : 'Voltar ao modo leitor';
    }
    if (opts.updateUrl !== false) syncUrl();
    if (opts.feedback) {
      toast(state.modo === 'leitor' ? 'Modo leitor ativado' : 'Modo recrutador ativado');
    }
  }

  function toggleMode(opts = {}) {
    applyMode(state.modo === 'leitor' ? 'recrutador' : 'leitor', { feedback: true, ...opts });
  }

  $$('[data-mode-btn]').forEach((btn) => {
    btn.addEventListener('click', () => applyMode(btn.dataset.modeBtn));
  });
  $$('[data-toggle-mode]').forEach((btn) => {
    btn.addEventListener('click', () => toggleMode());
  });

  /* ---------------- Ã¡rea ---------------- */
  function applyArea(area, opts = {}) {
    state.area = AREAS.includes(area) ? area : 'ti';
    root.dataset.area = state.area;
    safeSet('var-area', state.area);

    $$('[data-area-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.areaBtn === state.area));
    });
    $$('[data-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.panel !== state.area;
    });

    if (opts.updateUrl !== false) syncUrl();
    if (opts.feedback) toast(`Frente: ${areaLabel(state.area)}`);
  }

  function areaLabel(area) {
    return { ti: 'Tecnologia', administrativo: 'Administrativo', financeiro: 'Financeiro' }[area] || area;
  }

  $$('[data-area-btn]').forEach((btn) => {
    btn.addEventListener('click', () => applyArea(btn.dataset.areaBtn));
  });

  /* ---------------- menu mobile ---------------- */
  const menuBtn = $('#menu-btn');
  const navPanel = $('#nav-panel');

  function setMenu(open) {
    if (!menuBtn || !navPanel) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    navPanel.hidden = !open;
    navPanel.classList.toggle('is-open', open);
    if (open) navPanel.querySelector('a')?.focus({ preventScroll: true });
  }

  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));

  navPanel?.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (menuBtn?.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (menuBtn?.getAttribute('aria-expanded') !== 'true') return;
    if (e.target.closest('#nav-panel') || e.target.closest('#menu-btn')) return;
    setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080 && menuBtn?.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  /* ---------------- topbar / nav ativa ---------------- */
  const topbar = $('#topbar');
  const stickyCta = $('.sticky-cta');
  const onScroll = () => {
    const y = window.scrollY;
    topbar?.classList.toggle('is-scrolled', y > 8);
    stickyCta?.classList.toggle('is-visible', y > 560);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navLinks = $$('.nav a');
  const pageSections = $$('main section[id]');
  let navTick = false;

  function updateNav() {
    navTick = false;
    const line = window.scrollY + 140;
    let currentId = null;
    pageSections.forEach((section) => {
      if (!section.getClientRects().length) return;
      if (section.offsetTop <= line) currentId = section.id;
    });
    navLinks.forEach((a) => {
      const href = a.getAttribute('href').slice(1);
      if (href === currentId) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  if (navLinks.length && pageSections.length) {
    window.addEventListener(
      'scroll',
      () => {
        if (navTick) return;
        navTick = true;
        requestAnimationFrame(updateNav);
      },
      { passive: true }
    );
    window.addEventListener('resize', updateNav);
    updateNav();
  }

  /* ---------------- toast ---------------- */
  const toastEl = $('#toast');
  const toastText = $('#toast-text');
  let toastTimer;

  function toast(message) {
    if (!toastEl || !toastText) return;
    toastText.textContent = message;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* ---------------- clipboard ---------------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {
      /* cai no fallback */
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  function absoluteUrl(hash) {
    const url = new URL(location.href);
    url.searchParams.set('modo', state.modo);
    url.searchParams.set('area', state.area);
    url.hash = hash || '';
    return url.toString();
  }

  /* ---------------- permalinks ---------------- */
  $$('[data-permalink]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hash = btn.dataset.permalink;
      const ok = await copyText(absoluteUrl(hash));
      if (ok) {
        btn.classList.add('is-copied');
        setTimeout(() => btn.classList.remove('is-copied'), 1600);
        toast('Link copiado');
      } else {
        toast('NÃ£o foi possÃ­vel copiar');
      }
    });
  });

  /* ---------------- contato ---------------- */
  function contactEmail() {
    const link = $('#contato a[href^="mailto:"]');
    if (!link) return '';
    const label = link.querySelector('b');
    return (label ? label.textContent : link.getAttribute('href').replace('mailto:', '')).trim();
  }

  $$('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = contactEmail();
      if (!email) return;
      const ok = await copyText(email);
      toast(ok ? 'E-mail copiado' : 'NÃ£o foi possÃ­vel copiar');
    });
  });

  /* ---------------- resumo profissional ---------------- */
  const RESUMES = {
    ti: `Vinicius Augusto Rodrigues â€” Analista de TI (N1â€“N3) e Field Support | SÃ£o Paulo/SP
Mais de 10 anos entre administraÃ§Ã£o e TI. Atualmente em field support na TOTVS (via DB4SERV): rollout de hardware, imaging (PXE/SCCM), sanitizaÃ§Ã£o DoD/NIST e ciclo de vida de ativos.
Antes, suporte N1â€“N3 na TIVIT (conta AFIP): Active Directory, DNS, DHCP, LAN/WLAN, VoIP, parque de impressÃ£o e atendimento VIP em ambiente de pesquisa mÃ©dica.
FormaÃ§Ã£o: AdministraÃ§Ã£o (UNIP), pÃ³s-graduaÃ§Ã£o em GestÃ£o de Projetos, tÃ©cnico em EletromecÃ¢nica (SENAI) e LogÃ­stica (ETEC).
Diferencial: traduzo operaÃ§Ã£o tÃ©cnica em processo documentado e indicador de SLA.`,
    administrativo: `Vinicius Augusto Rodrigues â€” Analista Administrativo | SÃ£o Paulo/SP
Mais de 10 anos em operaÃ§Ã£o administrativa com base tÃ©cnica: facilities, controle de ativos e estoque, logÃ­stica reversa, documentaÃ§Ã£o e conformidade.
ExperiÃªncia em suporte a sites corporativos (Company Work/Sompo), rotinas B2B e ordens de serviÃ§o (Biscolla) e BPO bancÃ¡rio (SBK/Santander) com metas e SLA.
FormaÃ§Ã£o: AdministraÃ§Ã£o (UNIP), pÃ³s-graduaÃ§Ã£o em GestÃ£o de Projetos, tÃ©cnico em LogÃ­stica (ETEC).
Diferencial: processo que nÃ£o depende da memÃ³ria de uma pessoa â€” documentado, replicÃ¡vel e mensurÃ¡vel.`,
    financeiro: `Vinicius Augusto Rodrigues â€” Analista Financeiro Jr/Pl | SÃ£o Paulo/SP
Mais de 10 anos com precisÃ£o documental e numÃ©rica: conciliaÃ§Ã£o, contas a receber, fechamento de caixa, lanÃ§amentos em ERP e relatÃ³rios gerenciais.
Quatro anos e meio em BPO do Banco Santander (SBK): auditoria de evidÃªncias, ERP banking, cruzamento de bases massivas e dashboards de SLA em Excel avanÃ§ado.
FormaÃ§Ã£o: AdministraÃ§Ã£o (UNIP) com Ãªnfase em finanÃ§as corporativas; pÃ³s-graduaÃ§Ã£o em GestÃ£o de Projetos.
Diferencial: nÃºmero conferido antes de virar decisÃ£o.`,
  };

  $$('[data-copy-resume]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(RESUMES[state.area]);
      toast(ok ? 'Resumo copiado' : 'NÃ£o foi possÃ­vel copiar');
    });
  });

  /* ---------------- filtro de competÃªncias ---------------- */
  const filterBtns = $$('#skill-filters .filter');
  const skills = $$('.skill');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const filter = btn.dataset.filter;
      skills.forEach((card) => {
        const show = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('is-filtered', !show);
        if (show) card.classList.add('is-in');
      });
    });
  });

  /* ---------------- spotlight do hero ---------------- */
  const hero = $('.hero');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hero && finePointer && !reduceMotion) {
    hero.addEventListener(
      'pointermove',
      (e) => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        hero.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
      },
      { passive: true }
    );
  }

  /* ---------------- reveal ---------------- */
  const revealEls = $$('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
    setTimeout(() => revealEls.forEach((el) => el.classList.add('is-in')), 3000);
  } else {
    root.classList.remove('js');
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------------- contadores ---------------- */
  const counters = $$('[data-count]');
  const animate = (el) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && !reduceMotion) {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            co.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => co.observe(el));
  }

  /* ---------------- terminal ---------------- */
  const termOut = $('#term-output');
  const termInput = $('#term-input');
  const termForm = $('#term-form');
  const cmdHistory = [];
  let historyIndex = -1;

  const print = (text = '', cls = '') => {
    if (!termOut) return;
    const line = document.createElement('p');
    line.className = 'term__line' + (cls ? ` term__line--${cls}` : '');
    line.textContent = text;
    termOut.appendChild(line);
    termOut.scrollTop = termOut.scrollHeight;
  };

  const printLines = (lines, cls = '') => lines.forEach((l) => print(l, cls));

  const readExp = () =>
    $$('#experiencia .exp').map((el) => {
      const period = el.querySelector('.exp__period')?.textContent.trim() || '';
      const title = (el.querySelector('.exp__title')?.textContent || '').replace(/\s+/g, ' ').trim();
      const company = el.querySelector('.exp__company')?.textContent.trim() || '';
      return `${period.padEnd(18)} ${title}\n${' '.repeat(19)}${company}`;
    });

  const readSkills = () =>
    $$('.skill').map((card) => {
      const name = card.querySelector('h3')?.textContent || '';
      const intensity = card.querySelector('.intensity')?.textContent || '';
      return `${name}  [${intensity}]`;
    });

  const readCases = () =>
    $$('.case').map((c) => {
      const num = c.querySelector('.case__num')?.textContent || '';
      const title = c.querySelector('.case__title')?.textContent || '';
      return `${num}  ${title}`;
    });

  const readAreas = () =>
    $$('[data-panel]').map((panel) => {
      const area = areaLabel(panel.dataset.panel);
      const roles = $$('.rolebox li', panel)
        .map((li) => li.textContent.trim())
        .slice(0, 3)
        .join(' Â· ');
      return `${area.padEnd(16)} ${roles}`;
    });

  const COMMANDS = {
    help() {
      print('Comandos disponÃ­veis', 'warn');
      print('  help ................ esta lista');
      print('  whoami .............. resumo do perfil');
      print('  exp ................. experiÃªncias');
      print('  skills .............. competÃªncias principais');
      print('  cases ............... estudos de caso');
      print('  areas ............... frentes de atuaÃ§Ã£o');
      print('  contact ............. como falar comigo');
      print('  cv .................. abre o currÃ­culo');
      print('  modo [leitor|recrutador]');
      print('  area [ti|adm|fin]');
      print('  theme ............... alterna tema claro/escuro');
      print('  clear ............... limpa a tela');
    },
    whoami() {
      print('Vinicius Augusto Rodrigues â€” SÃ£o Paulo/SP', 'ok');
      print('Administrador de Empresas Â· Analista de TI N1â€“N3 Â· Field Support & Rollout');
      print('10+ anos entre infraestrutura corporativa e operaÃ§Ã£o administrativa.');
      print('MEI ativo (serviÃ§os de TI) Â· disponÃ­vel para novos projetos.');
    },
    exp() {
      print('ExperiÃªncias', 'warn');
      printLines(readExp());
    },
    skills() {
      print('CompetÃªncias', 'warn');
      printLines(readSkills());
      print('');
      print('Detalhes completos na seÃ§Ã£o #competencias.', 'dim');
    },
    cases() {
      print('Estudos de caso', 'warn');
      printLines(readCases());
      print('');
      print('Cada case tem Ã¢ncora prÃ³pria: #case-rollout, #case-afip, #case-bpo, #case-ativos.', 'dim');
    },
    areas() {
      print('Frentes de atuaÃ§Ã£o', 'warn');
      printLines(readAreas());
      print('');
      print(`Frente ativa: ${areaLabel(state.area)}. Use "area ti|adm|fin" para trocar.`, 'dim');
    },
    contact() {
      print('Contato', 'warn');
      print(`  e-mail    ${contactEmail()}`);
      const links = ['linkedin', 'whatsapp', 'github'].map((k) => {
        const el = $(`#contato [data-placeholder="${k}"] b`);
        return el ? `  ${k.padEnd(9)} ${el.textContent.trim()}` : '';
      });
      printLines(links.filter(Boolean));
      print('  local     SÃ£o Paulo â€“ SP Â· remoto e presencial');
    },
    cv() {
      print('Abrindo curriculo.html â€¦', 'ok');
      setTimeout(() => {
        location.href = 'curriculo.html';
      }, 450);
    },
    modo(arg) {
      if (!MODES.includes(arg)) {
        print('Uso: modo leitor | modo recrutador', 'warn');
        return;
      }
      applyMode(arg, { feedback: true });
      print(`Modo: ${arg}`, 'ok');
    },
    area(arg) {
      const normalized = AREA_ALIASES[String(arg || '').toLowerCase()];
      if (!normalized) {
        print('Uso: area ti | area adm | area fin', 'warn');
        return;
      }
      applyArea(normalized, { feedback: true });
      print(`Frente: ${areaLabel(normalized)}`, 'ok');
    },
    theme() {
      applyTheme(state.theme === 'light' ? 'dark' : 'light', true);
      print(`Tema: ${state.theme}`, 'ok');
    },
    ls() {
      $$('main section[id]').forEach((s) => {
        const name = (s.querySelector('h1, h2')?.textContent || '').replace(/\s+/g, ' ').trim();
        print(`#${s.id.padEnd(14)} ${name}`);
      });
    },
    clear() {
      termOut.innerHTML = '';
    },
  };
  COMMANDS.cls = COMMANDS.clear;
  COMMANDS['?'] = COMMANDS.help;

  function runCommand(raw) {
    const input = raw.trim();
    if (!input) return;
    print(input, 'cmd');
    const [cmd, ...rest] = input.split(/\s+/);
    const fn = COMMANDS[cmd.toLowerCase()];
    if (!fn) {
      print(`comando nÃ£o encontrado: ${cmd}`, 'warn');
      print('Tente "help".', 'dim');
      return;
    }
    fn(rest.join(' ').toLowerCase());
    print('');
  }

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = termInput.value;
    if (!value.trim()) return;
    cmdHistory.push(value);
    historyIndex = cmdHistory.length;
    runCommand(value);
    termInput.value = '';
  });

  termInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!cmdHistory.length) return;
      historyIndex = Math.max(0, historyIndex - 1);
      termInput.value = cmdHistory[historyIndex] || '';
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!cmdHistory.length) return;
      historyIndex = Math.min(cmdHistory.length, historyIndex + 1);
      termInput.value = cmdHistory[historyIndex] || '';
    } else if (e.key === 'Escape') {
      termInput.value = '';
    }
  });

  $$('#term-hints [data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      runCommand(btn.dataset.cmd);
      cmdHistory.push(btn.dataset.cmd);
      historyIndex = cmdHistory.length;
      termInput?.focus();
    });
  });

  /* ---------------- preview / checklist ---------------- */
  const banner = $('#preview-banner');
  const isLocal = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
  const previewParam = params.get('preview');
  const forced = previewParam !== null && previewParam !== '0';
  const suppressed = previewParam === '0';
  const hasPlaceholders = $('[data-placeholder]');

  if (banner && hasPlaceholders && !suppressed && (forced || isLocal)) {
    root.classList.add('is-preview');
    banner.hidden = false;
    requestAnimationFrame(() => banner.classList.add('is-on'));
  }

  $('#preview-close')?.addEventListener('click', () => {
    banner?.classList.remove('is-on');
    root.classList.remove('is-preview');
    setTimeout(() => {
      if (banner) banner.hidden = true;
    }, 300);
  });

  /* ---------------- inicializaÃ§Ã£o ---------------- */
  applyTheme(state.theme, false);
  applyMode(state.modo, { updateUrl: false });
  applyArea(state.area, { updateUrl: false });
  syncUrl();

  window.addEventListener('popstate', () => {
    const p = new URLSearchParams(location.search);
    applyMode(MODES.includes(p.get('modo')) ? p.get('modo') : 'leitor', { updateUrl: false });
    applyArea(AREAS.includes(p.get('area')) ? p.get('area') : 'ti', { updateUrl: false });
  });

})();

