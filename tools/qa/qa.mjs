import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(process.cwd(), '../..');
const OUT = path.join(process.cwd(), 'shots');
mkdirSync(OUT, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  try {
    let urlPath = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
    if (urlPath === '/') urlPath = '/index.html';
    const file = path.join(ROOT, urlPath);
    if (!file.startsWith(ROOT)) {
      res.writeHead(403).end('forbidden');
      return;
    }
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    try {
      const data = await readFile(path.join(ROOT, '404.html'));
      res.writeHead(404, { 'Content-Type': MIME['.html'] });
      res.end(data);
    } catch {
      res.writeHead(404).end('not found');
    }
  }
});

await new Promise((r) => server.listen(4321, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:4321';
const CLEAN = 'preview=0';

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-color-profile=srgb'],
});

const issues = [];
const shots = [];

async function open(url, viewport = { width: 1440, height: 900 }, opts = {}) {
  const page = await browser.newPage();
  await page.setViewport({ deviceScaleFactor: 1, ...viewport });
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('404')) issues.push(`console: ${msg.text()} @ ${url}`);
  });
  page.on('pageerror', (err) => issues.push(`pageerror: ${err.message} @ ${url}`));
  page.on('requestfailed', (req) => issues.push(`requestfailed: ${req.url()} ${req.failure()?.errorText} @ ${url}`));
  await page.goto(`${BASE}${url}`, { waitUntil: 'networkidle0', timeout: 30000 });
  if (opts.disableReveal !== false) {
    await page.addStyleTag({
      content: 'html{scroll-behavior:auto!important} html.js .reveal{opacity:1!important;transform:none!important}',
    });
  }
  await new Promise((r) => setTimeout(r, 250));
  return page;
}

async function shoot(page, name) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file });
  shots.push(file);
  return file;
}

async function section(page, id, name, wait = 450) {
  await page.evaluate((sid) => {
    const el = document.getElementById(sid);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo(0, Math.max(0, y));
  }, id);
  await new Promise((r) => setTimeout(r, wait));
  if (name) return shoot(page, name);
}

/* ---------------- desktop, modo leitor ---------------- */
const page = await open(`/index.html?${CLEAN}`);

const audit = await page.evaluate(() => {
  const out = { brokenAnchors: [], duplicateIds: [], imgNoAlt: [], overflow: null, sheets: document.styleSheets.length, title: document.title };
  const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
  out.duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i);
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href.length > 1 && !document.getElementById(href.slice(1))) out.brokenAnchors.push(href);
  });
  document.querySelectorAll('img').forEach((img) => {
    if (!img.hasAttribute('alt')) out.imgNoAlt.push(img.getAttribute('src'));
  });
  out.overflow = { scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth };
  out.fichaDisplay = getComputedStyle(document.getElementById('ficha')).display;
  out.previewBanner = getComputedStyle(document.getElementById('preview-banner')).display;
  out.visibleCases = [...document.querySelectorAll('.case')].filter((c) => c.offsetParent !== null).length;
  out.headings = [...document.querySelectorAll('h1,h2')].map((h) => `${h.tagName}: ${h.textContent.trim().slice(0, 56)}`);
  out.todoVisible = [...document.querySelectorAll('.todo')].filter((t) => t.offsetParent !== null).length;
  return out;
});

await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 200));
await shoot(page, '01-desktop-hero');
await section(page, 'sobre', '02-desktop-sobre');
await section(page, 'competencias', '03-desktop-competencias');
await section(page, 'experiencia', '04-desktop-experiencia');
await section(page, 'cases', '05-desktop-cases');
await section(page, 'areas', '06-desktop-areas');
await section(page, 'terminal', '07-desktop-terminal');
await section(page, 'contato', '08-desktop-contato');

await page.evaluate(() => window.scrollTo(0, 0));
await page.screenshot({ path: path.join(OUT, '00-desktop-full.png'), fullPage: true });

/* ---------------- interações ---------------- */
const interactions = {};
await page.click('[data-mode-btn="recrutador"]');
await new Promise((r) => setTimeout(r, 1400));
interactions.afterMode = await page.evaluate(() => ({
  modo: document.documentElement.dataset.modo,
  url: location.search,
  ficha: getComputedStyle(document.getElementById('ficha')).display,
  metrics: [...document.querySelectorAll('.metric__value')].map((m) => m.textContent),
}));
await section(page, 'ficha', '09-desktop-ficha-recrutador', 1400);
await section(page, 'experiencia', '10-desktop-exp-recrutador');

await page.click('#area-tabs [data-area-btn="financeiro"]');
await new Promise((r) => setTimeout(r, 400));
interactions.afterArea = await page.evaluate(() => ({
  area: document.documentElement.dataset.area,
  url: location.search,
  visibleCases: [...document.querySelectorAll('.case')].filter((c) => c.offsetParent !== null).map((c) => c.id),
  panels: [...document.querySelectorAll('[data-panel]')].map((p) => `${p.dataset.panel}:${p.hidden ? 'hidden' : 'visible'}`),
  accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
}));
await section(page, 'cases', '11-desktop-cases-financeiro');

