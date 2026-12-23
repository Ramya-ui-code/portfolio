import { useContent, Rich } from '../data/store.jsx';

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/* Career as a climbing timeline, newest at the top. */
export default function Journey() {
  const { jobs, profile } = useContent();
  const n = jobs.length;
  // bars grow from the first role (left) to the latest (right)
  const rungs = [...jobs].reverse().map((j, i) => [j.short || j.title, Math.round(28 + (72 * i) / Math.max(1, n - 1))]);
  const count = WORDS[n] || n;
  return (
    <div className="app journey-app">
      <header className="app-head">
        <h2>{count} {n === 1 ? 'role' : 'roles'}, <span className="grad">one climb</span></h2>
        <p className="muted">{profile.journeyIntro}</p>
      </header>
      <div className="climb" aria-hidden="true">
        {rungs.map(([label, h], i) => (
          <div className={`rung${i === n - 1 ? ' now' : ''}`} style={{ '--h': (n === 1 ? 100 : h) + '%' }} key={i}><span>{label}</span></div>
        ))}
      </div>
      <ol className="tl">
        {jobs.map((j, i) => (
          <li className={`spot tl-item${i === 0 ? ' now' : ''}`} key={i}>
            <div className="tl-top">
              <span className="num">{String(n - i).padStart(2, '0')}</span>
              <span className="when">{j.when}</span>
            </div>
            <h3>{j.title}</h3>
            <ul>{j.points.map((p, k) => <li key={k}><Rich text={p} /></li>)}</ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
