import CodeCard from '../components/CodeCard.jsx';
import { stats } from '../data/content.js';
import { motion } from '../motion.js';

const COLORS = ['var(--coral)', 'var(--pink)', 'var(--sun)', 'var(--lilac)'];

export default function About({ os }) {
  return (
    <div className="app about-app">
      <div className="ab-top">
        <div className="ab-id">
          <div className="mono" aria-hidden="true">RR</div>
          <div>
            <p className="eyebrow"><span className="pulse" />Open to frontend roles and freelance work</p>
            <h2>Ramya <span className="grad">Rajendran</span></h2>
            <p className="ab-role">Senior Software Engineer · Frontend Developer · Chennai</p>
          </div>
        </div>
        <p className="ab-lede">
          I'm a frontend developer who turns designs into interfaces people enjoy using. Over four years at one company
          I grew from Associate Developer to Senior Software Engineer, shipping web apps, brand websites and online
          stores — and today I build with AI as a daily teammate.
        </p>
        <div className="ab-cta">
          <button className="btn solid" onClick={() => os.open('work')} data-cursor="Look">See my work</button>
          <button className="btn ghost" onClick={() => os.open('contact')} data-cursor="Write">Get in touch</button>
        </div>
      </div>

      <div className="ab-grid">
        <CodeCard start instant={!motion} />
        <div className="ab-stats">
          {stats.map(([n, dec, label], i) => (
            <div className="spot mini-stat" key={label}>
              <b style={{ color: COLORS[i] }}>{n.toFixed(dec)}</b><span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="spot ab-edu">
        <div>
          <p className="eyebrow">Education</p>
          <h3>Bachelor of Engineering</h3>
          <p className="muted">Sona College of Technology, Salem · August 2018 – June 2022</p>
        </div>
        <div className="cgpa"><b className="grad">8.3</b><span>out of 10 CGPA</span></div>
      </div>
    </div>
  );
}
