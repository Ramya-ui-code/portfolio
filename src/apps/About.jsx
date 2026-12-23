import CodeCard from '../components/CodeCard.jsx';
import { useContent } from '../data/store.jsx';
import { motion } from '../motion.js';

const COLORS = ['var(--coral)', 'var(--pink)', 'var(--sun)', 'var(--lilac)'];

export default function About({ os }) {
  const { profile, stats, education } = useContent();
  return (
    <div className="app about-app">
      <div className="ab-top">
        <div className="ab-id">
          <div className="mono" aria-hidden="true">{profile.initials}</div>
          <div>
            <p className="eyebrow"><span className="pulse" />{profile.status}</p>
            <h2>{profile.first} <span className="grad">{profile.last}</span></h2>
            <p className="ab-role">{profile.title}</p>
          </div>
        </div>
        <p className="ab-lede">{profile.summary}</p>
        <div className="ab-cta">
          <button className="btn solid" onClick={() => os.open('work')} data-cursor="Look">See my work</button>
          <button className="btn ghost" onClick={() => os.open('resume')}>View resume</button>
          <button className="btn ghost" onClick={() => os.open('contact')}>Get in touch</button>
        </div>
      </div>

      <div className="ab-grid">
        <CodeCard start instant={!motion} />
        <div className="ab-stats">
          {stats.map((s, i) => (
            <div className="spot mini-stat" key={i}>
              <b style={{ color: COLORS[i % COLORS.length] }}>{s.value}</b><span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="spot ab-edu">
        <div>
          <p className="eyebrow">Education</p>
          <h3>{education.degree}</h3>
          <p className="muted">{education.school} · {education.when}</p>
        </div>
        {education.cgpa && <div className="cgpa"><b className="grad">{education.cgpa}</b><span>out of {parseFloat(education.scale) || 10} CGPA</span></div>}
      </div>
    </div>
  );
}
