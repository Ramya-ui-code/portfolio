import { useRef } from 'react';
import { useContent } from '../data/store.jsx';
import { gsap, useGSAP, magnetize } from '../motion.js';

export default function Skills() {
  const ref = useRef(null);
  const { tools } = useContent();
  useGSAP(() => magnetize(gsap.utils.toArray('.chip', ref.current), 0.25), { scope: ref, dependencies: [tools], revertOnUpdate: true });

  return (
    <div className="app skills-app" ref={ref}>
      <header className="app-head">
        <h2>My <span className="grad">toolbox</span></h2>
        <p className="muted">Move your cursor over the chips — they're magnetic.</p>
      </header>
      <div className="toolbox">
        {tools.map((g, n) => (
          <div className="spot grp" key={n}>
            <h3><i style={{ background: g.color }} />{g.name}<small>{g.items.length}</small></h3>
            <div className="chips">{g.items.map((x, k) => <span className="chip" key={k}>{x}</span>)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
