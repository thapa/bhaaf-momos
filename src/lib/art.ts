// Drawn placeholders for every image slot. They keep the same framing the real
// photos need (see doc/slots.md), so swapping one for the other moves nothing.
import { PLEATS, PLEAT_STEP, PLEAT_FLAP, PLEAT_LINE } from './pleat';
import { SLOT_SIZE } from '../data/slots';

type Pal = { hi: string; base: string; mid: string; low: string; line: string };
const PAL: Record<string, Pal> = {
  steamed: { hi: '#FFFDF7', base: '#FAF0DF', mid: '#EBDAC0', low: '#CDB491', line: '#A98A62' },
  fried: { hi: '#FFD98A', base: '#F3B445', mid: '#DE8E23', low: '#AE5F10', line: '#7F420A' },
  tandoori: { hi: '#FF9A5C', base: '#E9622B', mid: '#C43F16', low: '#8A230A', line: '#571304' },
  kurkure: { hi: '#FFC46B', base: '#EE9A35', mid: '#D07518', low: '#974A0B', line: '#6B3006' },
  afghani: { hi: '#FFFFFF', base: '#FFF8EA', mid: '#F0E1C6', low: '#D2BC97', line: '#B39668' },
};

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const f = (n: number) => n.toFixed(1);

const steel = (id: string, vertical = false) =>
  `<linearGradient id="${id}" ${vertical ? 'x1="0" y1="0" x2="0" y2="1"' : ''}><stop offset="0" stop-color="#5F666A"/><stop offset=".1" stop-color="#B9C0C3"/><stop offset=".27" stop-color="#F5F8F9"/><stop offset=".42" stop-color="#A9B1B5"/><stop offset=".6" stop-color="#E1E6E8"/><stop offset=".8" stop-color="#8C9498"/><stop offset="1" stop-color="#4E5458"/></linearGradient>`;

/* ---------- momo seen from above, radius 100 ---------- */
function topSymbol(kind: string, id = `t-${kind}`) {
  const c = PAL[kind];
  const r = rng(kind.length * 97);
  let out = `<radialGradient id="${id}-b" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${c.hi}"/><stop offset=".6" stop-color="${c.base}"/><stop offset="1" stop-color="${c.low}"/></radialGradient>
  <linearGradient id="${id}-p" gradientUnits="userSpaceOnUse" x1="-24" y1="-60" x2="40" y2="-50"><stop offset="0" stop-color="${c.low}"/><stop offset=".22" stop-color="${c.mid}"/><stop offset=".62" stop-color="${c.hi}"/><stop offset="1" stop-color="${c.base}"/></linearGradient>
  <radialGradient id="${id}-s" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${c.line}" stop-opacity=".55"/></radialGradient>
  <symbol id="${id}" viewBox="-112 -112 224 224" overflow="visible"><circle r="99" fill="url(#${id}-b)"/>`;
  for (let i = 0; i < PLEATS; i++) {
    out += `<g transform="rotate(${i * PLEAT_STEP})"><path d="${PLEAT_FLAP}" fill="url(#${id}-p)"/><path d="${PLEAT_LINE}" fill="none" stroke="${c.line}" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/></g>`;
  }
  out += `<circle r="15" fill="url(#${id}-b)"/><path d="M-9 4C-6-9 9-8 8 2 7 9-3 8-3 2" fill="none" stroke="${c.line}" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/><circle r="102" fill="url(#${id}-s)"/>`;
  if (kind === 'tandoori') for (let i = 0; i < 9; i++) out += `<ellipse cx="${f(r() * 130 - 65)}" cy="${f(r() * 130 - 65)}" rx="${f(6 + r() * 13)}" ry="${f(4 + r() * 7)}" transform="rotate(${f(r() * 180)})" fill="#2A0C05" opacity=".5"/>`;
  if (kind === 'fried') for (let i = 0; i < 16; i++) out += `<circle cx="${f(r() * 140 - 70)}" cy="${f(r() * 140 - 70)}" r="${f(2 + r() * 4)}" fill="#FFE7AE" opacity=".65"/>`;
  if (kind === 'kurkure') out += crumbs(r, 120, 96, 96, 0, 0, 7);
  if (kind === 'afghani') out += flecks(r, 34, 80, 80, 0, 0);
  return out + '</symbol>';
}
const top = (kind: string, x: number, y: number, rad: number, rot = 0) =>
  `<use href="#t-${kind}" x="-112" y="-112" width="224" height="224" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${(rad / 100).toFixed(3)})"/>`;

