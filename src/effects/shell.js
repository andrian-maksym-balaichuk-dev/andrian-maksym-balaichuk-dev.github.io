// What the demo terminal answers to typed input. It runs nothing: anpcx commands replay the recording.
export const SECTIONS = ['projects', 'experience', 'skills', 'about', 'education', 'contact'];

export function answer(input, steps) {
  const command = input.trim().replace(/\s+/g, ' ').toLowerCase();
  // the "anpcx" prefix is optional: "add fmt" means "anpcx add fmt"
  const step = steps.findIndex((s) => s.command === command || s.command === `anpcx ${command}`);
  if (step >= 0) return { step };
  if (command === 'help') {
    return { lines: [
      `replay:  ${steps.map((s) => s.command).join(' | ')}`,
      `go to:   ${SECTIONS.join(' | ')}`,
      'other:   cv | github | clear | help',
    ] };
  }
  if (command === 'clear') return { lines: [] };
  if (command === 'ls') return { lines: [SECTIONS.join('  ')] };
  if (SECTIONS.includes(command)) return { lines: [`opening ${command}…`], go: command };
  if (command === 'cv') return { lines: ['downloading the CV…'], go: 'cv' };
  if (command === 'github') return { lines: ['opening GitHub…'], go: 'github' };
  if (command === 'segfault') return { lines: ['oh no…'], go: 'segfault' };
  if (/^(anpcx|add|run|build)\b/.test(command)) return { lines: ['not part of this recording. Type "help" to see what is.'] };
  return { lines: [`command not found: ${command}. Type "help".`] };
}
