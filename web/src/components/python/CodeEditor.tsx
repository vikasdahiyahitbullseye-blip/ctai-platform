"use client";
// A small code editor for the Python Lab: line numbers, Tab = 4 spaces, Shift+Tab moves a line back,
// Enter keeps the indent (and adds 4 spaces after a line ending in ":"), Ctrl+Enter runs the program.
import { useRef } from "react";

const IND = "    ";

export function CodeEditor({ value, onChange, onRun, rows = 10, label = "Python program", readOnly = false, errorLine }: {
  value: string; onChange: (v: string) => void; onRun?: () => void; rows?: number; label?: string; readOnly?: boolean; errorLine?: number | null;
}) {
  const ta = useRef<HTMLTextAreaElement>(null);
  const lines = Math.max(value.split("\n").length + 1, rows); // the box grows with the program, so the numbers line up

  /** Replaces the selection [a, b) with text and puts the cursor at `cur` (default: after the text). */
  const put = (el: HTMLTextAreaElement, a: number, b: number, text: string, selA?: number, selB?: number) => {
    const next = value.slice(0, a) + text + value.slice(b);
    onChange(next);
    requestAnimationFrame(() => { el.selectionStart = selA ?? a + text.length; el.selectionEnd = selB ?? selA ?? a + text.length; });
  };

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const { selectionStart: s, selectionEnd: t } = el;
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun?.(); return; }
    if (readOnly) return;
    const lineStart = value.lastIndexOf("\n", s - 1) + 1;
    if (e.key === "Tab") {
      e.preventDefault();
      const blockEnd = t > s ? value.lastIndexOf("\n", t - 1) + 1 : lineStart;
      if (!e.shiftKey && s === t) { put(el, s, t, IND); return; }
      // Indent or unindent every selected line.
      const end = value.indexOf("\n", Math.max(blockEnd, t - 1));
      const stop = end === -1 ? value.length : end;
      const block = value.slice(lineStart, stop).split("\n");
      const changed = block.map((l) => (e.shiftKey ? l.replace(/^ {1,4}/, "") : IND + l));
      const text = changed.join("\n");
      const first = e.shiftKey ? -(block[0].length - changed[0].length) : IND.length;
      put(el, lineStart, stop, text, Math.max(lineStart, s + first), lineStart + text.length);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const line = value.slice(lineStart, s);
      let ind = line.match(/^ */)![0];
      if (/:\s*(#.*)?$/.test(line)) ind += IND;
      put(el, s, t, "\n" + ind);
      return;
    }
    if (e.key === "Backspace" && s === t && s > lineStart) {
      const before = value.slice(lineStart, s);
      if (/^ +$/.test(before)) { e.preventDefault(); const n = ((before.length - 1) % 4) + 1; put(el, s - n, s, ""); }
    }
  };

  return (
    <div className="flex overflow-hidden rounded-xl border-2 border-line bg-[#1e1f2b] font-mono text-[14px] leading-[1.6] text-[#e8e8f0] focus-within:border-brand">
      <div aria-hidden className="select-none bg-[#272838] px-2 py-2 text-right text-[#7d7f99]">
        {Array.from({ length: lines }, (_, i) => <div key={i} className={errorLine === i + 1 ? "rounded bg-bad px-1 text-white" : "px-1"}>{i + 1}</div>)}
      </div>
      <textarea ref={ta} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKey} readOnly={readOnly}
        spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" wrap="off" aria-label={label} data-testid="py-code"
        rows={lines} className="min-w-0 flex-1 resize-none overflow-x-auto overflow-y-hidden whitespace-pre bg-transparent px-3 py-2 outline-none" style={{ tabSize: 4 }} />
    </div>
  );
}

/** Read-only Python code with simple colouring (keywords, strings, numbers, comments), for examples and questions. */
export function PyCode({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-[#1e1f2b] px-4 py-3 font-mono text-[14px] leading-[1.6] text-[#e8e8f0]" data-testid="py-snippet">
      <code>{code.split("\n").map((l, i) => <div key={i}>{colour(l) }{l === "" ? "\u00a0" : null}</div>)}</code>
    </pre>
  );
}

const KW = new Set(["False", "None", "True", "and", "as", "break", "continue", "def", "elif", "else", "for", "from", "if", "import", "in", "is", "not", "or", "pass", "return", "while"]);
const FN = new Set(["print", "input", "int", "float", "str", "len", "range", "type", "round", "abs", "max", "min", "sum", "bool", "list", "sorted"]);

function colour(line: string) {
  const parts: React.ReactNode[] = [];
  const re = /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push(line.slice(last, m.index));
    const [t] = m;
    const cls = m[1] ? "text-[#8a8fb0] italic" : m[2] ? "text-[#a6e3a1]" : m[3] ? "text-[#fab387]" : KW.has(t) ? "text-[#cba6f7] font-bold" : FN.has(t) ? "text-[#89b4fa]" : "";
    parts.push(cls ? <span key={k++} className={cls}>{t}</span> : t);
    last = m.index + t.length;
  }
  if (last < line.length) parts.push(line.slice(last));
  return parts;
}
