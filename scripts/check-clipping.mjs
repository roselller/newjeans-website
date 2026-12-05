// Fails when any heading's ink is trimmed by an overflow clip: screenshot it, release every clip, screenshot again, compare.
//   node scripts/check-clipping.mjs http://127.0.0.1:4400 [widths...]
import { chromium } from '@playwright/test';
import sharp from 'sharp';
const raw = async (png) => (await sharp(png).raw().toBuffer({ resolveWithObject: true })).data;
// The live twill shader shifts the ground a few levels between frames; trimmed ink is a large, local change.
const strongDiff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 3) { if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 150) n++; } return n; };
const base = process.argv[2] || 'http://127.0.0.1:4400';
const widths = process.argv.slice(3).map(Number);
const paths = ['/', '/era/new-jeans/', '/era/ditto-omg/', '/era/zero/', '/era/get-up/', '/era/a-time-called-you/', '/era/gods/', '/era/my-demon/', '/era/njwmx/', '/era/how-sweet/', '/era/supernatural/', '/pause/', '/summer-2026/', '/archive/'];
const exe = process.env.CHROMIUM;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
let bad = 0;
for (const w of widths.length ? widths : [390, 1440]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage();
  for (const path of paths) {
    for (const sel of ['h1', '.next-pocket__title']) {
      await p.goto(base + path, { waitUntil: 'load' });
      await p.waitForTimeout(3000);
      const h = await p.$(sel);
      if (!h) continue;
      await p.addStyleTag({ content: '.stickers, .sleeves, .era-head__art, .care-tag { visibility: hidden !important } .preview { display: none !important } [aria-hidden="true"] { visibility: hidden !important }' });
      await h.scrollIntoViewIfNeeded();
      await p.waitForTimeout(1600);
      const name = (await h.textContent()).trim().slice(0, 24);
      const bb = await h.boundingBox();
      const pad = Math.round(bb.height * 0.4);
      const y0 = Math.max(0, bb.y - pad);
      const clip = { x: Math.max(0, bb.x - pad), y: y0, width: Math.min(w - Math.max(0, bb.x - pad), bb.width + 2 * pad), height: Math.min(900 - y0, bb.height + 2 * pad) };
      if (clip.height < 10) continue;
      const before = await p.screenshot({ clip, animations: 'disabled' });
      await p.addStyleTag({ content: '* { overflow: visible !important; overflow-clip-margin: 0 !important; }' });
      const after = await p.screenshot({ clip, animations: 'disabled' });
      const diff = before && after ? strongDiff(await raw(before), await raw(after)) : 0;
      if (diff > 40) { bad++; console.log('CLIPPED', w, path, sel, JSON.stringify(name), diff + 'px'); }
    }
  }
}
console.log(bad ? `${bad} clipped` : 'no clipped headings');
await b.close();
process.exit(bad ? 1 : 0);
