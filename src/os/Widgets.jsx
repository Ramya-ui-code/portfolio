import { useRef } from 'react';
import { gsap, useGSAP, motion } from '../motion.js';
import { useNow, chennaiTime, chennaiDate } from './TopBar.jsx';

/* Desktop widgets along the right edge. */
export default function Widgets({ os }) {
  const ref = useRef(null);
  const now = useNow(1000);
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
      <div className="spot widget w-stats">
        <div><b className="c1">4</b><span>years</span></div>
        <div><b className="c2">3</b><span>promotions</span></div>
        <div><b className="c3">8.3</b><span>CGPA</span></div>
      </div>
      <div className="widget w-note">
        <b>Hi, I'm Ramya!</b>
        <p>Open an app from the left, drag windows by their title bar, or press <kbd>Ctrl K</kbd> to search. Try the Terminal too.</p>
        <button className="w-tour" onClick={os.startTour}>Take the tour →</button>
      </div>
    </aside>
  );
}
