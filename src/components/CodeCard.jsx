import { useEffect, useState } from 'react';
import { code } from '../data/content.js';

const FULL = code.reduce((n, [, t]) => n + t.length, 0);

/* Glass editor window that types out a small profile object. */
export default function CodeCard({ start, instant }) {
  const [k, setK] = useState(instant ? FULL : 0);

  useEffect(() => {
    if (!start || instant) return;
    let n = 0, id;
    const tick = () => { setK(++n); if (n < FULL) id = setTimeout(tick, 16 + Math.random() * 28); };
    tick();
    return () => clearTimeout(id);
  }, [start, instant]);

  let left = k;
  const parts = [];
  for (const [cls, txt] of code) {
    if (left <= 0) break;
    const part = txt.slice(0, left);
    left -= txt.length;
    parts.push(cls ? <span key={parts.length} className={cls}>{part}</span> : part);
  }

  return (
    <div className="code-card">
      <div className="cc-bar"><i /><i /><i /><span>ramya.js</span></div>
      <pre><code>{parts}</code><span className="caret" /></pre>
    </div>
  );
}
