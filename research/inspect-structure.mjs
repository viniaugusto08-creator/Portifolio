import { readFileSync } from 'node:fs';

const strip = (s) => s
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();

for (const f of ['brittany-chiang', 'josh-comeau', 'lee-robinson', 'steph-smith', 'bruno-simon']) {
  const h = readFileSync(`research/captures/sites/${f}.html`, 'utf8');
  console.log(`\n===== ${f} =====`);
  const hs = [...h.matchAll(/<(h1|h2|h3)[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((m) => `${m[1]}: ${strip(m[2]).slice(0, 80)}`)
    .filter((x) => !/^h\d: $/.test(x));
  console.log(hs.slice(0, 25).join('\n'));
  const nav = [...h.matchAll(/<nav\b[\s\S]*?<\/nav>/gi)]
    .map((n) => [...n[0].matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)]
      .map((a) => `${strip(a[2])} -> ${a[1]}`).join(' | '))
    .join('\n');
  console.log(`NAV: ${nav || '(none)'}`);
  console.log(`MAILTO: ${(h.match(/mailto:[^"']+/g) || []).slice(0, 2).join(', ')}`);
  console.log(`RESUME-LINKS: ${(h.match(/href="[^"]*(?:resume|cv|pdf)[^"]*"/gi) || []).slice(0, 3).join(', ')}`);
  const socials = [...h.matchAll(/href="(https?:\/\/(?:www\.)?(?:github|linkedin|twitter|x|instagram|youtube|medium)\.com[^"]*)"/gi)].map((m) => m[1]);
  console.log(`SOCIALS: ${[...new Set(socials)].slice(0, 6).join(', ')}`);
}
