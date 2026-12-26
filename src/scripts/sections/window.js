import { gsap, $, responsive } from '../lib/util.js';
import { copyButton } from '../lib/ui.js';

export function initWindow() {
  const root = $('#find-us');
  const btn = $('[data-copy-address]', root);
  copyButton(btn, () => btn.dataset.copyAddress, 'Address copied');
  // The glass is steamed up as it arrives and clear by the time it fills the screen.
  responsive(({ motion }) => {
    if (!motion) return;
    gsap.fromTo($('[data-fog]', root), { opacity: 0.92 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.glass', start: 'top 85%', end: 'top 20%', scrub: true } });
  });
}
