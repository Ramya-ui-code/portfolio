import { useContent, plain } from '../data/store.jsx';

const PDF = `${import.meta.env.BASE_URL}Ramya-Rajendran-Resume.pdf`;

/* The resume as a readable document, with the original PDF to download. */
export default function Resume() {
  const { profile, contact, tools, jobs, education } = useContent();
  const name = `${profile.first} ${profile.last}`;
  const file = `${name.replace(/\s+/g, '-')}-Resume.pdf`;
  return (
    <div className="app resume-app">
      <div className="r-actions">
        <a className="btn solid" href={PDF} download={file}>Download PDF</a>
        <a className="btn ghost" href={PDF} target="_blank" rel="noreferrer">Open in new tab</a>
      </div>

      <article className="paper">
        <header className="r-head">
          <h1>{name}</h1>
          <p className="r-title">{profile.title.replace(/\s*·\s*/g, ' | ')}</p>
          <p className="r-contact">
            <span>{contact.city}</span>
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </header>

        <section>
          <h2>Professional Summary</h2>
          <p>{profile.summary}</p>
        </section>

        <section>
          <h2>Technical Skills</h2>
          <ul className="r-skills">
            {tools.map((g, i) => <li key={i}><b>{g.name}:</b> {g.items.join(', ')}</li>)}
          </ul>
        </section>

        <section>
          <h2>Work Experience</h2>
          {jobs.map((j, i) => (
            <div className="r-job" key={i}>
              <h3>{j.title}</h3>
              <p className="r-meta">{profile.company} | {j.when}</p>
              <ul>{j.points.map((p, k) => <li key={k}>{plain(p)}</li>)}</ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          <h3>{education.degree}</h3>
          <p className="r-meta">
            {education.school} | {education.when}{education.cgpa && ` | CGPA: ${education.cgpa} / ${education.scale}`}
          </p>
        </section>
      </article>
    </div>
  );
}
