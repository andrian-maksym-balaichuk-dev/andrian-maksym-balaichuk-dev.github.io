import { useState } from 'react';
import { PROFILE } from '../../data/resume';
import { Section } from '../ui/Section';
import { Icon } from '../ui/Icon';

export function Contact() {
  const email = PROFILE.email;
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  const rows = [
    { icon: 'Github',   label: 'GitHub',   value: PROFILE.github,   href: PROFILE.githubUrl },
    { icon: 'Linkedin', label: 'LinkedIn', value: PROFILE.linkedin, href: PROFILE.linkedinUrl },
    { icon: 'Phone',    label: 'Phone',    value: PROFILE.phone,    href: `tel:${PROFILE.phone.replace(/\s/g, '')}` },
  ];
  return (
    <Section id="contact" eyebrow="07 — Contact" title="Get in touch">
      <div className="card contact-panel reveal p-6 md:p-10">
        <p className="text-base md:text-lg text-[color:var(--ink-dim)] max-w-2xl leading-relaxed">
          For questions about C++ tooling, routing or SDK integration, email me or connect on LinkedIn.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${email}`} className="btn btn-primary min-w-0 max-w-full">
            <Icon name="Mail" className="shrink-0" />
            <span className="truncate">{email}</span>
          </a>
          <button onClick={copyEmail} className="btn btn-quiet">
            <Icon name={copied ? 'Check' : 'Copy'} />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <ul className="mt-8">
          {rows.map((r) => (
            <li key={r.label} className="border-b border-white/10">
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 py-4 hover:text-white">
                <Icon name={r.icon} className="shrink-0 text-[color:var(--ink-muted)]" />
                <span className="eyebrow w-20 shrink-0">{r.label}</span>
                <span className="font-mono text-[13px] truncate min-w-0 flex-1">{r.value}</span>
                <Icon name="ArrowUpRight" size={14} className="shrink-0 text-[color:var(--ink-muted)]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
