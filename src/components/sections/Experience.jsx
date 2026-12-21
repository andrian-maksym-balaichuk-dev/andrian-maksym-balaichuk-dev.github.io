import { EXPERIENCE } from '../../data/resume';
import { Section } from '../ui/Section';
import { Icon } from '../ui/Icon';
import { Tag } from '../ui/Tag';

export function Experience() {
  return (
    <Section id="experience" eyebrow="02 — Experience" title="Navigation, routing and embedded C++">
      <div className="flex flex-col gap-14">
        {EXPERIENCE.map((job) => (
          <div key={job.company} className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="reveal self-start lg:sticky lg:top-28">
              <span className="icon-tile"><Icon name="Building2" size={20} /></span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{job.company}</h3>
              <p className="eyebrow mt-1">{job.location}</p>
              <p className="mt-3 text-[13px] text-[color:var(--ink-dim)] leading-relaxed">{job.blurb}</p>
            </div>
            <ol className="timeline flex flex-col gap-5">
              {job.positions.map((pos) => (
                <li key={pos.period} className="relative pl-7 md:pl-10">
                  <span aria-hidden="true" className={`timeline-dot ${pos.current ? 'is-current' : ''}`} />
                  <article className="card card-hover reveal p-5 md:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-lg font-semibold tracking-tight">{pos.role}</h4>
                      <p className="font-mono text-[11px] tracking-wider uppercase text-[color:var(--ink-muted)]">
                        {pos.period}
                        {pos.current && <span className="ml-2 text-[color:var(--accent)]">· current</span>}
                      </p>
                    </div>
                    <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-[color:var(--ink-dim)] leading-relaxed list-disc pl-4 marker:text-[color:var(--accent)]">
                      {pos.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">{pos.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
