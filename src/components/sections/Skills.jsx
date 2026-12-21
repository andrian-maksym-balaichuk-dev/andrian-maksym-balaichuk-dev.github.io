import { SKILLS, TOOLBOX } from '../../data/resume';
import { Section } from '../ui/Section';

export function Skills() {
  return (
    <>
      {/* keeps old #cpp links working */}
      <span id="cpp" />
      <Section id="skills" eyebrow="03 — Skills" title="Where I have applied them">
        <dl className="reveal grid sm:grid-cols-2 gap-x-8">
          {SKILLS.map((s) => (
            <div key={s.area} className="border-b border-white/10 py-4">
              <dt className="text-[15px] font-medium">{s.area}</dt>
              <dd className="mt-1 text-[14px] leading-relaxed text-[color:var(--ink-dim)]">{s.evidence}</dd>
            </div>
          ))}
        </dl>
        <p className="reveal mt-6 font-mono text-[12px] leading-relaxed text-[color:var(--ink-muted)]">{TOOLBOX}</p>
      </Section>
    </>
  );
}
