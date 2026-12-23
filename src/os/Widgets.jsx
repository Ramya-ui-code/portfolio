import { useRef } from 'react';
import { gsap, useGSAP, motion } from '../motion.js';
import { useNow, chennaiTime, chennaiDate } from './TopBar.jsx';
import { useContent } from '../data/store.jsx';

/* Desktop widgets along the right edge. */
export default function Widgets({ os }) {
  const ref = useRef(null);
  const now = useNow(1000);
  const { stats, profile } = useContent();
  const small = stats.filter((s) => s.short).slice(0, 3);
  useGSAP(() => {
    if (motion) gsap.from('.widget', { x: 50, autoAlpha: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out', delay: 0.35 });
  }, { scope: ref });

  return (
    <aside className="widgets" ref={ref} aria-label="Widgets">
      <div className="spot widget w-clock">
        <span className="muted small">Chennai</span>
        <b>{chennaiTime(now)}</b>
        <span className="muted">{chennaiDate(now)}</span>
      </div>
      {small.length > 0 && (
        <div className="spot widget w-stats">
          {small.map((s, i) => <div key={i}><b className={`c${i + 1}`}>{s.value}</b><span>{s.short}</span></div>)}
        </div>
      )}
      <div className="widget w-note">
        <b>Hi, I'm {profile.first}!</b>
        <p>Open an app from the left, drag windows by their title bar, or press <kbd>Ctrl K</kbd> to search. Try the Terminal too.</p>
      </div>
    </aside>
  );
}
