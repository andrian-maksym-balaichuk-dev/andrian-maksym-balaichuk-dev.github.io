import { PROFILE } from '../../data/resume';
import { Icon } from '../ui/Icon';
import { RouteGraph } from '../ui/RouteGraph';

export function Hero() {
  const split = PROFILE.name.lastIndexOf(' ');
  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-10 md:pb-16">
      <div className="container-narrow grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center">
        <div className="enter-left flex flex-col gap-6 min-w-0">
          <div className="flex items-center gap-4">
            <span className="ring-photo shrink-0">
              <img src="/photo.jpg" alt={PROFILE.name} width="112" height="112" className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover" />
            </span>
            <p className="text-base md:text-lg font-medium">
              <span className="block text-[color:var(--accent)]">{PROFILE.role}</span>
              <span className="block text-[color:var(--ink-dim)]">{PROFILE.location}</span>
            </p>
          </div>
          <h1 className="text-[38px] sm:text-[60px] lg:text-[52px] xl:text-[64px] font-bold tracking-[-0.035em] leading-[1]">
            <span className="whitespace-nowrap">{PROFILE.name.slice(0, split)}</span>{' '}
            <span className="gradient-text block w-fit pb-2">{PROFILE.name.slice(split + 1)}</span>
          </h1>
          <p className="text-base md:text-lg text-[color:var(--ink-dim)] max-w-2xl leading-relaxed">{PROFILE.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary"><Icon name="Github" /> View C++ projects</a>
            <a href="/Andrian-Maksym-Balaichuk-CV.pdf" download className="btn btn-quiet"><Icon name="Download" /> Download CV</a>
            <a href="#contact" className="btn btn-quiet"><Icon name="Mail" /> Contact</a>
          </div>
        </div>
        <RouteGraph />
      </div>
    </section>
  );
}
