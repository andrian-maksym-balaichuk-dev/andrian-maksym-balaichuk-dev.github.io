import { EDUCATION } from '../../data/resume';
import { Section } from '../ui/Section';

export function Education() {
  return (
    <Section id="education" eyebrow="05 — Education" title="Education">
      <ul className="reveal">
        {EDUCATION.map((e) => (
          <li key={e.school} className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-6 border-b border-white/10 py-4">
            <div>
              <h3 className="text-[15px] font-medium">{e.school}</h3>
              <p className="text-[13px] text-[color:var(--ink-dim)] mt-1">{e.degree}</p>
            </div>
            <span className="font-mono text-[11px] tracking-wider uppercase text-[color:var(--ink-muted)] shrink-0">{e.period}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
