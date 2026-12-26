import { gsap, $, $$, reduced, responsive } from '../lib/util.js';
import { HEAT } from '../../data/site.ts';
import { setHeat, plate } from '../lib/plate.js';

export function initChutney() {
  const root = $('#chutney');
  const input = $('[data-heat]', root);
  const steps = $$('[data-heat-step]', root);
  const lv = { v: 0 };

  // Fit each drawing to its real letters, so the title spans the page exactly.
  const boxes = $$('[data-heat-title]', root).map((svg) => {
    const was = svg.style.display;
    svg.style.display = 'block';
    const b = $('.ht-line', svg).getBBox();
    svg.style.display = was;
    // Baloo's line box is taller than its capitals: trim to the letters.
    const lines = $$('.ht-line tspan', svg).length;
    const topY = 190 - 152, bottomY = 190 + 205 * (lines - 1) + 8;
    svg.setAttribute('viewBox', `${b.x - 4} ${topY} ${b.width + 8} ${bottomY - topY}`);
    return { level: $('[data-level]', svg), wave: $('[data-wave]', svg), topY, bottomY, x: b.x };
  });
  const draw = () => boxes.forEach((b) => {
    const y = b.bottomY + 16 - ((b.bottomY - b.topY + 44) * lv.v) / 100;
    b.level.setAttribute('transform', `translate(${b.x - 60} ${y})`);
  });
  draw();

  const words = (i) => {
    const h = HEAT[i];
    $('[data-heat-name]', root).textContent = h.name;
    $('[data-heat-line]', root).textContent = h.line;
    input.value = i;
    input.setAttribute('aria-valuetext', `${h.name}, ${h.gloss}`);
    steps.forEach((b, j) => b.classList.toggle('on', j === i));
  };
  let last = null;
  const go = (i, { dur = 0.7, store = true } = {}) => {
    words(i);
    if (store) setHeat(i);
    const changed = last !== i;
    last = i;
    const fill = { '--fill': `${(i / 3) * 100}%` };
    if (reduced()) { lv.v = HEAT[i].level; draw(); gsap.set(input, fill); return; }
    gsap.to(lv, { v: HEAT[i].level, duration: dur, ease: 'power2.inOut', onUpdate: draw, overwrite: true });
    gsap.to(input, { ...fill, duration: 0.35, ease: 'power2.out' });
    if (!changed) return;
    gsap.timeline()
      .fromTo('.drip', { opacity: 1, y: 0, scaleY: 0.4 }, { y: () => $('.heat-bowl').offsetHeight * 0.78, scaleY: 1.25, duration: 0.6, ease: 'power2.in' }, 0.1)
      .set('.drip', { opacity: 0 })
      .fromTo('.ripple', { opacity: 0.9, scale: 0.15 }, { opacity: 0, scale: 1.1, duration: 0.8, ease: 'power2.out' });
    if (i === 3) gsap.fromTo('.heat-shake', { x: 0 }, { keyframes: { x: [0, -6, 6, -4, 4, -2, 0] }, duration: 0.3, delay: dur * 0.8, ease: 'none' });
  };

  input.addEventListener('input', () => go(Number(input.value)));
  steps.forEach((b, i) => b.addEventListener('click', () => go(i)));
  $('[data-plate-heat]').addEventListener('change', (e) => go(Number(e.target.value), { store: false }));

  responsive(({ motion }) => {
    const chosen = plate().heat;
    if (!motion) { go(chosen, { store: false }); return; }
    words(chosen);
    const waves = boxes.map((b, i) => gsap.fromTo(b.wave, { x: 0 }, { x: -500, duration: 6 - i * 0.4, ease: 'none', repeat: -1, paused: true }));
    const io = new IntersectionObserver(([e]) => waves.forEach((w) => (e.isIntersecting ? w.play() : w.pause())));
    io.observe(root);
    const enter = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 55%', once: true, onEnter: () => go(plate().heat, { dur: 1.2, store: false }) } })
      .from($$('.ht-line', root), { strokeDasharray: '0 900', strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }, 0)
      .from('.heat-control', { opacity: 0, y: 30, duration: 0.8, ease: 'reveal' }, 0.3)
      .from('.heat-bowl img', { scale: 0.7, rotation: -80, opacity: 0, duration: 1.1, ease: 'reveal' }, 0.2);
    return () => { io.disconnect(); enter.kill(); waves.forEach((w) => w.kill()); };
  });
}
