// The IR and assembly are clang -O2 output for x86-64, with attributes trimmed.
const STAGES = [
  ['C++ template', 'template <class T>\nT add(T a, T b) {\n  return a + b;\n}'],
  ['Instantiation', 'template\nint add<int>(int, int);'],
  ['LLVM IR', '%3 = add nsw i32 %1, %0\nret i32 %3'],
  ['x86-64', 'lea eax, [rdi + rsi]\nret'],
];

export function CompilePipeline() {
  return (
    <figure className="container-narrow mt-12 md:mt-16">
      <ol className="pipeline grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map(([name, code], i) => (
          <li key={name} className="pipeline-stage card p-4 min-w-0" style={{ animationDelay: `${i * 1.5}s` }}>
            <div className="eyebrow">{i + 1} · {name}</div>
            <pre tabIndex={0} className="mt-3 text-[12px] leading-[1.6] font-mono overflow-x-auto"><code>{code}</code></pre>
          </li>
        ))}
      </ol>
      <figcaption className="eyebrow mt-4 text-center">From C++ source to machine code</figcaption>
    </figure>
  );
}
