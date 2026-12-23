import { useMemo, useState } from 'react';
import { useStore } from '../data/store.jsx';
import Thumb from '../components/Thumb.jsx';
import { AppIcon } from '../os/icons.jsx';

/*
 * Admin: edit projects, menu apps, colours and profile, then save to GitHub.
 * Saving commits src/data/content.json; GitHub Actions rebuilds the live site.
 * The GitHub key stays in this browser and is only sent to api.github.com.
 */
const REPO = 'Ramya-ui-code/portfolio';
const BRANCH = 'main';
const CONTENT_FILE = 'src/data/content.json';
const PDF_FILE = 'public/Ramya-Rajendran-Resume.pdf';
const TOKEN_KEY = 'ramya-gh-token';
const NEW_TOKEN_URL = 'https://github.com/settings/personal-access-tokens/new';

const PICTURES = [
  ['', 'Colour card with initials'], ['image', 'Image link'],
  ['otemis', 'Drawing: dashboard'], ['ice', 'Drawing: ice creams'], ['shinrai', 'Drawing: booking calendar'],
  ['ai', 'Drawing: light and dark'], ['poc', 'Drawing: mobile app'], ['revamp', 'Drawing: before and after'], ['care', 'Drawing: website care'],
];

const PALETTES = {
  Sunset: { coral: '#ff6a3d', pink: '#ff9ec7', sun: '#ffd166', lilac: '#b9a8ff', mint: '#5cf2a6' },
  Ocean: { coral: '#2f9bff', pink: '#6fe3ff', sun: '#9dffd0', lilac: '#a7b5ff', mint: '#5cf2a6' },
  Berry: { coral: '#ff3d7f', pink: '#c77dff', sun: '#ffb86b', lilac: '#d0b3ff', mint: '#6ff2c4' },
  Forest: { coral: '#2fd07a', pink: '#a6f0a0', sun: '#ffe36e', lilac: '#9ad0ff', mint: '#c3ff7a' },
};
const COLOUR_NAMES = { coral: 'Main accent', pink: 'Second accent', sun: 'Highlight', lilac: 'Soft accent', mint: 'Status green' };

