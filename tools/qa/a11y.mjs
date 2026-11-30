import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(process.cwd(), '../..');
const AXE = path.join(process.cwd(), 'node_modules', 'axe-core', 'axe.min.js');
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };

const server = http.createServer(async (req, res) => {
  try {
    const p = decodeURIComponent(req.url.split('?')[0]) || '/';
    const file = path.join(ROOT, p === '/' ? 'index.html' : p);
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    try {
      const data = await readFile(path.join(ROOT, '404.html'));
      res.writeHead(404, { 'Content-Type': MIME['.html'] });
      res.end(data);
    } catch {
      res.writeHead(404).end('x');
    }
  }
});
await new Promise((r) => server.listen(4330, '127.0.0.1', r));

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--force-color-profile=srgb'] });

const targets = [
  ['index leitor/ti', '/index.html?preview=0'],
  ['index recrutador/financeiro', '/index.html?preview=0&modo=recrutador&area=financeiro'],
  ['curriculo', '/curriculo.html?area=financeiro'],
  ['404', '/nao-existe'],
];

for (const [name, url] of targets) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`http://127.0.0.1:4330${url}`, { waitUntil: 'networkidle0' });
  await page.addScriptTag({ path: AXE });
  const result = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    return await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
  });
  console.log(`\n=== ${name} — ${result.violations.length} violações ===`);
  for (const v of result.violations) {
    console.log(`- [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nó(s))`);
    for (const n of v.nodes.slice(0, 3)) {
      console.log(`    target: ${n.target.join(' ')}`);
      console.log(`    ${(n.failureSummary || '').replace(/\n/g, ' ').slice(0, 220)}`);
    }
  }
  if (result.violations.length === 0) console.log('nenhuma violação WCAG A/AA');
  await page.close();
}

await browser.close();
server.close();
