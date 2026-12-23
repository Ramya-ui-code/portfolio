import { useEffect, useRef } from 'react';
import { gsap, fine, reduce } from '../motion.js';

const SPARK_COLORS = ['#ff6b4a', '#ffd166', '#2b30ff', '#5cf2a6'];

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    const dot = dotRef.current, ring = ringRef.current, label = labelRef.current;
    root.classList.add('has-cursor');

    const dx = gsap.quickSetter(dot, 'x', 'px'), dy = gsap.quickSetter(dot, 'y', 'px');
    const rx = gsap.quickTo(ring, 'x', { duration: reduce ? 0 : 0.45, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: reduce ? 0 : 0.45, ease: 'power3' });
    gsap.set([dot, ring], { x: innerWidth / 2, y: innerHeight / 2 });

    const mode = (m) => { ring.classList.remove('big', 'chip', 'text'); if (m) ring.classList.add(m); };
    const dotScale = (s) => gsap.to(dot, { scale: s, duration: 0.2 });

    const move = (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); };
    const hide = () => gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    const show = () => gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    const over = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest('.chip')) { mode('chip'); dotScale(0); return; }
      dotScale(1);
      const tagged = t.closest('[data-cursor]');
      if (tagged) { label.textContent = tagged.dataset.cursor; mode('big'); dotScale(0); return; }
      if (t.closest('a, button')) { label.textContent = ''; mode('big'); dotScale(0); return; }
      if (t.closest('.ab-lede, .tl-item ul, .d-text, .w-note p')) { mode('text'); return; }
      mode('');
    };
    const down = (e) => {
      ring.classList.add('down');
      if (reduce) return;
      // Burst of kolam-coloured dots on click.
      for (let i = 0; i < 10; i++) {
        const s = document.createElement('i');
        s.className = 'spark';
        s.style.background = SPARK_COLORS[i % 4];
        document.body.appendChild(s);
        const a = (i / 10) * Math.PI * 2, d = 30 + Math.random() * 30;
        gsap.fromTo(s, { x: e.clientX - 3.5, y: e.clientY - 3.5, scale: 1 },
          { x: e.clientX - 3.5 + Math.cos(a) * d, y: e.clientY - 3.5 + Math.sin(a) * d, scale: 0,
            duration: 0.7, ease: 'power3.out', onComplete: () => s.remove() });
      }
    };
    const up = () => ring.classList.remove('down');

    addEventListener('pointermove', move);
    addEventListener('pointerdown', down);
    addEventListener('pointerup', up);
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', hide);
    document.addEventListener('pointerenter', show);
    return () => {
      root.classList.remove('has-cursor');
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', down);
      removeEventListener('pointerup', up);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', hide);
      document.removeEventListener('pointerenter', show);
    };
  }, []);

  return (
    <>
      <div className="cur-ring" ref={ringRef} aria-hidden="true"><span className="cur-label" ref={labelRef} /></div>
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
