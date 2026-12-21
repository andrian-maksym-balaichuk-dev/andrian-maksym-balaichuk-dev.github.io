import { SKILLS, TOOLBOX } from '../../data/resume';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

export function Skills() {
  return (
    <section id="skills" className="relative py-12 sm:py-16 md:py-20">
      {/* keeps old #cpp links working */}
      <span id="cpp" />
      <div className="container-narrow">
        <SectionHeader eyebrow="03 — Skills" title="Where I have applied them" />
        <GlassCard className="p-5 md:p-7 reveal" hover={false}>
          <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4">
            {SKILLS.map((s) => (
              <li key={s.area} className="text-[14px] leading-relaxed">
                <span className="font-medium">{s.area}</span>
                <span className="text-[color:var(--ink-dim)]"> — {s.evidence}</span>
              </li>
            ))}
          </ul>
          <div className="divider my-5" />
          <p className="font-mono text-[12px] leading-relaxed text-[color:var(--ink-dim)]">{TOOLBOX}</p>
        </GlassCard>
      </div>
    </section>
  );
}
