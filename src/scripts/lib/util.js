import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Draggable, InertiaPlugin, CustomEase);
CustomEase.create('reveal', '.2,.85,.25,1');
CustomEase.create('move', '.7,0,.2,1');
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, Draggable };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (a, b, v) => Math.min(b, Math.max(a, v));
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

// Runs setup for the current conditions and again, after cleanup, when they change.
export const responsive = (setup, scope) => {
  const mm = gsap.matchMedia();
  mm.add(
    { all: '(min-width: 0px)', wide: '(min-width: 900px)', motion: '(prefers-reduced-motion: no-preference)' },
    (ctx) => setup(ctx.conditions, ctx),
    scope,
  );
  return mm;
};

export const announce = (text) => {
  const el = $('[data-announce]');
  el.textContent = '';
  requestAnimationFrame(() => (el.textContent = text));
};

export const vh = (n) => (window.innerHeight * n) / 100;
export const unit = () => Math.min(window.innerWidth / 100, (window.innerHeight * 1.6) / 100);
