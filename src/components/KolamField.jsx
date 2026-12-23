import { useEffect, useRef } from 'react';
import { reduce } from '../motion.js';

/* Full-bleed canvas: a grid of dots that scatter from the pointer and spring back. */
export default function KolamField() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, dots = [], raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const layout = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const s = w < 600 ? 30 : 38;
      dots = [];
      for (let y = s / 2; y < h; y += s) for (let x = s / 2; x < w; x += s) dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
      if (reduce) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.18;
      mouse.y += (mouse.ty - mouse.y) * 0.18;
      const R = w < 600 ? 110 : 160;
      // dot field
      for (const d of dots) {
        if (!reduce) {
          const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
          if (dist < R && dist > 0.1) {
            const f = (1 - dist / R) * 6;
            d.vx += (dx / dist) * f; d.vy += (dy / dist) * f;
          }
          d.vx += (d.hx - d.x) * 0.05; d.vy += (d.hy - d.y) * 0.05;
          d.vx *= 0.8; d.vy *= 0.8;
          d.x += d.vx; d.y += d.vy;
        }
        const near = Math.max(0, 1 - Math.hypot(d.x - mouse.x, d.y - mouse.y) / (R * 1.3));
        ctx.fillStyle = near > 0.02 ? `rgba(255,${Math.round(106 + near * 103)},${Math.round(61 + near * 41)},${0.25 + near * 0.75})` : 'rgba(255,255,255,0.13)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.3 + near * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => { if (visible) draw(); raf = requestAnimationFrame(loop); };
    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
    };
    const onLeave = () => { mouse.tx = -9999; mouse.ty = -9999; };

    const ro = new ResizeObserver(layout);
    ro.observe(cv);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(cv);
    layout();
    if (!reduce) {
      addEventListener('pointermove', onMove);
      document.addEventListener('pointerleave', onLeave);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas className="field" ref={ref} aria-hidden="true" />;
}
