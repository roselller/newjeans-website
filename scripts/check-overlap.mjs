// Fails when the sleeve art, care tag, title or lead overlap one another in an era header.
//   node scripts/check-overlap.mjs http://127.0.0.1:4400 [widths...]
import { chromium } from '@playwright/test';
const base = process.argv[2] || 'http://127.0.0.1:4400';
const widths = process.argv.slice(3).map(Number);
const slugs = ['new-jeans','ditto-omg','zero','get-up','a-time-called-you','gods','my-demon','njwmx','how-sweet','supernatural'];
const exe = process.env.CHROMIUM;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
let bad = 0;
for (const [w, h] of (widths.length ? widths : [390, 768, 1100, 1440, 1920]).map((x) => [x, x > 1000 ? Math.round(x * 0.56) : 844])) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  for (const s of slugs) {
    await p.goto(`${base}/era/${s}/`, { waitUntil: 'load' });
    await p.waitForTimeout(3200);
    const r = await p.evaluate(() => {
      const q = (sel) => document.querySelector(sel)?.getBoundingClientRect();
      const ink = (sel) => { const el = document.querySelector(sel); const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const rs = []; let n; while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const r = document.createRange(); r.selectNodeContents(n); rs.push(r.getBoundingClientRect()); } if (!rs.length) return null; return { left: Math.min(...rs.map((r) => r.left)), right: Math.max(...rs.map((r) => r.right)), top: Math.min(...rs.map((r) => r.top)), bottom: Math.max(...rs.map((r) => r.bottom)), width: 1 }; };
      const boxes = { art: q('.era-head__art'), tag: q('.care-tag'), title: ink('.era-head__title'), lead: ink('.era-head__lead') };
      const hit = (a, c) => a && c && a.width && c.width && a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 2 && c.top < a.bottom - 2;
      const out = [];
      for (const [x, y] of [['art', 'tag'], ['art', 'title'], ['art', 'lead'], ['tag', 'title'], ['tag', 'lead']]) if (hit(boxes[x], boxes[y])) out.push(`${x}x${y}`);
      return out;
    });
    if (r.length) { bad++; console.log('OVERLAP', w, s, r.join(',')); }
  }
}
console.log(bad ? `${bad} overlapping headers` : 'no header overlaps');
await b.close();
process.exit(bad ? 1 : 0);
