import { thumbs } from '../data/content.js';
import { safeUrl } from '../data/store.jsx';

/* Project picture: an image link, one of the built-in drawings, or a generated colour card. */
export default function Thumb({ p, className = 'thumb' }) {
  const img = safeUrl(p.image);
  if (img) return <div className={className}><img src={img} alt="" loading="lazy" /></div>;
  // built-in drawings are static SVG strings authored in content.js, never edited content
  if (thumbs[p.thumb]) return <div className={className} dangerouslySetInnerHTML={{ __html: thumbs[p.thumb] }} />;
  const letters = String(p.title || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return (
    <div className={className}>
      <svg viewBox="0 0 400 300" aria-hidden="true">
        <rect width="400" height="300" fill={p.color || '#5b62ff'} />
        <circle cx="340" cy="50" r="110" fill="#fff" opacity=".12" />
        <circle cx="40" cy="280" r="90" fill="#000" opacity=".12" />
        <text x="200" y="160" textAnchor="middle" dominantBaseline="central" fill="#fff"
          fontFamily="Sora, system-ui, sans-serif" fontWeight="700" fontSize="110">{letters}</text>
      </svg>
    </div>
  );
}
