// Natural sizes (w,h) for the groups that feed photo collages, so frames can take each image's true aspect ratio.
//   node scripts/image-dims.mjs   -> src/data/imageDims.json
import fs from 'node:fs'; import sharp from 'sharp';
const GROUPS = ['v1c3', 'igJoonotjo', 'orkr24Sg', 'orkr24Bc', 'pressRoom', 'igHypeBoy', 'igCookie', 'igHurt', 'igAttention', 'lkMurakami', 'jp1', 'jp2', 'jp3', 'jp4'];
const src = fs.readFileSync('src/data/assetIndex.ts', 'utf8');
const G = JSON.parse(src.slice(src.indexOf('ASSET_GROUPS = {') + 15, src.indexOf('} as const') + 1));
const out = {};
for (const g of GROUPS) for (const x of G[g] || []) {
  if (!/\.(webp|png|jpg|jpeg)$/.test(x.url)) continue;
  try { const m = await sharp('public' + x.url).metadata(); out[x.url] = [m.width, m.height]; } catch {}
}
for (const f of fs.readdirSync('public/media/ffull')) { try { const m = await sharp('public/media/ffull/' + f).metadata(); out['/media/ffull/' + f] = [m.width, m.height]; } catch {} }
fs.writeFileSync('src/data/imageDims.json', JSON.stringify(out));
console.log(Object.keys(out).length, 'images', Math.round(JSON.stringify(out).length / 1024) + ' KB');
