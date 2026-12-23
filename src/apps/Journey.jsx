import { jobs, rungs } from '../data/content.js';

/* Career as a climbing timeline, newest at the top. */
export default function Journey() {
  const n = jobs.length;
  return (
    <div className="app journey-app">
      <header className="app-head">
        <h2>Four roles, <span className="grad">one climb</span></h2>
        <p className="muted">Every step at Vinsinfo Pvt Ltd, Chennai — from first commit to leading modules of an AI platform.</p>
      </header>
      <div className="climb" aria-hidden="true">
        {rungs.map(([label, h], i) => (
          <div className={`rung${i === n - 1 ? ' now' : ''}`} style={{ '--h': h + '%' }} key={label}><span>{label}</span></div>
        ))}
      </div>
      <ol className="tl">
        {jobs.map((j, i) => (
          <li className={`spot tl-item${i === 0 ? ' now' : ''}`} key={j.title}>
            <div className="tl-top">
              <span className="num">{String(n - i).padStart(2, '0')}</span>
              <span className="when">{j.when}</span>
            </div>
            <h3>{j.title}</h3>
            <ul>
              {j.points.map((p, k) => (
                <li key={k}>{Array.isArray(p) ? <>{p[0]}<b>{p[1]}</b>{p[2]}</> : p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
