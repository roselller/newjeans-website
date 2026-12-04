// Every dated photo on a chapter page must fall inside that chapter's span (src/data/spans.ts).
//   node scripts/check-dates.mjs   (reads dist/)
import fs from 'node:fs';
const src = fs.readFileSync('src/data/spans.ts', 'utf8');
const SPANS = Object.fromEntries([...src.matchAll(/'?([a-z0-9-]+)'?: \['(\d{4}-\d{2})', '(\d{4}-\d{2})'\]/g)].map((m) => [m[1], [m[2], m[3]]]));
const pages = Object.keys(SPANS).map((slug) => [slug, ['pause', 'summer-2026'].includes(slug) ? `dist/${slug}/index.html` : `dist/era/${slug}/index.html`]);
let bad = 0, seen = 0;
for (const [slug, file] of pages) {
  if (!fs.existsSync(file)) { console.log('missing', file); bad++; continue; }
  const html = fs.readFileSync(file, 'utf8');
  const [a, b] = SPANS[slug];
  const found = new Map();
  for (const m of html.matchAll(/\/media\/ffull\/(?:twt|ador)_(\d{4}-\d{2})-\d{2}[^"'\s)]*/g)) found.set(m[0], m[1]);
  for (const m of html.matchAll(/camera-date[^>]*>'(\d{2}) (\d{2})/g)) found.set(`stamp '${m[1]} ${m[2]}`, `20${m[1]}-${m[2]}`);
  for (const [what, month] of found) {
    seen++;
    if (month < a || month > b) { bad++; console.log(`OUT OF SPAN  ${slug} (${a}..${b})  ${month}  ${what}`); }
  }
}
console.log(bad ? `${bad} dated items outside their chapter` : `all ${seen} dated items sit inside their chapter span`);
process.exit(bad ? 1 : 0);
