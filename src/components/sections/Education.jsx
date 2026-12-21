import { EDUCATION } from '../../data/resume';
import { Section } from '../ui/Section';
import { Icon } from '../ui/Icon';

export function Education() {
  return (
    <Section id="education" eyebrow="05 — Education" title="Education">
      <ul className="grid md:grid-cols-3 gap-4">
        {EDUCATION.map((e) => (
          <li key={e.school} className="card card-hover reveal p-6 flex flex-col">
            <span className="icon-tile"><Icon name="GraduationCap" size={20} /></span>
            <p className="gradient-text w-fit mt-5 text-3xl font-bold tracking-tight">{e.period.match(/\d{4}$/)[0]}</p>
            <h3 className="mt-2 text-base font-semibold leading-snug">{e.school}</h3>
            <p className="text-[13px] text-[color:var(--ink-dim)] mt-2">{e.degree}</p>
            <p className="eyebrow mt-auto pt-4">{e.period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
