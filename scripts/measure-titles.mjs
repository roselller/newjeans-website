// Measures every chapter title in its real face (canvas, 100px) so layouts size titles from true advance widths.
//   node scripts/measure-titles.mjs http://127.0.0.1:4400   -> src/data/titleWidths.json
import { chromium } from '@playwright/test';
import fs from 'node:fs';
const base = process.argv[2] || 'http://127.0.0.1:4400';
const src = fs.readFileSync('src/data/site.ts', 'utf8');
const items = [...src.matchAll(/slug: '([^']+)'[\s\S]*?title: '([^']+)'[\s\S]*?face: "((?:[^"\\]|\\.)*)"/g)].map(([, slug, title, face]) => ({ slug, title, face }));
const exe = process.env.CHROMIUM;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
const p = await b.newPage();
await p.goto(base + '/', { waitUntil: 'load' });
const out = await p.evaluate(async (items) => {
  const res = {};
  const c = document.createElement('canvas').getContext('2d');
  for (const it of items) {
    await document.fonts.load(`100px ${it.face}`, it.title);
    c.font = `100px ${it.face}`;
    const m = c.measureText(it.title);
    res[it.slug] = +(Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 100).toFixed(3);
  }
  return res;
}, items);
fs.writeFileSync('src/data/titleWidths.json', JSON.stringify(out, null, 1) + '\n');
console.log(out);
await b.close();
