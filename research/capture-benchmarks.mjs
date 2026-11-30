import { writeFileSync, mkdirSync } from 'node:fs';

const TARGETS = [
  { slug: 'brittany-chiang', name: 'Brittany Chiang', url: 'https://brittanychiang.com/' },
  { slug: 'adham-dannaway', name: 'Adham Dannaway', url: 'https://www.adhamdannaway.com/' },
  { slug: 'robby-leonardi', name: 'Robby Leonardi', url: 'https://www.robbyleonardi.com/interactive-resume/' },
  { slug: 'tobias-van-schneider', name: 'Tobias van Schneider', url: 'https://vanschneider.com/' },
  { slug: 'bruno-simon', name: 'Bruno Simon', url: 'https://bruno-simon.com/' },
  { slug: 'steph-smith', name: 'Steph Smith', url: 'https://stephsmith.io/' },
  { slug: 'josh-comeau', name: 'Josh W. Comeau', url: 'https://www.joshwcomeau.com/' },
  { slug: 'lee-robinson', name: 'Lee Robinson', url: 'https://leerob.com/' },
];

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
mkdirSync('research/captures/sites', { recursive: true });

const strip = (s) => s
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#x27;|&#39;/g, "'").replace(/&gt;/g, '>').replace(/&lt;/g, '<')
  .replace(/\s+/g, ' ').trim();

const flags = (html) => {
  const t = html.toLowerCase();
  const has = (...needles) => needles.some((n) => t.includes(n));
  return {
    darkModeToggle: has('theme-toggle', 'theme-toggle', 'toggletheme', 'data-theme', 'color-scheme', 'prefers-color-scheme'),
    printResume: has('print', 'resume', 'curriculo', 'currículo', 'cv.pdf'),
    pdf: has('.pdf', 'download resume', 'baixar cv'),
    filterTabs: has('filter', 'tablist', 'role="tab"', 'aria-selected'),
    timeline: has('timeline', 'linha do tempo'),
    terminal: has('terminal', 'console', 'command palette', 'cmd+k', 'commandk'),
    i18n: has('hreflang', 'lang="en"', 'locale', 'i18n', 'translate'),
    animationLib: has('framer-motion', 'gsap', 'motion@', 'lenis', 'locomotive', 'scrollreveal', 'aos.js', 'anime.js'),
    threeD: has('three.js', 'threejs', 'webgl', 'babylon', 'spline'),
    cssFramework: has('tailwind', 'bootstrap', 'bulma', 'chakra'),
    staticGenerator: has('__next', 'astro', 'gatsby', 'nuxt', '_app-', 'vite'),
    blog: has('/blog', 'articles', 'writing', 'posts'),
    testimonials: has('testimonial', 'depoimento'),
    caseStudyLinks: has('case-stud', 'case study', 'estudo de caso'),
    structuredData: has('application/ld+json', 'schema.org'),
    openGraph: has('og:title'),
    contactForm: has('mailto:', 'contact form', 'formspree', 'type="email"'),
    projectCards: has('project-card', 'card project', 'grid', 'portfolio-item'),
    metrics: has('%', 'kpi', 'sla', 'reduz', 'reduced', 'increased'),
  };
};

const results = [];
for (const target of TARGETS) {
  const started = Date.now();
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    const res = await fetch(target.url, { headers: { 'User-Agent': UA, 'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8' }, signal: controller.signal, redirect: 'follow' });
    clearTimeout(timer);
    const html = await res.text();
    writeFileSync(`research/captures/sites/${target.slug}.html`, html);

    const h = (tag) => [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'gi'))]
      .map((m) => ({ attrs: (m[0].match(new RegExp(`^<${tag}([^>]*)>`, 'i')) || ['', ''])[1], text: strip(m[1]) }))
      .filter((x) => x.text.length > 0);

    const headings = ['h1', 'h2', 'h3'].flatMap((tag) => h(tag).map((x) => ({ tag, text: x.text.slice(0, 120) })));
    const sections = [...html.matchAll(/<section\b([^>]*)>/gi)].map((m) => {
      const attrs = m[1];
      return {
        id: (attrs.match(/id="([^"]*)"/) || ['', null])[1],
        cls: (attrs.match(/class="([^"]*)"/) || ['', null])[1],
        label: (attrs.match(/aria-label(?:ledby)?="([^"]*)"/) || ['', null])[1],
      };
    });
    const navLinks = [...html.matchAll(/<nav\b[\s\S]*?<\/nav>/gi)].flatMap((n) =>
      [...n[0].matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)].map((a) => ({ href: a[1], text: strip(a[2]).slice(0, 50) }))
    ).filter((l) => l.text);
    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"/gi)].map((m) => m[1]);
    const css = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/gi)].map((m) => m[1]);

    results.push({
      ...target, status: res.status, ok: res.ok, bytes: html.length, ms: Date.now() - started,
      lang: (html.match(/<html[^>]*lang="([^"]*)"/i) || ['', null])[1],
      title: strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || ['', ''])[1]),
      description: (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i) || ['', null])[1],
      headings: headings.slice(0, 40),
      sections: sections.slice(0, 30),
      sectionCount: sections.length,
      navLinks: navLinks.slice(0, 20),
      counts: { img: imgs.length, imgWithAlt: imgs.filter((i) => /alt="[^"]+"/.test(i)).length, scripts: scripts.length, css: css.length },
      scripts: scripts.slice(0, 10),
      css: css.slice(0, 6),
      flags: flags(html),
    });
    console.log(`OK   ${target.name.padEnd(22)} ${res.status} ${html.length} bytes ${Date.now() - started}ms`);
  } catch (err) {
    results.push({ ...target, ok: false, error: String(err) });
    console.log(`FAIL ${target.name.padEnd(22)} ${err}`);
  }
}

writeFileSync('research/benchmark-capture.json', JSON.stringify(results, null, 2));
const ok = results.filter((r) => r.ok);
console.log(`\ncaptured ${ok.length}/${results.length}`);
for (const r of ok) {
  console.log(`\n### ${r.name} (${r.url})\nlang=${r.lang} sections=${r.sectionCount} h1=${r.headings.filter(h=>h.tag==='h1').map(h=>h.text).join(' | ')}`);
  console.log('sections:', r.sections.map((s) => s.id || s.cls || s.label || '?').slice(0, 12).join(', '));
  const on = Object.entries(r.flags).filter(([, v]) => v).map(([k]) => k);
  console.log('flags:', on.join(', '));
}
