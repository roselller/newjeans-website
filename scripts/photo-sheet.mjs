// Contact sheet of every landscape image >= 1000px in the given asset groups (for picking wallpapers).
//   node scripts/photo-sheet.mjs <out.png> <group...>
import fs from 'node:fs'; import sharp from 'sharp';
const [out, ...groups] = process.argv.slice(2);
const src = fs.readFileSync('src/data/assetIndex.ts', 'utf8');
const G = JSON.parse(src.slice(src.indexOf('ASSET_GROUPS = {') + 15, src.indexOf('} as const') + 1));
const items = [];
for (const g of groups) for (const x of G[g] || []) {
  if (!/\.(webp|png|jpg)$/.test(x.url)) continue;
  try { const m = await sharp('public' + x.url).metadata(); if (m.width >= 1000) items.push({ g, n: x.name, u: x.url, w: m.width, h: m.height }); } catch {}
}
const cw = 300, ch = 200, cols = 5;
const cells = [];
for (const [i, it] of items.entries()) {
  cells.push({ input: await sharp('public' + it.u).resize(cw - 8, ch - 24, { fit: 'inside' }).flatten({ background: '#555' }).toBuffer(), left: (i % cols) * cw + 4, top: Math.floor(i / cols) * ch + 4 });
  cells.push({ input: Buffer.from(`<svg width="${cw}" height="18"><text x="4" y="13" font-size="11" fill="#fff" font-family="monospace">${i} ${it.g} ${it.n.slice(0, 26)} ${it.w}x${it.h}</text></svg>`), left: (i % cols) * cw, top: Math.floor(i / cols) * ch + ch - 20 });
}
const rows = Math.ceil(items.length / cols);
await sharp({ create: { width: cols * cw, height: Math.max(1, rows) * ch, channels: 3, background: '#222' } }).composite(cells).png().toFile(out);
console.log(items.map((it, i) => `${i} ${it.g} ${it.n} ${it.w}x${it.h}`).join('\n'));
