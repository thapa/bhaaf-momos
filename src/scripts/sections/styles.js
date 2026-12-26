import { gsap, Draggable, $, $$, reduced, responsive } from '../lib/util.js';
import { steamTextures } from '../lib/steam.js';
import { STYLES, rupees } from '../../data/site.ts';
import { stylePrice, addStyle, addCombo } from '../lib/plate.js';
import { dropLid } from '../lib/ui.js';
import { announce } from '../lib/util.js';

const N = STYLES.length;
const STEP = 360 / N;
// The plate's CSS tilt, and the ring the momos stand on as a share of its width.
const TILT = (62 * Math.PI) / 180, VIEW = 1400, RING = 0.29;
const mod = (n) => ((n % N) + N) % N;

export function initStyles() {
  const root = $('#styles');
  const thali = $('[data-thali]', root);
  const spin = $('.thali-spin', root);
  const momos = $$('.momo', root);
  const names = $$('.sn', root);
  const tabs = $$('[data-style]', root);
  const form = $('[data-style-form]', root);
  const bank = $('[data-bank]', root);
  const s = { rot: 0 }; // degrees; style i is in front when rot = -i * STEP
  let current = 0; // what is selected
  let painted = 0; // what the ground shows
  let wiping = false;

  const place = () => {
    const t = spin.offsetWidth;
    momos.forEach((m, i) => {
      const a = ((i * STEP + s.rot) * Math.PI) / 180;
      const depth = (Math.cos(a) + 1) / 2; // 1 = front
      const h = m.offsetHeight;
      const v = Math.cos(a) * RING * t;
      const near = 1 / (1 - (v * Math.sin(TILT)) / VIEW);
      gsap.set(m, { x: Math.sin(a) * RING * t * near, y: thali.offsetHeight - t * 0.34 + v * Math.cos(TILT) * near - h * 0.93, scale: 0.52 + 0.48 * depth, transformOrigin: '50% 93%', zIndex: Math.round(depth * 30) + 2 });
    });
    gsap.set(spin, { rotation: s.rot * -1 });
  };

  const readForm = () => ({ filling: form.elements.filling.value, size: form.elements.size.value });
  const price = () => {
    const { filling, size } = readForm();
    $('[data-price]', form).textContent = rupees(stylePrice(STYLES[current].id, filling, size));
  };
  const words = () => {
    const st = STYLES[current];
    $('[data-style-name]', form).textContent = st.name;
    $('[data-style-line]', form).textContent = st.line;
    tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)));
    price();
  };
  const paint = () => {
    const st = STYLES[current];
    painted = current;
    root.style.setProperty('--ground', st.ground);
    root.style.setProperty('--ink', st.text);
    root.dataset.ground = st.id;
    names.forEach((n, i) => n.classList.toggle('on', i === current));
  };

  // Steam rises, the ground changes behind it, steam clears. A new choice during
  // a wipe retargets it, or runs one more wipe, never a queue.
  const wipe = () => {
    if (painted === current || wiping) return;
    if (reduced()) return paint();
    wiping = true;
    gsap.timeline({ onComplete: () => { wiping = false; gsap.set(bank, { autoAlpha: 0 }); wipe(); } })
      .set(bank, { autoAlpha: 1 })
      .fromTo(bank, { yPercent: 74 }, { yPercent: -15, duration: 0.4, ease: 'power2.inOut' })
      .add(paint, 0.38)
      .to(bank, { yPercent: -112, duration: 0.5, ease: 'power2.inOut' }, 0.42);
  };

  const select = (i, { turn = true } = {}) => {
    current = mod(i);
    if (turn) {
      let to = -current * STEP;
      to += Math.round((s.rot - to) / 360) * 360; // shortest way round
      if (reduced()) { gsap.killTweensOf(s); s.rot = to; place(); } else gsap.to(s, { rot: to, duration: 0.9, ease: 'move', onUpdate: place, overwrite: true });
    }
    words();
    wipe();
  };

  tabs.forEach((b, i) => b.addEventListener('click', () => select(i)));
  thali.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    select(current + (e.key === 'ArrowRight' ? 1 : -1));
  });
  form.addEventListener('change', price);
  form.addEventListener('submit', (e) => e.preventDefault());

  const fly = (from, src) => {
    if (reduced()) return;
    const a = from.getBoundingClientRect();
    const b = $('[data-open-plate]').getBoundingClientRect();
    const el = document.createElement('img');
    el.src = src;
    el.alt = '';
    el.className = 'fly';
    document.body.append(el);
    gsap.timeline({ onComplete: () => { el.remove(); dropLid(); } })
      .fromTo(el, { x: a.left + a.width / 2 - 32 }, { x: b.left + 4, duration: 0.6, ease: 'none' }, 0)
      .fromTo(el, { y: a.top }, { y: Math.max(8, b.top), duration: 0.6, ease: 'back.in(1.6)' }, 0)
      .fromTo(el, { scale: 1.3, rotation: 0 }, { scale: 0.5, rotation: 220, duration: 0.6, ease: 'power1.in' }, 0);
  };
  const photo = () => { const i = $('.d-sealed img'); return i.currentSrc || i.src; };
  const showNav = () => $('[data-nav]').classList.remove('away');
  $('[data-add-style]', form).addEventListener('click', (e) => {
    const { filling, size } = readForm();
    addStyle(STYLES[current].id, filling, size);
    showNav();
    fly(e.currentTarget, photo());
    announce(`${STYLES[current].name} added to your plate.`);
  });
  $$('[data-add-combo]').forEach((b) => b.addEventListener('click', () => {
    addCombo(b.dataset.addCombo);
    showNav();
    fly(b, photo());
    announce(`${$('h3', b.closest('.combo')).textContent} added to your plate.`);
  }));

  steamTextures();
  for (let i = 0; i < 6; i++) {
    const p = document.createElement('i');
    const low = i > 2;
    p.className = `tx${i % 3}`;
    p.style.cssText = `width:62%;height:46%;left:${(i % 3) * 32 - 12}%;${low ? 'bottom:-10%' : 'top:-8%'}`;
    bank.append(p);
  }

  responsive(({ motion }) => {
    place();
    const onResize = () => place();
    addEventListener('resize', onResize);
    // Dragging turns the thali; it lands on the nearest style.
    const proxy = document.createElement('div');
    let start = 0;
    const perStep = () => Math.max(120, thali.offsetWidth * 0.3);
    const [drag] = Draggable.create(proxy, {
      type: 'x',
      trigger: thali,
      inertia: motion,
      minDuration: 0.25,
      maxDuration: 1.1,
      minimumMovement: 6,
      allowNativeTouchScrolling: true,
      snap: { x: (v) => Math.round((start + (v / perStep()) * STEP) / STEP) * perStep() - (start / STEP) * perStep() },
      onPress() { gsap.killTweensOf(s); gsap.set(proxy, { x: 0 }); this.update(); start = s.rot; },
      onDrag() { s.rot = start + (this.x / perStep()) * STEP; place(); },
      onDragEnd() {
        const end = motion ? this.endX : this.x;
        select(Math.round(-(start + (end / perStep()) * STEP) / STEP), { turn: !motion });
      },
      onThrowUpdate() { s.rot = start + (this.x / perStep()) * STEP; place(); },
      onClick(e) {
        const hit = document.elementsFromPoint(e.clientX, e.clientY).map((n) => n.closest?.('.momo')).find(Boolean);
        if (hit) select(Number(hit.dataset.i));
        else select(current);
      },
    });
    let enter;
    if (motion) {
      enter = gsap.timeline({ scrollTrigger: { trigger: thali, start: 'top 78%', once: true } })
        .from('.thali-tilt', { yPercent: 24, opacity: 0, duration: 0.9, ease: 'reveal' })
        .fromTo(s, { rot: 200 }, { rot: 0, duration: 1.5, ease: 'reveal', onUpdate: place }, 0)
        .from(momos.map((m) => m.firstElementChild), { opacity: 0, scale: 0.7, duration: 0.7, ease: 'reveal', stagger: 0.07 }, 0.1)
        .from('.style-names', { opacity: 0, yPercent: 30, duration: 0.9, ease: 'reveal' }, 0.2)
        .from('.panel > *', { opacity: 0, y: 24, duration: 0.7, ease: 'reveal', stagger: 0.06 }, 0.25);
    }
    return () => { removeEventListener('resize', onResize); drag.kill(); enter?.kill(); };
  });
  words();
}
