import { gsap, $, $$, clamp, responsive, vh, SplitText, reduced } from '../lib/util.js';
import { puffBurst } from '../lib/steam.js';
import { scrollToY } from '../lib/scroll.js';

const SEAT = { pot: 0, empty: -93, full: -159, lid: -242 };
const APART = { pot: 22, empty: 7, full: -9, lid: -26 }; // vh

export function initSteamer() {
  const root = $('#steamer');
  const peek = $('[data-peek]', root);
  const told = $('[data-told]', root);
  const minute = $('[data-min]', root);
  const part = (id) => $(`[data-part=${id}]`, root);
  const lidIn = $('.part-in', part('lid'));
  let timer;
  // aria-disabled, not disabled: the page scrolls while this has focus, and a
  // disabled button would drop that focus.
  let off = false;
  const setOff = (v) => { if (v !== off) { off = v; peek.setAttribute('aria-disabled', String(v)); } };

  peek.addEventListener('click', () => !off && doPeek());
  part('lid').addEventListener('click', () => !off && !reduced() && doPeek());
  function doPeek() {
    told.textContent = 'Told you.';
    clearTimeout(timer);
    timer = setTimeout(() => (told.textContent = ''), 2600);
    if (reduced()) return;
    gsap.timeline({ overwrite: true })
      .to(lidIn, { y: -vh(4.8), rotation: -5, duration: 0.42, ease: 'power2.out', overwrite: true })
      .to(lidIn, { y: 0, rotation: 0, duration: 0.26, ease: 'power3.in' }, '+=0.12')
      .add(() => puffBurst(part('lid'), { n: 4, spread: 160, rise: 70, size: 34 }))
      .to(lidIn, { y: -2, duration: 0.07, yoyo: true, repeat: 1 });
  }

  responsive(({ wide, motion }) => {
    if (!motion) { setOff(false); return; }
    const k = () => (wide ? 1 : innerHeight < 740 ? 0.5 : 0.6);
    const w = () => part('pot').offsetWidth;
    const seat = (id) => () => (SEAT[id] * w()) / 600;
    const apart = (id) => () => (SEAT[id] * w()) / 600 + vh(APART[id] * k());

    const split = SplitText.create($$('.ct', root), { type: 'words,chars', charsClass: 'split-c' });
    const intro = gsap.from(split.chars, { yPercent: 60, opacity: 0, duration: 0.8, ease: 'reveal', stagger: 0.024, scrollTrigger: { trigger: root, start: wide ? 'top 45%' : 'top 65%', once: true } });

    Object.keys(SEAT).forEach((id) => gsap.set(part(id), { y: seat(id) }));
    gsap.set($$('.co-line path', root), { drawSVG: '0% 0%' });
    gsap.set($$('.co-text', root), { opacity: 0 });
    gsap.set($$('.gap-steam', root), { opacity: 0 });
    gsap.set($$('.minutes path', root), { opacity: 0 });

    let puffed = false;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true },
    });
    if (wide) {
      tl.from($('.ct-1', root), { scale: 1.24, transformOrigin: '0% 50%', duration: 14, ease: 'power2.inOut' }, 0)
        .from($('.ct-2', root), { scale: 1.24, transformOrigin: '100% 50%', duration: 14, ease: 'power2.inOut' }, 0);
    }
    Object.keys(SEAT).forEach((id) => tl.to(part(id), { y: apart(id), duration: 35, ease: 'power2.inOut' }, 15));
    tl.to($$('.gap-steam', root), { opacity: 1, duration: 10 }, 28);

    ['lid', 'full', 'empty', 'pot'].forEach((id, i) => {
      const at = 50 + i * 6;
      if (wide) {
        tl.to($('.co-line path', part(id)), { drawSVG: '0% 100%', duration: 3.4, ease: 'power2.out' }, at)
          .fromTo($('.co-text', part(id)), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 3, ease: 'power2.out' }, at + 2);
      } else {
        tl.from($$('.co-list li', root)[i], { opacity: 0, x: 30, duration: 4, ease: 'power2.out' }, at);
      }
    });
    if (wide) tl.to($$('.co', root), { opacity: 0, duration: 3 }, 76.5);
    tl.to($$('.gap-steam', root), { opacity: 0, duration: 5 }, 78);

    // Closes from the bottom up. The lid lands last, then the twelve minutes run.
    tl.to(part('pot'), { y: seat('pot'), duration: 6, ease: 'power2.inOut' }, 77)
      .to(part('empty'), { y: seat('empty'), duration: 6, ease: 'power2.inOut' }, 78.5)
      .to(part('full'), { y: seat('full'), duration: 6, ease: 'power2.inOut' }, 80)
      .to(part('lid'), { y: seat('lid'), duration: 5, ease: 'power3.in' }, 82.5);
    tl.to($$('.minutes path', root), { opacity: 0.18, duration: 1 }, 86.8);
    $$('.minutes path', root).forEach((p, i) => tl.to(p, { opacity: 1, duration: 0.5 }, 88 + i * 0.95));
    tl.to({}, { duration: 0.01 }, 99.99);

    tl.eventCallback('onUpdate', () => {
      const t = tl.time();
      setOff(t > 14 && t < 87.6);
      const m = clamp(0, 12, Math.floor((t - 87.8) / 0.95) + 1);
      const shown = String(t < 87.8 ? 0 : m);
      if (minute.textContent !== shown) minute.textContent = shown;
      if (t > 87.4 && !puffed) { puffed = true; puffBurst(part('lid'), { n: 6, spread: 220, rise: 90, size: 36 }); }
      if (t < 80) puffed = false;
    });
    // Tabbing to Peek brings the shut steamer into view, so it always has a lid to lift.
    const onFocus = () => {
      if (!peek.matches(':focus-visible')) return;
      const st = tl.scrollTrigger;
      if (scrollY < st.start || (tl.time() > 14 && tl.time() < 87.6)) scrollToY(st.start + (st.end - st.start) * 0.97, { immediate: true });
    };
    peek.addEventListener('focus', onFocus);
    return () => { peek.removeEventListener('focus', onFocus); intro.kill(); split.revert(); gsap.set($$('.part', root), { clearProps: 'transform' }); };
  });
}
