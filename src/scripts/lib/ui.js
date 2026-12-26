// Nav, menu, plate drawer, cursor, magnetic buttons, grain, heading reveals.
import { gsap, ScrollTrigger, SplitText, $, $$, reduced, finePointer, clamp, announce, responsive } from './util.js';
import { lockScroll, onScroll, scrollToY } from './scroll.js';
import { steamTextures } from './steam.js';
import * as plate from './plate.js';
import { SHOP, rupees } from '../../data/site.ts';

export function initNav() {
  const nav = $('[data-nav]');
  const hero = $('#top');
  const update = (y, dir) => {
    nav.classList.toggle('solid', y > hero.offsetHeight - 90);
    if (dir > 0 && y > 160) nav.classList.add('away');
    else if (dir < 0 || y <= 160) nav.classList.remove('away');
  };
  update(scrollY, 0);
  onScroll(update);
}

// Native <dialog> gives us the focus trap, Escape and focus return.
function dialog(el, { onOpen } = {}) {
  let opener = null;
  const close = () => {
    if (!el.open || el.classList.contains('closing')) return;
    const done = () => {
      el.classList.remove('closing');
      el.close();
      lockScroll(false);
      opener?.focus({ preventScroll: true });
    };
    if (reduced() || !el.classList.contains('drawer')) return done();
    el.classList.add('closing');
    setTimeout(done, 290);
  };
  el.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  el.addEventListener('click', (e) => { if (e.target === el) close(); });
  return {
    close,
    open(from) {
      if (el.open) return;
      opener = from || document.activeElement;
      onOpen?.();
      el.showModal();
      lockScroll(true);
    },
  };
}

export function initMenu() {
  const el = $('[data-menu]');
  const d = dialog(el);
  const btn = $('[data-open-menu]');
  btn.addEventListener('click', () => d.open(btn));
  $('[data-close-menu]').addEventListener('click', d.close);
  $$('nav a', el).forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    d.close();
    goTo(a.hash);
  }));
  matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && d.close());
}
export const goTo = (hash) => {
  const t = $(hash);
  scrollToY(t.getBoundingClientRect().top + scrollY);
  history.replaceState(null, '', hash);
};

const icon = {
  minus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>',
}; // Lucide "minus" and "plus", inlined because these rows are built in the browser.

