import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import published from './content.json';

/*
 * Site content lives in content.json. Admin edits a draft copy kept in this browser
 * until it is saved to GitHub, which commits content.json and rebuilds the live site.
 * Draft = { content, saved }: `saved` is the last version known to be on GitHub.
 */
const DRAFT_KEY = 'ramya-admin-draft';
const Ctx = createContext(null);
const clone = (o) => JSON.parse(JSON.stringify(o));

/* A draft is kept unless the live build is newer than its last save (then the build wins). */
function loadDraft() {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT_KEY));
    if (d?.content && d?.saved && d.saved.updated >= published.updated) return d;
  } catch { /* no draft */ }
  return { content: clone(published), saved: published };
}
const persist = (d) => { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch { /* storage blocked */ } };

const hexToRgb = (h) => {
  const n = parseInt(String(h).slice(1), 16) || 0;
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
};

/* Theme colours become CSS variables, so every part of the site follows them. */
function applyTheme(t) {
  const s = document.documentElement.style;
  for (const k of ['coral', 'pink', 'sun', 'lilac', 'mint']) {
    s.setProperty(`--${k}`, t[k]);
    s.setProperty(`--${k}-rgb`, hexToRgb(t[k]));
  }
  s.setProperty('--grad', `linear-gradient(100deg,${t.coral} 0%,${t.pink} 55%,${t.sun} 100%)`);
}

export function ContentProvider({ children }) {
  const [state, setState] = useState(loadDraft);

  useEffect(() => { applyTheme(state.content.theme); }, [state.content.theme]);

  const setContent = useCallback((fn) => {
    setState((s) => {
      const next = { ...s, content: fn(clone(s.content)) };
      persist(next);
      return next;
    });
  }, []);

  /* After a save to GitHub: that copy is the new saved version. */
  const markSaved = useCallback((saved) => {
    const next = { content: saved, saved };
    persist(next);
    setState(next);
  }, []);

  /* Back to the last saved version. */
  const discard = useCallback(() => {
    setState((s) => {
      const next = { content: clone(s.saved), saved: s.saved };
      persist(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ content: state.content, saved: state.saved, setContent, markSaved, discard }), [state, setContent, markSaved, discard]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
export const useContent = () => useContext(Ctx).content;

/* Text with **bold** parts, rendered safely as React nodes. */
export function Rich({ text }) {
  return String(text).split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}
export const plain = (text) => String(text).replace(/\*\*(.+?)\*\*/g, '$1');

/* Only plain web and mail links are allowed in edited content. */
export const safeUrl = (u) => (/^(https?:\/\/|mailto:)/i.test(String(u || '').trim()) ? String(u).trim() : '');
