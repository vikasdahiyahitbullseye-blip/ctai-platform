"use client";
import { useRef, useState } from "react";

const TYPE_BY_EXT: Record<string, string> = { pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", mp4: "video/mp4", webm: "video/webm" };

/**
 * A file-upload form for large files. With direct uploads on (s3 storage) the file goes from the browser straight to
 * storage, with a progress bar, and the form then posts only a ticket (op=direct). Otherwise it is an ordinary
 * multipart form post (op as given). `action` is the route that finishes the upload.
 */
export function DirectUploadForm({ action, direct, purpose, target, op, accept, buttonLabel, className, children }: {
  action: string; direct: boolean; purpose: "video" | "deck" | "computer-deck"; target: string; op: string; accept: string; buttonLabel: string; className?: string; children?: React.ReactNode;
}) {
  const form = useRef<HTMLFormElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ticket, setTicket] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (!direct || ticket) return; // plain post, or the ticket is in place and the form is finishing
    e.preventDefault();
    setError(null);
    const file = (e.currentTarget.elements.namedItem("file") as HTMLInputElement).files?.[0];
    if (!file) { setError("Choose a file first."); return; }
    try {
      // Some computers report no type for .pptx files (no Office installed): go by the extension then.
      const type = file.type || TYPE_BY_EXT[file.name.split(".").pop()?.toLowerCase() ?? ""] || "";
      const res = await fetch("/api/uploads/start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ purpose, target, filename: file.name, contentType: type, size: file.size }) });
      const start = (await res.json()) as { url?: string; ticket?: string; error?: string };
      if (!res.ok || !start.url || !start.ticket) throw new Error(start.error ?? "The upload could not start.");
      setProgress(0);
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", start.url!);
        xhr.setRequestHeader("Content-Type", type);
        xhr.upload.onprogress = (ev) => ev.lengthComputable && setProgress(Math.round((ev.loaded / ev.total) * 100));
        xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Storage refused the file (${xhr.status}).`)));
        xhr.onerror = () => reject(new Error("The upload failed. Check your connection and try again."));
        xhr.send(file);
      });
      setTicket(start.ticket);
      // Post the small form (ticket only) once React has put the ticket in it.
      setTimeout(() => { (form.current!.elements.namedItem("file") as HTMLInputElement).value = ""; form.current!.requestSubmit(); }, 0);
    } catch (err) {
      setProgress(null);
      setError((err as Error).message);
    }
  }

  return (
    <form ref={form} action={action} method="post" encType={direct ? undefined : "multipart/form-data"} onSubmit={onSubmit} className={className}>
      <input type="hidden" name="op" value={direct ? "direct" : op} />
      {direct && <input type="hidden" name="ticket" value={ticket} />}
      {children}
      <input type="file" name="file" accept={accept} required={!ticket} disabled={progress !== null && !error} className="text-sm" />
      <button className="rounded-xl bg-brand px-3 py-1.5 text-sm font-bold text-white disabled:opacity-50" disabled={progress !== null && !error}>
        {progress === null ? buttonLabel : progress < 100 ? `Uploading… ${progress}%` : "Saving…"}
      </button>
      {progress !== null && <progress value={progress} max={100} className="h-2 w-40" />}
      {error && <span className="text-sm font-bold text-bad" role="alert">{error}</span>}
    </form>
  );
}
