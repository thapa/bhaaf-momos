// One owner for smooth scrolling. Everything else asks this module.
import Lenis from 'lenis';
import { gsap, ScrollTrigger, reduced } from './util.js';

let lenis = null;
const tick = (t) => lenis?.raf(t * 1000);

export function startScroll() {
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add(tick);
  const sync = () => {
    lenis?.destroy();
    lenis = null;
    if (!reduced()) {
      lenis = new Lenis({ autoRaf: false, lerp: 0.12, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
    }
  };
  sync();
  // Keyboard focus wins over any scroll still running, or that scroll would carry
  // the page away from the control that was just focused.
  document.addEventListener('focus', (e) => {
    if (lenis && !lenis.isStopped && e.target.matches?.(':focus-visible')) { lenis.stop(); lenis.start(); }
  }, true);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    document.documentElement.classList.toggle('motion', !e.matches);
    sync();
    ScrollTrigger.refresh();
  });
}

export const lockScroll = (on) => {
  if (lenis) on ? lenis.stop() : lenis.start();
  else document.documentElement.style.overflow = on ? 'clip' : '';
};
export const scrollToY = (y, opts = {}) => (lenis ? lenis.scrollTo(y, opts) : window.scrollTo(0, y));
export const onScroll = (fn) => {
  // Direction comes from Lenis when it runs, from the window otherwise.
  let last = window.scrollY;
  addEventListener('scroll', () => {
    const y = lenis ? lenis.scroll : window.scrollY;
    const dir = lenis ? lenis.direction : Math.sign(y - last);
    fn(y, dir);
    last = y;
  }, { passive: true });
};
