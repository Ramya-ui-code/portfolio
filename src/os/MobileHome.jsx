import { useRef } from 'react';
import { gsap, useGSAP, motion } from '../motion.js';
import { APPS } from './registry.js';
import { icons } from './icons.jsx';
import { useNow, chennaiTime, chennaiDate } from './TopBar.jsx';

/* Phone home screen: clock, intro and a grid of app icons. */
export default function MobileHome({ os }) {
  const ref = useRef(null);
  const now = useNow(15000);
  useGSAP(() => {
    if (motion) gsap.from('.m-app', { y: 30, autoAlpha: 0, stagger: 0.05, duration: 0.5, ease: 'back.out(1.6)', delay: 0.15 });
  }, { scope: ref });

  return (
    <div className="m-home" ref={ref}>
      <div className="m-clock">
        <b>{chennaiTime(now)}</b>
        <span>{chennaiDate(now)} · Chennai</span>
      </div>
      <div className="spot m-hello">
        <p className="eyebrow"><span className="pulse" />Open to work</p>
        <h1>Ramya <span className="grad">Rajendran</span></h1>
        <p className="muted">Senior Software Engineer · Frontend Developer</p>
      </div>
      <div className="m-grid">
        {APPS.map((a) => (
          <button key={a.id} className="m-app" onClick={() => os.open(a.id)}>
            {icons[a.id]}<span>{a.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