/* ---------- GitHub ---------- */
async function gh(token, path, opts = {}) {
  const r = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...opts,
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', ...(opts.body ? { 'Content-Type': 'application/json' } : {}) },
  });
  if (!r.ok) {
    const e = new Error((await r.json().catch(() => ({}))).message || r.statusText);
    e.status = r.status;
    throw e;
  }
  return r.json();
}
const toB64 = (bytes) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
};
async function putFile(token, path, bytes, message) {
  let sha;
  try { sha = (await gh(token, `/contents/${path}?ref=${BRANCH}`)).sha; } catch (e) { if (e.status !== 404) throw e; }
  return gh(token, `/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message, content: toB64(bytes), sha, branch: BRANCH }) });
}
const explain = (e) => {
  if (e.status === 401) return 'GitHub did not accept this key. It may be mistyped or expired: make a new one.';
  if (e.status === 403 || e.status === 404) return 'This key cannot reach the portfolio repo. Check it has access to the portfolio repository with Contents: Read and write.';
  if (e.status === 409) return 'The file changed on GitHub meanwhile. Try saving again.';
  return `Something went wrong: ${e.message}`;
};
const readToken = () => {
  try { return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
};

/* ---------- small form parts ---------- */
function Field({ label, value, onChange, area, rows = 3, hint, ...rest }) {
  return (
    <label className="ad-field">
      <span>{label}</span>
      {area
        ? <textarea rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...rest} />
        : <input value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...rest} />}
      {hint && <small>{hint}</small>}
    </label>
  );
}
/* Comma-separated list: keeps what is typed, stores a clean array. */
function ListField({ label, value, onChange, hint, sep = ',' }) {
  const [txt, setTxt] = useState(value.join(sep === ',' ? ', ' : '\n'));
  const area = sep !== ',';
  const change = (v) => { setTxt(v); onChange(v.split(sep).map((s) => s.trim()).filter(Boolean)); };
  return <Field label={label} value={txt} onChange={change} area={area} rows={5} hint={hint} />;
}
function Colour({ label, value, onChange }) {
  return (
    <label className="ad-colour">
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
      <span>{label}<small>{value}</small></span>
    </label>
  );
}
function Row({ i, n, onMove, onDelete, children, active, onPick }) {
  return (
    <div className={`ad-row${active ? ' on' : ''}`}>
      <button className="ad-row-main" onClick={onPick}>{children}</button>
      <div className="ad-row-tools">
        <button onClick={() => onMove(i, -1)} disabled={i === 0} aria-label="Move up">↑</button>
        <button onClick={() => onMove(i, 1)} disabled={i === n - 1} aria-label="Move down">↓</button>
        {onDelete && <button className="danger" onClick={() => onDelete(i)} aria-label="Delete">✕</button>}
      </div>
    </div>
  );
}
const move = (arr, i, d) => { const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; };
const uid = (p) => `${p}-${Date.now().toString(36)}`;

/* ---------- lock screen ---------- */
function Lock({ onUnlock }) {
  const [key, setKey] = useState('');
  const [remember, setRemember] = useState(true);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const unlock = async (e) => {
    e.preventDefault();
    const token = key.trim();
    if (!token) return;
    setBusy(true); setMsg('');
    try {
      await gh(token, `/contents/${CONTENT_FILE}?ref=${BRANCH}`);
      try { (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token); } catch { /* still works this session */ }
      onUnlock(token);
    } catch (err) { setMsg(explain(err)); } finally { setBusy(false); }
  };
  return (
    <div className="app admin-app ad-lock">
      <header className="app-head">
        <h2>Admin <span className="grad">sign in</span></h2>
        <p className="muted">Only the owner of this site can make changes. Paste your GitHub key to unlock editing.</p>
      </header>
      <form className="spot ad-card" onSubmit={unlock}>
        <Field label="GitHub key (fine-grained personal access token)" type="password" value={key} onChange={setKey}
          autoComplete="off" spellCheck="false" placeholder="github_pat_…" />
        <label className="ad-check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember on this device</label>
        <button className="btn solid" disabled={busy}>{busy ? 'Checking…' : 'Unlock'}</button>
        {msg && <p className="ad-err" role="alert">{msg}</p>}
      </form>
      <details className="spot ad-card ad-how" open>
        <summary>First time? Make your key in 1 minute</summary>
        <ol>
          <li>Open <a href={NEW_TOKEN_URL} target="_blank" rel="noreferrer">GitHub → New fine-grained token</a>.</li>
          <li>Name: <b>Portfolio admin</b>. Expiration: up to 1 year.</li>
          <li>Repository access: <b>Only select repositories</b> → <b>portfolio</b>.</li>
          <li>Permissions → Repository permissions → <b>Contents: Read and write</b>.</li>
          <li>Click <b>Generate token</b>, copy it and paste it above.</li>
        </ol>
        <p className="muted small">The key is kept only in this browser and is sent only to GitHub. Never share it.</p>
      </details>
    </div>
  );
}

/* ---------- tabs ---------- */
function Projects({ c, edit }) {
  const [sel, setSel] = useState(0);
  const p = c.work[sel];
  const kind = p ? (p.image ? 'image' : p.thumb || '') : '';
  const add = () => {
    edit((d) => { d.work.push({ id: uid('p'), tag: 'Website', title: 'New project', text: '', stack: [], thumb: '', image: '', color: '#5b62ff', link: '' }); });
    setSel(c.work.length);
  };
  const del = (i) => {
    if (!confirm(`Delete “${c.work[i].title}”?`)) return;
    edit((d) => { d.work.splice(i, 1); });
    setSel(Math.max(0, Math.min(sel, c.work.length - 2)));
  };
  const up = (k, v) => edit((d) => { d.work[sel][k] = v; });
  return (
    <div className="ad-split">
      <div className="ad-list">
        <button className="btn solid ad-add" onClick={add}>+ Add project</button>
        {c.work.map((w, i) => (
          <Row key={w.id || i} i={i} n={c.work.length} active={i === sel} onPick={() => setSel(i)}
            onMove={(a, d) => { edit((x) => move(x.work, a, d)); if (a === sel) setSel(a + d); }} onDelete={del}>
            <Thumb p={w} className="ad-mini" /><span><b>{w.title}</b><small>{w.tag}</small></span>
          </Row>
        ))}
      </div>
      {p ? (
        <div className="ad-form" key={p.id || sel}>
          <Thumb p={p} className="ad-preview" />
          <Field label="Project name" value={p.title} onChange={(v) => up('title', v)} />
          <Field label="Label" value={p.tag} onChange={(v) => up('tag', v)} hint="A short type, like Brand website or AI platform." />
          <Field label="Description" area rows={4} value={p.text} onChange={(v) => up('text', v)} />
          <ListField label="Technologies" value={p.stack} onChange={(v) => up('stack', v)} hint="Separate with commas: React.js, Tailwind CSS" />
          <Field label="Live link (optional)" value={p.link} onChange={(v) => up('link', v)} placeholder="https://…" />
          <label className="ad-field"><span>Picture</span>
            <select value={kind} onChange={(e) => edit((d) => {
              const v = e.target.value, w = d.work[sel];
              if (v === 'image') { w.image = w.image || 'https://'; w.thumb = ''; } else { w.image = ''; w.thumb = v; }
            })}>
              {PICTURES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
            </select>
          </label>
          {kind === 'image' && <Field label="Image link" value={p.image} onChange={(v) => up('image', v)} hint="A link to a JPG, PNG or WebP image, starting with https://" />}
          {kind === '' && <Colour label="Card colour" value={p.color || '#5b62ff'} onChange={(v) => up('color', v)} />}
        </div>
      ) : <p className="muted">No projects yet. Add one.</p>}
    </div>
  );
}

function Menu({ c, edit, os }) {
  const [sel, setSel] = useState(null);
  const a = c.apps.find((x) => x.id === sel);
  const i = c.apps.findIndex((x) => x.id === sel);
  const up = (k, v) => edit((d) => { d.apps[i][k] = v; });
  const add = () => {
    const id = uid('c');
    edit((d) => { d.apps.push({ id, custom: true, title: 'New app', hint: 'A short line under the name', glyph: '★', from: '#ff6a3d', to: '#ff9ec7', hidden: false, sections: [{ h: 'Heading', p: 'Write anything here.', label: '', url: '' }] }); });
    setSel(id);
  };
  const del = (n) => {
    if (!confirm(`Delete the “${c.apps[n].title}” app?`)) return;
    edit((d) => { d.apps.splice(n, 1); });
    setSel(null);
  };
  return (
    <div className="ad-split">
      <div className="ad-list">
        <button className="btn solid ad-add" onClick={add}>+ Add menu app</button>
        {c.apps.map((x, n) => (
          <Row key={x.id} i={n} n={c.apps.length} active={x.id === sel} onPick={() => setSel(x.id)}
            onMove={(p, d) => edit((y) => move(y.apps, p, d))} onDelete={x.custom ? del : null}>
            <span className="ad-ic"><AppIcon app={x} /></span>
            <span><b>{x.title}</b><small>{x.hidden ? 'Hidden' : x.custom ? 'Your app' : 'Built in'}</small></span>
          </Row>
        ))}
      </div>
      {a ? (
        <div className="ad-form" key={a.id}>
          <div className="ad-inline">
            <label className="ad-check"><input type="checkbox" checked={!a.hidden} onChange={(e) => up('hidden', !e.target.checked)} /> Show in the menu</label>
            {!a.hidden && <button className="btn ghost" onClick={() => os.open(a.id)}>Open it</button>}
          </div>
          <Field label="Name" value={a.title} onChange={(v) => up('title', v)} />
          <Field label="Short line" value={a.hint} onChange={(v) => up('hint', v)} />
          {a.custom && (
            <>
              <div className="ad-inline">
                <span className="ad-ic big"><AppIcon app={a} /></span>
                <Field label="Icon (a letter or emoji)" value={a.glyph} onChange={(v) => up('glyph', v)} maxLength={4} />
                <Colour label="From" value={a.from} onChange={(v) => up('from', v)} />
                <Colour label="To" value={a.to} onChange={(v) => up('to', v)} />
              </div>
              <h4 className="ad-sub">Sections</h4>
              {(a.sections || []).map((s, k) => (
                <div className="spot ad-card" key={k}>
                  <div className="ad-inline"><b>Section {k + 1}</b>
                    <button className="ad-x" onClick={() => edit((d) => { d.apps[i].sections.splice(k, 1); })}>Remove</button></div>
                  <Field label="Heading" value={s.h} onChange={(v) => edit((d) => { d.apps[i].sections[k].h = v; })} />
                  <Field label="Text" area rows={4} value={s.p} onChange={(v) => edit((d) => { d.apps[i].sections[k].p = v; })} hint="New lines become new paragraphs. Wrap words in **double stars** to make them bold." />
                  <div className="ad-inline">
                    <Field label="Button text (optional)" value={s.label} onChange={(v) => edit((d) => { d.apps[i].sections[k].label = v; })} />
                    <Field label="Button link" value={s.url} onChange={(v) => edit((d) => { d.apps[i].sections[k].url = v; })} placeholder="https://…" />
                  </div>
                </div>
              ))}
              <button className="btn ghost" onClick={() => edit((d) => { (d.apps[i].sections ||= []).push({ h: '', p: '', label: '', url: '' }); })}>+ Add section</button>
            </>
          )}
          {!a.custom && <p className="muted small">Built-in apps keep their own layout; you can rename, reorder or hide them. Their content is edited under Profile and Projects.</p>}
        </div>
      ) : <p className="muted ad-empty">Pick an app to edit it, or add a new one. Use the arrows to change the menu order.</p>}
    </div>
  );
}

function Colours({ c, edit }) {
  const t = c.theme;
  return (
    <div className="ad-colours">
      <div className="ad-swatch" style={{ background: `linear-gradient(100deg,${t.coral},${t.pink} 55%,${t.sun})` }}>
        <b>Preview</b><span className="btn solid">Button</span>
      </div>
      <h4 className="ad-sub">Ready-made palettes</h4>
      <div className="ad-palettes">
        {Object.entries(PALETTES).map(([name, p]) => (
          <button key={name} className="ad-pal" onClick={() => edit((d) => { d.theme = { ...p }; })}>
            <i style={{ background: `linear-gradient(100deg,${p.coral},${p.pink},${p.sun})` }} />{name}
          </button>
        ))}
      </div>
      <h4 className="ad-sub">Your own colours</h4>
      <div className="ad-grid">
        {Object.keys(COLOUR_NAMES).map((k) => (
          <Colour key={k} label={COLOUR_NAMES[k]} value={t[k]} onChange={(v) => edit((d) => { d.theme[k] = v; })} />
        ))}
      </div>
      <p className="muted small">Changes show on the page straight away. Save to put them on the live site.</p>
    </div>
  );
}

function Profile({ c, edit, token }) {
  const set = (sec, k) => (v) => edit((d) => { d[sec][k] = v; });
  const [pdfMsg, setPdfMsg] = useState('');
  const uploadPdf = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (f.type !== 'application/pdf') { setPdfMsg('Please choose a PDF file.'); return; }
    if (!confirm(`Replace the resume PDF on the live site with “${f.name}”?`)) return;
    setPdfMsg('Uploading…');
    try {
      await putFile(token, PDF_FILE, new Uint8Array(await f.arrayBuffer()), 'Update resume PDF from Admin');
      setPdfMsg('Uploaded. The live site will have it in about a minute.');
    } catch (err) { setPdfMsg(explain(err)); }
  };
  return (
    <div className="ad-profile">
      <section className="spot ad-card">
        <h4 className="ad-sub">Name and intro</h4>
        <div className="ad-grid">
          <Field label="First name" value={c.profile.first} onChange={set('profile', 'first')} />
          <Field label="Last name" value={c.profile.last} onChange={set('profile', 'last')} />
          <Field label="Initials" value={c.profile.initials} onChange={set('profile', 'initials')} maxLength={3} />
          <Field label="Job title" value={c.profile.title} onChange={set('profile', 'title')} />
        </div>
        <Field label="Status line" value={c.profile.status} onChange={set('profile', 'status')} />
        <Field label="Summary" area rows={5} value={c.profile.summary} onChange={set('profile', 'summary')} />
        <div className="ad-grid">
          <Field label="Company" value={c.profile.company} onChange={set('profile', 'company')} />
          <Field label="Journey intro" value={c.profile.journeyIntro} onChange={set('profile', 'journeyIntro')} />
        </div>
      </section>

      <section className="spot ad-card">
        <h4 className="ad-sub">Contact</h4>
        <div className="ad-grid">
          <Field label="Email" type="email" value={c.contact.email} onChange={set('contact', 'email')} />
          <Field label="Phone" value={c.contact.phone} onChange={set('contact', 'phone')} />
          <Field label="City" value={c.contact.city} onChange={set('contact', 'city')} />
        </div>
      </section>

      <section className="spot ad-card">
        <h4 className="ad-sub">Numbers</h4>
        <p className="muted small">Shown in About. Numbers with a short label also appear in the widget (up to three).</p>
        {c.stats.map((s, i) => (
          <div className="ad-inline" key={i}>
            <Field label="Number" value={s.value} onChange={(v) => edit((d) => { d.stats[i].value = v; })} />
            <Field label="Label" value={s.label} onChange={(v) => edit((d) => { d.stats[i].label = v; })} />
            <Field label="Short label" value={s.short} onChange={(v) => edit((d) => { d.stats[i].short = v; })} />
            <button className="ad-x" onClick={() => edit((d) => { d.stats.splice(i, 1); })}>Remove</button>
          </div>
        ))}
        <button className="btn ghost" onClick={() => edit((d) => { d.stats.push({ value: '1', label: 'New number', short: '' }); })}>+ Add number</button>
      </section>

      <section className="spot ad-card">
        <h4 className="ad-sub">Skills</h4>
        {c.tools.map((g, i) => (
          <div className="ad-group" key={i}>
            <div className="ad-inline">
              <Colour label="" value={g.color} onChange={(v) => edit((d) => { d.tools[i].color = v; })} />
              <Field label="Group name" value={g.name} onChange={(v) => edit((d) => { d.tools[i].name = v; })} />
              <button className="ad-x" onClick={() => edit((d) => move(d.tools, i, -1))} disabled={!i}>↑</button>
              <button className="ad-x" onClick={() => confirm(`Delete the “${g.name}” group?`) && edit((d) => { d.tools.splice(i, 1); })}>Remove</button>
            </div>
            <ListField key={g.name + i} label="Skills" value={g.items} onChange={(v) => edit((d) => { d.tools[i].items = v; })} hint="Separate with commas." />
          </div>
        ))}
        <button className="btn ghost" onClick={() => edit((d) => { d.tools.push({ name: 'New group', color: '#b9a8ff', items: [] }); })}>+ Add skill group</button>
      </section>

      <section className="spot ad-card">
        <h4 className="ad-sub">Experience</h4>
        <p className="muted small">Newest first. One point per line; wrap words in **double stars** to make them bold.</p>
        {c.jobs.map((j, i) => (
          <div className="ad-group" key={i}>
            <div className="ad-inline">
              <Field label="Role" value={j.title} onChange={(v) => edit((d) => { d.jobs[i].title = v; })} />
              <Field label="Dates" value={j.when} onChange={(v) => edit((d) => { d.jobs[i].when = v; })} />
              <Field label="Short name" value={j.short} onChange={(v) => edit((d) => { d.jobs[i].short = v; })} />
            </div>
            <ListField key={`${i}-${c.jobs.length}`} label="Points" sep={'\n'} value={j.points} onChange={(v) => edit((d) => { d.jobs[i].points = v; })} />
            <div className="ad-inline">
              <button className="ad-x" onClick={() => edit((d) => move(d.jobs, i, -1))} disabled={!i}>Move up</button>
              <button className="ad-x" onClick={() => confirm(`Delete “${j.title}”?`) && edit((d) => { d.jobs.splice(i, 1); })}>Remove role</button>
            </div>
          </div>
        ))}
        <button className="btn ghost" onClick={() => edit((d) => { d.jobs.unshift({ when: 'Month Year – Present', title: 'New role', short: 'New role', points: [] }); })}>+ Add role at the top</button>
      </section>

      <section className="spot ad-card">
        <h4 className="ad-sub">Education</h4>
        <div className="ad-grid">
          <Field label="Degree" value={c.education.degree} onChange={set('education', 'degree')} />
          <Field label="College" value={c.education.school} onChange={set('education', 'school')} />
          <Field label="Dates" value={c.education.when} onChange={set('education', 'when')} />
          <Field label="CGPA" value={c.education.cgpa} onChange={set('education', 'cgpa')} />
          <Field label="Out of" value={c.education.scale} onChange={set('education', 'scale')} />
        </div>
      </section>

      <section className="spot ad-card">
        <h4 className="ad-sub">Resume PDF</h4>
        <p className="muted small">Uploads straight to the live site, separately from the Save button.</p>
        <label className="btn ghost ad-file">Choose a new PDF…<input type="file" accept="application/pdf" onChange={uploadPdf} /></label>
        {pdfMsg && <p className="small" role="status">{pdfMsg}</p>}
      </section>
    </div>
  );
}

/* ---------- main ---------- */
const TABS = [['projects', 'Projects'], ['menu', 'Menu apps'], ['colours', 'Colours'], ['profile', 'Profile']];
const same = (a, b) => JSON.stringify({ ...a, updated: 0 }) === JSON.stringify({ ...b, updated: 0 });

export default function Admin({ os }) {
  const { content: c, saved, setContent, markSaved, discard } = useStore();
  const [token, setToken] = useState(readToken);
  const [tab, setTab] = useState('projects');
  const [state, setState] = useState({ busy: false, msg: '', ok: false });
  const edit = (fn) => setContent((d) => { fn(d); return d; });
  const dirty = useMemo(() => !same(c, saved), [c, saved]);

  if (!token) return <Lock onUnlock={setToken} />;

  const save = async () => {
    setState({ busy: true, msg: 'Saving to GitHub…', ok: false });
    const next = { ...c, updated: new Date().toISOString() };
    try {
      await putFile(token, CONTENT_FILE, new TextEncoder().encode(JSON.stringify(next, null, 2) + '\n'), 'Update site content from Admin');
      markSaved(next);
      setState({ busy: false, ok: true, msg: 'Saved! The live site updates in about a minute.' });
    } catch (e) { setState({ busy: false, ok: false, msg: explain(e) }); }
  };
  const backup = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    a.download = 'portfolio-content.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const lock = () => {
    try { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
    setToken('');
  };

  return (
    <div className="app admin-app">
      <div className="ad-head">
        <div className="ad-tabs" role="tablist">
          {TABS.map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{t}</button>)}
        </div>
        <div className="ad-actions">
          <span className={`ad-state${dirty ? ' dirty' : ''}`}>{dirty ? 'Unsaved changes' : 'All saved'}</span>
          <button className="btn solid" onClick={save} disabled={state.busy || !dirty}>{state.busy ? 'Saving…' : 'Save to live site'}</button>
        </div>
      </div>
      {state.msg && (
        <p className={state.ok ? 'ad-ok' : state.busy ? 'ad-info' : 'ad-err'} role="status">
          {state.msg}{state.ok && <> <a href={`https://github.com/${REPO}/actions`} target="_blank" rel="noreferrer">Watch it build ↗</a></>}
        </p>
      )}

      {tab === 'projects' && <Projects c={c} edit={edit} />}
      {tab === 'menu' && <Menu c={c} edit={edit} os={os} />}
      {tab === 'colours' && <Colours c={c} edit={edit} />}
      {tab === 'profile' && <Profile c={c} edit={edit} token={token} />}

      <footer className="ad-foot">
        <button className="ad-x" onClick={backup}>Download a backup</button>
        <button className="ad-x" onClick={() => dirty && confirm('Throw away all changes that are not saved?') && discard()} disabled={!dirty}>Discard unsaved changes</button>
        <button className="ad-x" onClick={lock}>Lock admin</button>
      </footer>
    </div>
  );
}
