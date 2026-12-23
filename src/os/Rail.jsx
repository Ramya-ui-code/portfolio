import { useRef } from 'react';
import { gsap, useGSAP, magnetize, motion } from '../motion.js';
import { APPS } from './registry.js';
import { icons } from './icons.jsx';

/* Vertical launcher on the left edge of the desktop. */
export default function Rail({ os, wins }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (motion) gsap.from('.rail-btn', { x: -40, autoAlpha: 0, stagger: 0.06, duration: 0.6, ease: 'back.out(1.7)', delay: 0.2 });
    return magnetize(gsap.utils.toArray('.rail-btn', ref.current), 0.3);
  }, { scope: ref });

  return (
    <nav className="rail" ref={ref} aria-label="Apps">
      {APPS.map((a) => {
        const w = wins.find((x) => x.id === a.id);
        return (
          <button key={a.id} className={`rail-btn${w ? ' open' : ''}${w?.min ? ' min' : ''}`} onClick={() => os.open(a.id)} aria-label={`Open ${a.title}`}>
            {icons[a.id]}
            <span className="rail-tip">{a.title}<small>{a.hint}</small></span>
          </button>
        );
      })}
    </nav>
  );
}
