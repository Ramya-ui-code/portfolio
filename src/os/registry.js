import About from '../apps/About.jsx';
import Journey from '../apps/Journey.jsx';
import Work from '../apps/Work.jsx';
import Skills from '../apps/Skills.jsx';
import Terminal from '../apps/Terminal.jsx';
import Contact from '../apps/Contact.jsx';
import Resume from '../apps/Resume.jsx';

/* Every app the OS can open. `w`/`h` are the preferred window size in px. */
export const APPS = [
  { id: 'about', title: 'About me', hint: 'Who I am', C: About, w: 860, h: 640 },
  { id: 'journey', title: 'Journey', hint: 'Four roles, one climb', C: Journey, w: 760, h: 660 },
  { id: 'work', title: 'Work', hint: 'Things I have built', C: Work, w: 940, h: 680 },
  { id: 'skills', title: 'Skills', hint: 'My toolbox', C: Skills, w: 780, h: 600 },
  { id: 'resume', title: 'Resume', hint: 'Read or download', C: Resume, w: 820, h: 700 },
  { id: 'terminal', title: 'Terminal', hint: 'Type help', C: Terminal, w: 720, h: 460 },
  { id: 'contact', title: 'Contact', hint: "Let's talk", C: Contact, w: 640, h: 600 },
];

export const byId = Object.fromEntries(APPS.map((a) => [a.id, a]));
