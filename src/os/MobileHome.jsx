import { useRef } from 'react';
import { gsap, useGSAP, motion } from '../motion.js';
import { useApps } from './registry.js';
import { AppIcon } from './icons.jsx';
import { useContent } from '../data/store.jsx';
import { useNow, chennaiTime, chennaiDate } from './TopBar.jsx';

/* Phone home screen: clock, intro and a grid of app icons. */
export default function MobileHome({ os }) {
  const ref = useRef(null);
  const now = useNow(15000);
  const { apps } = useApps();
  const { profile } = useContent();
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
        <h1>{profile.first} <span className="grad">{profile.last}</span></h1>
        <p className="muted">{profile.title}</p>
      </div>
      <div className="m-grid">
        {apps.map((a) => (
          <button key={a.id} className="m-app" onClick={() => os.open(a.id)}>
            <AppIcon app={a} /><span>{a.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
