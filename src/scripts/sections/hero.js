import { gsap, $, $$, clamp, finePointer, responsive, vh } from '../lib/util.js';
import { scrollToY } from '../lib/scroll.js';

// Resolves when the hero may start building. Skipped (instantly) for reduced
// motion, deep links and back/forward, which never get the "intro" class.
export function initIntro(fonts) {
  const root = document.documentElement;
  clearTimeout(window.__introGuard);
  if (!root.classList.contains('intro')) return Promise.resolve('skipped');
  const stage = $('[data-intro]');
  const t0 = performance.now();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const heroImages = $$('.hero-steamer img').map((i) => i.decode().catch(() => {}));
  gsap.timeline()
    .from('.intro-mark path', { drawSVG: '0% 0%', duration: 0.5, stagger: 0.04, ease: 'power2.out' })
    .to('.intro-mark .mark-twist', { rotation: 40, scale: 0.86, svgOrigin: '0 0', duration: 0.5, ease: 'move' }, 1.05);
  return Promise.race([Promise.all([fonts, ...heroImages, wait(1600)]), wait(2600)]).then(() => {
    root.dataset.intro = Math.round(performance.now() - t0);
    gsap.to(stage, {
      yPercent: -118, rotation: -4, transformOrigin: '0% 100%', duration: 0.9, ease: 'move',
      onComplete: () => { root.classList.remove('intro'); gsap.set(stage, { clearProps: 'all' }); },
    });
    return 'played';
  });
}

export function initHero(intro, steams) {
  const root = $('#top');
  const lid = $('[data-part=lid]', root);
  const steamEl = $('[data-steam=hero]', root);
  // One pose, several drivers: load opens the lid, scroll closes it, the pointer tilts it.
  const s = { load: 0, scroll: 0, rx: 0, ry: 0 };
  const pose = () => {
    const open = s.load * (1 - s.scroll);
    const seat = (-176 * lid.offsetWidth) / 600;
    gsap.set(lid, { y: seat - vh(innerWidth < 900 ? 13 : 19) * open, rotation: 9 * open, x: open * lid.offsetWidth * 0.07, rotationX: s.rx * open, rotationY: s.ry * open, transformPerspective: 1200 });
    steamEl.style.opacity = open;
  };

  let built = false;
  responsive(({ wide, motion }) => {
    if (!motion) { gsap.set(lid, { clearProps: 'transform' }); steamEl.style.opacity = ''; return; }
    const letters = $$('.hw > span', root);
    if (!built) {
      s.load = 0;
      gsap.set(letters, { yPercent: 112 });
      gsap.set('.hero-steamer', { y: vh(12), autoAlpha: 0 });
      gsap.set('.hero-left, .hero-right', { y: 28, autoAlpha: 0 });
      gsap.set('[data-nav]', { autoAlpha: 0 });
    }
    pose();
    Promise.resolve(intro).then((how) => {
      if (built) return;
      built = true;
      const tl = gsap.timeline({ delay: how === 'played' ? 0.35 : 0 });
      tl.to(letters, { yPercent: 0, duration: 0.85, ease: 'reveal', stagger: 0.04 })
        .to('.hero-steamer', { y: 0, autoAlpha: 1, duration: 0.8, ease: 'reveal' }, 0.35)
        .to(s, { load: 1, duration: 1, ease: 'back.out(1.5)', onUpdate: pose }, 0.95)
        .to('.hero-left', { y: 0, autoAlpha: 1, duration: 0.7, ease: 'reveal' }, 1.25)
        .to('.hero-right', { y: 0, autoAlpha: 1, duration: 0.7, ease: 'reveal' }, 1.37)
        .to('[data-nav]', { autoAlpha: 1, duration: 0.5, clearProps: 'opacity,visibility' }, 1.5);
      if (how !== 'played') tl.progress(1);
    });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: wide
        ? { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.3 }
        : { trigger: root, start: 'top top', end: 'bottom 35%', scrub: 0.3 },
    });
    tl.to(s, { scroll: 1, duration: 62, ease: 'power1.inOut', onUpdate: pose }, 0)
      .to('.hero-word', { y: () => vh(wide ? 12 : 5), scale: 0.94, duration: 100 }, 0);
    if (wide) {
      tl.to('.hero-left > *, .hero-right > *', { opacity: 0, y: -24, duration: 28, stagger: 2 }, 22)
        .to('.hero-dark', { opacity: 1, duration: 38 }, 62);
    }

    const off = [];
    // The copy fades as the lid shuts, so tabbing back to it returns to the top.
    const onFocus = (e) => { if (e.target.matches(':focus-visible') && scrollY > 0) scrollToY(0, { immediate: true }); };
    root.addEventListener('focusin', onFocus);
    off.push(() => root.removeEventListener('focusin', onFocus));
    if (wide && finePointer()) {
      const x = gsap.quickTo('.hero-word', 'x', { duration: 1, ease: 'power3' });
      const tilt = { rx: gsap.quickTo(s, 'rx', { duration: 0.7, ease: 'power3', onUpdate: pose }), ry: gsap.quickTo(s, 'ry', { duration: 0.7, ease: 'power3', onUpdate: pose }) };
      const puffs = new Map();
      const move = (e) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        x(nx * -24);
        tilt.rx(ny * -12);
        tilt.ry(nx * 12);
        // Steam leans away from the pointer, up to 40px.
        const box = steamEl.getBoundingClientRect();
        (steams.all?.find((q) => q.el === steamEl)?.puffs || []).forEach((p) => {
          if (!puffs.has(p)) puffs.set(p, gsap.quickTo(p, 'x', { duration: 1.4, ease: 'power2' }));
          const dx = box.left + p.offsetLeft + p.offsetWidth / 2 - e.clientX;
          const near = clamp(0, 1, 1 - Math.abs(dx) / 420);
          puffs.get(p)(Math.sign(dx) * near * 40);
        });
      };
      root.addEventListener('pointermove', move, { passive: true });
      off.push(() => root.removeEventListener('pointermove', move));
    }
    return () => off.forEach((f) => f());
  });
}
