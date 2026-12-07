// Computer practicals: a simulated app plus tasks that are checked automatically against the app's state.
// Definitions are plain data and pure check functions, so the same file is used by the client (to tick tasks)
// and the server (to know which task ids exist).

export const APP_KEYS = [
  "sorter", "order", "spot", "binary", "password", "robot",
  "mouse", "typing", "desktop", "files",
  "paint", "writer", "slides", "sheet",
  "browser", "mail", "html", "db",
] as const;
export type AppKey = (typeof APP_KEYS)[number];

export type Task = {
  id: string;
  /** What the student must do. Text may use **bold** and `code`. */
  text: string;
  /** Shown when the student asks for a hint. */
  hint?: string;
  /** True once the app's state shows the task is done. The state type depends on the app. */
  check: (s: never) => boolean;
};

export type Practical = {
  /** Unique within the unit, e.g. "paint-house". */
  id: string;
  /** "<module>-<part>", e.g. "office-1A". */
  unit: string;
  /** The lesson (1-based) the practical belongs to. */
  lesson: number;
  title: string;
  /** One sentence: what the student will do. */
  goal: string;
  app: AppKey;
  /** App-specific starting data (plain JSON). */
  config?: unknown;
  tasks: Task[];
};

/** Makes a task with a typed check function. */
export const task = <S>(id: string, text: string, check: (s: S) => boolean, hint?: string): Task =>
  ({ id, text, hint, check: check as (s: never) => boolean });

/** Runs a task's check safely (a check that throws counts as not done). */
export function passes(t: Task, state: unknown): boolean {
  try { return !!(t.check as (s: unknown) => boolean)(state); } catch { return false; }
}

/** Props every simulated app receives. */
export type AppProps<C, S> = { config: C; onChange: (s: S) => void };

/** Lower-case and squash spaces, for forgiving text comparisons. */
export const norm = (s: string | undefined | null) => (s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
