import { useEffect, useRef } from 'react';
import { reduce } from '../motion.js';

/* Lissajous curve that weaves like a Tamil kolam line. */
const curve = (a, b, ph, n) => {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    pts.push([Math.sin(a * t + ph), Math.sin(b * t)]);
  }
  return pts;
};
const A = curve(5, 4, Math.PI / 2, 1400);
const B = curve(4, 5, Math.PI / 2, 1200).map(([x, y]) => [x * 1.1, y * 1.1]);
/* Pulli (dots) that sit in the loops of the main curve. */
const PULLI = [];
for (let x = -1.15; x <= 1.15; x += 0.2) for (let y = -1.15; y <= 1.15; y += 0.2) {
  if (Math.hypot(x, y) > 1.1) continue;
  let near = Infinity;
  for (let i = 0; i < A.length; i += 3) near = Math.min(near, Math.hypot(A[i][0] - x, A[i][1] - y));
  if (near > 0.06) PULLI.push([x, y]);
}

/**
 * Full-bleed canvas: a grid of dots that scatter from the pointer and spring back,
 * with a kolam drawn through them. `progress` is a ref ({ v: 0..1 }) the intro animates.
 */
const AT = [0.5, 0.5, 0.3], AT_SMALL = [0.5, 0.42, 0.34];

/* `at` / `atSmall` = [x fraction, y fraction, size fraction]; pass stable (module-level) arrays. */
export default function KolamField({ progress, at = AT, atSmall = AT_SMALL }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, dots = [], raf = 0, visible = true, angle = 0;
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
      // kolam
      const wide = w > 900;
      const [fx, fy, fs] = wide ? at : atSmall;
      const size = Math.min(w, h) * fs;
      const px = mouse.x > -999 ? (mouse.x - w / 2) * 0.02 : 0;
      const py = mouse.y > -999 ? (mouse.y - h / 2) * 0.02 : 0;
      const cx = w * fx + px, cy = h * fy + py;
      const p = progress.current.v;
      if (!reduce) angle += 0.0015;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const tx = ([x, y]) => [cx + (x * cos - y * sin) * size, cy + (x * sin + y * cos) * size];
      const path = (pts, frac) => {
        const n = Math.floor(pts.length * frac);
        if (n < 2) return;
        ctx.beginPath();
        let [x0, y0] = tx(pts[0]); ctx.moveTo(x0, y0);
        for (let i = 1; i < n; i++) { const [x, y] = tx(pts[i]); ctx.lineTo(x, y); }
        ctx.stroke();
      };
      const g = ctx.createLinearGradient(cx - size, cy - size, cx + size, cy + size);
      g.addColorStop(0, '#ff6a3d'); g.addColorStop(0.55, '#ff9ec7'); g.addColorStop(1, '#ffd166');
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(255,209,102,0.28)'; ctx.lineWidth = 1.2;
      path(B, Math.max(0, p * 1.3 - 0.3));
      ctx.strokeStyle = g; ctx.lineWidth = wide ? 2.6 : 2;
      path(A, p);
      const dp = Math.max(0, Math.min(1, p * 1.6 - 0.4));
      ctx.fillStyle = '#fff';
      PULLI.forEach((pt, i) => {
        const k = Math.max(0, Math.min(1, dp * PULLI.length / 6 - i / 6));
        if (!k) return;
        const [x, y] = tx(pt);
        ctx.beginPath(); ctx.arc(x, y, 2.6 * k, 0, Math.PI * 2); ctx.fill();
      });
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
  }, [progress, at, atSmall]);

  return <canvas className="field" ref={ref} aria-hidden="true" />;
}
