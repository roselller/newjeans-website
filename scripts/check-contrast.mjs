// Asserts that every chapter's title ink reads on the ground it rests on (>= 3:1 for display type).
//   node scripts/check-contrast.mjs
import fs from 'node:fs';
const src = fs.readFileSync('src/data/site.ts', 'utf8');
const STOPS = [[0, '#16213D'], [0.4, '#2F4A7C'], [0.7, '#6F8DB8'], [1, '#BCCBE0']];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const ground = (w) => { for (let i = 0; i < STOPS.length - 1; i++) { const [w0, c0] = STOPS[i], [w1, c1] = STOPS[i + 1]; if (w <= w1) return lerp(rgb(c0), rgb(c1), (w - w0) / (w1 - w0)); } return rgb(STOPS.at(-1)[1]); };
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
let bad = 0;
for (const m of src.matchAll(/slug: '([^']+)'[\s\S]*?wear: ([0-9.]+)[\s\S]*?theme: T\(\{ ink: '(#[0-9A-Fa-f]{6})', fill: '(#[0-9A-Fa-f]{6})'/g)) {
  const [, slug, wear, ink, fill] = m;
  const g = ground(+wear);
  const r = ratio(rgb(ink), g);
  const rf = ratio(rgb(fill), g);
  const ok = r >= 3;
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${slug.padEnd(18)} wear ${(+wear).toFixed(3)} ink ${ink} on ground = ${r.toFixed(2)}:1   (fill ${fill} vs ground ${rf.toFixed(2)}:1, plate only)`);
}
process.exit(bad ? 1 : 0);
