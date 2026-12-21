import { PROFILE } from '../../data/resume';
import { Icon } from '../ui/Icon';
import { CompilePipeline } from '../ui/CompilePipeline';

export function Hero() {
  const split = PROFILE.name.lastIndexOf(' ');
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-14 md:pb-24">
      <div className="container-narrow grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14 items-center">
        <div className="flex flex-col gap-6 min-w-0">
          <p className="text-base md:text-lg font-medium text-[color:var(--accent)]">
            {PROFILE.role} <span className="text-[color:var(--ink-dim)]">· {PROFILE.location}</span>
          </p>
          <h1 className="text-[36px] sm:text-[56px] xl:text-[68px] font-semibold tracking-[-0.03em] leading-[1.02]">
            {PROFILE.name.slice(0, split)}{' '}
            <span className="block">{PROFILE.name.slice(split + 1)}</span>
          </h1>
          <p className="text-base md:text-lg text-[color:var(--ink-dim)] max-w-2xl leading-relaxed">
            {PROFILE.summary}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary"><Icon name="Github" /> View C++ projects</a>
            <a href="/My Resume.pdf" download className="btn btn-quiet"><Icon name="Download" /> Download CV</a>
            <a href="#contact" className="btn btn-quiet"><Icon name="Mail" /> Contact</a>
          </div>
        </div>
        <img src="/photo.png" alt={PROFILE.name} width="420" height="420"
             className="order-first lg:order-none w-32 h-32 sm:w-44 sm:h-44 lg:w-full lg:h-auto lg:max-w-[420px] lg:justify-self-end aspect-square rounded-2xl object-cover border border-white/15" />
      </div>
      <CompilePipeline />
    </section>
  );
}
