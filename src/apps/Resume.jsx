import { jobs, tools, contact, summary, education, company } from '../data/content.js';

const PDF = `${import.meta.env.BASE_URL}Ramya-Rajendran-Resume.pdf`;

/* The resume as a readable document, with the original PDF to download. */
export default function Resume() {
  return (
    <div className="app resume-app">
      <div className="r-actions">
        <a className="btn solid" href={PDF} download="Ramya-Rajendran-Resume.pdf">Download PDF</a>
        <a className="btn ghost" href={PDF} target="_blank" rel="noreferrer">Open in new tab</a>
      </div>

      <article className="paper">
        <header className="r-head">
          <h1>Ramya Rajendran</h1>
          <p className="r-title">Senior Software Engineer | Frontend Developer</p>
          <p className="r-contact">
            <span>{contact.city}</span>
            <a href={`tel:${contact.tel}`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </header>

        <section>
          <h2>Professional Summary</h2>
          <p>{summary}</p>
        </section>

        <section>
          <h2>Technical Skills</h2>
          <ul className="r-skills">
            {tools.map((g) => <li key={g.h}><b>{g.h}:</b> {g.i.join(', ')}</li>)}
          </ul>
        </section>

        <section>
          <h2>Work Experience</h2>
          {jobs.map((j) => (
            <div className="r-job" key={j.title}>
              <h3>{j.title}</h3>
              <p className="r-meta">{company} | {j.when}</p>
              <ul>
                {j.points.map((p, k) => <li key={k}>{Array.isArray(p) ? p.join('') : p}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          <h3>{education.degree}</h3>
          <p className="r-meta">{education.school} | {education.when} | CGPA: {education.cgpa}</p>
        </section>
      </article>
    </div>
  );
}
