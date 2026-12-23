import { useRef } from 'react';
import { tools } from '../data/content.js';
import { gsap, useGSAP, magnetize } from '../motion.js';

export default function Skills() {
  const ref = useRef(null);
  useGSAP(() => magnetize(gsap.utils.toArray('.chip', ref.current), 0.25), { scope: ref });

  return (
    <div className="app skills-app" ref={ref}>
      <header className="app-head">
        <h2>My <span className="grad">toolbox</span></h2>
        <p className="muted">Move your cursor over the chips — they're magnetic.</p>
      </header>
      <div className="toolbox">
        {tools.map((g) => (
          <div className="spot grp" key={g.h}>
            <h3><i style={{ background: g.c === '#ffffff' ? 'var(--lilac)' : g.c }} />{g.h}<small>{g.i.length}</small></h3>
            <div className="chips">{g.i.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
