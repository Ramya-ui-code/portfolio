import { useEffect, useRef, useState } from 'react';
import { jobs, tools, work, contact } from '../data/content.js';
const IDS = ['about', 'journey', 'work', 'skills', 'resume', 'terminal', 'contact']; // keep in sync with os/registry.js

const HELP = [
  ['help', 'list commands'],
  ['whoami', 'who is Ramya'],
  ['experience', 'roles and dates'],
  ['skills', 'my toolbox'],
  ['projects', 'things I have built'],
  ['contact', 'how to reach me'],
  ['open <app>', 'open a window: ' + IDS.join(', ')],
  ['date', 'local date and time'],
  ['clear', 'clear the screen'],
];

/* A small working shell: commands print facts from the same data the other apps use. */
export default function Terminal({ os }) {
  const [lines, setLines] = useState([
    ['sys', 'RamyaOS terminal — type "help" and press Enter.'],
  ]);
  const [val, setVal] = useState('');
  const [hist, setHist] = useState([]);
  const [hi, setHi] = useState(-1);
  const inRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [lines]);
  // the window fades in first; a hidden input can't take focus
  useEffect(() => { const id = setTimeout(() => inRef.current?.focus({ preventScroll: true }), 480); return () => clearTimeout(id); }, []);

  const run = (raw) => {
    const cmd = raw.trim();
    const [c, ...rest] = cmd.split(/\s+/);
    const out = [];
    const say = (t, k = 'out') => out.push([k, t]);
    switch ((c || '').toLowerCase()) {
      case '': break;
      case 'help': HELP.forEach(([a, b]) => say(`${a.padEnd(12)} ${b}`)); break;
      case 'whoami':
        say('Ramya Rajendran — Senior Software Engineer, Frontend Developer, Chennai.');
        say('4 years building responsive web apps, business websites and e-commerce stores.');
        break;
      case 'experience': jobs.forEach((j) => say(`${j.when.padEnd(30)} ${j.title}`)); break;
      case 'skills': tools.forEach((g) => say(`${(g.h + ':').padEnd(18)} ${g.i.join(', ')}`)); break;
      case 'projects': work.forEach((w) => say(`• ${w.h} — ${w.tag}`)); say('Tip: open work', 'dim'); break;
      case 'contact': say(`email  ${contact.email}`); say(`phone  ${contact.phone}`); say(`city   ${contact.city}`); break;
      case 'date': say(new Date().toString()); break;
      case 'open': {
        const id = (rest[0] || '').toLowerCase();
        if (IDS.includes(id)) { os.open(id); say(`opening ${id}…`, 'ok'); }
        else say(`usage: open <${IDS.join('|')}>`, 'err');
        break;
      }
      case 'sudo':
        if (rest.join(' ') === 'hire-ramya') { say('Permission granted. Opening contact…', 'ok'); os.open('contact'); }
        else say('sudo: try "sudo hire-ramya"', 'dim');
        break;
      case 'clear': setLines([]); return;
      default: say(`command not found: ${c}. Type "help".`, 'err');
    }
    setLines((l) => [...l, ['cmd', cmd], ...out]);
  };

  const onKey = (e) => {
    if (e.key === 'Enter') {
      run(val);
      if (val.trim()) setHist((h) => [val, ...h]);
      setVal(''); setHi(-1);
    } else if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault();
      const n = Math.min(hi + 1, hist.length - 1); setHi(n); setVal(hist[n]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const n = hi - 1; setHi(n); setVal(n < 0 ? '' : hist[n]);
    }
  };

  return (
    <div className="app term-app" onClick={() => inRef.current?.focus({ preventScroll: true })}>
      <div className="term">
        {lines.map(([k, t], i) => (
          <div key={i} className={`t-${k}`}>{k === 'cmd' ? <><span className="t-prompt">ramya@os ~ %</span> {t}</> : t}</div>
        ))}
        <div className="t-line">
          <label htmlFor="t-in" className="t-prompt">ramya@os ~ %</label>
          <input id="t-in" ref={inRef} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={onKey}
            autoComplete="off" spellCheck="false" aria-label="Terminal command" />
        </div>
        <div ref={endRef} />
      </div>
      <div className="t-chips">
        {['help', 'whoami', 'skills', 'projects', 'sudo hire-ramya'].map((c) => (
          <button key={c} onClick={(e) => { e.stopPropagation(); run(c); }}>{c}</button>
        ))}
      </div>
    </div>
  );
}