function crumbs(r: () => number, n: number, rx: number, ry: number, cx: number, cy: number, size: number) {
  const cols = ['#FFD58C', '#F4A640', '#D97B1B', '#B65A0E', '#FFE3AE'];
  let o = '';
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283;
    const d = Math.sqrt(r());
    const x = cx + Math.cos(a) * d * rx;
    const y = cy + Math.sin(a) * d * ry;
    const s = size * (0.5 + r());
    o += `<path d="M${f(x)} ${f(y - s)}L${f(x + s * 1.1)} ${f(y - s * 0.1)}L${f(x + s * 0.3)} ${f(y + s)}L${f(x - s)} ${f(y + s * 0.4)}Z" fill="${cols[Math.floor(r() * cols.length)]}" stroke="#7A3A08" stroke-opacity=".35" stroke-width=".8"/>`;
  }
  return o;
}
function flecks(r: () => number, n: number, rx: number, ry: number, cx: number, cy: number) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283;
    const d = Math.sqrt(r());
    const x = cx + Math.cos(a) * d * rx;
    const y = cy + Math.sin(a) * d * ry;
    o += r() > 0.3
      ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1 + r() * 1.8)}" fill="#3A2C1E"/>`
      : `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(4 + r() * 3)}" ry="2.4" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="#4F8A35"/>`;
  }
  return o;
}

/* ---------- momo seen from the side, 200 wide, base on y=0 ---------- */
function sideSymbol(kind: string) {
  const c = PAL[kind];
  const id = `s-${kind}`;
  const r = rng(kind.charCodeAt(0) * 31);
  const body = 'M-93-22C-104-62-66-104-17-123C-13-141 13-141 17-123C66-104 104-62 93-22C88 5-88 5-93-22Z';
  // Fan of segment edges from the knot down to the shoulder.
  const edge = (t: number) => {
    const s = Math.sin(t * 1.45);
    return { x0: t * 13, y0: -126, x1: s * 46 + 8, y1: -100 + Math.abs(t) * 8, x2: s * 86 + 5, y2: -66 + Math.abs(t) * 18, x3: s * 97, y3: -20 };
  };
  const N = 11;
  let seg = '';
  for (let i = 0; i < N; i++) {
    const a = edge(-1 + (2 * i) / N);
    const b = edge(-1 + (2 * (i + 1)) / N);
    seg += `<path d="M${f(a.x0)} ${a.y0}C${f(a.x1)} ${f(a.y1)} ${f(a.x2)} ${f(a.y2)} ${f(a.x3)} ${a.y3}L${f(b.x3)} ${b.y3}C${f(b.x2)} ${f(b.y2)} ${f(b.x1)} ${f(b.y1)} ${f(b.x0)} ${b.y0}Z" fill="url(#${id}-g)"/><path d="M${f(a.x0)} ${a.y0}C${f(a.x1)} ${f(a.y1)} ${f(a.x2)} ${f(a.y2)} ${f(a.x3)} ${a.y3}" fill="none" stroke="${c.line}" stroke-opacity=".5" stroke-width="1.5"/>`;
  }
  let extra = '';
  if (kind === 'fried') for (let i = 0; i < 26; i++) extra += `<circle cx="${f(r() * 150 - 75)}" cy="${f(-12 - r() * 82)}" r="${f(1.6 + r() * 4)}" fill="#FFE9B5" opacity="${f(0.35 + r() * 0.4)}"/>`;
  if (kind === 'tandoori') {
    for (let i = 0; i < 9; i++) extra += `<ellipse cx="${f(r() * 140 - 70)}" cy="${f(-20 - r() * 80)}" rx="${f(8 + r() * 15)}" ry="${f(4 + r() * 6)}" transform="rotate(${f(-25 + r() * 20)})" fill="#260A04" opacity=".5"/>`;
    extra += `<path d="M-60-70q20-18 44-22M-74-40q10-12 20-18" stroke="#FFC79A" stroke-width="4" stroke-linecap="round" fill="none" opacity=".6"/>`;
  }
  if (kind === 'kurkure') extra += crumbs(r, 230, 94, 62, 0, -56, 7.5);
  if (kind === 'afghani') extra += `<path d="M-84-52C-70-104-26-126 0-128 30-126 72-102 84-52 88-30 74-26 70-42 66-54 56-50 54-34 52-14 38-14 36-32 34-46 22-46 20-30 18-6 2-6 0-28-2-44-14-44-16-32-18-18-32-18-34-34-37-50-48-48-50-36-54-20-88-28-84-52Z" fill="#FFFDF6" stroke="#D9C39C" stroke-width="1.6"/>` + flecks(r, 40, 66, 34, 0, -82);
  return `<radialGradient id="${id}-b" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${c.hi}"/><stop offset=".5" stop-color="${c.base}"/><stop offset=".85" stop-color="${c.mid}"/><stop offset="1" stop-color="${c.low}"/></radialGradient>
  <linearGradient id="${id}-g"><stop offset="0" stop-color="${c.low}"/><stop offset=".3" stop-color="${c.mid}"/><stop offset=".65" stop-color="${c.hi}"/><stop offset="1" stop-color="${c.base}"/></linearGradient>
  <linearGradient id="${id}-f" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
  <mask id="${id}-m" maskUnits="userSpaceOnUse" x="-110" y="-140" width="220" height="130"><rect x="-110" y="-140" width="220" height="130" fill="url(#${id}-f)"/></mask>
  <linearGradient id="${id}-u" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="${c.line}" stop-opacity="0"/><stop offset="1" stop-color="${c.line}" stop-opacity=".6"/></linearGradient>
  <symbol id="${id}" viewBox="-110 -150 220 160" overflow="visible"><path d="${body}" fill="url(#${id}-b)"/><g mask="url(#${id}-m)">${seg}</g><ellipse cx="1" cy="-128" rx="15" ry="9" fill="${c.base}" stroke="${c.line}" stroke-opacity=".5" stroke-width="1.4"/><path d="M-8-128c4-6 14-5 14 0s-8 5-9 1" fill="none" stroke="${c.line}" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>${extra}<path d="${body}" fill="url(#${id}-u)"/></symbol>`;
}
const side = (kind: string, x: number, y: number, s: number, rot = 0) =>
  `<use href="#s-${kind}" x="-110" y="-150" width="220" height="160" transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})"/>`;

