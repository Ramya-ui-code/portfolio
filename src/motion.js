import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(Draggable, useGSAP);

export const reduce = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fine = typeof window !== 'undefined' && matchMedia('(pointer: fine)').matches;
export const motion = !reduce;

/** Magnetic pull toward the pointer, for icons and buttons. Returns a cleanup. */
export function magnetize(els, k = 0.35) {
  if (!fine || reduce) return () => {};
  const offs = els.map((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * k);
      my((e.clientY - r.top - r.height / 2) * k);
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.4)', overwrite: true });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  });
  return () => offs.forEach((f) => f());
}

export { gsap, Draggable, useGSAP };
