import { useEffect, useRef } from 'react';
import { gsap, reduce } from '../motion.js';

/* Blob colours and how far each one lags behind the pointer (seconds). */
const BLOBS = [
  { cls: 'g-orange', lag: 0.5 },
  { cls: 'g-green', lag: 1.1 },
  { cls: 'g-magenta', lag: 1.7 },
  { cls: 'g-violet', lag: 2.5 },
];
/* sparkle colours follow the theme (read when a burst starts) */
const THEME = ['--sun', '--pink', '--coral', '--mint', '--lilac'];
let SPARK = ['#ffffff', '#ffd166', '#ff9ec7', '#ff6a3d', '#7dffb5', '#b9a8ff'];
const readSpark = () => {
  const cs = getComputedStyle(document.documentElement);
  SPARK = ['#ffffff', ...THEME.map((v) => cs.getPropertyValue(v).trim() || '#ffffff')];
};

/*
 * Aurora + glitter that follows the pointer across the desktop.
 * Four soft gradient blobs trail at different speeds so moving the mouse
 * smears colour like a rainbow; a canvas sheds twinkling star sparkles.
 */
export default function Glow() {
  const blobs = useRef([]);
  const cv = useRef(null);

  useEffect(() => {
    const els = blobs.current;
    gsap.set(els, { xPercent: -50, yPercent: -50, x: innerWidth * 0.6, y: innerHeight * 0.55 });
    if (reduce) return;

    const movers = els.map((el, i) => [
      gsap.quickTo(el, 'x', { duration: BLOBS[i].lag, ease: 'power3' }),
      gsap.quickTo(el, 'y', { duration: BLOBS[i].lag, ease: 'power3' }),
    ]);
    const grow = gsap.quickTo(els[0], 'scale', { duration: 0.6, ease: 'power2' });

    /* ---- glitter canvas ---- */
    const c = cv.current, ctx = c.getContext('2d');
    let dpr = 1, raf = 0, parts = [];
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const star = (x, y, r, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2, rr = i % 2 ? r * 0.28 : r;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill(); ctx.restore();
    };
    const spawn = (x, y, n, power = 1) => {
      for (let i = 0; i < n && parts.length < 320; i++) {
        const a = Math.random() * Math.PI * 2, s = (0.3 + Math.random() * 1.6) * power;
        parts.push({ x: x + (Math.random() - 0.5) * 18, y: y + (Math.random() - 0.5) * 18,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s - 0.2, life: 0, max: 40 + Math.random() * 50,
          r: 2.4 + Math.random() * 4.6, rot: Math.random() * Math.PI, spin: (Math.random() - 0.5) * 0.2,
          col: SPARK[(Math.random() * SPARK.length) | 0], tw: Math.random() * 6 });
      }
      if (!raf) { readSpark(); raf = requestAnimationFrame(tick); }
    };
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = 'lighter';
      parts = parts.filter((p) => p.life < p.max);
      for (const p of parts) {
        p.life++; p.x += p.vx; p.y += p.vy; p.vy += 0.025; p.vx *= 0.985; p.rot += p.spin;
        const t = 1 - p.life / p.max;
        const twinkle = 0.55 + 0.45 * Math.sin(p.life * 0.45 + p.tw);
        ctx.globalAlpha = Math.max(0, t * twinkle);
        ctx.fillStyle = p.col;
        star(p.x, p.y, p.r * (0.6 + t * 0.6), p.rot);
        // soft coloured halo + white-hot centre
        const a = ctx.globalAlpha, h = p.r * 3.2;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, h);
        g.addColorStop(0, p.col); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = a * 0.35; ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, h, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = a; ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.22, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      raf = parts.length ? requestAnimationFrame(tick) : 0;
    };

    let last = { x: 0, y: 0, t: 0 }, calm;
    const move = (e) => {
      movers.forEach(([mx, my]) => { mx(e.clientX); my(e.clientY); });
      const now = performance.now(), dt = Math.max(16, now - last.t);
      const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);
      last = { x: e.clientX, y: e.clientY, t: now };
      grow(1 + Math.min(dist / dt, 3) * 0.22);
      clearTimeout(calm); calm = setTimeout(() => grow(1), 140);
      spawn(e.clientX, e.clientY, Math.min(5, 1 + (dist / 12) | 0));
    };
    const burst = (e) => spawn(e.clientX, e.clientY, 34, 2.6);

    // colours slowly breathe on their own
    const breathe = gsap.to(els, { scale: '+=0.12', duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.7 });

    addEventListener('pointermove', move);
    addEventListener('pointerdown', burst);
    addEventListener('resize', size);
    return () => {
      removeEventListener('pointermove', move); removeEventListener('pointerdown', burst); removeEventListener('resize', size);
      clearTimeout(calm); cancelAnimationFrame(raf); breathe.kill();
    };
  }, []);

  return (
    <div className="glow-layer" aria-hidden="true">
      {BLOBS.map((b, i) => <div key={b.cls} className={`blob ${b.cls}`} ref={(el) => (blobs.current[i] = el)} />)}
      <canvas className="glitter" ref={cv} />
    </div>
  );
}
