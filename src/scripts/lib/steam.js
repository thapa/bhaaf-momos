// Steam: three soft pictures (.tx0 to .tx2 in global.css), moved with transforms and opacity only.
import { gsap, $$, reduced } from './util.js';

const PRESET = {
  //        sprites (wide, narrow)  size of box width   rise        seconds    peak
  hero: { n: [14, 7], size: [0.34, 0.6], rise: [260, 420], dur: [4.5, 8], peak: 0.85 },
  gap: { n: [4, 3], size: [0.45, 0.75], rise: [40, 100], dur: [3.2, 5.2], peak: 0.45 },
  finale: { n: [14, 7], size: [0.4, 0.7], rise: [140, 320], dur: [5, 9], peak: 0.9 },
};

export function mountSteam(el, wide) {
  const p = PRESET[el.dataset.steam];
  const rnd = gsap.utils.random;
  const puffs = [];
  const count = p.n[wide ? 0 : 1];
  for (let i = 0; i < count; i++) {
    const w = document.createElement('i');
    const b = document.createElement('i');
    w.className = 'puff-w';
    b.className = `puff tx${i % 3}`;
    const size = rnd(p.size[0], p.size[1]) * 100;
    w.style.cssText = `width:${size}%;aspect-ratio:1;left:${rnd(-6, 106 - size)}%;bottom:${rnd(-14, 10)}%`;
    w.append(b);
    el.append(w);
    puffs.push(w);
  }
  const loops = [];
  if (!reduced()) {
    puffs.forEach((w) => {
      const b = w.firstChild;
      const d = rnd(p.dur[0], p.dur[1]);
      const tl = gsap.timeline({ repeat: -1, paused: true });
      tl.fromTo(b, { y: 0, x: 0, scale: 0.5, rotation: rnd(-40, 40) }, { y: -rnd(p.rise[0], p.rise[1]), x: rnd(-60, 60), scale: rnd(1.1, 1.7), rotation: `+=${rnd(-50, 50)}`, duration: d, ease: 'none' }, 0)
        .to(b, { opacity: p.peak * rnd(0.6, 1), duration: d * 0.28, ease: 'sine.out' }, 0)
        .to(b, { opacity: 0, duration: d * 0.6, ease: 'sine.in' }, d * 0.4);
      tl.progress(Math.random());
      loops.push(tl);
    });
  } else {
    gsap.set($$('.puff', el), { opacity: 0.4 });
  }
  // Only runs while it can be seen.
  const io = new IntersectionObserver(([e]) => loops.forEach((l) => (e.isIntersecting && !document.hidden ? l.play() : l.pause())), { rootMargin: '10% 0px' });
  io.observe(el);
  return {
    destroy() {
      io.disconnect();
      loops.forEach((l) => l.kill());
      el.replaceChildren();
    },
  };
}

// One quick burst, for the lid landing.
export function puffBurst(el, { n = 5, spread = 90, rise = 120, size = 40 } = {}) {
  if (reduced()) return;
  for (let i = 0; i < n; i++) {
    const b = document.createElement('i');
    b.className = `puff tx${i % 3}`;
    b.style.cssText = `inset:auto;left:${50 - size / 2 + gsap.utils.random(-18, 18)}%;bottom:0;width:${size}%;aspect-ratio:1`;
    el.append(b);
    gsap.timeline({ onComplete: () => b.remove() })
      .fromTo(b, { scale: 0.3, opacity: 0.95 }, { scale: 1.7, x: gsap.utils.random(-spread, spread), y: -gsap.utils.random(rise * 0.4, rise), duration: 1.1, ease: 'power2.out' }, 0)
      .to(b, { opacity: 0, duration: 0.8, ease: 'sine.in' }, 0.3);
  }
}
