export function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative border-t border-white/10 py-14 md:py-24">
      <div className="container-narrow grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <header className="reveal from-left self-start lg:sticky lg:top-24">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">{title}</h2>
        </header>
        <div className="min-w-0 slide-right">{children}</div>
      </div>
    </section>
  );
}
