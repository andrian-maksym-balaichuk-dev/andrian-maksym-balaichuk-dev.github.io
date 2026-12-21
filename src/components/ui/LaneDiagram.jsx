// Original, illustrative drawing: not based on any real road or product data.
const lane = (from, to) => `M${from} 360 V220 C${from} 150 ${to} 140 ${to} 30`;

export function LaneDiagram() {
  return (
    <figure className="card p-4 md:p-6">
      <svg viewBox="0 0 420 360" className="w-full h-auto" role="img"
           aria-label="Five lanes separate into two branches. The two right lanes are highlighted to take the exit.">
        <g fill="none" stroke="currentColor" strokeWidth="2">
          {[[75, 45], [325, 395]].map(([a, b]) => <path key={a} d={lane(a, b)} className="text-white/50" />)}
          {[[125, 95], [175, 145], [275, 345]].map(([a, b]) => <path key={a} d={lane(a, b)} className="text-white/25" strokeDasharray="10 10" />)}
          {[195, 295].map((end) => <path key={end} d={lane(225, end)} className="text-white/50" />)}
        </g>
        <g fill="none" stroke="oklch(0.78 0.13 240)" strokeLinecap="round" strokeLinejoin="round">
          {[[250, 320], [300, 370]].map(([a, b]) => (
            <g key={a}>
              <path d={lane(a, b)} strokeWidth="22" opacity="0.18" />
              <path d={lane(a, b)} strokeWidth="4" />
              <path d={`M${b - 10} 44 L${b} 30 L${b + 10} 44`} strokeWidth="4" />
            </g>
          ))}
        </g>
      </svg>
      <figcaption className="eyebrow mt-4">Illustrative example: five lanes, two branches</figcaption>
    </figure>
  );
}
