// Writes 480px-wide webp thumbnails of the lightbox-size images into public/media/t/<dir>/.
// Memory Lane items and tiles render small, so they load these and open the full file on click.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'public/media';
const DIRS = ['full', 'ffull'];
const W = 480;
let made = 0, saved = 0;
for (const dir of DIRS) {
  const out = path.join(ROOT, 't', dir);
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, dir))) {
    const src = path.join(ROOT, dir, f);
    if (!fs.statSync(src).isFile()) continue;
    const dst = path.join(out, f.replace(/\.[^.]+$/, '') + '.webp');
    if (fs.existsSync(dst)) continue;
    try {
      const info = await sharp(src, { animated: false }).resize({ width: W, withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(dst);
      made++; saved += fs.statSync(src).size - info.size;
    } catch (e) { console.warn('skip', f, e.message); }
  }
}
console.log(`thumbs: ${made}, saved ${(saved / 1048576).toFixed(1)} MB`);
