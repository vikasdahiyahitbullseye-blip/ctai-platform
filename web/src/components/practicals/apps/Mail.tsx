"use client";
// Email simulator: folders, reading pane, compose (To, Cc, Bcc, subject, attachments), reply, reply all, forward,
// delete and restore, report spam, drafts and a signature.
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { validEmail, type MailConfig, type MailState, type Msg, type Sent } from "@/lib/practicals/apps/mail";

type Folder = "inbox" | "sent" | "drafts" | "spam" | "trash";
type Draft = Sent & { show: boolean; ccOpen: boolean; idx?: number };
const empty: Draft = { to: [], cc: [], bcc: [], subject: "", body: "", attachments: [], kind: "new", show: true, ccOpen: false };
const list = (s: string) => s.split(/[,;]/).map((x) => x.trim()).filter(Boolean);

export default function Mail({ config, onChange }: AppProps<MailConfig, MailState>) {
  const [inbox, setInbox] = useState<string[]>(() => config.inbox.filter((m) => !m.spam).map((m) => m.id));
  const [spam, setSpam] = useState<string[]>(() => config.inbox.filter((m) => m.spam).map((m) => m.id));
  const [trash, setTrash] = useState<string[]>([]);
  const [read, setRead] = useState<string[]>([]);
  const [sent, setSent] = useState<Sent[]>([]);
  const [drafts, setDrafts] = useState<Sent[]>([]);
  const [events, setEvents] = useState<string[]>([]);
  const [signature, setSignature] = useState("");
  const [folder, setFolder] = useState<Folder>("inbox");
  const [open, setOpen] = useState<string | null>(null);
  const [openSent, setOpenSent] = useState<number | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [fields, setFields] = useState({ to: "", cc: "", bcc: "" });
  const [warn, setWarn] = useState<string | null>(null);
  const [settings, setSettings] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));
  const byId = (id: string) => config.inbox.find((m) => m.id === id)!;

  useEffect(() => { onChange({ sent, drafts, inbox, spam, trash, read, signature, events }); }, [sent, drafts, inbox, spam, trash, read, signature, events, onChange]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2500); return () => clearTimeout(t); }, [toast]);

  const sig = signature.trim() ? `\n\n-- \n${signature.trim()}` : "";
  const compose = (d: Partial<Draft>) => { const n = { ...empty, ...d, body: (d.body ?? "") + (d.kind && d.kind !== "new" ? "" : sig) }; setDraft(n); setFields({ to: n.to.join(", "), cc: n.cc.join(", "), bcc: n.bcc.join(", ") }); setWarn(null); };
  const quote = (m: Msg) => `\n\n${sig ? `${sig.trim()}\n\n` : ""}On ${m.date}, ${m.name} <${m.from}> wrote:\n> ${m.body.split("\n").join("\n> ")}`;
  const reply = (m: Msg, all: boolean) => {
    const others = all ? [...m.to, ...(m.cc ?? [])].filter((x) => x.toLowerCase() !== config.me.toLowerCase()) : [];
    compose({ to: [m.from], cc: others, kind: all ? "replyall" : "reply", ref: m.id, subject: m.subject.startsWith("Re:") ? m.subject : `Re: ${m.subject}`, body: quote(m), ccOpen: others.length > 0 }); ev(all ? "replyall" : "reply");
  };
  const forward = (m: Msg) => { compose({ kind: "forward", ref: m.id, subject: `Fwd: ${m.subject}`, attachments: [...(m.attachments ?? [])], body: `\n\n---------- Forwarded message ----------\nFrom: ${m.name} <${m.from}>\nSubject: ${m.subject}\n\n${m.body}` }); ev("forward"); };
  const send = (force = false) => {
    if (!draft) return;
    const to = list(fields.to), cc = list(fields.cc), bcc = list(fields.bcc);
    const bad = [...to, ...cc, ...bcc].filter((e) => !validEmail(e));
    if (!to.length) { setWarn("Add at least one person in To."); return; }
    if (bad.length) { setWarn(`This address is not valid: ${bad[0]}`); ev("badaddress"); return; }
    if (!draft.subject.trim() && !force) { setWarn("Your email has no subject. Add one, or click Send anyway."); ev("nosubject"); return; }
    const m: Sent = { to, cc, bcc, subject: draft.subject, body: draft.body, attachments: draft.attachments, kind: draft.kind, ref: draft.ref };
    setSent((x) => [...x, m]); if (draft.idx !== undefined) setDrafts((d) => d.filter((_, i) => i !== draft.idx));
    setDraft(null); setToast("✉️ Message sent."); ev("send"); if (draft.attachments.length) ev("attach");
  };
  const saveDraft = () => { if (!draft) return; const m: Sent = { to: list(fields.to), cc: list(fields.cc), bcc: list(fields.bcc), subject: draft.subject, body: draft.body, attachments: draft.attachments, kind: draft.kind, ref: draft.ref }; setDrafts((d) => (draft.idx !== undefined ? d.map((x, i) => (i === draft.idx ? m : x)) : [...d, m])); setDraft(null); ev("draft"); setToast("Saved to Drafts."); };
  const move = (id: string, to: Folder) => {
    setInbox((x) => x.filter((y) => y !== id)); setSpam((x) => x.filter((y) => y !== id)); setTrash((x) => x.filter((y) => y !== id));
    if (to === "inbox") setInbox((x) => [...x, id]); if (to === "spam") setSpam((x) => [...x, id]); if (to === "trash") setTrash((x) => [...x, id]);
    setOpen(null);
  };
  const ids = folder === "inbox" ? inbox : folder === "spam" ? spam : folder === "trash" ? trash : [];
  const msgs = ids.map(byId).sort((a, b) => b.date.localeCompare(a.date));
  const m = open ? byId(open) : null;
  const unread = inbox.filter((i) => !read.includes(i)).length;
  const B = "rounded border px-2 py-1 text-xs hover:bg-black/5";

  return (
    <div className="relative w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-white text-[#1b1b1b]" data-app="mail">
      <div className="flex items-center justify-between bg-[#0f6cbd] px-3 py-1.5 text-xs text-white"><span>✉️ SchoolMail · {config.myName} &lt;{config.me}&gt;</span><button type="button" onClick={() => setSettings(!settings)} data-testid="mail-settings">⚙ Settings</button></div>
      {settings && <div className="flex items-center gap-2 border-b bg-sky-50 p-2 text-xs"><b>Signature:</b><input value={signature} onChange={(e) => setSignature(e.target.value)} placeholder="e.g. Riya Sharma, Class 6B" className="flex-1 rounded border px-2 py-1" data-testid="mail-signature" /><button type="button" className={B} onClick={() => { setSettings(false); if (signature.trim()) ev("signature"); }}>Save</button></div>}
      <div className="flex h-[440px]">
        <nav className="w-36 shrink-0 space-y-1 border-r bg-[#f5f5f5] p-2 text-sm">
          <button type="button" onClick={() => compose({})} className="mb-2 w-full rounded-lg bg-[#0f6cbd] py-2 font-semibold text-white" data-testid="mail-compose">✏️ Compose</button>
          {([["inbox", "📥 Inbox", unread], ["sent", "📤 Sent", 0], ["drafts", "📝 Drafts", drafts.length], ["spam", "🚫 Spam", spam.length], ["trash", "🗑️ Trash", 0]] as [Folder, string, number][]).map(([f, n, c]) => (
            <button key={f} type="button" onClick={() => { setFolder(f); setOpen(null); setOpenSent(null); }} className={`flex w-full justify-between rounded px-2 py-1 text-left ${folder === f ? "bg-[#dbeafe] font-semibold" : "hover:bg-black/5"}`} data-folder={f}><span>{n}</span>{c > 0 && <span className="text-xs">{c}</span>}</button>
          ))}
        </nav>
        <div className="w-60 shrink-0 overflow-auto border-r">
          {folder === "sent" || folder === "drafts" ? (folder === "sent" ? sent : drafts).map((x, i) => (
            <button key={i} type="button" onClick={() => { if (folder === "drafts") { setDraft({ ...x, show: true, ccOpen: x.cc.length + x.bcc.length > 0, idx: i }); setFields({ to: x.to.join(", "), cc: x.cc.join(", "), bcc: x.bcc.join(", ") }); } else setOpenSent(i); }} className="block w-full border-b p-2 text-left text-xs hover:bg-black/5" data-sent={i}>
              <p className="truncate font-semibold">To: {x.to.join(", ") || "(no one)"}</p><p className="truncate">{x.subject || "(no subject)"}</p></button>
          )) : msgs.length === 0 ? <p className="p-3 text-xs text-gray-500">Nothing here.</p> : msgs.map((x) => (
            <button key={x.id} type="button" onClick={() => { setOpen(x.id); setRead((r) => (r.includes(x.id) ? r : [...r, x.id])); ev("read"); }} className={`block w-full border-b p-2 text-left text-xs ${open === x.id ? "bg-[#dbeafe]" : "hover:bg-black/5"}`} data-msg={x.id}>
              <p className={`truncate ${read.includes(x.id) ? "" : "font-bold"}`}>{x.name}</p><p className={`truncate ${read.includes(x.id) ? "" : "font-semibold"}`}>{x.attachments?.length ? "📎 " : ""}{x.subject}</p><p className="truncate text-gray-500">{x.body.slice(0, 50)}</p></button>
          ))}
        </div>
        <div className="min-w-0 flex-1 overflow-auto p-3 text-sm">
          {m && (<>
            <div className="mb-2 flex flex-wrap gap-1">
              {folder !== "trash" && folder !== "spam" && <><button type="button" className={B} onClick={() => reply(m, false)} data-testid="mail-reply">↩ Reply</button><button type="button" className={B} onClick={() => reply(m, true)} data-testid="mail-replyall">↩↩ Reply all</button><button type="button" className={B} onClick={() => forward(m)} data-testid="mail-forward">↪ Forward</button></>}
              {folder !== "trash" && <button type="button" className={B} onClick={() => { move(m.id, "trash"); ev("delete"); }} data-testid="mail-delete">🗑 Delete</button>}
              {folder === "inbox" && <button type="button" className={B} onClick={() => { move(m.id, "spam"); ev("spam"); setToast("Reported as spam."); }} data-testid="mail-spam">🚫 Report spam</button>}
              {(folder === "trash" || folder === "spam") && <button type="button" className={B} onClick={() => { move(m.id, "inbox"); ev(folder === "spam" ? "notspam" : "restore"); }} data-testid="mail-restore">📥 Move to Inbox</button>}
            </div>
            <h2 className="text-lg font-semibold">{m.subject}</h2>
            <p className="text-xs"><b>{m.name}</b> &lt;{m.from}&gt; · {m.date}</p>
            <p className="text-xs text-gray-500">To: {m.to.join(", ")}{m.cc?.length ? ` · Cc: ${m.cc.join(", ")}` : ""}</p>
            {folder === "spam" && <p className="mt-2 rounded bg-red-50 p-2 text-xs text-red-800">⚠️ This message is in Spam. Don&apos;t click its links or open its attachments.</p>}
            <p className="mt-3 whitespace-pre-wrap">{m.body}</p>
            {m.attachments?.length ? <div className="mt-3 flex gap-2">{m.attachments.map((a) => <span key={a} className="rounded border bg-gray-50 px-2 py-1 text-xs">📎 {a}</span>)}</div> : null}
          </>)}
          {openSent !== null && folder === "sent" && sent[openSent] && (() => { const x = sent[openSent]; return <><h2 className="text-lg font-semibold">{x.subject || "(no subject)"}</h2><p className="text-xs">To: {x.to.join(", ")}{x.cc.length ? ` · Cc: ${x.cc.join(", ")}` : ""}{x.bcc.length ? ` · Bcc: ${x.bcc.join(", ")}` : ""}</p><p className="mt-3 whitespace-pre-wrap">{x.body}</p>{x.attachments.map((a) => <span key={a} className="mr-2 mt-2 inline-block rounded border px-2 py-1 text-xs">📎 {a}</span>)}</>; })()}
          {!m && openSent === null && <p className="pt-20 text-center text-xs text-gray-400">Select a message to read it.</p>}
        </div>
      </div>
      {draft && (
        <div className="absolute bottom-0 right-3 z-10 w-[440px] rounded-t-lg border bg-white text-sm shadow-2xl" data-testid="mail-composer">
          <div className="flex justify-between rounded-t-lg bg-[#404040] px-3 py-1.5 text-xs text-white"><span>{draft.kind === "new" ? "New message" : draft.kind === "forward" ? "Forward" : draft.kind === "replyall" ? "Reply all" : "Reply"}</span><button type="button" onClick={() => { setDraft(null); ev("discard"); }} aria-label="Discard">✕</button></div>
          <div className="space-y-1 p-2">
            <div className="flex items-center gap-1 border-b"><span className="w-8 text-xs text-gray-500">To</span><input value={fields.to} onChange={(e) => setFields({ ...fields, to: e.target.value })} className="flex-1 py-1 outline-none" data-testid="mail-to" />{!draft.ccOpen && <button type="button" className="text-xs text-[#0f6cbd]" onClick={() => setDraft({ ...draft, ccOpen: true })} data-testid="mail-ccbcc">Cc Bcc</button>}</div>
            {draft.ccOpen && <><div className="flex items-center gap-1 border-b"><span className="w-8 text-xs text-gray-500">Cc</span><input value={fields.cc} onChange={(e) => setFields({ ...fields, cc: e.target.value })} className="flex-1 py-1 outline-none" data-testid="mail-cc" /></div>
              <div className="flex items-center gap-1 border-b"><span className="w-8 text-xs text-gray-500">Bcc</span><input value={fields.bcc} onChange={(e) => setFields({ ...fields, bcc: e.target.value })} className="flex-1 py-1 outline-none" data-testid="mail-bcc" /></div></>}
            <input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} placeholder="Subject" className="w-full border-b py-1 outline-none" data-testid="mail-subject" />
            <textarea value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} rows={6} className="w-full resize-none py-1 outline-none" data-testid="mail-body" />
            {draft.attachments.length > 0 && <div className="flex flex-wrap gap-1">{draft.attachments.map((a) => <span key={a} className="rounded border bg-gray-50 px-2 text-xs">📎 {a} <button type="button" onClick={() => setDraft({ ...draft, attachments: draft.attachments.filter((x) => x !== a) })}>×</button></span>)}</div>}
            {warn && <p className="rounded bg-amber-50 p-1.5 text-xs text-amber-900" data-testid="mail-warn">{warn} {warn.includes("subject") && <button type="button" className="underline" onClick={() => send(true)} data-testid="mail-sendanyway">Send anyway</button>}</p>}
            <div className="flex items-center gap-2">
              <button type="button" className="rounded-full bg-[#0f6cbd] px-4 py-1.5 font-semibold text-white" onClick={() => send()} data-testid="mail-send">Send</button>
              <select value="" onChange={(e) => { if (e.target.value && !draft.attachments.includes(e.target.value)) setDraft({ ...draft, attachments: [...draft.attachments, e.target.value] }); }} className="rounded border text-xs" data-testid="mail-attach"><option value="">📎 Attach a file</option>{(config.files ?? []).map((f) => <option key={f} value={f}>{f}</option>)}</select>
              <button type="button" className="ml-auto text-xs text-gray-600 underline" onClick={saveDraft} data-testid="mail-savedraft">Save draft</button>
            </div>
          </div>
        </div>
      )}
      {toast && <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-gray-900 px-4 py-1.5 text-xs text-white">{toast}</p>}
    </div>
  );
}
