import { EXPERIENCE } from '../../data/resume';
import { Section } from '../ui/Section';
import { Tag } from '../ui/Tag';

export function Experience() {
  return (
    <Section id="experience" eyebrow="02 — Experience" title="Navigation, routing and embedded C++">
      <div className="flex flex-col gap-12">
        {EXPERIENCE.map((job) => (
          <div key={job.company} className="reveal">
            <h3 className="text-xl font-semibold tracking-tight">{job.company}</h3>
            <p className="mt-1 text-[13px] text-[color:var(--ink-dim)] leading-relaxed max-w-2xl">{job.location} · {job.blurb}</p>
            <ol className="mt-6 border-l border-white/10">
              {job.positions.map((pos) => (
                <li key={pos.period} className="relative pl-5 md:pl-7 pb-8 last:pb-0">
                  <span aria-hidden="true" className={`absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full ${pos.current ? 'bg-[color:var(--accent)]' : 'bg-[#4a4f5e]'}`} />
                  <h4 className="text-base font-medium">{pos.role}</h4>
                  <p className="font-mono text-[11px] tracking-wider uppercase text-[color:var(--ink-muted)] mt-1">
                    {pos.period}
                    {pos.current && <span className="ml-2 text-[color:var(--accent)]">· current</span>}
                  </p>
                  <ul className="mt-3 flex flex-col gap-2 text-[14px] text-[color:var(--ink-dim)] leading-relaxed list-disc pl-4 marker:text-white/30">
                    {pos.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pos.stack.map((s) => <Tag key={s}>{s}</Tag>)}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
