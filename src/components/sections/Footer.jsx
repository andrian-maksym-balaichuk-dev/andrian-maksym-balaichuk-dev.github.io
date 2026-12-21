import { PROFILE } from '../../data/resume';

export function Footer() {
  return (
    <footer className="relative pb-14 pt-6">
      <div className="container-narrow flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-[color:var(--ink-muted)] font-mono">
        <div>© {new Date().getFullYear()} {PROFILE.name} — <span className="tk-key">return</span> <span className="tk-num">0</span>;</div>
      </div>
    </footer>
  );
}
