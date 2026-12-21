import { useEffect, useState } from 'react';
import { DEMO } from '../../data/resume';
import { Icon } from './Icon';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lineClass = (text) =>
  text.startsWith('$') ? 'text-white font-semibold' :
  /skipped|no work to do/.test(text) ? 'text-[#7ee2a8]' : 'text-[color:var(--ink-dim)]';

export function TerminalDemo() {
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = DEMO.steps[step];
  const lines = [`$ ${current.command}`, ...current.output];
  const finished = shown >= lines.length;

  useEffect(() => {
    if (!playing) return;
    if (!finished) {
      const t = setTimeout(() => setShown((n) => n + 1), 260);
      return () => clearTimeout(t);
    }
    if (step === DEMO.steps.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => { setStep(step + 1); setShown(0); }, 1100);
    return () => clearTimeout(t);
  }, [playing, shown, step, finished]);

  const open = (i) => { setPlaying(false); setStep(i); setShown(Infinity); };
  const run = () => {
    if (reduced()) return open(DEMO.steps.length - 1);
    setStep(0); setShown(0); setPlaying(true);
  };

  return (
    <article className="card reveal mt-5 p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">anpcx: watch the second build skip the work</h3>
          <p className="mt-1 text-[13px] text-[color:var(--ink-dim)]">{DEMO.note}</p>
        </div>
        <button type="button" onClick={run} disabled={playing} className="btn btn-primary disabled:opacity-60">
          {playing ? 'Replaying…' : 'Run replay'}
        </button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="window min-w-0">
          <div className="window-bar"><i /><i /><i /><span>hello — replay</span></div>
          <div className="flex flex-wrap gap-1 p-2 border-b border-white/10">
            {DEMO.steps.map((s, i) => (
              <button key={s.command} type="button" aria-pressed={i === step} onClick={() => open(i)} className="demo-tab">
                {s.label}
              </button>
            ))}
          </div>
          <pre role="log" tabIndex={0} aria-label="anpcx output" className="h-[190px] !whitespace-pre">
            <code>
              {lines.slice(0, shown).map((text) => <div key={step + text} className={lineClass(text)}>{text}</div>)}
              {!finished && <span className="demo-caret" />}
              {shown === 0 && !playing && <span className="text-[color:var(--ink-muted)]"> Press “Run replay” or pick a step.</span>}
            </code>
          </pre>
        </div>

        <div className="flex flex-col gap-3">
          {DEMO.stages.map((name, i) => {
            const state = finished ? current.stages[i] : 'waiting';
            return (
              <div key={name} className={`stage is-${state}`}>
                <Icon name={state === 'ran' ? 'Cpu' : state === 'skipped' ? 'Check' : 'Gauge'} size={16} />
                <span className="flex-1">{name}</span>
                <span className="font-mono text-[11px] uppercase">{state}</span>
              </div>
            );
          })}
          <div className="stat is-active">
            <div className="font-mono text-2xl">{finished ? current.time : '—'}</div>
            <div className="text-[10px] uppercase tracking-wider text-[color:var(--ink-muted)]">measured time</div>
          </div>
        </div>
      </div>
    </article>
  );
}
