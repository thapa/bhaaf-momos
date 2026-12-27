import { $, $$, gsap, ScrollTrigger, responsive } from './lib/util.js';
import { startScroll } from './lib/scroll.js';
import { mountSteam } from './lib/steam.js';
import * as ui from './lib/ui.js';
import { initIntro, initHero } from './sections/hero.js';
import { initFolds } from './sections/folds.js';
import { initSteamer } from './sections/steamer.js';
import { initStyles } from './sections/styles.js';
import { initChutney } from './sections/chutney.js';
import { initCounter } from './sections/counter.js';
import { initWindow } from './sections/window.js';
import { initFinale, initFooter } from './sections/finale.js';

const root = document.documentElement;

// A scene that fails must never take the page with it.
const safely = (name, fn) => {
  try { return fn(); } catch (err) { console.error(`${name} did not start`, err); }
};

const fonts = Promise.all([
  document.fonts.load('800 100px "Baloo Paaji 2"', 'BHAAF'),
  document.fonts.load('800 100px "Baloo Paaji 2"', 'ਭਾਫ਼₹'),
  document.fonts.load('700 18px "Mukta Mahee"', 'Plate'),
]).catch(() => {});

// Order works straight away, before any font or animation is ready.
safely('plate', ui.initPlate);
safely('menu', ui.initMenu);
startScroll();

const intro = safely('intro', () => initIntro(fonts));

fonts.then(() => {
  // GSAP queues start states until its first frame, and a scene that re-measures itself
  // undoes that queue: parts stood visible, vanished, then animated in. So: a frame first.
  gsap.ticker.tick();
  safely('steam', () => responsive(({ wide }) => {
    const all = $$('[data-steam]').map((el) => mountSteam(el, wide));
    return () => all.forEach((s) => s.destroy());
  }));
  safely('nav', ui.initNav);
  safely('hero', () => initHero(intro));
  safely('folds', initFolds);
  safely('steamer', initSteamer);
  safely('styles', initStyles);
  safely('chutney', initChutney);
  safely('counter', initCounter);
  safely('window', initWindow);
  safely('finale', initFinale);
  safely('footer', initFooter);
  safely('titles', ui.initTitles);
  safely('away', () => {
    const io = new IntersectionObserver((seen) => seen.forEach((e) => e.target.classList.toggle('away', !e.isIntersecting)), { rootMargin: '50% 0px' });
    $$('main section, footer').forEach((s) => io.observe(s));
  });
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  if (location.hash.length > 1 && $(location.hash)) $(location.hash).scrollIntoView();
  root.classList.remove('wait');
  root.dataset.ready = 'true';
});

if (import.meta.env.DEV) Object.assign(window, { gsap, ScrollTrigger });
