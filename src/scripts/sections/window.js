import { gsap, $, responsive, finePointer } from '../lib/util.js';
import { copyButton } from '../lib/ui.js';
import { SHOP } from '../../data/site.ts';

const BRUSH = 110, COLS = 32, ROWS = 20;

export function initWindow() {
  const root = $('#find-us');
  const btn = $('[data-copy-address]', root);
  copyButton(btn, () => btn.dataset.copyAddress, 'Address copied');
  responsive(({ motion }) => {
    if (!motion) return;
    if (finePointer()) return wipe(root);
    // Without a mouse the glass is steamed up as it arrives and clear by the time it fills the screen.
    gsap.fromTo($('[data-fog]', root), { opacity: 0.92 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.glass', start: 'top 85%', end: 'top 20%', scrub: true } });
  });
}

// With a mouse, the glass is steamed up and the pointer wipes it.
function wipe(root) {
  const glass = $('.glass', root);
  const canvas = $('[data-fog]', root);
  const g = canvas.getContext('2d');
  const css = getComputedStyle(canvas);
  const font = (px) => `800 ${px}px "Baloo Paaji 2"`;
  let w, h, cells, done, last, drops, travelled, clear;

  const fog = () => {
    // Half resolution is plenty for fog and keeps wiping cheap.
    w = glass.clientWidth; h = glass.clientHeight;
    canvas.width = w / 2; canvas.height = h / 2;
    g.scale(0.5, 0.5);
    cells = new Uint8Array(COLS * ROWS); done = 0; last = null; drops = []; travelled = 0; clear = false;
    g.globalAlpha = 0.9;
    g.fillStyle = css.getPropertyValue('--fog');
    g.fillRect(0, 0, w, h);
    g.fillStyle = css.getPropertyValue('--dough');
    for (let i = 0; i < 900; i++) {
      g.globalAlpha = Math.random() * 0.16;
      g.beginPath();
      g.arc(Math.random() * w, Math.random() * h, 0.8 + Math.random() * 2.4, 0, 6.3);
      g.fill();
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'destination-out'; // From here on, drawing removes fog.
    g.lineCap = 'round';
    write();
    gsap.killTweensOf(canvas);
    gsap.set(canvas, { opacity: 1 });
  };
  // The shop's name, already written with a finger, and three drips running from it.
  const write = () => {
    g.save();
    g.font = font(Math.min(w * 0.34, h * 0.4));
    g.shadowColor = '#000';
    g.shadowBlur = 5;
    const tw = g.measureText(SHOP.gurmukhi).width;
    g.translate(w / 2, h * 0.4);
    g.rotate(-0.06);
    g.fillStyle = '#000';
    g.fillText(SHOP.gurmukhi, -tw / 2, 0);
    g.restore();
    g.lineWidth = 5;
    [[-0.3, 0.13], [0.02, 0.17], [0.28, 0.12]].forEach(([dx, len]) => {
      const x = w / 2 + tw * dx, y = h * 0.41;
      const run = g.createLinearGradient(0, y, 0, y + h * len);
      run.addColorStop(0, 'rgba(0,0,0,.7)');
      run.addColorStop(1, 'rgba(0,0,0,.9)');
      g.strokeStyle = run;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 2, y + h * len);
      g.stroke();
    });
  };
  const dab = (x, y) => {
    const r = BRUSH / 2;
    const soft = g.createRadialGradient(x, y, r * 0.45, x, y, r);
    soft.addColorStop(0, 'rgba(0,0,0,.55)');
    soft.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = soft;
    g.fillRect(x - r, y - r, BRUSH, BRUSH);
    const cw = w / COLS, ch = h / ROWS, k = r * 0.7;
    for (let cy = Math.max(0, Math.floor((y - k) / ch)); cy <= Math.min(ROWS - 1, (y + k) / ch); cy++) for (let cx = Math.max(0, Math.floor((x - k) / cw)); cx <= Math.min(COLS - 1, (x + k) / cw); cx++) {
      if (!cells[cy * COLS + cx]) { cells[cy * COLS + cx] = 1; done++; }
    }
  };
  const clearAll = () => {
    if (clear || !cells) return;
    clear = true;
    gsap.to(canvas, { opacity: 0, duration: 0.8, ease: 'power2.inOut' });
  };
  const move = (e) => {
    if (e.pointerType !== 'mouse' || clear || !cells) return;
    const b = glass.getBoundingClientRect();
    const x = e.clientX - b.left, y = e.clientY - b.top;
    last ||= { x, y };
    const d = Math.hypot(x - last.x, y - last.y);
    for (let i = 0; i <= d; i += 14) dab(last.x + ((x - last.x) * i) / (d || 1), last.y + ((y - last.y) * i) / (d || 1));
    travelled += d;
    if (travelled > 190 && drops.length < 4) {
      travelled = 0;
      drops.push({ x: x + (Math.random() - 0.5) * 60, y: y + BRUSH * 0.4, v: 40 + Math.random() * 60, left: 90 + Math.random() * 190, r: 2.5 + Math.random() * 2 });
    }
    last = { x, y };
    // Past halfway, the rest clears by itself.
    if (done / (COLS * ROWS) > 0.55) clearAll();
  };
  const leave = () => (last = null);
  const run = (t, dt) => {
    if (!drops?.length || clear) return;
    g.strokeStyle = 'rgba(0,0,0,.8)';
    drops = drops.filter((b) => {
      const step = Math.min(b.left, (b.v * Math.min(dt, 50)) / 1000);
      g.lineWidth = b.r * 2;
      g.beginPath();
      g.moveTo(b.x, b.y);
      b.x += (Math.random() - 0.5) * 0.8;
      b.y += step;
      b.left -= step;
      b.v *= 1.012;
      g.lineTo(b.x, b.y);
      g.stroke();
      return b.left > 0 && b.y < h;
    });
  };
  // A tap on a touch screen, or reaching the button with the keyboard, clears it too.
  const tap = (e) => { if (e.pointerType !== 'mouse') clearAll(); };
  const focus = (e) => { if (e.target.matches(':focus-visible')) clearAll(); };
  const resize = () => { if (cells && (glass.clientWidth !== w || glass.clientHeight !== h)) fog(); };

  canvas.classList.add('wipe');
  // Painted as the section comes near, and fresh again on every return.
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    fog();
    // On a slow line the Punjabi letters may still be loading: write again when they arrive.
    if (!document.fonts.check(font(100), SHOP.gurmukhi)) document.fonts.load(font(100), SHOP.gurmukhi).then(() => { if (!done && !clear) fog(); }, () => {});
  }, { rootMargin: '60% 0px' });
  io.observe(glass);
  glass.addEventListener('pointermove', move, { passive: true });
  glass.addEventListener('pointerleave', leave);
  glass.addEventListener('pointerdown', tap);
  root.addEventListener('focusin', focus);
  addEventListener('resize', resize);
  gsap.ticker.add(run);
  return () => {
    io.disconnect();
    glass.removeEventListener('pointermove', move);
    glass.removeEventListener('pointerleave', leave);
    glass.removeEventListener('pointerdown', tap);
    root.removeEventListener('focusin', focus);
    removeEventListener('resize', resize);
    gsap.ticker.remove(run);
    gsap.killTweensOf(canvas);
    gsap.set(canvas, { clearProps: 'opacity' });
    canvas.classList.remove('wipe');
  };
}
