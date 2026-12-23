import { useContent, Rich, safeUrl } from '../data/store.jsx';

/* A menu app added from Admin: a heading, then sections of text with an optional link. */
export default function CustomApp({ appId }) {
  const app = useContent().apps.find((a) => a.id === appId);
  if (!app) return null;
  return (
    <div className="app custom-app">
      <header className="app-head">
        <h2>{app.title}</h2>
        {app.hint && <p className="muted">{app.hint}</p>}
      </header>
      {(app.sections || []).map((s, i) => {
        const url = safeUrl(s.url);
        return (
          <section className="spot cu-sec" key={i}>
            {s.h && <h3>{s.h}</h3>}
            {s.p && String(s.p).split(/\n+/).map((line, k) => <p key={k}><Rich text={line} /></p>)}
            {url && <a className="btn ghost cu-link" href={url} target="_blank" rel="noreferrer">{s.label || 'Open link'} ↗</a>}
          </section>
        );
      })}
      {!(app.sections || []).length && <p className="muted">Nothing here yet. Add sections to this app in Admin.</p>}
    </div>
  );
}
