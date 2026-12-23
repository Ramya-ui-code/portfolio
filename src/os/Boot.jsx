import { useContent } from '../data/store.jsx';
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, motion } from '../motion.js';

/* Start screen: a kolam draws itself while the OS "boots", then the visitor steps in. */
export default function Boot({ onDone }) {
  const { profile } = useContent();
  const ref = useRef(null);
  const [ready, setReady] = useState(!motion);
  const btn = useRef(null);

  useGSAP(() => {
    if (!motion) return;
    const paths = gsap.utils.toArray('.boot-kolam path', ref.current);
    paths.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
    gsap.timeline()
      .from('.boot-kolam circle', { scale: 0, transformOrigin: '50% 50%', stagger: { each: 0.03, from: 'center' }, duration: 0.4, ease: 'back.out(3)' })
      .to(paths, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.15 }, '<.1')
      .fromTo('.boot-bar i', { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: 'power1.inOut' }, 0)
      .from('.boot-name, .boot-sub', { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, 0.3)
      .add(() => setReady(true));
  }, { scope: ref });

  useEffect(() => { if (ready) btn.current?.focus({ preventScroll: true }); }, [ready]);

  const enter = () => {
    if (!motion) return onDone();
    gsap.to(ref.current, { autoAlpha: 0, scale: 1.04, duration: 0.6, ease: 'power2.inOut', onComplete: onDone });
  };

  // a small 3 x 3 pulli kolam
  const dots = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) dots.push([i * 30, j * 30]);

  return (
    <div className="boot" ref={ref}>
      <svg className="boot-kolam" viewBox="-75 -75 150 150" aria-hidden="true">
        <defs>
          <linearGradient id="bk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--coral)' }} /><stop offset=".55" style={{ stopColor: 'var(--pink)' }} /><stop offset="1" style={{ stopColor: 'var(--sun)' }} />
          </linearGradient>
        </defs>
        <path d="M0 -60 C33 -60 45 -45 45 -15 C45 15 15 15 15 0 C15 -15 -15 -15 -15 0 C-15 15 -45 15 -45 -15 C-45 -45 -33 -60 0 -60 Z" />
        <path d="M0 60 C33 60 45 45 45 15 C45 -15 15 -15 15 0 C15 15 -15 15 -15 0 C-15 -15 -45 -15 -45 15 C-45 45 -33 60 0 60 Z" />
        <path d="M-60 0 C-60 -33 -45 -45 -15 -45 C15 -45 15 -15 0 -15 C-15 -15 -15 15 0 15 C15 15 15 45 -15 45 C-45 45 -60 33 -60 0 Z" />
        <path d="M60 0 C60 33 45 45 15 45 C-15 45 -15 15 0 15 C15 15 15 -15 0 -15 C-15 -15 -15 -45 15 -45 C45 -45 60 -33 60 0 Z" />
        {dots.map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r="3.6" />)}
      </svg>
      <h1 className="boot-name">{profile.first} <span className="grad">{profile.last}</span></h1>
      <p className="boot-sub">Senior Software Engineer · Frontend Developer</p>
      <div className="boot-bar" aria-hidden="true"><i /></div>
      <button ref={btn} className={`btn solid boot-go${ready ? ' on' : ''}`} onClick={enter} data-cursor="Enter">
        Click to enter
      </button>
    </div>
  );
}
