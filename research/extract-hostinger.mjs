import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('research/captures/hostinger-artigo.html', 'utf8');
const strip = (s) => s
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#8217;|&rsquo;/g, "'")
  .replace(/&#8211;/g, '–')
  .replace(/\s+/g, ' ')
  .trim();

const parts = html.split(/<h2[^>]*id="h-\d+-/i).slice(1);
const entries = [];
for (const part of parts) {
  const idEnd = part.indexOf('"');
  const slug = part.slice(0, idEnd);
  const body = part.slice(idEnd);
  const headingMatch = body.match(/^[^>]*>([\s\S]*?)<\/h2>/i);
  if (!headingMatch) continue;
  const heading = strip(headingMatch[1]);
  const rest = body.slice(headingMatch.index + headingMatch[0].length);
  const nextH2 = rest.search(/<h2/i);
  const section = nextH2 >= 0 ? rest.slice(0, nextH2) : rest;
  const why = (section.match(/Por que é especial\s*:?[\s\S]*?(?=<\/p>|<\/li>)/i) || [''])[0];
  const hrefs = [...section.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  const external = hrefs.filter((u) => !/hostinger\.com/i.test(u));
  entries.push({
    slug,
    heading,
    why: strip(why).replace(/^Por que é especial\s*:?\s*/i, ''),
    url: external[0] ?? null,
    allLinks: [...new Set(external)].slice(0, 3),
  });
}

writeFileSync('research/benchmarks-from-article.json', JSON.stringify(entries, null, 2));
console.log(`entries: ${entries.length}`);
for (const e of entries) console.log(`${e.heading} | ${e.url ?? '(sem link)'} | ${e.why.slice(0, 110)}`);
