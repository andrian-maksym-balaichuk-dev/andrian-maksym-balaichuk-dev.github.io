import { PROFILE } from '../../data/resume';
import { Section } from '../ui/Section';

export function About() {
  return (
    <>
      {/* keeps old #achievements links working */}
      <span id="achievements" />
      <Section id="about" eyebrow="04 — About" title="About me">
        <div className="reveal flex flex-col gap-4 max-w-3xl text-[15px] md:text-base leading-relaxed text-[color:var(--ink-dim)]">
          {PROFILE.about.map((text) => <p key={text}>{text}</p>)}
        </div>
        <p className="reveal mt-8 border-t border-white/10 pt-6 text-[14px] leading-relaxed text-[color:var(--ink-dim)] max-w-3xl">
          I am studying for a master’s degree in computer science in Bratislava alongside my engineering work.
          I am part of Argon, a small Slovakia-based team shipping tools like Seedfast CLI.
          <span className="block mt-2">English B2 · Slovak B2</span>
        </p>
      </Section>
    </>
  );
}
