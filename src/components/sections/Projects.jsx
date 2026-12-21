import { PROJECTS, OTHER_PROJECTS, CASE_STUDY } from '../../data/resume';
import { Section } from '../ui/Section';
import { Code } from '../ui/Code';
import { TerminalDemo } from '../ui/TerminalDemo';
import { Icon } from '../ui/Icon';

const linkClass = 'inline-flex items-center gap-1.5 underline underline-offset-4 decoration-[#6ea8ff]/50 hover:decoration-[color:var(--accent)]';

export function Projects() {
  const slowest = Math.max(...CASE_STUDY.results.map(([, ms]) => parseFloat(ms)));
  return (
    <Section id="projects" eyebrow="01 — Projects" title="Public C++ work">
      <div className="grid gap-5 lg:grid-cols-6">
        {PROJECTS.map((p) => (
          <article key={p.name} className={`card card-hover reveal p-5 md:p-7 min-w-0 flex flex-col gap-4 ${p.span}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
              <span className="eyebrow">{p.status}</span>
            </div>
            <p className="text-[15px] leading-relaxed">{p.problem}</p>
            <p className="text-[14px] text-[color:var(--ink-dim)] leading-relaxed">{p.detail}</p>
            <div className={`grid gap-3 ${p.examples.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {p.examples.map((code, i) => <Code key={code} code={code} file={p.files[i]} label={`${p.name} example`} />)}
            </div>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-[14px] mt-auto w-fit`}>
              <Icon name="Github" size={14} /> View {p.name} on GitHub
            </a>
          </article>
        ))}
      </div>

      <TerminalDemo />

      <article className="card reveal mt-5 p-5 md:p-9">
        <h3 className="text-2xl font-semibold tracking-tight">{CASE_STUDY.title}</h3>
        <div className="mt-6 grid gap-8 lg:grid-cols-2 text-[14px] leading-relaxed text-[color:var(--ink-dim)]">
          <div className="flex flex-col gap-5">
            <div><h4 className="eyebrow mb-2">Problem</h4><p>{CASE_STUDY.problem}</p></div>
            <div>
              <h4 className="eyebrow mb-2">Decisions</h4>
              <ol className="flex flex-col gap-3">
                {CASE_STUDY.decisions.map((d, i) => (
                  <li key={d} className="flex gap-3"><span className="step">{i + 1}</span><span>{d}</span></li>
                ))}
              </ol>
            </div>
            <div><h4 className="eyebrow mb-2">Trade-off</h4><p>{CASE_STUDY.tradeoff}</p></div>
          </div>
          <div>
            <h4 className="eyebrow mb-3">Measured</h4>
            <ul className="flex flex-col gap-4">
              {CASE_STUDY.results.map(([name, time]) => (
                <li key={name}>
                  <div className="flex justify-between gap-3 text-[13px]">
                    <span>{name}</span><span className="font-mono whitespace-nowrap text-[color:var(--ink)]">{time}</span>
                  </div>
                  <div className="bar" aria-hidden="true"><span style={{ width: `${Math.max(1.5, (parseFloat(time) / slowest) * 100)}%` }} /></div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12px]">{CASE_STUDY.method}</p>
            <a href={CASE_STUDY.source} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-3`}>Benchmarks and raw samples</a>
          </div>
        </div>
      </article>

      <p className="reveal mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-[color:var(--ink-dim)]">
        <span>Also public:</span>
        {OTHER_PROJECTS.map((p) => (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className={linkClass}>View {p.name} on GitHub</a>
        ))}
      </p>
    </Section>
  );
}
