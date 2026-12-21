import { PROFILE } from '../../data/resume';
import { SectionHeader } from '../ui/SectionHeader';

export function About() {
  return (
    <section id="about" className="relative py-12 sm:py-16 md:py-20">
      {/* keeps old #achievements links working */}
      <span id="achievements" />
      <div className="container-narrow">
        <SectionHeader eyebrow="04 — About" title="AI agents and continued study" />
        <div className="flex flex-col sm:flex-row gap-6 md:gap-10 items-start reveal">
          <img src="/photo.png" alt={PROFILE.name} loading="lazy" width="220" height="220"
               className="w-40 h-40 md:w-[220px] md:h-[220px] shrink-0 rounded-[22px] object-cover border border-white/15" />
          <div className="flex flex-col gap-3 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-dim)]">
            <p>I use AI coding agents as part of my engineering practice and write the rules they work under. My C++ template and anpcx include agent instructions and skills for code style, tests, commits and verification.</p>
            <p>I keep learning AI and agent automation, and I am studying for a master’s degree in computer science in Bratislava alongside my engineering work.</p>
            <p>I am part of Argon, a small Slovakia-based team shipping tools like Seedfast CLI.</p>
            <p>English B2 · Slovak B2</p>
          </div>
        </div>
      </div>
    </section>
  );
}
