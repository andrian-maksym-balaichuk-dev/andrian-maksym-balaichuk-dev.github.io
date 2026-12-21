import { PROJECTS, OTHER_PROJECTS } from '../../data/resume';
import { Section } from '../ui/Section';
import { Icon } from '../ui/Icon';

const linkClass = 'inline-flex items-center gap-1.5 underline underline-offset-4 decoration-white/30 hover:decoration-white';

export function Projects() {
  return (
    <Section id="projects" eyebrow="01 — Projects" title="Public C++ work">
      <div className="grid md:grid-cols-2 gap-4">
        {PROJECTS.map((p) => (
          <article key={p.name} className="card card-hover reveal p-5 md:p-6 min-w-0 flex flex-col gap-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
              <div className="eyebrow mt-1">{p.status}</div>
            </div>
            <p className="text-[14px] leading-relaxed">{p.problem}</p>
            <p className="text-[14px] text-[color:var(--ink-dim)] leading-relaxed">{p.detail}</p>
            {p.examples.map((code) => (
              <pre key={code} tabIndex={0} aria-label={`${p.name} example`} className="rounded-lg bg-black/50 border border-white/10 p-3 text-[11.5px] leading-[1.6] font-mono overflow-x-auto">
                <code>{code}</code>
              </pre>
            ))}
            <a href={p.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-[14px] mt-auto w-fit`}>
              <Icon name="Github" size={14} /> View {p.name} on GitHub
            </a>
          </article>
        ))}
      </div>
      <p className="reveal mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-[color:var(--ink-dim)]">
        <span>Also public:</span>
        {OTHER_PROJECTS.map((p) => (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            View {p.name} on GitHub
          </a>
        ))}
      </p>
    </Section>
  );
}