export function initPlate() {
  const el = $('[data-drawer]');
  const pill = $('[data-open-plate]');
  const receipt = $('[data-receipt]');
  const d = dialog(el, { onOpen: () => { receipt.hidden = true; } });
  pill.addEventListener('click', () => d.open(pill));
  $$('[data-close-plate]').forEach((b) => b.addEventListener('click', (e) => {
    if (b.hash) { e.preventDefault(); d.close(); goTo(b.hash); } else d.close();
  }));

  const render = () => {
    const { items, heat, pickup } = plate.plate();
    const n = plate.count();
    $('[data-plate-count]').textContent = n;
    $('[data-plate-empty]').hidden = n > 0;
    $('[data-plate-body]').hidden = n === 0;
    $('[data-plate-total]').textContent = rupees(plate.total());
    $('[data-plate-heat]').value = heat;
    $('[data-plate-pickup]').selectedIndex = pickup;
    $('[data-receipt-text]').textContent = plate.orderText();
    const focusKey = document.activeElement?.closest?.('[data-line]')?.dataset.line;
    const focusStep = document.activeElement?.dataset?.step;
    $('[data-plate-lines]').innerHTML = items.map((i) => `<li data-line="${i.key}"><div><b>${i.name}</b><small>${i.detail}</small></div><span class="lp">${rupees(i.price * i.qty)}</span><div class="qty"><button type="button" data-step="-1" aria-label="One less ${i.name}">${icon.minus}</button><output>${i.qty}</output><button type="button" data-step="1" aria-label="One more ${i.name}">${icon.plus}</button></div></li>`).join('');
    if (focusKey) ($(`[data-line="${focusKey}"] [data-step="${focusStep}"]`) || $('[data-close-plate].icon-btn')).focus();
    // Both "Start your plate" buttons follow the plate.
    $$('[data-plate-cta] .btn-shell').forEach((s) => (s.textContent = n ? 'Send your plate' : 'Start your plate'));
  };
  document.addEventListener('plate:change', render);
  render();
  $$('[data-plate-cta]').forEach((a) => a.addEventListener('click', (e) => {
    if (!plate.count()) return;
    e.preventDefault();
    e.stopPropagation();
    d.open(a);
  }));

  $('[data-plate-lines]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]');
    if (!b) return;
    const key = b.closest('[data-line]').dataset.line;
    const item = plate.plate().items.find((i) => i.key === key);
    plate.setQty(key, item.qty + Number(b.dataset.step));
  });
  $('[data-plate-heat]').addEventListener('change', (e) => plate.setHeat(Number(e.target.value)));
  $('[data-plate-pickup]').addEventListener('change', (e) => plate.setPickup(e.target.selectedIndex));
  $('[data-demo-note]').hidden = Boolean(SHOP.whatsapp);
  $('[data-send-plate]').addEventListener('click', () => {
    if (SHOP.whatsapp) window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(plate.orderText())}`, '_blank', 'noopener');
    else {
      receipt.hidden = false;
      receipt.focus({ preventScroll: true });
      receipt.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    }
    dropLid();
  });
  copyButton($('[data-copy-order]'), plate.orderText, 'Copied');
}

// The small lid on the plate icon drops shut, with one puff.
export function dropLid() {
  if (reduced()) return;
  gsap.timeline()
    .fromTo('.pi-lid', { y: -16, rotation: -14 }, { y: 0, rotation: 0, duration: 0.26, ease: 'power3.in' })
    .to('.pi-lid', { y: -2, duration: 0.09, yoyo: true, repeat: 1 })
    .fromTo('.pi-puff', { opacity: 0.9, scale: 0.4, y: 0 }, { opacity: 0, scale: 1.8, y: -14, duration: 0.8, ease: 'power2.out' }, 0.26);
}

export function copyButton(btn, getText, done) {
  if (!btn) return;
  const shell = $('.btn-shell', btn);
  const label = shell.textContent;
  let t;
  btn.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(getText()); } catch { ok = false; }
    const msg = ok ? done : 'Copy blocked, select the text';
    shell.textContent = msg;
    announce(msg);
    clearTimeout(t);
    t = setTimeout(() => (shell.textContent = label), 2000);
  });
}

export function initMagnetic() {
  responsive(({ motion }) => {
    if (!motion || !finePointer()) return;
    const off = [];
    $$('[data-magnetic]').forEach((b) => {
      const shell = $('.btn-shell', b);
      const x = gsap.quickTo(shell, 'x', { duration: 0.45, ease: 'power3' });
      const y = gsap.quickTo(shell, 'y', { duration: 0.45, ease: 'power3' });
      const move = (e) => {
        const r = b.getBoundingClientRect();
        x(clamp(-8, 8, (e.clientX - r.left - r.width / 2) * 0.16));
        y(clamp(-8, 8, (e.clientY - r.top - r.height / 2) * 0.3));
      };
      const home = () => { x(0); y(0); };
      b.addEventListener('pointermove', move);
      b.addEventListener('pointerleave', home);
      b.addEventListener('blur', home);
      off.push(() => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', home); b.removeEventListener('blur', home); gsap.set(shell, { x: 0, y: 0 }); });
    });
    return () => off.forEach((f) => f());
  });
}

export function initCursor() {
  if (!finePointer() || reduced()) return;
  const el = $('.cursor');
  const label = $('span', el);
  const x = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3' });
  const y = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    el.classList.add('live');
    x(e.clientX);
    y(e.clientY);
    const over = e.target.closest?.('[data-cursor]');
    const onControl = e.target.closest?.('button, a, input, select, label');
    const big = Boolean(over && !onControl);
    if (big) label.textContent = over.dataset.cursor;
    el.classList.toggle('big', big);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => el.classList.remove('live'));
}

export function initGrain() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const d = g.createImageData(128, 128);
  for (let i = 0; i < d.data.length; i += 4) {
    d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255;
    d.data[i + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  $('.grain').style.backgroundImage = `url(${c.toDataURL()})`;
  $('.pi-puff').style.backgroundImage = `url(${steamTextures()[0]})`;
}

// Letters rise once, when their own heading arrives.
export function revealTitle(el, trigger = el, start = 'top 82%') {
  const split = SplitText.create(el, { type: 'words,chars', charsClass: 'split-c' });
  const tl = gsap.from(split.chars, { yPercent: 60, opacity: 0, duration: 0.8, ease: 'reveal', stagger: 0.028, scrollTrigger: { trigger, start, once: true } });
  return () => { tl.scrollTrigger?.kill(); tl.kill(); split.revert(); };
}
export function initTitles() {
  responsive(({ motion }) => {
    if (!motion) return;
    const off = $$('[data-split]').map((el) => revealTitle(el));
    return () => off.forEach((f) => f());
  });
}
