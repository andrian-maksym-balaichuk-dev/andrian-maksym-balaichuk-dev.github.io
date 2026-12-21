export function initScrollBar() {
  let ticking = false;
  const bar = document.getElementById('scrollBar');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = p + '%';
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

// C++ tokens drifting towards the viewer, with a little mouse parallax.
export function initCodeSpace() {
  const canvas = document.getElementById('codeSpace');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;
  const TOKENS = ['template<class T>', 'constexpr', 'std::move', 'noexcept', 'auto&&', '->', '::', '<=>',
    'co_await', 'concept', 'std::span', 'consteval', '[[nodiscard]]', '{ }', 'static_assert', 'decltype'];
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const spawn = (z) => ({
    x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z,
    text: TOKENS[Math.floor(Math.random() * TOKENS.length)],
  });
  const items = Array.from({ length: window.innerWidth < 768 ? 35 : 90 }, () => spawn(0.15 + Math.random() * 0.85));
  let w = 0, h = 0, mx = 0, my = 0, last = 0, raf = 0;

  const draw = (now) => {
    const step = still.matches ? 0 : Math.min(now - last, 50) * 0.000045;
    last = now;
    ctx.clearRect(0, 0, w, h);
    items.forEach((p, i) => {
      p.z -= step;
      if (p.z < 0.15) items[i] = p = spawn(1);
      const x = w / 2 + (p.x * w * 0.35) / p.z - mx * (1 - p.z) * 40;
      const y = h / 2 + (p.y * h * 0.35) / p.z - my * (1 - p.z) * 40;
      // fade in from the distance and out again before passing the viewer
      // quieter behind the text column than at the screen edges
      const edge = Math.min(1, Math.abs(x - w / 2) / (w * 0.45));
      const alpha = Math.min(1, (1 - p.z) * 3, (p.z - 0.15) * 5) * (0.1 + 0.35 * edge * edge);
      ctx.font = `${Math.round(6 + 7 / p.z)}px 'JetBrains Mono', monospace`;
      ctx.fillStyle = `rgba(110, 175, 255, ${Math.max(0, alpha)})`;
      ctx.fillText(p.text, x, y);
    });
    if (!still.matches) raf = requestAnimationFrame(draw);
  };
  const restart = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    restart();
  };
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => { mx = e.clientX / w - 0.5; my = e.clientY / h - 0.5; }, { passive: true });
  still.addEventListener('change', restart);
  resize();
}
