// Original, illustrative drawing: not based on any real road or product data.
const lane = (from, to) => `M${from} 360 V220 C${from} 150 ${to} 140 ${to} 0`;

export function ForkRoad() {
  return (
    <figure className="container-narrow mt-12 md:mt-16">
      <div className="road-scene">
        <svg viewBox="0 0 420 360" className="road-plane" role="img"
             aria-label="Five lanes separate into two branches. The two right lanes are highlighted to take the exit.">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            {[[75, 35], [325, 405]].map(([a, b]) => <path key={a} d={lane(a, b)} className="text-white/60" />)}
            {[[125, 85], [175, 135], [275, 355]].map(([a, b]) => <path key={a} d={lane(a, b)} className="text-white/30" strokeDasharray="10 10" />)}
            {[185, 305].map((end) => <path key={end} d={lane(225, end)} className="text-white/60" />)}
          </g>
          <g fill="none" stroke="oklch(0.78 0.13 240)" strokeLinecap="round">
            {[[250, 330], [300, 380]].map(([a, b]) => (
              <g key={a}>
                <path d={lane(a, b)} strokeWidth="24" opacity="0.2" />
                <path d={lane(a, b)} strokeWidth="3" />
                <path d={lane(a, b)} strokeWidth="9" pathLength="100" className="road-light" />
              </g>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className="eyebrow mt-3 text-center">Illustrative example: lane guidance at a fork</figcaption>
    </figure>
  );
}
