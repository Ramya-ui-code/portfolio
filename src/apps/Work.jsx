import { useState } from 'react';
import { work, thumbs } from '../data/content.js';

/* Project grid; picking one opens its detail view inside the same window. */
export default function Work() {
  const [sel, setSel] = useState(null);
  const p = sel !== null ? work[sel] : null;

  if (p) {
    return (
      <div className="app work-app">
        <div className="detail">
          <button className="back" onClick={() => setSel(null)}>← All projects</button>
          {/* illustrations are static SVG strings authored in content.js */}
          <div className="d-thumb" dangerouslySetInnerHTML={{ __html: thumbs[p.t] }} />
          <span className="tag">{p.tag}</span>
          <h2>{p.h}</h2>
          <p className="d-text">{p.p}</p>
          <ul className="stack-l">{p.s.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="d-nav">
            <button className="btn ghost" onClick={() => setSel((sel - 1 + work.length) % work.length)}>Previous</button>
            <button className="btn ghost" onClick={() => setSel((sel + 1) % work.length)}>Next project</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app work-app">
      <header className="app-head">
        <h2>Things I've <span className="grad">built</span></h2>
        <p className="muted">Products and websites I've built or looked after. Open one for details.</p>
      </header>
      <div className="w-grid">
        {work.map((w, i) => (
          <button className="spot w-card" key={w.h} onClick={() => setSel(i)} data-cursor="Open">
            <div className="thumb" dangerouslySetInnerHTML={{ __html: thumbs[w.t] }} />
            <span className="tag">{w.tag}</span>
            <h3>{w.h}</h3>
          </button>
        ))}
      </div>
    </div>
  );
}
