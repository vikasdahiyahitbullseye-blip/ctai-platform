// Helpers for the CBSE-kind engines (kinds/*.ts). Each engine copies a kind of question that the CBSE handbook asks
// in particular chapters (its `at` list), with new numbers every time. Answers are computed — usually by trying every
// possibility — so the key is right by construction, and the wrong options are checked to differ from it.
import type { Engine, Problem, Val } from "../core";
import type { D } from "../core";
export { int, pick, sample, fmt, NAMES, DAYS, MONTHS, sol, near, cap, ord, gcd, plain, rupees, withUnit, hm, timeAccept, dur } from "../core";
export type { Engine, Problem, Val, D };

/** Builds an engine for CT chapters (the default) with its chapter list. */
export const kind = (e: Omit<Engine, "tags" | "part"> & { part?: "CT" | "AI"; at: Record<number, string[]> }): Engine => ({ part: "CT", tags: ["any"], ...e });

/** All arrangements of the items. */
export function perms<T>(a: T[]): T[][] {
  if (a.length <= 1) return [a];
  return a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p]));
}
/** All ways to choose k of the items (order does not matter). */
export function choose<T>(a: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (a.length < k) return [];
  const [h, ...t] = a;
  return [...choose(t, k - 1).map((c) => [h, ...c]), ...choose(t, k)];
}
export const range = (a: number, b: number) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
export const digits = (n: number) => String(n).split("").map(Number);
export const digitSum = (n: number) => digits(Math.abs(n)).reduce((s, x) => s + x, 0);
export const isPrime = (n: number) => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
export const isSquare = (n: number) => n >= 0 && Number.isInteger(Math.sqrt(n));
export const isCube = (n: number) => n >= 0 && Math.round(Math.cbrt(n)) ** 3 === n;
export const isPal = (n: number) => String(n) === String(n).split("").reverse().join("");
export const factors = (n: number) => range(1, n).filter((k) => n % k === 0);
export const lcm = (a: number, b: number) => (a / gcdN(a, b)) * b;
export const gcdN = (a: number, b: number): number => (b ? gcdN(b, a % b) : Math.abs(a));
/** "a, b, c and d". */
export const list = (xs: (string | number)[]) => (xs.length <= 1 ? String(xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/** Shuffles a copy. */
export function shuffle<T>(r: () => number, a: readonly T[]): T[] {
  const c = [...a];
  for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
  return c;
}
/** Text wrong answers: distinct from the answer and each other. */
export const others = (answer: Val, cands: Val[]) => [...new Set(cands.map(String))].filter((c) => c !== String(answer));

/** English names of numbers 0–999 (for spelling questions). */
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
export function numName(n: number): string {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : "");
  return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${numName(n % 100)}` : ""}`;
}
/** Letters only (no spaces or hyphens). */
export const lettersOf = (s: string) => s.replace(/[^a-z]/gi, "").toUpperCase();

/** Checks a problem before it is used: the answer is not among the wrong answers, and options are distinct. */
export function ok(p: Problem | null): Problem | null {
  if (!p) return null;
  const show = p.show ?? ((v: Val) => String(v));
  const a = show(p.answer);
  if (p.wrong.some((w) => show(w) === a)) p.wrong = p.wrong.filter((w) => show(w) !== a);
  return p;
}
export const D3 = (d: D) => d;
