import { PROFILE } from '../../data/resume';
import { Icon } from '../ui/Icon';

export function Hero() {
  const split = PROFILE.name.lastIndexOf(' ');
  return (
    <section id="top" className="relative pt-28 sm:pt-36 md:pt-44 pb-12 md:pb-20">
      <div className="container-narrow flex flex-col gap-6">
        <h1 className="text-[34px] sm:text-[56px] md:text-[68px] font-semibold tracking-[-0.025em] leading-[1.02]">
          {PROFILE.name.slice(0, split)}{' '}
          <span className="block w-fit bg-clip-text text-transparent" style={{
            backgroundImage: 'linear-gradient(90deg, oklch(0.86 0.10 220), oklch(0.80 0.13 280))',
          }}>
            {PROFILE.name.slice(split + 1)}
          </span>
        </h1>
        <p className="text-lg sm:text-2xl font-medium">
          {PROFILE.role} <span className="text-[color:var(--ink-dim)]">· {PROFILE.location}</span>
        </p>
        <p className="text-base md:text-lg text-[color:var(--ink-dim)] max-w-2xl leading-relaxed">
          {PROFILE.summary}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-primary">
            <Icon name="Github" size={16} /> View C++ projects
          </a>
          <a href="/My Resume.pdf" download className="btn btn-glass">
            <Icon name="Download" size={16} /> Download CV
          </a>
          <a href="#contact" className="btn btn-glass">
            <Icon name="Mail" size={16} /> Contact
          </a>
        </div>
      </div>
    </section>
  );
}