await page.click('[data-mode-btn="leitor"]');
await page.click('#area-switch [data-area-btn="ti"]');
await new Promise((r) => setTimeout(r, 300));

const term = await page.evaluate(async () => {
  const input = document.getElementById('term-input');
  const form = document.getElementById('term-form');
  for (const cmd of ['help', 'whoami', 'exp']) {
    input.value = cmd;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  }
  await new Promise((r) => setTimeout(r, 200));
  return document.getElementById('term-output').innerText;
});
interactions.terminal = {
  hasWhoami: term.includes('Vinicius Augusto Rodrigues'),
  hasExp: term.includes('TOTVS') && term.includes('SBK BPO'),
  length: term.length,
};
await section(page, 'terminal', '12-desktop-terminal-uso');

await section(page, 'competencias');
await page.click('#skill-filters [data-filter="dados"]');
await new Promise((r) => setTimeout(r, 500));
interactions.filter = await page.evaluate(() => ({
  visible: [...document.querySelectorAll('.skill')].filter((s) => s.offsetParent !== null).length,
  pressed: document.querySelector('#skill-filters [aria-pressed="true"]').dataset.filter,
  card: [...document.querySelectorAll('.skill')].filter((s) => s.offsetParent !== null)[0]?.dataset.cat,
}));
await shoot(page, '13-desktop-competencias-filtro');
await page.click('#skill-filters [data-filter="all"]');

await page.evaluate(() => document.getElementById('theme-btn').click());
await new Promise((r) => setTimeout(r, 400));
interactions.theme = await page.evaluate(() => ({
  theme: document.documentElement.dataset.theme,
  bg: getComputedStyle(document.body).backgroundColor,
  stored: localStorage.getItem('var-theme'),
}));
await section(page, 'sobre', '14-desktop-light');
await page.evaluate(() => document.getElementById('theme-btn').click());

/* ---------------- mobile ---------------- */
const mobile = await open(`/index.html?modo=recrutador&area=administrativo&${CLEAN}`, {
  width: 390,
  height: 844,
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1,
});
await mobile.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 300));
await shoot(mobile, '20-mobile-hero-recrutador');
await section(mobile, 'ficha', '21-mobile-ficha', 1400);
await section(mobile, 'experiencia', '22-mobile-experiencia');

const mobileOverflow = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth: window.innerWidth,
  sticky: getComputedStyle(document.querySelector('.sticky-cta')).display,
}));
await mobile.click('#menu-btn');
await new Promise((r) => setTimeout(r, 300));
await shoot(mobile, '23-mobile-menu');

/* ---------------- currículo ---------------- */
const cv = await open('/curriculo.html?area=financeiro', { width: 1200, height: 1500 });
await new Promise((r) => setTimeout(r, 300));
await shoot(cv, '30-curriculo-tela-financeiro');
const cvAudit = await cv.evaluate(() => ({
  area: document.documentElement.dataset.area,
  visibleSummary: [...document.querySelectorAll('.cv-summary')].filter((p) => p.offsetParent !== null).length,
  sheetHeight: document.querySelector('.sheet').getBoundingClientRect().height,
  sheetWidth: document.querySelector('.sheet').getBoundingClientRect().width,
}));
await cv.pdf({
  path: path.join(OUT, '31-curriculo.pdf'),
  format: 'A4',
  printBackground: true,
  margin: { top: '9mm', bottom: '9mm', left: '10mm', right: '10mm' },
});
await cv.emulateMediaType('print');
await cv.setViewport({ width: 794, height: 1123 });
await new Promise((r) => setTimeout(r, 300));
await shoot(cv, '32-curriculo-print');
const cvPrint = await cv.evaluate(() => ({
  sheetHeight: document.querySelector('.sheet').getBoundingClientRect().height,
  scrollWidth: document.documentElement.scrollWidth,
}));

/* ---------------- 404 ---------------- */
const nf = await open('/nao-existe', { width: 1200, height: 800 });
await shoot(nf, '40-404');

const report = { issues, interactions, audit, mobileOverflow, cvAudit, cvPrint, shots };
writeFileSync(path.join(process.cwd(), 'report.json'), JSON.stringify(report, null, 2));

console.log('=== CONSOLE / REDE ===');
console.log(issues.length ? issues.join('\n') : 'sem erros');
console.log('\n=== AUDITORIA ===');
console.log(JSON.stringify(audit, null, 2));
console.log('\n=== INTERAÇÕES ===');
console.log(JSON.stringify(interactions, null, 2));
console.log('\n=== MOBILE ===', JSON.stringify(mobileOverflow));
console.log('=== CURRÍCULO TELA ===', JSON.stringify(cvAudit));
console.log('=== CURRÍCULO PRINT ===', JSON.stringify(cvPrint));
console.log(`\nshots: ${shots.length} em ${OUT}`);

await browser.close();
server.close();
