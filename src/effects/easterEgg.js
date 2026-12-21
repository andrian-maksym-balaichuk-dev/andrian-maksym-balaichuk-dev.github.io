// Hidden: click empty background for C++ sparks; five quick clicks "crash" the page.
const BACKGROUND = 'html, body, #root, main, section, footer, .container-narrow, .slide-right';
const SPARKS = ['::', '->', '<T>', '&&', '{ }', 'auto', '<=>', '++', 'move', '[[]]'];

function burst(x, y) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 12; i++) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)];
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.setAttribute('aria-hidden', 'true');
    document.body.appendChild(spark);
    const angle = (i / 12) * Math.PI * 2;
    const far = 60 + Math.random() * 90;
    spark.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0.6)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * far}px, ${Math.sin(angle) * far}px) rotate(${Math.random() * 120 - 60}deg)`, opacity: 0 },
      ],
      { duration: 900, easing: 'cubic-bezier(.2,.8,.2,1)' },
    ).onfinish = () => spark.remove();
  }
}

export function crash() {
  const dialog = document.createElement('dialog');
  dialog.className = 'crash';
  dialog.setAttribute('aria-labelledby', 'crash-title');
  dialog.innerHTML = `
    <h2 id="crash-title">Segmentation fault (core dumped)</h2>
    <pre>#0  curiosity ()      at background.cpp:5
#1  visitor::click () at portfolio.cpp:42
#2  main ()           at you.cpp:1</pre>
    <p>Just kidding. You found the Easter egg, and no memory was harmed.</p>
    <form method="dialog"><button class="btn btn-primary">return 0;</button></form>`;
  dialog.addEventListener('close', () => dialog.remove());
  document.body.appendChild(dialog);
  dialog.showModal();
}

export function initEasterEgg() {
  let clicks = [];
  document.addEventListener('click', (e) => {
    if (!e.target.matches?.(BACKGROUND)) return;
    burst(e.clientX, e.clientY);
    const now = Date.now();
    clicks = [...clicks.filter((t) => now - t < 2000), now];
    if (clicks.length >= 5) { clicks = []; crash(); }
  });
}
