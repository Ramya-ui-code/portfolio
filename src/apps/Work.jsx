import { useState } from 'react';
import { useContent, safeUrl } from '../data/store.jsx';
import Thumb from '../components/Thumb.jsx';

/* Project grid; picking one opens its detail view inside the same window. */
export default function Work() {
  const { work } = useContent();
  const [sel, setSel] = useState(null);
  const p = sel !== null ? work[sel] : null;

  if (p) {
    const link = safeUrl(p.link);
    return (
      <div className="app work-app">
        <div className="detail">
          <button className="back" onClick={() => setSel(null)}>← All projects</button>
          <Thumb p={p} className="d-thumb" />
          <span className="tag">{p.tag}</span>
          <h2>{p.title}</h2>
          <p className="d-text">{p.text}</p>
          <ul className="stack-l">{p.stack.map((s, i) => <li key={i}>{s}</li>)}</ul>
          {link && <a className="btn solid d-link" href={link} target="_blank" rel="noreferrer">Visit the site ↗</a>}
          {work.length > 1 && (
            <div className="d-nav">
              <button className="btn ghost" onClick={() => setSel((sel - 1 + work.length) % work.length)}>Previous</button>
              <button className="btn ghost" onClick={() => setSel((sel + 1) % work.length)}>Next project</button>
            </div>
          )}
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
          <button className="spot w-card" key={w.id || i} onClick={() => setSel(i)}>
            <Thumb p={w} />
            <span className="tag">{w.tag}</span>
            <h3>{w.title}</h3>
          </button>
        ))}
      </div>
    </div>
  );
}
