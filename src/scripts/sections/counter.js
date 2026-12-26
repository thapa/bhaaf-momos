import { gsap, ScrollTrigger, Draggable, $, $$, clamp, responsive } from '../lib/util.js';
import { scrollToY } from '../lib/scroll.js';

// Scroll distance to plate position, with a rest at every plate: the rail slows
// as each one reaches the middle, so it settles without a hard snap.
const rest = (t) => { const e = t * t * (3 - 2 * t); return e * e * (3 - 2 * e); };
const toPos = (p, n) => { const f = clamp(0, n, p * n), i = Math.min(n - 1, Math.floor(f)); return i + rest(f - i); };
const toProgress = (pos, n) => { // inverse, by bisection
  let a = 0, b = 1;
  for (let i = 0; i < 24; i++) { const m = (a + b) / 2; toPos(m, n) < pos ? (a = m) : (b = m); }
  return (a + b) / 2;
};

export function initCounter() {
  const root = $('#counter');
  const rail = $('[data-rail-track]', root);
  const cards = $$('.combo', root);
  const rolls = $$('.combo-roll', root);
  const [prev, next] = $$('[data-rail]', root);
  const n = cards.length - 1;
  let active = 0;
  const setActive = (i) => {
    active = i;
    cards.forEach((c, j) => c.classList.toggle('on', j === i));
    prev.setAttribute('aria-disabled', String(i === 0));
    next.setAttribute('aria-disabled', String(i === n));
  };
  setActive(0);

  responsive(({ wide, motion }) => {
    if (!motion) { cards.forEach((c) => c.classList.add('on')); return () => setActive(active); }
    const pitch = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const turn = (px) => gsap.set(rolls, { rotation: (px / (Math.PI * rolls[0].offsetWidth)) * 360 });

    if (!wide) {
      // Phones: the browser's own swipe and snap; plates roll with it.
      const onScroll = () => {
        turn(-rail.scrollLeft);
        const i = clamp(0, n, Math.round(rail.scrollLeft / pitch()));
        if (i !== active) setActive(i);
      };
      const onKey = (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        rail.scrollTo({ left: clamp(0, n, active + (e.key === 'ArrowRight' ? 1 : -1)) * pitch(), behavior: 'smooth' });
      };
      rail.addEventListener('scroll', onScroll, { passive: true });
      rail.addEventListener('keydown', onKey);
      return () => { rail.removeEventListener('scroll', onScroll); rail.removeEventListener('keydown', onKey); };
    }

    const centre = () => innerWidth / 2 - cards[0].offsetLeft - cards[0].offsetWidth / 2;
    const st = ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom' });
    const pos = { v: 0 };
    const render = () => {
      gsap.set(rail, { x: centre() - pos.v * pitch() });
      turn(-pos.v * pitch());
      const i = Math.round(pos.v);
      if (i !== active) setActive(i);
    };
    const follow = gsap.quickTo(pos, 'v', { duration: 0.35, ease: 'power3', onUpdate: render });
    const tick = ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', onUpdate: (t) => follow(toPos(t.progress, n)), onRefresh: (t) => { pos.v = toPos(t.progress, n); render(); } });
    render();
    const yFor = (p) => st.start + toProgress(p, n) * (st.end - st.start);
    const goTo = (i) => scrollToY(yFor(clamp(0, n, i)) + (i <= 0 ? 1 : 0), { duration: 0.9 });
    const onPrev = () => active > 0 && goTo(active - 1), onNext = () => active < n && goTo(active + 1);
    prev.addEventListener('click', onPrev);
    next.addEventListener('click', onNext);
    const onKey = (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      e.key === 'ArrowRight' ? onNext() : onPrev();
    };
    rail.addEventListener('keydown', onKey);
    // A focused "Add to plate" on an off-centre plate brings that plate to the middle.
    const onFocus = (e) => { const i = cards.indexOf(e.target.closest('.combo')); if (i > -1 && i !== active && e.target.matches(':focus-visible')) goTo(i); };
    rail.addEventListener('focusin', onFocus);

    // Dragging moves the page scroll, so scroll stays the only source of position.
    const proxy = document.createElement('div');
    let from = 0;
    const apply = (x) => scrollToY(yFor(clamp(0, n, from - x / pitch())), { immediate: true });
    const [drag] = Draggable.create(proxy, {
      type: 'x', trigger: rail, inertia: true, minDuration: 0.25, maxDuration: 0.9, minimumMovement: 6, cursor: 'grab', activeCursor: 'grabbing',
      snap: { x: (x) => (from - clamp(0, n, Math.round(from - x / pitch()))) * pitch() },
      onPress() { gsap.set(proxy, { x: 0 }); this.update(); from = pos.v; },
      onDrag() { apply(this.x); },
      onThrowUpdate() { apply(this.x); },
    });
    // A throw must never fight the visitor: any scroll input ends it.
    const letGo = () => { if (drag.isThrowing) drag.tween?.kill(); };
    addEventListener('wheel', letGo, { passive: true });
    addEventListener('keydown', letGo);
    return () => {
      removeEventListener('wheel', letGo);
      removeEventListener('keydown', letGo);
      st.kill(); tick.kill(); drag.kill();
      prev.removeEventListener('click', onPrev);
      next.removeEventListener('click', onNext);
      rail.removeEventListener('keydown', onKey);
      rail.removeEventListener('focusin', onFocus);
      gsap.set([rail, ...rolls], { clearProps: 'transform' });
    };
  });
}
