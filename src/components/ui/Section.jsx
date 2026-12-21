export function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative py-16 md:py-24">
      <div className="container-narrow">
        <header className="reveal from-left mb-8 md:mb-12">
          <p className="eyebrow !text-[color:var(--accent)]">// {eyebrow}</p>
          <h2 className="gradient-text mt-3 w-fit text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] pb-1">{title}</h2>
        </header>
        <div className="min-w-0 slide-right">{children}</div>
      </div>
    </section>
  );
}
