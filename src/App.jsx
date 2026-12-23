import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Cursor from './components/Cursor.jsx';
import KolamField from './components/KolamField.jsx';
import Boot from './os/Boot.jsx';
import TopBar from './os/TopBar.jsx';
import Rail from './os/Rail.jsx';
import Widgets from './os/Widgets.jsx';
import Window from './os/Window.jsx';
import Palette from './os/Palette.jsx';
import Tour from './os/Tour.jsx';
import MobileHome from './os/MobileHome.jsx';
import Glow from './os/Glow.jsx';
import { byId } from './os/registry.js';
import { gsap, motion } from './motion.js';

const KOLAM_AT = [0.5, 0.52, 0.32];
const KOLAM_PHONE = [0.5, 0.86, 0.26];
const TOUR_KEY = 'ramyaos-tour-seen';

const useMobile = () => {
  const q = '(max-width: 820px)';
  const [m, setM] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const mq = matchMedia(q), f = () => setM(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  return m;
};

/* Where a new window goes: cascaded, sized to fit between the rail and the widgets. */
const place = (app, count) => {
  const W = innerWidth, H = innerHeight - 44;
  const left = 104, right = W > 1180 ? 316 : 24;
  const w = Math.min(app.w, W - left - right);
  const h = Math.min(app.h, H - 40);
  const x = left + Math.max(0, (W - left - right - w) / 2) + (count % 5) * 28 - 56;
  const y = Math.max(12, (H - h) / 2 - 20) + (count % 5) * 26;
  return { x: Math.max(left, x), y, w, h };
};

export default function App() {
  const [booted, setBooted] = useState(false);
  const [wins, setWins] = useState([]);
  const [palette, setPalette] = useState(false);
  const [tour, setTour] = useState(false);
  const mobile = useMobile();
  const z = useRef(10);
  const opened = useRef(0);
  const progress = useRef({ v: motion ? 0 : 1 });

  const os = useMemo(() => ({
    open(id) {
      setPalette(false);
      setWins((ws) => {
        const found = ws.find((w) => w.id === id);
        if (found) return ws.map((w) => (w.id === id ? { ...w, min: false, closing: false, z: ++z.current } : w));
        return [...ws, { id, z: ++z.current, min: false, max: false, closing: false, ...place(byId[id], opened.current++) }];
      });
    },
    focus(id) { setWins((ws) => (ws.find((w) => w.id === id)?.z === z.current ? ws : ws.map((w) => (w.id === id ? { ...w, z: ++z.current } : w)))); },
    close(id) { setWins((ws) => ws.map((w) => (w.id === id ? { ...w, closing: true } : w))); },
    remove(id) { setWins((ws) => ws.filter((w) => w.id !== id)); },
    minimize(id) { setWins((ws) => ws.map((w) => (w.id === id ? { ...w, min: true } : w))); },
    toggleMax(id) { setWins((ws) => ws.map((w) => (w.id === id ? { ...w, max: !w.max, z: ++z.current } : w))); },
    closeAll() { setWins((ws) => ws.map((w) => ({ ...w, closing: true }))); },
    togglePalette() { setPalette((p) => !p); },
    startTour() { setPalette(false); setTour(true); },
  }), []);

  const endTour = useCallback(() => {
    setTour(false);
    try { localStorage.setItem(TOUR_KEY, '1'); } catch { /* storage may be unavailable */ }
  }, []);

  const onBooted = () => {
    setBooted(true);
    if (motion) gsap.to(progress.current, { v: 1, duration: 3, ease: 'power2.inOut' });
    if (!matchMedia('(max-width: 820px)').matches) os.open('about');
    let seen = false;
    try { seen = localStorage.getItem(TOUR_KEY) === '1'; } catch { /* ignore */ }
    if (!seen) setTimeout(() => setTour(true), 900);
  };

  // keyboard: Ctrl/Cmd+K palette, Esc closes palette or the front window
  useEffect(() => {
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (booted) setPalette((p) => !p); }
      // Esc closes the front window, but never while someone is typing in a field
      else if (e.key === 'Escape' && !palette && !tour && !e.target.closest?.('input, textarea')) {
        setWins((ws) => {
          const top = ws.filter((w) => !w.min && !w.closing).sort((a, b) => b.z - a.z)[0];
          return top ? ws.map((w) => (w.id === top.id ? { ...w, closing: true } : w)) : ws;
        });
      }
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [booted, palette, tour]);

  // keep windows on screen when the browser is resized or a tablet rotates
  useEffect(() => {
    let id;
    const fit = () => {
      clearTimeout(id);
      id = setTimeout(() => setWins((ws) => ws.map((w) => {
        const W = innerWidth, H = innerHeight - 44;
        const nw = Math.min(byId[w.id].w, W - 120);
        const nh = Math.min(byId[w.id].h, H - 24);
        return { ...w, w: nw, h: nh, x: Math.min(Math.max(96, w.x), Math.max(96, W - nw - 16)), y: Math.min(Math.max(8, w.y), Math.max(8, H - nh - 8)) };
      })), 150);
    };
    addEventListener('resize', fit);
    return () => { clearTimeout(id); removeEventListener('resize', fit); };
  }, []);

  // glass cards get a light that follows the pointer
  useEffect(() => {
    const move = (e) => {
      const card = e.target instanceof Element && e.target.closest('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', e.clientX - r.left + 'px');
      card.style.setProperty('--y', e.clientY - r.top + 'px');
    };
    document.addEventListener('pointermove', move);
    return () => document.removeEventListener('pointermove', move);
  }, []);

  const topZ = Math.max(0, ...wins.filter((w) => !w.min).map((w) => w.z));

  return (
    <>
      <Cursor />
      <div className={`os${booted ? ' on' : ''}`}>
        <KolamField progress={progress} at={KOLAM_AT} atSmall={KOLAM_PHONE} />
        <Glow />
        {booted && (
          <>
            <TopBar os={os} />
            <main className="desk">
              {mobile ? <MobileHome os={os} /> : <><Rail os={os} wins={wins} /><Widgets os={os} /></>}
              {wins.map((w) => (
                <Window key={w.id} app={byId[w.id]} win={w} os={os} mobile={mobile} focused={w.z === topZ && !w.min} />
              ))}
            </main>
            {palette && <Palette os={os} onClose={() => setPalette(false)} />}
            {tour && <Tour onClose={endTour} mobile={mobile} />}
          </>
        )}
      </div>
      {!booted && <Boot onDone={onBooted} />}
    </>
  );
}
