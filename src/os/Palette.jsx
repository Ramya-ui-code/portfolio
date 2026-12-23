import { useEffect, useMemo, useRef, useState } from 'react';
import { useApps } from './registry.js';
import { AppIcon } from './icons.jsx';
import { useContent } from '../data/store.jsx';

/* Ctrl/Cmd + K launcher: type to filter apps and actions. */
export default function Palette({ os, onClose }) {
  const { apps } = useApps();
  const { contact } = useContent();
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const inRef = useRef(null);
  const [note, setNote] = useState('');

  const items = useMemo(() => [
    ...apps.map((a) => ({ k: a.id, label: `Open ${a.title}`, sub: a.hint, icon: <AppIcon app={a} />, run: () => os.open(a.id) })),
    { k: 'copy', label: 'Copy email address', sub: contact.email, run: async () => {
      try { await navigator.clipboard.writeText(contact.email); setNote('Email copied'); } catch { setNote(contact.email); }
      return true;
    } },
    { k: 'tour', label: 'Show the quick tour', sub: 'Four short tips', run: () => os.startTour() },
    { k: 'tidy', label: 'Close all windows', sub: 'Clear the desktop', run: () => os.closeAll() },
    { k: 'admin', label: 'Open Admin', sub: 'Edit projects, menu, colours and profile', icon: <AppIcon app={{ id: 'admin' }} />, run: () => os.open('admin') },
  ], [os, apps, contact]);

  const list = items.filter((x) => (x.label + ' ' + x.sub).toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { inRef.current?.focus(); }, []);
  useEffect(() => { setI(0); }, [q]);

  const pick = async (x) => { if (!x) return; const keep = await x.run(); if (!keep) onClose(); };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((n) => Math.min(n + 1, list.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
    if (e.key === 'Enter') pick(list[i]);
    if (e.key === 'Escape') onClose();
  };

  return (
    <div className="pal-back" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-label="Search">
        <input id="pal-q" ref={inRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
          placeholder="Search apps and actions…" autoComplete="off" aria-label="Search apps and actions" />
        <ul>
          {list.map((x, n) => (
            <li key={x.k}>
              <button className={n === i ? 'on' : ''} onMouseEnter={() => setI(n)} onClick={() => pick(x)}>
                <span className="pal-ic">{x.icon || <span className="pal-dot" />}</span>
                <span><b>{x.label}</b><small>{x.sub}</small></span>
              </button>
            </li>
          ))}
          {!list.length && <li className="pal-empty">Nothing matches “{q}”.</li>}
        </ul>
        <p className="pal-foot"><span>↑ ↓ to move · Enter to open · Esc to close</span><span className="pal-note">{note}</span></p>
      </div>
    </div>
  );
}
