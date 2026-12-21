// Just enough highlighting for the short snippets on this page.
const TOKEN = /(\/\/[^\n]*|#[^\n]*|; [^\n]*)|("[^"\n]*")|\b(template|class|auto|return|int|float|constexpr|ret|jmp|const)\b|(%\w+|\b\d+(?:\.\d+)?f?\b)|\b(std::\w+|fw::\w+|int64_t|i32)\b|\b([A-Za-z_]\w*)(?=\()/g;
const CLASSES = ['tk-com', 'tk-str', 'tk-key', 'tk-num', 'tk-type', 'tk-fn'];

function highlight(code) {
  const out = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    const kind = m.slice(1).findIndex((g) => g !== undefined);
    out.push(code.slice(last, m.index), <span key={m.index} className={CLASSES[kind]}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

export function Code({ file, code, label }) {
  return (
    <div className="window min-w-0">
      <div className="window-bar"><i /><i /><i /><span>{file}</span></div>
      <pre tabIndex={0} aria-label={label}><code>{highlight(code)}</code></pre>
    </div>
  );
}
