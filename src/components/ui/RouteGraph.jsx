import { useEffect, useRef, useState } from 'react';

// Desktop only, and never for visitors who ask for less motion.
const QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';
const ALGORITHMS = [['dijkstra', 'Dijkstra'], ['astar', 'A*']];
const VEHICLES = [['car', 'Car'], ['truck', 'Truck']];

function Toggle({ label, choices, value, onPick }) {
  return (
    <div role="group" aria-label={label} className="toggle">
      {choices.map(([id, name]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onPick(id)}>{name}</button>
      ))}
    </div>
  );
}

export function RouteGraph() {
  const host = useRef(null);
  const scene = useRef(null);
  const [on, setOn] = useState(() => window.matchMedia(QUERY).matches);
  const [options, setOptions] = useState({ algorithm: 'dijkstra', vehicle: 'car' });
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setOn(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!on) return;
    let cancelled = false;
    // three.js is fetched only when it will be shown; without WebGL the hero simply has no graph
    import('../../effects/routeScene')
      .then((m) => { if (!cancelled) scene.current = m.mountRouteScene(host.current, setStats); })
      .catch((error) => console.warn('3D graph unavailable:', error));
    return () => { cancelled = true; scene.current?.dispose(); scene.current = null; };
  }, [on]);

  const pick = (change) => {
    const next = { ...options, ...change };
    setOptions(next);
    scene.current?.set(next);
  };

  if (!on) return null;
  return (
    <figure className="card p-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Toggle label="Search algorithm" choices={ALGORITHMS} value={options.algorithm} onPick={(algorithm) => pick({ algorithm })} />
        <span className="eyebrow !text-[color:var(--accent)]">{stats?.phase ?? 'loading'}</span>
        <Toggle label="Vehicle" choices={VEHICLES} value={options.vehicle} onPick={(vehicle) => pick({ vehicle })} />
      </div>
      <div ref={host} aria-hidden="true" className="h-[360px] w-full" />
      <dl className="grid grid-cols-4 gap-2 text-center">
        {[
          ['Dijkstra visits', stats?.visited.dijkstra, options.algorithm === 'dijkstra'],
          ['A* visits', stats?.visited.astar, options.algorithm === 'astar'],
          ['Road segments', stats?.hops],
          ['Route cost', Number.isFinite(stats?.cost) ? stats.cost.toFixed(1) : '—'],
        ].map(([name, value, active]) => (
          <div key={name} className={`stat ${active ? 'is-active' : ''}`}>
            <dd className="font-mono text-lg">{value ?? '—'}</dd>
            <dt className="text-[10px] uppercase tracking-wider text-[color:var(--ink-muted)]">{name}</dt>
          </div>
        ))}
      </dl>
      <figcaption className="mt-3 text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
        Random graph of {stats?.total ?? '…'} nodes, not a real map. Both searches find the same cheapest route.
        {options.vehicle === 'truck' && <span className="text-[#ff8b97]"> Red roads are closed to trucks.</span>}
        {' '}Click a node to set the destination, drag to turn.
      </figcaption>
    </figure>
  );
}
