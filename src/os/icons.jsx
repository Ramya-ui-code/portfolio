/* Original app icons: a gradient tile with a simple white glyph. */
const Tile = ({ from, to, children, id }) => (
  <svg viewBox="0 0 64 64" className="app-icon" aria-hidden="true">
    <defs>
      <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="18" fill={`url(#g-${id})`} />
    <rect x="1" y="1" width="62" height="62" rx="17" fill="none" stroke="rgba(255,255,255,.25)" />
    <g fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">{children}</g>
  </svg>
);

export const icons = {
  about: (
    <Tile id="about" from="#ff6a3d" to="#ff9ec7">
      <circle cx="32" cy="25" r="8" /><path d="M17 48c2-9 8-13 15-13s13 4 15 13" />
    </Tile>
  ),
  journey: (
    <Tile id="journey" from="#ffb347" to="#ff6a3d">
      <path d="M14 48h10V38h10V28h10V18h6" /><circle cx="50" cy="18" r="2.5" fill="#fff" />
    </Tile>
  ),
  work: (
    <Tile id="work" from="#5b62ff" to="#9a8bff">
      <rect x="14" y="16" width="15" height="15" rx="4" /><rect x="35" y="16" width="15" height="15" rx="4" />
      <rect x="14" y="35" width="15" height="13" rx="4" /><rect x="35" y="35" width="15" height="13" rx="4" />
    </Tile>
  ),
  skills: (
    <Tile id="skills" from="#2fd59b" to="#1aa37a">
      <path d="M32 13l4.5 11.5L48 29l-11.5 4.5L32 45l-4.5-11.5L16 29l11.5-4.5z" />
    </Tile>
  ),
  resume: (
    <Tile id="resume" from="#ffd166" to="#ff9a3d">
      <path d="M20 12h17l9 9v31H20z" /><path d="M37 12v9h9" /><path d="M26 32h14M26 39h14M26 46h9" />
    </Tile>
  ),
  terminal: (
    <Tile id="terminal" from="#2a2838" to="#14121c">
      <path d="M16 22l9 8-9 8" /><path d="M30 41h17" stroke="#ffd166" />
    </Tile>
  ),
  contact: (
    <Tile id="contact" from="#ff9ec7" to="#c873ff">
      <path d="M14 30L50 15 41 50l-9-13-18-7z" /><path d="M32 37l18-22" />
    </Tile>
  ),
};
