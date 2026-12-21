export function Tag({ children }) {
  return (
    <span className="text-[11px] font-mono px-2 py-1 rounded border border-white/10 text-[color:var(--ink-dim)]">
      {children}
    </span>
  );
}
