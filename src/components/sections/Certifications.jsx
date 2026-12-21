import { useState } from 'react';
import { CERTIFICATIONS, TOP_CERTS, PROFILE } from '../../data/resume';
import { Section } from '../ui/Section';
import { Icon } from '../ui/Icon';

export function Certifications() {
  const [showAll, setShowAll] = useState(false);
  return (
    <Section id="certifications" eyebrow="06 — Certifications" title="Certifications">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {(showAll ? CERTIFICATIONS : TOP_CERTS).map((c) => (
          <li key={c.name} className="card card-hover p-4 flex gap-3">
            <Icon name="BadgeCheck" size={18} className="shrink-0 self-start text-[color:var(--accent)]" />
            <div><div className="text-[14px] leading-snug">{c.name}</div>
            <div className="font-mono text-[11px] text-[color:var(--ink-muted)] mt-1">{c.issuer}</div></div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={() => setShowAll(v => !v)} aria-expanded={showAll} className="btn btn-quiet">
          <Icon name={showAll ? 'ChevronUp' : 'ChevronDown'} size={14} />
          {showAll ? 'Hide full list' : `Show all ${CERTIFICATIONS.length}`}
        </button>
        <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
          <Icon name="Linkedin" size={14} /> View on LinkedIn
        </a>
      </div>
    </Section>
  );
}
