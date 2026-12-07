// Keyboard practice: type the given lines exactly. Counts the special keys the student uses.
export type TypingConfig = { lines: string[]; prompt: string };
export type TypingState = { typed: string[]; lines: string[]; backspaces: number; enters: number; shift: boolean; caps: boolean; tab: boolean; arrows: boolean; space: boolean };
/** Line `i` (0-based) has been typed exactly. */
export const lineDone = (s: TypingState, i: number) => s.typed.some((t) => t === s.lines[i]);
export const allLines = (s: TypingState) => s.lines.every((_, i) => lineDone(s, i));
