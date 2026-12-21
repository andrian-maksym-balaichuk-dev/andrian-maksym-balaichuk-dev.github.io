import { PROFILE, PRINCIPLES } from '../../data/resume';
import { Section } from '../ui/Section';

export function About() {
  return (
    <>
      {/* keeps old #achievements links working */}
      <span id="achievements" />
      <Section id="about" eyebrow="04 — About" title="How I work">
        <div className="grid md:grid-cols-3 gap-4">
          {PRINCIPLES.map((p) => (
            <article key={p.title} className="card reveal p-5">
              <h3 className="text-base font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[color:var(--ink-dim)]">{p.text}</p>
            </article>
          ))}
        </div>
        <div className="reveal mt-8 flex flex-col sm:flex-row gap-5 sm:items-center">
          <img src="/photo.png" alt={PROFILE.name} loading="lazy" width="112" height="112"
               className="w-28 h-28 shrink-0 rounded-xl object-cover border border-white/15" />
          <p className="text-[14px] leading-relaxed text-[color:var(--ink-dim)] max-w-2xl">
            I keep learning AI and agent automation, and I am studying for a master’s degree in computer science in Bratislava
            alongside my engineering work. I am part of Argon, a small Slovakia-based team shipping tools like Seedfast CLI.
            <span className="block mt-2">English B2 · Slovak B2</span>
          </p>
        </div>
      </Section>
    </>
  );
}
