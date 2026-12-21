export function Tag({ children }) {
  return (
    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[color:var(--accent)]/25 bg-[color:var(--accent)]/10 text-[#c4dcff]">
      {children}
    </span>
  );
}
