import { useMemo } from 'react';
import About from '../apps/About.jsx';
import Journey from '../apps/Journey.jsx';
import Work from '../apps/Work.jsx';
import Skills from '../apps/Skills.jsx';
import Terminal from '../apps/Terminal.jsx';
import Contact from '../apps/Contact.jsx';
import Resume from '../apps/Resume.jsx';
import CustomApp from '../apps/CustomApp.jsx';
import Admin from '../apps/Admin.jsx';
import { useContent } from '../data/store.jsx';

/* Built-in apps: their component and preferred window size in px. */
export const BUILTIN = {
  about: { C: About, w: 860, h: 640 },
  journey: { C: Journey, w: 760, h: 660 },
  work: { C: Work, w: 940, h: 680 },
  skills: { C: Skills, w: 780, h: 600 },
  resume: { C: Resume, w: 820, h: 700 },
  terminal: { C: Terminal, w: 720, h: 460 },
  contact: { C: Contact, w: 640, h: 600 },
};

export const ADMIN = { id: 'admin', title: 'Admin', hint: 'Edit your site', C: Admin, w: 960, h: 720 };

/*
 * The apps as content.json lists them (order, names, hidden), joined with their code.
 * `apps` is what the menus show; `byId` can open any of them, plus Admin.
 */
export function useApps() {
  const { apps } = useContent();
  return useMemo(() => {
    const all = apps
      .map((a) => (a.custom ? { ...a, C: CustomApp, w: 760, h: 620 } : BUILTIN[a.id] && { ...BUILTIN[a.id], ...a }))
      .filter(Boolean);
    const shown = all.filter((a) => !a.hidden);
    const byId = Object.fromEntries([...all, ADMIN].map((a) => [a.id, a]));
    return { apps: shown, byId };
  }, [apps]);
}
