import { gsap, $, $$, responsive, vh, SplitText } from '../lib/util.js';
import { puffBurst } from '../lib/steam.js';

const SEAT = { pot: 0, empty: -93, full: -159, lid: -242 };
const APART = { pot: 22, empty: 7, full: -9, lid: -26 }; // vh

export function initSteamer() {
  const root = $('#steamer');
  const part = (id) => $(`[data-part=${id}]`, root);

  responsive(({ wide, motion }) => {
    if (!motion) return;
    const k = () => (wide ? 1 : innerHeight < 740 ? 0.6 : 0.72);
    const w = () => part('pot').offsetWidth;
    const seat = (id) => () => (SEAT[id] * w()) / 600;
    const apart = (id) => () => (SEAT[id] * w()) / 600 + vh(APART[id] * k());

    const split = SplitText.create($$('.ct', root), { type: 'words,chars', charsClass: 'split-c' });
    const intro = gsap.from(split.chars, { yPercent: 60, opacity: 0, duration: 0.8, ease: 'reveal', stagger: 0.024, scrollTrigger: { trigger: root, start: wide ? 'top 45%' : 'top 65%', once: true } });

    Object.keys(SEAT).forEach((id) => gsap.set(part(id), { y: seat(id) }));
    gsap.set($$('.gap-steam', root), { opacity: 0 });

    let puffed = false;
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true },
    });
    if (wide) {
      tl.from($('.ct-1', root), { scale: 1.24, transformOrigin: '0% 50%', duration: 14, ease: 'power2.inOut' }, 0)
        .from($('.ct-2', root), { scale: 1.24, transformOrigin: '100% 50%', duration: 14, ease: 'power2.inOut' }, 0);
    }
    Object.keys(SEAT).forEach((id) => tl.to(part(id), { y: apart(id), duration: 36, ease: 'power2.inOut' }, 8));
    tl.to($$('.gap-steam', root), { opacity: 1, duration: 10 }, 22)
      .to($$('.gap-steam', root), { opacity: 0, duration: 6 }, 62);

    // Closes from the bottom up. The lid lands last, with one puff.
    tl.to(part('pot'), { y: seat('pot'), duration: 10, ease: 'power2.inOut' }, 62)
      .to(part('empty'), { y: seat('empty'), duration: 10, ease: 'power2.inOut' }, 65)
      .to(part('full'), { y: seat('full'), duration: 10, ease: 'power2.inOut' }, 68)
      .to(part('lid'), { y: seat('lid'), duration: 9, ease: 'power3.in' }, 73);
    tl.to({}, { duration: 0.01 }, 99.99);

    tl.eventCallback('onUpdate', () => {
      const t = tl.time();
      if (t > 82 && !puffed) { puffed = true; puffBurst(part('lid'), { n: 6, spread: 220, rise: 90, size: 36 }); }
      if (t < 73) puffed = false;
    });
    return () => { intro.kill(); split.revert(); gsap.set($$('.part', root), { clearProps: 'transform' }); };
  });
}
