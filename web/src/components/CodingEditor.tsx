"use client";
// The Scratch Lab editor: the open-source Scratch 3 editor (public/scratch-editor) in a frame, with Save, autosave every
// minute while there are changes, and a warning before leaving with unsaved work. Read-only when `canSave` is false.
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Msg = { source?: string; type?: string; blob?: Blob; message?: string; id?: number };

export function CodingEditor({ projectId, hasFile, canSave, starterUrl, player = false, handIn }: { projectId: string; hasFile: boolean; canSave: boolean; starterUrl?: string; player?: boolean; handIn?: () => Promise<void> }) {
  const router = useRouter();
  const frame = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "saving" | "saved" | "error">("loading");
  const [dirty, setDirty] = useState(false);
  const [note, setNote] = useState("");
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const waiting = useRef(new Map<number, (b: Blob | null, err?: string) => void>());
  const seq = useRef(0);
  const src = hasFile ? `/api/coding/projects/${projectId}/file` : starterUrl;
  // fixed at first render, so refreshing the page after a save does not reload the editor
  const [url] = useState(() => `/scratch-editor/index.html?${new URLSearchParams({ ...(src ? { src } : {}), ...(player ? { player: "1" } : {}) })}`);
  const [handing, setHanding] = useState(false);
  // the editor needs about 1,100 px of width: "Full screen" gives it the whole window
  const [full, setFull] = useState(false);
  useEffect(() => {
    if (!full) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setFull(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [full]);

  useEffect(() => {
    const on = (e: MessageEvent<Msg>) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow || e.data?.source !== "coding-lab") return;
      const m = e.data;
      if (m.type === "ready" && !src) setState("ready");
      if (m.type === "loaded") { setState("ready"); setDirty(false); }
      if (m.type === "load-failed") { setState("error"); setNote(`The program could not be opened (${m.message}).`); }
      if (m.type === "changed") setDirty(true);
      if ((m.type === "saved" || m.type === "save-failed") && m.id !== undefined) { waiting.current.get(m.id)?.(m.blob ?? null, m.message); waiting.current.delete(m.id); }
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, [src]);

  const save = useCallback(async () => {
    if (!canSave || !frame.current?.contentWindow) return false;
    setState("saving"); setNote("");
    const id = ++seq.current;
    const blob = await new Promise<Blob | null>((resolve) => {
      waiting.current.set(id, (b, err) => { if (err) setNote(err); resolve(b); });
      frame.current!.contentWindow!.postMessage({ source: "coding-lab-host", type: "save", id }, location.origin);
      setTimeout(() => { if (waiting.current.delete(id)) resolve(null); }, 20000);
    });
    if (!blob) { setState("error"); setNote((n) => n || "The editor did not answer. Try again."); return false; }
    const res = await fetch(`/api/coding/projects/${projectId}/file`, { method: "PUT", body: blob, headers: { "Content-Type": "application/x.scratch.sb3" } }).catch(() => null);
    const out = res ? await res.json().catch(() => ({})) : {};
    if (!res?.ok) { setState("error"); setNote(out.error ?? "Could not save — check your connection and try again."); return false; }
    setDirty(false); setState("saved"); setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    if (!hasFile) router.refresh();
    return true;
  }, [canSave, projectId, hasFile, router]);

  const doHandIn = async () => {
    if (!handIn || !confirm("Hand in your program? You can't change it after handing in, unless your teacher returns it.")) return;
    setHanding(true);
    const ok = await save();
    if (ok) { await handIn(); router.refresh(); }
    setHanding(false);
  };

  // autosave once a minute while there are unsaved changes
  useEffect(() => {
    if (!canSave || !dirty) return;
    const t = setTimeout(() => { void save(); }, 60_000);
    return () => clearTimeout(t);
  }, [dirty, canSave, save]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (canSave && dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, canSave]);

  return (
    <div className={full ? "fixed inset-0 z-[60] flex flex-col gap-2 bg-surface p-2" : "space-y-2"} data-testid="coding-editor">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {canSave ? (
          <button type="button" onClick={() => void save()} disabled={state === "loading" || state === "saving"} data-testid="coding-save"
            className="rounded-xl bg-brand px-4 py-2 font-bold text-white shadow-[0_3px_0_var(--brand-ink)] disabled:opacity-50">
            {state === "saving" ? "Saving…" : "💾 Save"}
          </button>
        ) : <span className="rounded-full bg-surface-2 px-3 py-1 font-semibold">👀 View only — run it with the green flag</span>}
        {canSave && handIn && (
          <button type="button" onClick={() => void doHandIn()} disabled={state === "loading" || handing} data-testid="coding-handin"
            className="rounded-xl border-2 border-brand px-4 py-1.5 font-bold text-brand disabled:opacity-50">{handing ? "Handing in…" : "📤 Save and hand in"}</button>
        )}
        <button type="button" onClick={() => setFull((f) => !f)} data-testid="coding-full"
          className="rounded-xl border border-line px-3 py-1.5 font-semibold hover:bg-surface-2">{full ? "↙ Exit full screen" : "⛶ Full screen"}</button>
        <span className="text-muted" data-testid="coding-status" aria-live="polite">
          {state === "loading" ? "Opening the editor…" : state === "error" ? `⚠ ${note}` : canSave ? (dirty ? "Unsaved changes (saved automatically every minute)" : savedAt ? `All changes saved at ${savedAt}` : "No changes yet") : ""}
        </span>
      </div>
      <iframe ref={frame} src={url} title="Scratch Lab editor" data-testid="coding-frame"
        className={full ? "block w-full flex-1 rounded-xl border border-line bg-white" : "block h-[calc(100vh-220px)] min-h-[560px] w-full rounded-2xl border-2 border-line bg-white"}
        allow="microphone; camera; fullscreen" />
    </div>
  );
}
