import { useEffect, useRef } from 'react';
import { gsap, reduce } from '../motion.js';

/*
 * Soft gradient light that follows the pointer across the desktop.
 * Two blobs: a coral/pink one that keeps up, and a lilac one that trails
 * behind, so moving the mouse smears colour across the wallpaper.
 * Plain radial gradients (no CSS filter) so it stays smooth on laptops.
 */
export default function Glow() {
  const a = useRef(null);
  const b = useRef(null);

  useEffect(() => {
    const A = a.current, B = b.current;
    gsap.set([A, B], { xPercent: -50, yPercent: -50, x: innerWidth * 0.62, y: innerHeight * 0.55 });
    if (reduce) return;

    const ax = gsap.quickTo(A, 'x', { duration: 0.9, ease: 'power3' });
    const ay = gsap.quickTo(A, 'y', { duration: 0.9, ease: 'power3' });
    const bx = gsap.quickTo(B, 'x', { duration: 2.2, ease: 'power3' });
    const by = gsap.quickTo(B, 'y', { duration: 2.2, ease: 'power3' });
    const sA = gsap.quickTo(A, 'scale', { duration: 0.6, ease: 'power2' });
    let last = { x: 0, y: 0, t: 0 }, calm;

    const move = (e) => {
      ax(e.clientX); ay(e.clientY); bx(e.clientX); by(e.clientY);
      // faster movement spreads the light wider, then it settles back
      const now = performance.now(), dt = Math.max(16, now - last.t);
      const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y) / dt;
      last = { x: e.clientX, y: e.clientY, t: now };
      sA(1 + Math.min(speed, 3) * 0.22);
      clearTimeout(calm);
      calm = setTimeout(() => sA(1), 140);
    };
    // the colours drift slowly on their own: pink/coral → sun/coral, lilac → pink
    const hue = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 6, ease: 'sine.inOut' } })
      .to(A, { '--c1': 'rgba(255,120,90,.7)', '--c2': 'rgba(255,190,90,.36)' }, 0)
      .to(B, { '--c3': 'rgba(255,90,200,.42)' }, 0);

    addEventListener('pointermove', move);
    return () => { removeEventListener('pointermove', move); clearTimeout(calm); hue.kill(); };
  }, []);

  return (
    <div className="glow-layer" aria-hidden="true">
      <div className="glow-b" ref={b} />
      <div className="glow-a" ref={a} />
    </div>
  );
}
