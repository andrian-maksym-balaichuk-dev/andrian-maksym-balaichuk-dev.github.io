import { useState, useRef, useEffect } from 'react';
import { PROFILE } from '../../data/resume';
import { Icon } from '../ui/Icon';

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const links = [
    ['Projects',   '#projects',       'FolderGit2'],
    ['Experience', '#experience',     'Briefcase'],
    ['Skills',     '#skills',         'Layers'],
    ['About',      '#about',          'User'],
    ['Education',  '#education',      'GraduationCap'],
    ['Certs',      '#certifications', 'BadgeCheck'],
    ['Contact',    '#contact',        'Mail'],
  ];

  const linksRef = useRef(null);
  const [marker, setMarker] = useState(null);
  useEffect(() => {
    const measure = () => {
      const el = linksRef.current?.querySelector('[aria-current]');
      setMarker(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dismiss = () => { setOpen(false); menuButtonRef.current?.focus(); };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') dismiss(); };
    // The button is hidden at lg, so close the sheet when the viewport grows.
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  useEffect(() => {
    // A section is current while it crosses a thin band 40% down the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -59% 0px' },
    );
    ['top', ...links.map(([, href]) => href.slice(1))].forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="border-b border-white/10 bg-[#07090f]/90 backdrop-blur">
        <nav className="container-narrow h-16 flex items-center gap-4">
          <a href="#top" className="flex items-baseline min-w-0 text-sm font-semibold tracking-tight">
            <span className="truncate">{PROFILE.name}</span>
            {active && active !== 'top' && (
              <span key={active} aria-hidden="true" className="ns hidden sm:inline font-mono font-normal text-[color:var(--accent)]">::{active}</span>
            )}
          </a>
          <div ref={linksRef} className="relative ml-auto hidden lg:flex items-center gap-1 text-[13px]">
            {marker && (
              <span aria-hidden="true" className="nav-marker" style={{ transform: `translateX(${marker.x}px)`, width: marker.w }}>
                <b>&lt;</b><b>&gt;</b>
              </span>
            )}
            {links.map(([label, href]) => {
              const isActive = active === href.slice(1);
              return (
                <a key={href} href={href} aria-current={isActive ? 'true' : undefined}
                   className={`px-3 py-5 transition-colors ${isActive ? 'text-white' : 'text-[color:var(--ink-dim)] hover:text-white'}`}>
                  {label}
                </a>
              );
            })}
          </div>
          <button ref={menuButtonRef} onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}
                  className="ml-auto lg:hidden w-10 h-10 shrink-0 rounded-lg grid place-items-center hover:bg-white/10 transition">
            <Icon name={open ? 'X' : 'Menu'} size={18} />
          </button>
        </nav>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50 ios-sheet-root" onClick={dismiss}
             onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
          <div className="ios-sheet-backdrop" />
          <div className="ios-sheet" onClick={e => e.stopPropagation()}>
            <div className="mx-3 mt-3 card !bg-[#0c0f17] rounded-2xl p-2 flex flex-col"
                 style={{ marginTop: 'max(12px, env(safe-area-inset-top))' }}>
              <div className="flex items-center justify-between px-3 py-2 mb-0.5 rounded-full hover:bg-white/[0.04] transition">
                <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg grid place-items-center text-[10px] font-mono font-medium border border-white/10">AMB</span>
                  <div>
                    <div className="text-[13px] font-medium leading-tight">{PROFILE.name}</div>
                    <div className="text-[10.5px] font-mono text-[color:var(--ink-muted)]">{PROFILE.role}</div>
                  </div>
                </a>
                <button ref={closeButtonRef} onClick={dismiss} aria-label="Close"
                        className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/10 grid place-items-center hover:bg-white/15 transition">
                  <Icon name="X" size={14} />
                </button>
              </div>
              <div className="h-px bg-white/8 mx-2 my-1" />
              <div className="grid grid-cols-2 gap-2 py-1">
                {links.map(([label, href], i) => (
                  <a key={href} href={href} onClick={() => setOpen(false)} style={{ animationDelay: `${i * 35}ms` }}
                     className={`${i % 2 ? 'enter-right' : 'enter-left'} px-4 py-3 rounded-full text-center text-[14px] font-medium tracking-tight hover:bg-white/[0.07] transition border border-white/[0.06] hover:border-white/[0.14] text-[color:var(--ink-dim)] hover:text-white`}>
                    {label}
                  </a>
                ))}
              </div>
              <div className="h-px bg-white/8 mx-2 my-1" />
              <div className="flex items-center justify-between px-3 py-2">
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-[12px] font-mono text-[color:var(--ink-dim)] hover:text-white">
                  <Icon name="Github" size={13} /> GitHub
                </a>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-[12px] font-mono text-[color:var(--ink-dim)] hover:text-white">
                  <Icon name="Linkedin" size={13} /> LinkedIn
                </a>
                <a href={`mailto:${PROFILE.email}`}
                   className="flex items-center gap-2 text-[12px] font-mono text-[color:var(--ink-dim)] hover:text-white">
                  <Icon name="Mail" size={13} /> Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
