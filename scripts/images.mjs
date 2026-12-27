// Turns raw-images/<slot>.png into the WebP files the site uses.
//   npm run images              every photo in raw-images/
//   npm run images thali        only the slots you name
import fs from 'node:fs';
import sharp from 'sharp';

const SOLID = ['finale-tray', 'shop-window', 'hero-wall', 'hero-wall-phone'];
const WIDEST = { 'hero-wall': 1920, 'hero-wall-phone': 1080 };
// Shown small on phones, so they also get an 800 pixel copy.
const SMALL = /^(style-|combo-|chutney-bowl$|fold-sealed$)/;
const webp = (img, quality) => img.webp({ quality, alphaQuality: 92, effort: 6, smartSubsample: true });

fs.mkdirSync('public/img', { recursive: true });
const all = fs.readdirSync('raw-images').filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4));
const want = process.argv.slice(2);
const missing = want.filter((n) => !all.includes(n));
if (missing.length) { console.error('Not in raw-images: ' + missing.join(', ')); process.exit(1); }
await Promise.all((want.length ? want : all).map(async (n) => {
  const raw = `raw-images/${n}.png`;
  const full = n.startsWith('style-') ? sharp(raw).resize({ width: 1254 }) : sharp(raw).resize({ width: WIDEST[n], withoutEnlargement: true });
  await webp(full, SOLID.includes(n) ? 80 : 82).toFile(`public/img/${n}.webp`);
  if (SMALL.test(n)) await webp(sharp(raw).resize({ width: 800 }), 80).toFile(`public/img/${n}-800.webp`);
}));
console.log(`${(want.length ? want : all).length} photos ready in public/img`);
