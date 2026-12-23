import { useRef } from 'react';
import { gsap, useGSAP, magnetize, motion } from '../motion.js';
import { useApps } from './registry.js';
import { AppIcon } from './icons.jsx';

/* Vertical launcher on the left edge of the desktop. */
export default function Rail({ os, wins }) {
  const ref = useRef(null);
  const { apps } = useApps();
  const ids = apps.map((a) => a.id).join();
  useGSAP(() => {
    if (motion) gsap.from('.rail-btn', { x: -40, autoAlpha: 0, stagger: 0.06, duration: 0.6, ease: 'back.out(1.7)', delay: 0.2 });
  }, { scope: ref });
  // new or reordered apps need the magnetic effect too
  useGSAP(() => magnetize(gsap.utils.toArray('.rail-btn', ref.current), 0.3), { scope: ref, dependencies: [ids], revertOnUpdate: true });

  return (
    <nav className="rail" ref={ref} aria-label="Apps">
      {apps.map((a) => {
        const w = wins.find((x) => x.id === a.id);
        return (
          <button key={a.id} className={`rail-btn${w ? ' open' : ''}${w?.min ? ' min' : ''}`} onClick={() => os.open(a.id)} aria-label={`Open ${a.title}`}>
            <AppIcon app={a} />
            <span className="rail-tip">{a.title}<small>{a.hint}</small></span>
          </button>
        );
      })}
    </nav>
  );
}