/* ---------- steamer, seen from about 16 degrees above ---------- */
const wall = (y1: number, y2: number, rx1 = 250, ry1 = 70, rx2 = 250, ry2 = 70, fill = 'url(#st)') =>
  `<path d="M${300 - rx1} ${y1}A${rx1} ${ry1} 0 0 0 ${300 + rx1} ${y1}L${300 + rx2} ${y2}A${rx2} ${ry2} 0 0 1 ${300 - rx2} ${y2}Z" fill="${fill}"/>`;
const ring = (y: number, rx: number, ry: number, col = '#fff', op = 0.5, w = 2) =>
  `<path d="M${300 - rx} ${y}A${rx} ${ry} 0 0 0 ${300 + rx} ${y}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${w}"/>`;
const lug = (y: number) =>
  `<path d="M52 ${y}c-30-6-42 6-40 20s20 20 44 12" fill="none" stroke="#6F777B" stroke-width="11" stroke-linecap="round"/><path d="M52 ${y}c-30-6-42 6-40 20s20 20 44 12" fill="none" stroke="#D8DEE0" stroke-width="4" stroke-linecap="round"/><path d="M548 ${y}c30-6 42 6 40 20s-20 20-44 12" fill="none" stroke="#50575B" stroke-width="11" stroke-linecap="round"/><path d="M548 ${y}c30-6 42 6 40 20s-20 20-44 12" fill="none" stroke="#AEB6BA" stroke-width="4" stroke-linecap="round"/>`;
const steelDefs = `${steel('st')}<radialGradient id="in" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#7C8488"/><stop offset="1" stop-color="#2B3033"/></radialGradient><linearGradient id="fl"><stop offset="0" stop-color="#8E969A"/><stop offset=".5" stop-color="#DCE2E4"/><stop offset="1" stop-color="#7B8387"/></linearGradient>`;

