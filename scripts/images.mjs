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

// The thali photo has hard-edged wedges of light. This blends them into one soft sheen:
// brushing and rings vary along the radius and are kept, the wedges do not and are blurred.
async function thali() {
  const { data, info } = await sharp('raw-images/thali.png').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, cx = W / 2, R = W * 0.49, NA = 2160, NR = Math.floor(R * 0.84);
  const out = Buffer.from(data);
  const bil = (x, y, c) => { const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0, g = (i, j) => data[(Math.min(W - 1, j) * W + Math.min(W - 1, i)) * 4 + c]; return (g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy; };
  for (let c = 0; c < 3; c++) {
    const P = new Float32Array(NA * NR);
    for (let a = 0; a < NA; a++) { const co = Math.cos((a / NA) * 2 * Math.PI), si = Math.sin((a / NA) * 2 * Math.PI); for (let r = 0; r < NR; r++) P[a * NR + r] = bil(cx + co * r, cx + si * r, c); }
    const L = new Float32Array(NA * NR), rw = 14; // average along the radius
    for (let a = 0; a < NA; a++) for (let r = 0; r < NR; r++) { let s = 0, n = 0; for (let k = Math.max(0, r - rw); k <= Math.min(NR - 1, r + rw); k++) { s += P[a * NR + k]; n++; } L[a * NR + r] = s / n; }
    let B = L; const hw = 75; // three box passes round the plate, about 14 degrees of softening
    for (let pass = 0; pass < 3; pass++) { const N2 = new Float32Array(NA * NR); for (let r = 0; r < NR; r++) { let s = 0; for (let k = -hw; k <= hw; k++) s += B[((k + NA) % NA) * NR + r]; for (let a = 0; a < NA; a++) { N2[a * NR + r] = s / (2 * hw + 1); s += B[((a + hw + 1) % NA) * NR + r] - B[((a - hw + NA) % NA) * NR + r]; } } B = N2; }
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
      const dx = x - cx, dy = y - cx, r = Math.hypot(dx, dy); if (r >= NR - 1) continue;
      const af = ((Math.atan2(dy, dx) / (2 * Math.PI) + 1) % 1) * NA, a0 = Math.floor(af) % NA, a1 = (a0 + 1) % NA, fa = af - Math.floor(af), ri = Math.round(r);
      const d = (B[a0 * NR + ri] - L[a0 * NR + ri]) * (1 - fa) + (B[a1 * NR + ri] - L[a1 * NR + ri]) * fa;
      const mix = Math.min(1, (NR - r) / (NR * 0.08));
      const i = (y * W + x) * 4 + c; out[i] = Math.max(0, Math.min(255, Math.round(data[i] + d * mix)));
    }
  }
  return sharp(out, { raw: { width: W, height: W, channels: 4 } });
}

fs.mkdirSync('public/img', { recursive: true });
const all = fs.readdirSync('raw-images').filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4));
const want = process.argv.slice(2);
const missing = want.filter((n) => !all.includes(n));
if (missing.length) { console.error('Not in raw-images: ' + missing.join(', ')); process.exit(1); }
await Promise.all((want.length ? want : all).map(async (n) => {
  const raw = `raw-images/${n}.png`;
  const full = n === 'thali' ? await thali() : n.startsWith('style-') ? sharp(raw).resize({ width: 1254 }) : sharp(raw).resize({ width: WIDEST[n], withoutEnlargement: true });
  await webp(full, SOLID.includes(n) ? 80 : 82).toFile(`public/img/${n}.webp`);
  if (SMALL.test(n)) await webp(sharp(raw).resize({ width: 800 }), 80).toFile(`public/img/${n}-800.webp`);
}));
console.log(`${(want.length ? want : all).length} photos ready in public/img`);
