import { useEffect, useState } from 'react';
import { useContent } from '../data/store.jsx';
import { icons } from './icons.jsx';

const fmt = (d, o) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...o }).format(d);

export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), ms); return () => clearInterval(id); }, [ms]);
  return now;
}

export const chennaiTime = (d) => fmt(d, { hour: 'numeric', minute: '2-digit', hour12: true });
export const chennaiDate = (d) => fmt(d, { weekday: 'long', day: 'numeric', month: 'long' });

export default function TopBar({ os }) {
  const now = useNow(15000);
  const { profile } = useContent();
  return (
    <header className="topbar">
      <div className="tb-left">
        <span className="tb-logo" aria-hidden="true"><i /><i /><i /><i /></span>
        <b>{profile.first} <span className="grad">{profile.last}</span></b>
      </div>
      <div className="tb-right">
        <span className="tb-status"><span className="pulse" />Open to work</span>
        <button className="tb-search" onClick={os.togglePalette} aria-label="Search apps and actions">
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5 14 14" /></svg>
          <span>Search</span><kbd>Ctrl K</kbd>
        </button>
        <button className="tb-admin" onClick={() => os.open('admin')} aria-label="Admin: edit the site" title="Admin">{icons.admin}</button>
        <span className="tb-clock" title="Chennai time">{chennaiTime(now)}</span>
      </div>
    </header>
  );
}
