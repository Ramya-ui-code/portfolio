import { useEffect, useLayoutEffect, useState } from 'react';
import { gsap, motion } from '../motion.js';

const STEPS = [
  { t: 'Welcome to RamyaOS', d: "This is my portfolio, built as a little operating system. Here's a 20-second tour." },
  { t: 'Apps live here', d: 'Every part of my portfolio is an app on this rail — About, Journey, Work, Skills, Resume, Terminal and Contact.', at: '.rail' },
  { t: 'Windows move', d: 'Drag a window by its title bar. Double-click the bar to maximise; the coloured dots close, minimise or maximise.', at: '.win.focused .bar' },
  { t: 'Search anything', d: 'Press Ctrl K (or ⌘ K) to jump to any app, copy my email, or tidy the desktop. You can replay this tour any time from the Take a tour button.', at: '.tb-search' },
  { t: 'Say hello', d: 'When you are ready, the Contact app has everything you need. Or type "sudo hire-ramya" in the Terminal.', at: '.widgets' },
];
const MOBILE_STEPS = [STEPS[0], { t: 'Tap an app', d: 'Each icon opens part of my portfolio. Tap Done to come back here.', at: '.m-grid' }, STEPS[4]];

/* Short guided tour; highlights the element each step talks about. */
export default function Tour({ onClose, mobile }) {
  const steps = mobile ? MOBILE_STEPS : STEPS;
  const [n, setN] = useState(0);
  const s = steps[n];

  useLayoutEffect(() => {
    const el = s.at && document.querySelector(s.at);
    el?.classList.add('tour-hl');
    const tw = motion && gsap.fromTo('.tour', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power3.out' });
    return () => { el?.classList.remove('tour-hl'); if (tw) { tw.kill(); gsap.set('.tour', { y: 0, autoAlpha: 1 }); } };
  }, [s]);

  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [onClose]);

  const last = n === steps.length - 1;
  return (
    <div className="tour" role="dialog" aria-label="Quick tour">
      <p className="tour-step">Step {n + 1} of {steps.length}</p>
      <h3>{s.t}</h3>
      <p>{s.d}</p>
      <div className="tour-dots" aria-hidden="true">{steps.map((_, i) => <i key={i} className={i === n ? 'on' : ''} />)}</div>
      <div className="tour-row">
        <button className="tour-skip" onClick={onClose}>Skip tour</button>
        <button className="btn solid" onClick={() => (last ? onClose() : setN(n + 1))} autoFocus>{last ? "Let's go" : 'Next'}</button>
      </div>
    </div>
  );
}