function tier(full: boolean) {
  let o = lug(186) + `<ellipse cx="300" cy="167" rx="250" ry="70" fill="url(#st)"/><ellipse cx="300" cy="168" rx="239" ry="63" fill="url(#in)"/>`;
  if (full) {
    const row = (y: number, n: number, span: number, s: number) =>
      Array.from({ length: n }, (_, i) => side('steamed', 300 - span / 2 + (span / (n - 1)) * i, y + (Math.abs(i - (n - 1) / 2) * -7), s)).join('');
    o += row(166, 4, 290, 0.62) + row(196, 5, 372, 0.66) + row(226, 4, 300, 0.74);
  } else {
    o += `<ellipse cx="300" cy="188" rx="222" ry="52" fill="url(#fl)"/>`;
    for (let j = -4; j <= 4; j++) for (let i = -10; i <= 10; i++) {
      const x = i * 21 + (j % 2 ? 10 : 0), y = j * 11;
      if ((x / 208) ** 2 + (y / 45) ** 2 < 1) o += `<ellipse cx="${300 + x}" cy="${188 + y}" rx="5" ry="2.4" fill="#2B3033"/>`;
    }
  }
  return o + wall(167, 233) + ring(170, 250, 70, '#fff', 0.85, 5) + ring(178, 250, 70, '#3A4044', 0.45, 2) + ring(204, 250, 70, '#3A4044', 0.18, 2) + ring(229, 250, 70, '#2B3033', 0.5, 4);
}
function pot() {
  let o = lug(168) + `<ellipse cx="300" cy="140" rx="250" ry="70" fill="url(#st)"/><ellipse cx="300" cy="141" rx="239" ry="63" fill="url(#in)"/><ellipse cx="300" cy="154" rx="226" ry="53" fill="#9DB4BC"/><ellipse cx="300" cy="154" rx="226" ry="53" fill="url(#fl)" opacity=".35"/>`;
  const r = rng(12);
  for (let i = 0; i < 46; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()), s = 4 + r() * 12;
    o += `<ellipse cx="${f(300 + Math.cos(a) * d * 205)}" cy="${f(155 + Math.sin(a) * d * 42)}" rx="${f(s)}" ry="${f(s * 0.55)}" fill="#DDE9ED" fill-opacity=".5" stroke="#fff" stroke-opacity=".8" stroke-width="1.4"/>`;
  }
  return o + wall(140, 268, 250, 70, 226, 62) + ring(143, 250, 70, '#fff', 0.85, 5) + ring(151, 249, 70, '#3A4044', 0.45, 2) + ring(196, 241, 67, '#3A4044', 0.16, 2) + ring(204, 240, 67, '#fff', 0.3, 2) + ring(262, 227, 62, '#2B3033', 0.55, 5);
}
function lid() {
  const dome = 'M44 250C46 160 170 112 300 112S554 160 556 250A256 72 0 0 1 44 250Z';
  return `<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1A1E20" stop-opacity=".5"/></linearGradient>
  <path d="${dome}" fill="url(#st)"/><path d="${dome}" fill="url(#sh)"/><path d="M112 214c30-46 92-72 150-78" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="12" stroke-linecap="round"/>
  ${ring(236, 252, 71, '#3A4044', 0.3, 2)}${ring(252, 256, 72, '#fff', 0.9, 6)}${ring(258, 256, 72, '#2B3033', 0.45, 3)}
  <ellipse cx="300" cy="116" rx="44" ry="12" fill="#6F777B"/><path d="M284 114l4-22h24l4 22Z" fill="#50575B"/><ellipse cx="300" cy="84" rx="31" ry="17" fill="#1C1413"/><ellipse cx="292" cy="78" rx="13" ry="5" fill="#fff" opacity=".4"/><circle cx="392" cy="150" r="5" fill="#2B3033"/>`;
}

/* ---------- round plates from above, radius 390 in 800 ---------- */
const sheen = (cx: number, cy: number, r: number, n = 6) => {
  let o = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + 0.5, w = 0.2 + (i % 2) * 0.14;
    const pt = (t: number) => `${f(cx + Math.cos(t) * r)} ${f(cy + Math.sin(t) * r)}`;
    o += `<path d="M${cx} ${cy}L${pt(a - w)}A${r} ${r} 0 0 1 ${pt(a + w)}Z" fill="${i % 2 ? '#4E5559' : '#fff'}" opacity="${i % 2 ? 0.16 : 0.42}"/>`;
  }
  return o;
};
const steelPlate = (c = 400, R = 390) =>
  `<radialGradient id="pl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#DDE2E4"/><stop offset=".8" stop-color="#C3CACD"/><stop offset=".84" stop-color="#7E878B"/><stop offset=".88" stop-color="#EDF1F2"/><stop offset=".96" stop-color="#C6CDD0"/><stop offset="1" stop-color="#737C80"/></radialGradient><circle cx="${c}" cy="${c}" r="${R}" fill="url(#pl)"/>${sheen(c, c, R * 0.8)}<circle cx="${c}" cy="${c}" r="${R * 0.55}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><circle cx="${c}" cy="${c}" r="${R * 0.3}" fill="none" stroke="#5B6367" stroke-opacity=".2" stroke-width="2"/>`;
