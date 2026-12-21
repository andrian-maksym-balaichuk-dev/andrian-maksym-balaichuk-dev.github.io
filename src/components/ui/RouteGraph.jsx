import { useEffect, useRef, useState } from 'react';

// Desktop only, and never for visitors who ask for less motion.
const QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

export function RouteGraph() {
  const host = useRef(null);
  const [on, setOn] = useState(() => window.matchMedia(QUERY).matches);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setOn(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!on) return;
    let cleanup, cancelled = false;
    // three.js is fetched only when it will be shown; without WebGL the hero simply has no graph
    import('../../effects/routeScene')
      .then((m) => { if (!cancelled) cleanup = m.mountRouteScene(host.current); })
      .catch((error) => console.warn('3D graph unavailable:', error));
    return () => { cancelled = true; cleanup?.(); };
  }, [on]);

  if (!on) return null;
  return (
    <figure className="min-w-0">
      <div ref={host} aria-hidden="true" className="h-[460px] w-full" />
      <figcaption className="eyebrow text-center">Dijkstra on a random graph · drag to turn</figcaption>
    </figure>
  );
}
