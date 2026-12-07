"use client";
// Keyboard practice: type each line exactly as shown. An on-screen keyboard lights up the next key and the
// special keys (Shift, Caps Lock, Backspace, Enter, Tab, Space bar, arrows) are counted.
import { useEffect, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { TypingConfig, TypingState } from "@/lib/practicals/apps/typing";

const ROWS = [
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
  ["Tab", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "\\"],
  ["Caps", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'", "Enter"],
  ["Shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", "Shift"],
  ["Space"],
];
const SHIFTED: Record<string, string> = { "!": "1", "@": "2", "#": "3", $: "4", "%": "5", "^": "6", "&": "7", "*": "8", "(": "9", ")": "0", _: "-", "+": "=", "?": "/", ":": ";", '"': "'", "<": ",", ">": "." };

export default function Typing({ config, onChange }: AppProps<TypingConfig, TypingState>) {
  const [text, setText] = useState("");
  const [count, setCount] = useState({ backspaces: 0, enters: 0, shift: false, caps: false, tab: false, arrows: false, space: false });
  const ref = useRef<HTMLTextAreaElement>(null);
  const typed = text.split("\n");
  useEffect(() => { onChange({ typed, lines: config.lines, ...count }); }, [text, count, config.lines, onChange]); // eslint-disable-line react-hooks/exhaustive-deps
  const cur = typed.length - 1;
  const target = config.lines.find((l) => !typed.includes(l)) ?? "";
  const line = typed[cur] ?? "";
  const nextChar = target.startsWith(line) ? target[line.length] : undefined;
  const needKey = nextChar == null ? (target && line === target ? "Enter" : line && !target.startsWith(line) ? "Backspace" : undefined)
    : nextChar === " " ? "Space" : SHIFTED[nextChar] ?? nextChar.toLowerCase();
  const needShift = nextChar != null && (SHIFTED[nextChar] != null || /[A-Z]/.test(nextChar));
  const key = (e: React.KeyboardEvent) => {
    setCount((c) => ({
      backspaces: c.backspaces + (e.key === "Backspace" ? 1 : 0), enters: c.enters + (e.key === "Enter" ? 1 : 0),
      shift: c.shift || (e.shiftKey && e.key.length === 1), caps: c.caps || e.key === "CapsLock" || e.getModifierState("CapsLock"),
      tab: c.tab || e.key === "Tab", arrows: c.arrows || e.key.startsWith("Arrow"), space: c.space || e.key === " ",
    }));
    if (e.key === "Tab") { e.preventDefault(); const el = e.currentTarget as HTMLTextAreaElement; const at = el.selectionStart; setText((t) => t.slice(0, at) + "    " + t.slice(at)); }
  };
  return (
    <div className="space-y-3 p-2" data-app="typing">
      <p className="font-semibold">{config.prompt}</p>
      <ol className="space-y-1 rounded-xl bg-surface-2 p-3 font-mono text-sm">
        {config.lines.map((l, i) => <li key={i} className={typed.includes(l) ? "text-good" : ""}>{typed.includes(l) ? "✓ " : `${i + 1}. `}{l}</li>)}
      </ol>
      <textarea ref={ref} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={key} rows={Math.max(4, config.lines.length + 1)} spellCheck={false}
        placeholder="Click here and start typing. Press Enter after each line." className="w-full rounded-xl border-2 border-line bg-surface p-3 font-mono text-base focus:border-brand focus:outline-none" data-testid="typing-box" />
      {target && line && !target.startsWith(line) && <p className="text-sm font-semibold text-bad">Oops: this line has a mistake. Use Backspace to fix it.</p>}
      <div className="hidden select-none space-y-1 rounded-xl bg-surface-2 p-2 md:block" aria-hidden>
        {ROWS.map((r, i) => (
          <div key={i} className="flex justify-center gap-1">
            {r.map((k, j) => {
              const lit = k.toLowerCase() === needKey || (k === "Space" && needKey === "Space") || (k === "Shift" && needShift) || (k === needKey);
              const wide = k === "Space" ? "w-72" : k.length > 1 ? "w-20" : "w-9";
              return <span key={j} className={`flex h-9 ${wide} items-center justify-center rounded-md border text-xs font-semibold ${lit ? "border-brand bg-brand text-white" : "border-line bg-surface"}`}>{k === "Space" ? "Space bar" : k}</span>;
            })}
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">Backspace used {count.backspaces}× · Enter {count.enters}×{count.shift ? " · Shift ✓" : ""}{count.caps ? " · Caps Lock ✓" : ""}</p>
    </div>
  );
}