const enamel = (rim: string, base = '#FFF7EC') =>
  `<circle cx="400" cy="400" r="390" fill="${rim}"/><circle cx="400" cy="400" r="366" fill="${base}"/><circle cx="400" cy="400" r="292" fill="none" stroke="#170E0D" stroke-opacity=".12" stroke-width="10"/><circle cx="400" cy="400" r="286" fill="#fff" fill-opacity=".5"/>`;
const katori = (x: number, y: number, r: number, sauce: string) =>
  `<circle cx="${x + 5}" cy="${y + 8}" r="${r}" fill="#170E0D" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#E8ECEE"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#7E878B" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * 0.8}" fill="${sauce}"/><ellipse cx="${x - r * 0.28}" cy="${y - r * 0.34}" rx="${r * 0.28}" ry="${r * 0.14}" fill="#fff" opacity=".35" transform="rotate(-30 ${x} ${y})"/>`;
const shadowTop = (x: number, y: number, r: number) => `<circle cx="${f(x + r * 0.07)}" cy="${f(y + r * 0.12)}" r="${f(r * 1.02)}" fill="#170E0D" opacity=".26"/>`;
const ringOf = (kind: string, n: number, cx: number, cy: number, dist: number, rad: number, off = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 6.283 + off;
    const x = cx + Math.cos(a) * dist, y = cy + Math.sin(a) * dist;
    return shadowTop(x, y, rad) + top(kind, x, y, rad, i * 47);
  }).join('');

function combo(id: string) {
  const S = topSymbol('steamed');
  if (id === 'solo') return S + steelPlate() + ringOf('steamed', 5, 350, 420, 150, 82, 0.3) + `<circle cx="592" cy="246" r="88" fill="#170E0D" opacity=".25"/><circle cx="584" cy="236" r="86" fill="#EEF3F4" opacity=".9"/><circle cx="584" cy="236" r="72" fill="#B9783F"/><circle cx="584" cy="236" r="72" fill="none" stroke="#8B5226" stroke-width="5"/><path d="M540 214q22-26 54-24" stroke="#F0CFA4" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if (id === 'toothpicks') return S + enamel('#F2B705') + ringOf('steamed', 10, 400, 400, 236, 68) + katori(352, 400, 62, '#C4161C') + katori(462, 400, 50, '#5E9A3C') + `<path d="M232 566l150-92M262 604l140-104" stroke="#D9A860" stroke-width="7" stroke-linecap="round"/>`;
  if (id === 'fog') {
    const r = rng(5);
    let n = '';
    for (let i = 0; i < 20; i++) n += `<path d="M${f(170 + r() * 80)} ${f(230 + r() * 330)}c${f(60 + r() * 60)} ${f(-90 + r() * 180)} ${f(150 + r() * 60)} ${f(-90 + r() * 180)} ${f(330 + r() * 60)} ${f(-40 + r() * 80)}" stroke="${i % 2 ? '#F7DD9C' : '#EBC471'}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
    let g = '';
    for (let i = 0; i < 26; i++) g += `<circle cx="${f(190 + r() * 420)}" cy="${f(190 + r() * 420)}" r="${f(7 + r() * 8)}" fill="none" stroke="${i % 3 ? '#4F9A3A' : '#D9441E'}" stroke-width="5"/>`;
    return S + `<circle cx="400" cy="400" r="390" fill="#1F2A2C"/><circle cx="400" cy="400" r="352" fill="#33474A"/><clipPath id="bw"><circle cx="400" cy="400" r="330"/></clipPath><circle cx="400" cy="400" r="330" fill="#C9712A"/><g clip-path="url(#bw)">${n}${g}</g>` + ringOf('steamed', 5, 400, 400, 178, 88, 0.7);
  }
  if (id === 'half') return topSymbol('tandoori') + topSymbol('afghani') + enamel('#C4161C') + `<path d="M400 118V682" stroke="#170E0D" stroke-opacity=".25" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round"/>` + [[262, 262], [300, 400], [262, 538], [170, 330], [170, 470]].map(([x, y], i) => shadowTop(x, y, 72) + top('tandoori', x, y, 72, i * 61)).join('') + [[538, 262], [500, 400], [538, 538], [630, 330], [630, 470]].map(([x, y], i) => shadowTop(x, y, 72) + top('afghani', x, y, 72, i * 61)).join('');
  const kinds = ['steamed', 'fried', 'tandoori', 'kurkure', 'afghani'];
  return kinds.map((k) => topSymbol(k)).join('') + steelPlate() + kinds.map((k, i) => {
    const a = (i / 5) * 6.283 - 1.57;
    return [[250, -0.27], [250, 0.27], [138, 0]].map(([d, o], j) => {
      const x = 400 + Math.cos(a + o) * d, y = 400 + Math.sin(a + o) * d;
      return shadowTop(x, y, 64) + top(k, x, y, 64, j * 50 + i * 20);
    }).join('');
  }).join('') + katori(400, 400, 56, '#C4161C');
}

