// Teacher controls for what a section's students can open: an "always open" switch and per-item open/close buttons.
import { setAlwaysOpen, setUnlock } from "@/app/actions/unlocks";
import type { UnlockKind } from "@/lib/unlocks";

const WORD: Record<UnlockKind, { all: string; each: string }> = {
  CODING_TEST: { all: "All tests open all the time", each: "I open each test" },
  PYTHON_TEST: { all: "All tests open all the time", each: "I open each test" },
  PROJECT: { all: "All projects open all the time", each: "I open each project" },
};

/** Two-way switch: everything open all the time, or only what the teacher opens. */
export function AlwaysOpenSwitch({ sectionId, kind, on }: { sectionId: string; kind: UnlockKind; on: boolean }) {
  const seg = (active: boolean) => `px-3 py-1.5 text-sm font-semibold ${active ? "bg-brand text-white" : "bg-surface text-ink-2 hover:bg-surface-2"}`;
  return (
    <div className="inline-flex overflow-hidden rounded-full border-2 border-brand" role="group" data-testid={`always-${kind}`}>
      <form action={setAlwaysOpen.bind(null, sectionId, kind, true)}><button className={seg(on)} aria-pressed={on}>{WORD[kind].all}</button></form>
      <form action={setAlwaysOpen.bind(null, sectionId, kind, false)}><button className={seg(!on)} aria-pressed={!on}>{WORD[kind].each}</button></form>
    </div>
  );
}

/** Opens or closes one test or project for a section. */
export function UnlockButton({ sectionId, kind, refKey, open, label }: { sectionId: string; kind: UnlockKind; refKey: string; open: boolean; label?: string }) {
  return (
    <form action={setUnlock.bind(null, sectionId, kind, refKey, !open)} className="inline">
      <button data-testid={`unlock-${refKey}`} className={`rounded-full border-2 px-3 py-1 text-sm font-semibold ${open ? "border-good bg-good-soft text-good" : "border-line bg-surface text-ink-2 hover:border-brand"}`}
        title={open ? "Open for students — click to close" : "Closed — click to open for students"}>
        {open ? "🔓" : "🔒"} {label ?? (open ? "Open — close it" : "Closed — open it")}
      </button>
    </form>
  );
}
