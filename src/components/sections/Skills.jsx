import { SKILLS, TOOLBOX } from '../../data/resume';
import { Section } from '../ui/Section';
import { Icon } from '../ui/Icon';

export function Skills() {
  const tools = TOOLBOX.split(' · ');
  return (
    <>
      {/* keeps old #cpp links working */}
      <span id="cpp" />
      <Section id="skills" eyebrow="03 — Skills" title="Where I have applied them">
        <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((s) => (
            <div key={s.area} className="card card-hover reveal p-6">
              <span className="icon-tile"><Icon name={s.icon} size={20} /></span>
              <dt className="mt-5 text-lg font-semibold tracking-tight">{s.area}</dt>
              <dd className="mt-2 text-[14px] leading-relaxed text-[color:var(--ink-dim)]">{s.evidence}</dd>
            </div>
          ))}
        </dl>
        <div className="marquee reveal mt-8" aria-label={`Tools: ${TOOLBOX}`} role="img">
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((copy) => tools.map((t) => <span key={copy + t} className={copy ? 'marquee-copy' : ''}>{t}</span>))}
          </div>
        </div>
      </Section>
    </>
  );
}
