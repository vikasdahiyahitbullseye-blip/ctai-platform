"use client";
// A pretend sign-up page for a made-up student: build a strong password and switch on two-step verification.
// The password never leaves this page; only the yes/no checks are reported.
import { useEffect, useMemo, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import type { PasswordConfig, PasswordState } from "@/lib/practicals/apps/password";

const COMMON = ["password", "123456", "qwerty", "abc123", "111111", "iloveyou", "admin", "welcome", "letmein", "12345678"];

export default function Password({ config, onChange }: AppProps<PasswordConfig, PasswordState>) {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);
  const [twoStep, setTwoStep] = useState(false);
  const [hint, setHint] = useState("");
  const [shared, setShared] = useState(false);
  const s = useMemo(() => {
    const low = pw.toLowerCase();
    const personal = [config.name, config.birthYear, config.pet, config.school].some((x) => x && low.includes(x.toLowerCase()));
    const common = COMMON.some((c) => low.includes(c));
    const kinds = [/[A-Z]/.test(pw), /[a-z]/.test(pw), /\d/.test(pw), /[^A-Za-z0-9\s]/.test(pw)];
    const words = pw.split(/[^A-Za-z]+/).filter((w) => w.length >= 3).length;
    let score = (pw.length >= 8 ? 1 : 0) + (pw.length >= 12 ? 1 : 0) + (kinds.filter(Boolean).length >= 3 ? 1 : 0) + (kinds.every(Boolean) ? 1 : 0);
    if (personal || common) score = Math.min(score, 1);
    return { length: pw.length, upper: kinds[0], lower: kinds[1], digit: kinds[2], symbol: kinds[3], personal, common, words, score: score as PasswordState["score"] };
  }, [pw, config]);
  const hintSet = hint.trim().length > 0 && !hint.toLowerCase().includes(pw.toLowerCase().slice(0, 4) || "\u0000");
  useEffect(() => { onChange({ ...s, saved, twoStep, hintSet, shared }); }, [s, saved, twoStep, hintSet, shared, onChange]);
  const label = ["Very weak", "Weak", "Fair", "Good", "Strong"][s.score];
  const tone = ["bg-bad", "bg-bad", "bg-warn", "bg-brand", "bg-good"][s.score];
  const rule = (ok: boolean, text: string) => <li className={ok ? "text-good" : "text-muted"}>{ok ? "✓" : "○"} {text}</li>;
  return (
    <div className="mx-auto max-w-xl space-y-4 p-3" data-app="password">
      <div className="rounded-xl bg-surface-2 p-3 text-sm">
        You are helping <strong>{config.name}</strong> (born {config.birthYear}, pet dog <strong>{config.pet}</strong>, studies at {config.school}) make an account on a learning site.
      </div>
      <div className="space-y-2 rounded-2xl border-2 border-line p-4">
        <p className="font-display text-lg font-bold">Create your account</p>
        <label className="block text-sm font-semibold">Username<input readOnly value={`${config.name.toLowerCase()}_learns`} className="mt-1 w-full rounded-lg border border-line bg-surface-2 px-3 py-2" /></label>
        <label className="block text-sm font-semibold">Password
          <span className="mt-1 flex gap-2">
            <input type={show ? "text" : "password"} value={pw} onChange={(e) => { setPw(e.target.value); setSaved(false); }} autoComplete="off" className="w-full rounded-lg border border-line bg-surface px-3 py-2 font-mono" data-testid="pw-input" />
            <button type="button" onClick={() => setShow(!show)} className="rounded-lg border border-line px-3 text-sm">{show ? "Hide" : "Show"}</button>
          </span>
        </label>
        <div className="h-2.5 overflow-hidden rounded-full bg-surface-2"><div className={`h-full transition-all ${tone}`} style={{ width: `${(s.score / 4) * 100}%` }} /></div>
        <p className="text-sm font-bold" data-testid="pw-strength">Strength: {pw ? label : "—"}</p>
        <ul className="grid gap-0.5 text-sm sm:grid-cols-2">
          {rule(s.length >= 12, "12 or more characters")}{rule(s.upper, "A capital letter")}{rule(s.lower, "A small letter")}
          {rule(s.digit, "A number")}{rule(s.symbol, "A symbol like ! # @")}{rule(!!pw && !s.personal && !s.common, "No name, birthday, pet or common word")}
        </ul>
        {(s.personal || s.common) && pw && <p className="rounded-lg bg-bad-soft p-2 text-sm">⚠️ {s.personal ? "It contains personal details that others could guess." : "It contains a very common password."}</p>}
        <label className="block text-sm font-semibold">Password hint (optional)<input value={hint} onChange={(e) => setHint(e.target.value)} placeholder="Something only you would understand" className="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2" /></label>
        <button type="button" onClick={() => setSaved(true)} disabled={!pw} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-50" data-testid="pw-save">Create account</button>
        {saved && <p className="text-sm font-semibold text-good">Account created.</p>}
      </div>
      <div className="space-y-2 rounded-2xl border-2 border-line p-4">
        <p className="font-semibold">Security settings</p>
        <label className="flex items-center justify-between gap-3 text-sm">Two-step verification (a code is sent to a parent&apos;s phone)
          <input type="checkbox" checked={twoStep} onChange={(e) => setTwoStep(e.target.checked)} className="h-5 w-5" data-testid="pw-2step" /></label>
        <button type="button" onClick={() => setShared(true)} className="rounded-lg border border-line px-3 py-1.5 text-sm">📤 Send my password to my best friend</button>
        {shared && <p className="rounded-lg bg-bad-soft p-2 text-sm">⚠️ Never share a password, even with a best friend. Only a parent or guardian may know it.</p>}
      </div>
    </div>
  );
}