function filling() {
  const r = rng(77);
  const cols = ['#8FB65A', '#C9DDA0', '#F0E6CB', '#E98A3A', '#6E9A45', '#F7F1E0', '#D9C08F'];
  let o = `<circle cx="306" cy="312" r="122" fill="#8C7350" opacity=".35"/><circle cx="300" cy="300" r="112" fill="#BFA872"/>`;
  for (let i = 0; i < 260; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * 112, x = 300 + Math.cos(a) * d, y = 300 + Math.sin(a) * d, s = 5 + r() * 8;
    o += `<rect x="${f(x - s)}" y="${f(y - s * 0.45)}" width="${f(s * 2)}" height="${f(s * 0.9)}" rx="2.5" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="${cols[Math.floor(r() * cols.length)]}" stroke="#5E4A28" stroke-opacity=".28" stroke-width="1"/>`;
  }
  return o + `<ellipse cx="270" cy="262" rx="56" ry="34" fill="#fff" opacity=".14"/>`;
}
function disc() {
  const r = rng(3);
  let pts = '';
  for (let i = 0; i <= 60; i++) {
    const a = (i / 60) * 6.283, d = 250 + Math.sin(a * 5) * 2.2 + Math.cos(a * 3) * 2;
    pts += `${i ? 'L' : 'M'}${f(300 + Math.cos(a) * d)} ${f(300 + Math.sin(a) * d)}`;
  }
  let o = `<radialGradient id="dg" cx=".42" cy=".38" r=".68"><stop offset="0" stop-color="#FFFDF7"/><stop offset=".7" stop-color="#F8ECD8"/><stop offset=".93" stop-color="#EBD9BC"/><stop offset="1" stop-color="#D2BA95"/></radialGradient><path d="${pts}Z" fill="url(#dg)"/>`;
  for (let i = 0; i < 80; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 238; o += `<circle cx="${f(300 + Math.cos(a) * d)}" cy="${f(300 + Math.sin(a) * d)}" r="${f(1 + r() * 3)}" fill="${r() > 0.5 ? '#fff' : '#DCC7A3'}" opacity=".6"/>`; }
  return o;
}
function bowl() {
  const r = rng(9);
  let o = `<radialGradient id="cb" cx=".4" cy=".34" r=".75"><stop offset="0" stop-color="#EE3B2C"/><stop offset=".55" stop-color="#C4161C"/><stop offset="1" stop-color="#7E0A10"/></radialGradient><circle cx="400" cy="400" r="390" fill="url(#pl2)"/><radialGradient id="pl2" cx=".5" cy=".5" r=".5"><stop offset=".74" stop-color="#4E5559"/><stop offset=".82" stop-color="#AEB6BA"/><stop offset=".92" stop-color="#F2F5F6"/><stop offset="1" stop-color="#7E878B"/></radialGradient><circle cx="400" cy="408" r="304" fill="url(#cb)"/>`;
  for (let i = 0; i < 90; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 280; const x = 400 + Math.cos(a) * d, y = 408 + Math.sin(a) * d; o += r() > 0.4 ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="6" ry="3.6" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="#F7C65A" opacity=".85"/>` : `<rect x="${f(x)}" y="${f(y)}" width="${f(9 + r() * 14)}" height="7" rx="2" transform="rotate(${f(r() * 180)} ${f(x)} ${f(y)})" fill="#8A0C10"/>`; }
  return o + `<path d="M190 330C220 230 300 170 400 160" stroke="#fff" stroke-opacity=".4" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="176" cy="378" r="10" fill="#fff" opacity=".4"/>`;
}
function shopWindow() {
  let o = `<linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1512"/><stop offset="1" stop-color="#2C1A12"/></linearGradient><radialGradient id="gl" cx=".42" cy=".34" r=".75"><stop offset="0" stop-color="#FFD98A"/><stop offset=".35" stop-color="#E98A2E"/><stop offset=".75" stop-color="#7A2A14"/><stop offset="1" stop-color="#2A110B"/></radialGradient><radialGradient id="bl"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".18" stop-color="#FFE29A" stop-opacity=".95"/><stop offset="1" stop-color="#FFC65A" stop-opacity="0"/></radialGradient>${steel('st')}<radialGradient id="in" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#7C8488"/><stop offset="1" stop-color="#2B3033"/></radialGradient>
  <rect width="1600" height="900" fill="url(#nt)"/><rect width="1600" height="900" fill="url(#gl)"/>`;
  // Back wall: tiles, shelf with jars.
  for (let y = 0; y < 5; y++) for (let x = 0; x < 20; x++) o += `<rect x="${x * 82 + (y % 2) * 41 - 40}" y="${170 + y * 62}" width="78" height="58" rx="4" fill="#FFE9BE" opacity="${f(0.05 + ((x * 7 + y * 3) % 5) * 0.02)}"/>`;
  o += `<rect x="960" y="352" width="600" height="14" fill="#5A2413"/>`;
  const jars = ['#C4161C', '#F2B705', '#5E9A3C', '#E8551F', '#FFF7EC', '#C4161C', '#8A4A1C', '#F2B705'];
  jars.forEach((c, i) => { if (i > 3) return; const x = 990 + i * 140; o += `<rect x="${x}" y="256" width="76" height="96" rx="12" fill="#FFF3D6" opacity=".35"/><rect x="${x + 5}" y="${284 + (i % 3) * 8}" width="66" height="${64 - (i % 3) * 8}" rx="8" fill="${c}"/><rect x="${x - 3}" y="244" width="82" height="18" rx="6" fill="#3B1810"/>`; });
  [330, 720, 1110].forEach((x, i) => { o += `<path d="M${x} 0V${120 + i * 14}" stroke="#1B0E0A" stroke-width="5"/><circle cx="${x}" cy="${150 + i * 14}" r="210" fill="url(#bl)"/><circle cx="${x}" cy="${150 + i * 14}" r="25" fill="#FFF8E2"/>`; });
  // Cook, in silhouette.
  o += `<g transform="translate(-90 0)"><path d="M824 700C814 560 846 486 906 470 882 444 880 392 922 380c46-8 74 30 58 72-6 14-12 20-14 24 62 18 92 84 88 224Z" fill="#2A110B"/><path d="M886 396c-6-40 24-62 56-58 38 4 50 34 40 62-30-14-64-16-96-4Z" fill="#C4161C"/><path d="M850 560c-60 20-120 26-168 8l-8 34c60 26 128 18 190-10Z" fill="#2A110B"/></g>`;
  // Counter with the steamer.
  o += `<rect y="690" width="1600" height="210" fill="#3B1810"/><rect y="690" width="1600" height="16" fill="#C9CDD0"/><g transform="translate(250 468) scale(.7)">${pot()}<g transform="translate(0 -93)">${wall(167, 233)}${ring(170, 250, 70, '#fff', 0.8, 5)}${ring(229, 250, 70, '#2B3033', 0.5, 4)}</g><g transform="translate(0 -159)">${wall(167, 233)}${ring(170, 250, 70, '#fff', 0.8, 5)}${ring(229, 250, 70, '#2B3033', 0.5, 4)}</g><g transform="translate(0 -242)">${lid()}</g></g>`;
  return o + `<rect x="0" y="770" width="1600" height="130" fill="#170E0D" opacity=".35"/>`;
}
function lidTop() {
  let o = `<radialGradient id="lt" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F2F5F6"/><stop offset=".45" stop-color="#C9CFD2"/><stop offset=".88" stop-color="#A5ADB1"/><stop offset=".91" stop-color="#5F686C"/><stop offset=".94" stop-color="#F2F5F6"/><stop offset="1" stop-color="#737C80"/></radialGradient><circle cx="500" cy="500" r="490" fill="url(#lt)"/>${sheen(500, 500, 440, 8)}`;
  for (let r = 110; r < 440; r += 22) o += `<circle cx="500" cy="500" r="${r}" fill="none" stroke="${r % 44 ? '#fff' : '#4E5559'}" stroke-opacity=".16" stroke-width="1.6"/>`;
  return o + `<circle cx="770" cy="430" r="11" fill="#2B3033"/><circle cx="512" cy="522" r="92" fill="#170E0D" opacity=".32"/><circle cx="500" cy="500" r="86" fill="#5F686C"/><circle cx="500" cy="500" r="74" fill="#1C1413"/><ellipse cx="474" cy="470" rx="30" ry="17" transform="rotate(-38 474 470)" fill="#fff" opacity=".32"/>`;
}
function tray() {
  const r = rng(41);
  let o = `${topSymbol('steamed')}${steel('st')}<rect width="1600" height="900" fill="#8D969A"/><rect width="1600" height="900" fill="url(#st)" opacity=".5"/>`;
  for (let y = 10; y < 900; y += 34) for (let x = (y / 34) % 2 > 1 ? 12 : 30; x < 1600; x += 36) o += `<circle cx="${x}" cy="${y}" r="6" fill="#2B3033" opacity=".75"/>`;
  const R = 104;
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) {
    const x = i * 212 - 20 + (j % 2) * 106 + r() * 10, y = j * 184 - 12 + r() * 10;
    o += shadowTop(x, y, R) + top('steamed', x, y, R, r() * 360);
  }
  return o;
}
function styleCut(kind: string) {
  const g = (x: number, y: number, s: number) => `<ellipse cx="${x}" cy="${y - 2}" rx="${94 * s}" ry="${15 * s}" fill="#170E0D" opacity=".28"/>`;
  let under = '';
  if (kind === 'afghani') under = `<path d="M70 520c20-60 150-80 330-80s320 24 330 84-150 64-330 64S50 580 70 520Z" fill="#FFFDF6" stroke="#D9C39C" stroke-width="3"/>`;
  return sideSymbol(kind) + under + g(232, 470, 1.85) + side(kind, 232, 470, 1.85, -3) + g(574, 470, 1.85) + side(kind, 574, 470, 1.85, 4) + g(404, 566, 2.15) + side(kind, 404, 566, 2.15);
}

