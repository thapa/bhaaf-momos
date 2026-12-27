import { gsap, $, $$, clamp, responsive, SplitText, unit } from '../lib/util.js';

const PLEATS = 18;
const FROM = 35; // percent of the pin where folding starts
const EACH = 2.5; // percent per pleat, so 18 pleats end at 80

export function initFolds() {
  const root = $('#folds');
  responsive(({ wide, motion }) => {
    if (!motion) return;
    const q = (s) => $$(s, root);
    const num = $('.folds-num', root);
    const steps = q('.folds-steps li');

    const split = SplitText.create(q('.ft'), { type: 'words,chars', charsClass: 'split-c' });
    const intro = gsap.from(split.chars, { yPercent: 60, opacity: 0, duration: 0.8, ease: 'reveal', stagger: 0.02, scrollTrigger: { trigger: root, start: wide ? 'top 45%' : 'top 65%', once: true } });

    gsap.set(q('.flap'), { scaleY: 0, svgOrigin: '0 -88' }); // hinged just inside the rim, so no pleat starts outside the dough
    gsap.set(q('.d-sealed'), { opacity: 0 });
    gsap.set(q('.d-fill'), { opacity: 0 });
    // Desktop waits for the heading to leave. Phones have room for both, so the dough is there on arrival.
    gsap.set(q('.d-disc'), { opacity: wide ? 0 : 1, scale: 0.8 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.35 },
    });
    if (wide) tl.to(q('.ft-1'), { xPercent: -115, duration: 11, ease: 'power2.in' }, 3).to(q('.ft-2'), { xPercent: 115, duration: 11, ease: 'power2.in' }, 3);

    const show = (i, at, until) => {
      tl.fromTo(steps[i], { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 3, ease: 'power2.out' }, at);
      if (until) tl.to(steps[i], { opacity: 0, x: -24, duration: 2 }, until);
    };
    if (wide) tl.to(q('.d-disc'), { opacity: 1, duration: 5 }, 9);
    tl.to(q('.d-disc'), { scale: 1, duration: 15, ease: 'power2.out' }, 9);
    show(0, 14, 23);
    tl.fromTo(q('.d-fill'), { opacity: 0, y: () => -7 * unit(), scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 9, ease: 'power2.in' }, 25);
    show(1, 26, 35);
    tl.to(q('.d-fill'), { scaleX: 1.08, scaleY: 0.96, duration: 0.7, yoyo: true, repeat: 1 }, 33.6);

    // Eighteen flaps of dough fold in from the rim. Each one tightens the disc a step.
    const flaps = q('.flap');
    show(2, 37, 88);
    for (let i = 0; i < PLEATS; i++) {
      const at = FROM + i * EACH;
      tl.to(flaps[i], { scaleY: 1, duration: EACH, ease: 'power2.inOut' }, at)
        .to(q('.dough-in'), { scale: 1 - (0.34 * (i + 1)) / PLEATS, duration: EACH * 0.8, ease: 'power2.out' }, at + EACH * 0.2);
    }
    // The round tucks in under the last pleats, so no pale edge shows below them.
    tl.to(q('.d-disc'), { scale: 0.97, duration: 8 }, 72);
    // The whole photo turns with its slices, so the swap at 84 cannot be seen.
    tl.to(q('.pleat-twist'), { rotation: 40, svgOrigin: '0 0', duration: 8, ease: 'power2.inOut' }, 80)
      .to(q('.d-sealed'), { rotation: 40, duration: 8, ease: 'power2.inOut' }, 80)
      .to(q('.d-sealed'), { opacity: 1, duration: 4 }, 84)
      .to(q('.d-disc, .d-fill, .d-pleats'), { opacity: 0, duration: 1 }, 88)
      .to(num, { opacity: 0, duration: 4 }, 86)
      .to(q('.dough-drop'), { y: () => -5 * unit(), duration: 3, ease: 'power2.out' }, 88)
      .to(q('.dough-drop'), { y: 0, duration: 2.4, ease: 'power2.in' }, 91)
      .to(q('.dough-drop'), { scaleX: 1.04, scaleY: 0.96, duration: 1.1, ease: 'power1.out' }, 93.4)
      .to(q('.dough-drop'), { scaleX: 1, scaleY: 1, duration: 2, ease: 'power2.out' }, 94.5);
    show(3, 92);
    tl.to({}, { duration: 0.01 }, 99.99);

    // The numeral reads the same timeline as the flaps, so they cannot disagree.
    let shown = 0;
    tl.eventCallback('onUpdate', () => {
      const t = tl.time();
      const n = clamp(0, PLEATS, Math.floor((t - FROM + EACH * 0.35) / EACH));
      if (n !== shown) {
        shown = n;
        num.textContent = n || 1;
        root.dataset.folds = n;
      }
      if (t < 85.5) num.style.opacity = n ? 1 : 0;
    });
    return () => { intro.kill(); split.revert(); };
  });
}
