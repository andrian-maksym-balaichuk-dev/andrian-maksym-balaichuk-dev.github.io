import { PROFILE } from '../../data/resume';
import { Section } from '../ui/Section';
import { Icon } from '../ui/Icon';

export function About() {
  const facts = [
    ['GraduationCap', 'I am studying for a master’s degree in computer science in Bratislava alongside my engineering work.'],
    ['Users', 'I am part of Argon, a small Slovakia-based team shipping tools like Seedfast CLI.'],
    ['Mail', 'English B2 · Slovak B2 · Ukrainian native · Polish elementary'],
  ];
  const icons = ['Route', 'Gauge', 'Cpu', 'Boxes', 'Bot'];
  return (
    <>
      {/* keeps old #achievements links working */}
      <span id="achievements" />
      <Section id="about" eyebrow="04 — About" title="About me">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="card reveal p-6 md:p-9 flex flex-col gap-6">
            {PROFILE.about.map((text, i) => (
              <div key={text} className="flex gap-4">
                <span className="icon-tile !w-9 !h-9 shrink-0 hidden sm:grid"><Icon name={icons[i % icons.length]} size={16} /></span>
                <p className="text-[15px] md:text-base leading-relaxed text-[color:var(--ink-dim)]">{text}</p>
              </div>
            ))}
          </div>
          <ul className="flex flex-col gap-4">
            {facts.map(([icon, text]) => (
              <li key={text} className="card card-hover reveal p-5">
                <Icon name={icon === 'Mail' ? 'Languages' : icon} size={20} className="text-[color:var(--accent)]" />
                <p className="mt-3 text-[14px] leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