/* ---------- registry ---------- */
const DRAW: Record<string, () => string> = {
  'steamer-lid': () => steelDefs + lid(),
  'steamer-tier-full': () => steelDefs + sideSymbol('steamed') + tier(true),
  'steamer-tier-empty': () => steelDefs + tier(false),
  'steamer-pot': () => steelDefs + pot(),
  'fold-disc': disc,
  'fold-filling': filling,
  'fold-sealed': () => topSymbol('steamed') + top('steamed', 300, 300, 250),
  thali: () => steelPlate(),
  'chutney-bowl': bowl,
  'shop-window': shopWindow,
  'finale-lid': lidTop,
  'finale-tray': tray,
};
for (const k of Object.keys(PAL)) DRAW[`style-${k}`] = () => styleCut(k);
for (const k of ['solo', 'toothpicks', 'fog', 'half', 'gali']) DRAW[`combo-${k}`] = () => combo(k);

// Where the slot name sits, so it never lands on the subject.
const LABEL: Record<string, [number, number]> = {
  'steamer-lid': [300, 300], 'steamer-tier-full': [300, 290], 'steamer-tier-empty': [300, 290], 'steamer-pot': [300, 316],
  'fold-disc': [300, 500], 'fold-filling': [300, 0], 'fold-sealed': [300, 582], thali: [400, 640],
  'shop-window': [120, 872], 'finale-lid': [500, 880], 'finale-tray': [800, 884], 'chutney-bowl': [400, 756],
};

export function drawSlot(name: string) {
  const [w, h] = SLOT_SIZE[name];
  const [lx, ly] = LABEL[name] ?? (name.startsWith('style-') ? [404, 594] : [400, 770]);
  const label = ly ? `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${w >= 1000 ? 18 : 13}" font-weight="600" fill="${/window|tray/.test(name) ? '#FFF7EC' : '#170E0D'}" fill-opacity=".55">${name}</text>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${DRAW[name]()}${label}</svg>`;
}
