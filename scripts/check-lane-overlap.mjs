// Memory Lane: no sticker may touch a print, a sprite or another sticker at any scroll position.
//   node scripts/check-lane-overlap.mjs http://127.0.0.1:4400 [widths...]
import { chromium } from '@playwright/test';
const base = process.argv[2] || 'http://127.0.0.1:4400';
const widths = process.argv.slice(3).map(Number);
const slugs = ['new-jeans','ditto-omg','get-up','how-sweet','supernatural'];
const exe = process.env.CHROMIUM;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
let bad = 0, checked = 0;
for (const w of widths.length ? widths : [390, 1440, 1920]) {
  const p = await (await b.newContext({ viewport: { width: w, height: w > 1000 ? 900 : 844 } })).newPage();
  for (const s of slugs) {
    await p.goto(`${base}/era/${s}/`, { waitUntil: 'load' });
    await p.waitForTimeout(2500);
    const band = await p.$('section[aria-label^="Memory Lane"]');
    if (!band) continue;
    const top = await band.evaluate((el) => el.getBoundingClientRect().top + scrollY);
    const height = await band.evaluate((el) => el.offsetHeight);
    for (let i = 0; i < 6; i++) {
      await p.evaluate((y) => scrollTo(0, y), top + (height - 900) * (i / 5));
      await p.waitForTimeout(500);
      const r = await p.evaluate(() => {
        const rect = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
        const st = [...document.querySelectorAll('[data-lane-sticker]')].map(rect);
        const it = [...document.querySelectorAll('[data-lane-item]')].map(rect);
        const hit = (a, c) => a.l < c.r && c.l < a.r && a.t < c.b && c.t < a.b;
        let n = 0;
        for (let i = 0; i < st.length; i++) { for (const o of it) if (hit(st[i], o)) n++; for (let j = i + 1; j < st.length; j++) if (hit(st[i], st[j])) n++; }
        return { n, st: st.length };
      });
      checked++;
      if (r.n) { bad++; console.log('LANE OVERLAP', w, s, 'scroll', i, r); }
      if (!r.st && i === 0) console.log('no stickers placed', w, s);
    }
  }
}
console.log(bad ? `${bad}/${checked} lane checks overlapped` : `no lane overlaps (${checked} checks)`);
await b.close();
process.exit(bad ? 1 : 0);
