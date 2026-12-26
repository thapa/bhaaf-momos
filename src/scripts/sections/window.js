import { gsap, ScrollTrigger, $, $$, responsive, reduced } from '../lib/util.js';
import { copyButton } from '../lib/ui.js';
import { SHOP } from '../../data/site.ts';

export function initWindow() {
  const root = $('#find-us');
  const glass = $('[data-glass]', root);
  const canvas = $('[data-fog]', root);
  const btn = $('[data-clear-glass]', root);
  const g = canvas.getContext('2d');
  const BRUSH = 110;
  copyButton($('[data-copy-address]', root), () => $('[data-copy-address]', root).dataset.copyAddress, 'Address copied');

  responsive(({ motion }) => {
    if (!motion) return;
    let w, h, cells, done, last = null, beads = [], sinceBead = 0, clear = false;
    const COLS = 32, ROWS = 20;

    const fog = () => {
      // Half resolution is plenty for fog and keeps wiping cheap.
      w = glass.clientWidth; h = glass.clientHeight;
      canvas.width = w / 2; canvas.height = h / 2;
      g.setTransform(0.5, 0, 0, 0.5, 0, 0);
      cells = new Uint8Array(COLS * ROWS); done = 0; beads = []; last = null; clear = false;
      g.globalCompositeOperation = 'source-over';
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(214,201,184,.92)');
      grad.addColorStop(0.45, 'rgba(203,190,176,.92)');
      grad.addColorStop(1, 'rgba(160,150,144,.92)');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) {
        g.fillStyle = `rgba(255,255,255,${Math.random() * 0.16})`;
        g.beginPath();
        g.arc(Math.random() * w, Math.random() * h, 0.8 + Math.random() * 2.4, 0, 6.3);
        g.fill();
      }
      // The shop's name, already written with a finger.
      const size = Math.min(w * 0.34, h * 0.4);
      g.globalCompositeOperation = 'destination-out';
      g.font = `800 ${size}px "Baloo Paaji 2"`;
      g.textBaseline = 'alphabetic';
      g.shadowColor = '#000';
      g.shadowBlur = 5;
      g.fillStyle = '#000';
      const tw = g.measureText(SHOP.gurmukhi).width;
      g.save();
      g.translate(w / 2, h * 0.4);
      g.rotate(-0.06);
      g.fillText(SHOP.gurmukhi, -tw / 2, 0);
      g.restore();
      g.shadowBlur = 0;
      [[-0.3, 0.05], [0.02, 0.09], [0.28, 0.04]].forEach(([dx, len]) => drip(w / 2 + tw * dx, h * 0.41, h * (len + 0.08)));
      gsap.set(canvas, { opacity: 1 });
      btn.textContent = 'Clear the glass';
    };
    const drip = (x, y, len) => {
      const grad = g.createLinearGradient(0, y, 0, y + len);
      grad.addColorStop(0, 'rgba(0,0,0,.7)');
      grad.addColorStop(1, 'rgba(0,0,0,.9)');
      g.strokeStyle = grad;
      g.lineWidth = 5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 2, y + len);
      g.stroke();
    };
    const dab = (x, y) => {
      const r = BRUSH / 2;
      const grad = g.createRadialGradient(x, y, r * 0.45, x, y, r);
      grad.addColorStop(0, 'rgba(0,0,0,.55)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalCompositeOperation = 'destination-out';
      g.fillStyle = grad;
      g.fillRect(x - r, y - r, BRUSH, BRUSH);
      const cw = w / COLS, ch = h / ROWS;
      for (let cy = Math.floor((y - r * 0.7) / ch); cy <= (y + r * 0.7) / ch; cy++) for (let cx = Math.floor((x - r * 0.7) / cw); cx <= (x + r * 0.7) / cw; cx++) {
        const k = cy * COLS + cx;
        if (cx >= 0 && cx < COLS && cy >= 0 && cy < ROWS && !cells[k]) { cells[k] = 1; done++; }
      }
    };
    const clearAll = () => {
      if (clear) return;
      clear = true;
      gsap.to(canvas, { opacity: 0, duration: 0.8, ease: 'power2.inOut' });
      btn.textContent = 'Fog it up again';
    };

    const move = (e) => {
      if (e.pointerType !== 'mouse' || clear) return;
      const b = glass.getBoundingClientRect();
      const x = e.clientX - b.left, y = e.clientY - b.top;
      if (last) {
        const d = Math.hypot(x - last.x, y - last.y);
        for (let i = 0; i <= d; i += 14) dab(last.x + ((x - last.x) * i) / (d || 1), last.y + ((y - last.y) * i) / (d || 1));
        sinceBead += d;
        if (sinceBead > 190 && beads.length < 4) {
          sinceBead = 0;
          beads.push({ x: x + (Math.random() - 0.5) * 60, y: y + BRUSH * 0.4, v: 40 + Math.random() * 60, left: 90 + Math.random() * 190, r: 2.5 + Math.random() * 2 });
        }
      }
      last = { x, y };
      if (done / (COLS * ROWS) > 0.55) clearAll();
    };
    const leave = () => (last = null);
    const run = (t, dt) => {
      if (!beads.length || clear) return;
      g.globalCompositeOperation = 'destination-out';
      g.lineCap = 'round';
      beads = beads.filter((b) => {
        const step = Math.min(b.left, (b.v * Math.min(dt, 50)) / 1000);
        g.strokeStyle = 'rgba(0,0,0,.8)';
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
    fog();
    glass.addEventListener('pointermove', move, { passive: true });
    glass.addEventListener('pointerleave', leave);
    gsap.ticker.add(run);
    const toggle = () => (clear ? (fog(), gsap.from(canvas, { opacity: 0, duration: 0.6 })) : clearAll());
    btn.addEventListener('click', toggle);
    let rw = innerWidth;
    const resize = () => { if (innerWidth !== rw) { rw = innerWidth; fog(); } };
    addEventListener('resize', resize);

    // Without a mouse the page scroll does the wiping, so touch never fights it.
    let touch;
    if (!matchMedia('(any-pointer: fine)').matches) {
      touch = ScrollTrigger.create({ trigger: glass, start: 'top 20%', end: 'bottom 35%', scrub: true, onUpdate: (t) => { if (!clear) canvas.style.opacity = 1 - t.progress; } });
    }
    const list = gsap.from($$('.find-facts > div, .find > .btn, .find-list li', root), { opacity: 0, y: 24, duration: 0.7, ease: 'reveal', stagger: 0.09, scrollTrigger: { trigger: '.find-facts', start: 'top 85%', once: true } });
    return () => {
      glass.removeEventListener('pointermove', move);
      glass.removeEventListener('pointerleave', leave);
      btn.removeEventListener('click', toggle);
      removeEventListener('resize', resize);
      gsap.ticker.remove(run);
      touch?.kill();
      list.kill();
    };
  });
}
