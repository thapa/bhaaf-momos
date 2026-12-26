import { gsap, $, $$, responsive, vh } from '../lib/util.js';
import { scrollToY } from '../lib/scroll.js';

export function initFinale() {
  const root = $('#finale');
  responsive(({ wide, motion }) => {
    if (!motion) return;
    const q = (s) => $$(s, root);
    gsap.set(q('.fin-tray'), { opacity: 0 });
    gsap.set(q('.fin-steam'), { opacity: 0 });
    gsap.set(q('.fin-cta'), { opacity: 0, pointerEvents: 'none', y: 60, scale: 0.94 });
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true },
    });
    // The words pass behind the lid from either side and stop. The entrance moves the
    // inner wrappers and the pinned part moves the outer ones, so they never compete.
    const inn = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 60%', end: 'top top', scrub: 0.35 } })
      .from(q('.fw-1 .fw-in'), { x: () => (wide ? innerWidth * 0.42 : -innerWidth * 0.6), ease: 'power2.out' }, 0)
      .from(q('.fw-2 .fw-in'), { x: () => (wide ? -innerWidth * 0.42 : innerWidth * 0.6), ease: 'power2.out' }, 0)
      .from(q('.fin-lid-in'), { rotation: -60, scale: 0.8, ease: 'power2.out' }, 0);
    tl.to(q('.fin-lid'), { rotation: 28, scale: 1.25, duration: 18, ease: 'power2.inOut' }, 20)
      .to(q('.fin-steam'), { opacity: 1, duration: 16 }, 26)
      .to(q('.fin-lid'), { x: () => innerWidth * (wide ? 0.85 : 1.25), y: () => -vh(70), duration: 28, ease: 'power2.in' }, 32)
      .to(q('.fin-tray'), { opacity: 1, duration: 22 }, 38)
      .fromTo(q('.fin-tray'), { scale: 1 }, { scale: 1.3, duration: 62, ease: 'power1.out' }, 38)
      .to(q('.fw-1'), { x: () => -innerWidth * 0.7, duration: 24, ease: 'power2.in' }, 36)
      .to(q('.fw-2'), { x: () => innerWidth * 0.9, duration: 24, ease: 'power2.in' }, 36)
      .to(q('.fin-steam'), { opacity: 0.35, duration: 14 }, 78)
      .to(q('.fin-cta'), { opacity: 1, y: 0, scale: 1, duration: 12, ease: 'power3.out' }, 80)
      .set(q('.fin-cta'), { pointerEvents: 'auto' }, 84);
    tl.to({}, { duration: 0.01 }, 99.99);
    // Tabbing to the button lifts the lid for you.
    const cta = $('.fin-cta', root);
    const onFocus = (e) => { if (e.target.matches(':focus-visible') && tl.time() < 92) scrollToY(tl.scrollTrigger.end, { immediate: true }); };
    cta.addEventListener('focusin', onFocus);
    return () => { cta.removeEventListener('focusin', onFocus); inn.kill(); };
  });
}

export function initFooter() {
  const foot = $('.foot');
  responsive(({ motion }) => {
    if (!motion) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.foot-word', start: '40% bottom', once: true } })
      .from($$('.foot-word .hw > span'), { yPercent: 112, duration: 1, ease: 'reveal', stagger: 0.06 });
    const row = gsap.from($$('.foot-row > *', foot), { opacity: 0, y: 24, duration: 0.7, ease: 'reveal', stagger: 0.08, scrollTrigger: { trigger: foot, start: 'top 80%', once: true } });
    return () => { tl.kill(); row.kill(); };
  });
}
