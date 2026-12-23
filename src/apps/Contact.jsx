import { useState } from 'react';
import { useContent } from '../data/store.jsx';

/* Composer that hands the message to the visitor's own email app (the site has no server). */
export default function Contact() {
  const { contact } = useContent();
  const tel = contact.phone.replace(/[^+\d]/g, '');
  const [name, setName] = useState('');
  const [about, setAbout] = useState('');
  const [msg, setMsg] = useState('');
  const [toast, setToast] = useState('');

  const flash = (t) => { setToast(t); setTimeout(() => setToast(''), 3200); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); flash('Email copied — talk soon!'); }
    catch { flash("Couldn't copy here — the address is shown above."); }
  };
  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(about || `Hello from ${name || 'your portfolio'}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    flash('Opening your email app…');
  };

  return (
    <div className="app contact-app">
      <header className="app-head">
        <h2>Have a project in mind? <span className="grad">Let's make it lovely.</span></h2>
      </header>
      <a className="mail" href={`mailto:${contact.email}`} data-cursor="Mail">{contact.email} ↗</a>
      <div className="c-row">
        <button className="copy" type="button" onClick={copy} data-cursor="Copy">Copy email</button>
        <a className="c-pill" href={`tel:${tel}`} data-cursor="Call">{contact.phone}</a>
        <span className="c-pill">{contact.city}</span>
      </div>

      <form className="compose spot" onSubmit={send}>
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        <label htmlFor="c-about">Subject</label>
        <input id="c-about" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="A website for my brand" />
        <label htmlFor="c-msg">Message</label>
        <textarea id="c-msg" rows="4" value={msg} onChange={(e) => setMsg(e.target.value)} required />
        <button className="btn solid" type="submit">Write it in my email app</button>
        <p className="muted small">This opens your own email app with the message filled in — nothing is sent from this site.</p>
      </form>
      <p className="toast" role="status" aria-live="polite">{toast}</p>
    </div>
  );
}
