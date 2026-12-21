import { useEffect, useRef, useState } from 'react';
import { DEMO, PROFILE } from '../../data/resume';
import { answer } from '../../effects/shell';
import { crash } from '../../effects/easterEgg';
import { Icon } from './Icon';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lineClass = (text) =>
  text.startsWith('$') ? 'text-white font-semibold' :
  /skipped|no work to do/.test(text) ? 'text-[#7ee2a8]' : 'text-[color:var(--ink-dim)]';

export function TerminalDemo() {
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [typed, setTyped] = useState(null); // answer to a typed command that is not a recording
  const [input, setInput] = useState('');
  const past = useRef([]);
  const cursor = useRef(0);
  const current = typed ?? DEMO.steps[step];
  const lines = current.command ? [`$ ${current.command}`, ...current.output] : [];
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

  const open = (i) => { setTyped(null); setPlaying(false); setStep(i); setShown(Infinity); };
  const run = () => {
    if (reduced()) return open(DEMO.steps.length - 1);
    setTyped(null); setStep(0); setShown(0); setPlaying(true);
  };

  const follow = (go) => {
    if (go === 'cv') document.querySelector('a[download]').click();
    else if (go === 'github') window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
    else if (go === 'segfault') crash();
    else document.getElementById(go).scrollIntoView();
  };

  const submit = (e) => {
    e.preventDefault();
    const command = input.trim();
    if (!command) return;
    past.current.push(command);
    cursor.current = past.current.length;
    setInput('');
    const reply = answer(command, DEMO.steps);
    if (reply.step !== undefined) return open(reply.step);
    setPlaying(false);
    setShown(Infinity);
    setTyped({ command: command.toLowerCase() === 'clear' ? '' : command, output: reply.lines });
    if (reply.go) follow(reply.go);
  };

  // arrow keys walk through earlier commands
  const recall = (e) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    cursor.current = Math.max(0, Math.min(past.current.length, cursor.current + (e.key === 'ArrowUp' ? -1 : 1)));
    setInput(past.current[cursor.current] ?? '');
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
              <button key={s.command} type="button" aria-pressed={!typed && i === step} onClick={() => open(i)} className="demo-tab">
                {s.label}
              </button>
            ))}
          </div>
          <pre role="log" tabIndex={0} aria-label="anpcx output" className="h-[170px] !whitespace-pre">
            <code>
              {lines.slice(0, shown).map((text, i) => <div key={i + text} className={lineClass(text)}>{text}</div>)}
              {!finished && <span className="demo-caret" />}
              {shown === 0 && !playing && <span className="text-[color:var(--ink-muted)]"> Press “Run replay”, pick a step or type below.</span>}
            </code>
          </pre>
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/10 px-3 py-2 font-mono">
            <span aria-hidden="true" className="text-[#7ee2a8]">$</span>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={recall}
                   aria-label="Type a command" placeholder="type help and press Enter" spellCheck="false" autoCapitalize="off" autoComplete="off"
                   className="demo-input" />
          </form>
        </div>

        <div className="flex flex-col gap-3">
          {DEMO.stages.map((name, i) => {
            const state = (finished && current.stages?.[i]) || 'waiting';
            return (
              <div key={name} className={`stage is-${state}`}>
                <Icon name={state === 'ran' ? 'Cpu' : state === 'skipped' ? 'Check' : 'Gauge'} size={16} />
                <span className="flex-1">{name}</span>
                <span className="font-mono text-[11px] uppercase">{state}</span>
              </div>
            );
          })}
          <div className="stat is-active">
            <div className="font-mono text-2xl">{(finished && current.time) || '—'}</div>
            <div className="text-[10px] uppercase tracking-wider text-[color:var(--ink-muted)]">measured time</div>
          </div>
        </div>
      </div>
    </article>
  );
}
