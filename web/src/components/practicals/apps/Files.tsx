"use client";
// File Explorer simulator: navigate folders, create/rename/copy/cut/paste/delete, Recycle Bin (restore, empty),
// sort, details view, file name extensions, search, open and save text files, and (cloud mode) sharing.
import { useEffect, useMemo, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { extOf, pathOf, type FileItem, type FilesConfig, type FilesState } from "@/lib/practicals/apps/files";

const ICON: Record<string, string> = { txt: "📄", docx: "📘", xlsx: "📗", pptx: "📙", jpg: "🖼️", png: "🖼️", mp3: "🎵", mp4: "🎬", pdf: "📕", html: "🌐", zip: "🗜️", exe: "⚙️" };
const TYPE: Record<string, string> = { txt: "Text Document", docx: "Word Document", xlsx: "Excel Worksheet", pptx: "PowerPoint Presentation", jpg: "JPEG image", png: "PNG image", mp3: "MP3 audio", mp4: "MP4 video", pdf: "PDF document", html: "HTML document", zip: "Compressed folder", exe: "Application" };
const today = () => new Date().toISOString().slice(0, 10);
let seq = 0;
const newId = () => `n${Date.now().toString(36)}${(seq++).toString(36)}`;

export default function Files({ config, onChange }: AppProps<FilesConfig, FilesState>) {
  const [items, setItems] = useState<FileItem[]>(() => config.items.map((i) => ({ ...i })));
  const [bin, setBin] = useState<FileItem[]>([]);
  const [cwd, setCwd] = useState<string>(config.start ?? config.items.find((i) => i.folder && !i.parent)?.id ?? "");
  const [hist, setHist] = useState<string[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [clip, setClip] = useState<{ mode: "copy" | "cut"; id: string } | null>(null);
  const [view, setView] = useState<"icons" | "details">("icons");
  const [sort, setSort] = useState<FilesState["sort"]>("name");
  const [desc, setDesc] = useState(false);
  const [showExt, setShowExt] = useState(false);
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState<string[]>([]);
  const [opened, setOpened] = useState<string[]>([]);
  const [editor, setEditor] = useState<{ id: string; text: string } | null>(null);
  const [share, setShare] = useState<{ id: string; email: string; role: "view" | "edit" } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));

  const isBin = cwd === "BIN";
  const kids = (pid: string | null) => items.filter((i) => i.parent === pid);
  const subtree = (id: string): string[] => [id, ...kids(id).flatMap((k) => subtree(k.id))];
  const searchHits = useMemo(() => {
    if (!search.trim() || isBin) return [] as string[];
    const under = new Set(subtree(cwd));
    return items.filter((i) => under.has(i.id) && i.id !== cwd && i.name.toLowerCase().includes(search.toLowerCase())).map((i) => i.id);
  }, [search, items, cwd, isBin]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    onChange({ items, bin, cwd: isBin ? "Recycle Bin" : pathOf(items, cwd), view, sort, desc, showExt, search, searchHits: searchHits.map((id) => pathOf(items, id)), events, opened });
  }, [items, bin, cwd, isBin, view, sort, desc, showExt, search, searchHits, events, opened, onChange]);

  const unique = (name: string, parent: string | null, skip?: string) => {
    const taken = new Set(items.filter((i) => i.parent === parent && i.id !== skip).map((i) => i.name.toLowerCase()));
    if (!taken.has(name.toLowerCase())) return name;
    const dot = name.lastIndexOf(".");
    const [base, ext] = dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
    for (let n = 2; ; n++) { const c = `${base} (${n})${ext}`; if (!taken.has(c.toLowerCase())) return c; }
  };
  const go = (id: string) => { setHist((h) => [...h, cwd]); setCwd(id); setSel(null); setSearch(""); };
  const create = (folder: boolean) => {
    if (isBin) return;
    const name = unique(folder ? "New folder" : "New Text Document.txt", cwd);
    const it: FileItem = { id: newId(), name, folder, parent: cwd, size: 0, date: today(), text: folder ? undefined : "" };
    setItems((x) => [...x, it]); setSel(it.id); setRenaming(it.id); setDraft(folder || showExt ? name : name.replace(/\.txt$/, "")); ev(folder ? "newfolder" : "newfile");
  };
  const commitRename = () => {
    if (!renaming) return;
    const it = items.find((i) => i.id === renaming);
    let name = draft.trim().replace(/[\\/:*?"<>|]/g, "");
    if (it && name) {
      if (!it.folder && !showExt && extOf(it.name) && !name.toLowerCase().endsWith(`.${extOf(it.name)}`)) name = `${name}.${extOf(it.name)}`;
      name = unique(name, it.parent, it.id);
      if (name !== it.name) { setItems((x) => x.map((i) => (i.id === it.id ? { ...i, name } : i))); ev("rename"); }
    }
    setRenaming(null);
  };
  const startRename = () => { const it = items.find((i) => i.id === sel); if (!it || isBin) return; setRenaming(it.id); setDraft(showExt || it.folder ? it.name : it.name.replace(/\.[^.]+$/, "")); };
  const del = () => {
    if (!sel) return;
    if (isBin) { setBin((b) => b.filter((i) => i.id !== sel)); setSel(null); ev("deleteForever"); return; }
    const ids = new Set(subtree(sel));
    const moved = items.filter((i) => ids.has(i.id));
    setItems((x) => x.filter((i) => !ids.has(i.id))); setBin((b) => [...b, ...moved]); setSel(null); ev("delete"); setMsg("Moved to the Recycle Bin.");
  };
  const restore = () => {
    if (!sel || !isBin) return;
    const it = bin.find((i) => i.id === sel); if (!it) return;
    const binIds = new Set(bin.map((b) => b.id));
    const group = (id: string): FileItem[] => [bin.find((b) => b.id === id)!, ...bin.filter((b) => b.parent === id).flatMap((b) => group(b.id))];
    const back = group(it.id).filter(Boolean);
    const parentOk = !it.parent || items.some((i) => i.id === it.parent);
    setItems((x) => [...x, ...back.map((b) => (b.id === it.id && !parentOk ? { ...b, parent: items.find((i) => !i.parent)?.id ?? null } : b))]);
    setBin((b) => b.filter((x) => !back.some((r) => r.id === x.id) && binIds.has(x.id))); setSel(null); ev("restore"); setMsg(`Restored “${it.name}”.`);
  };
  const paste = () => {
    if (!clip || isBin) return;
    const src = items.find((i) => i.id === clip.id); if (!src) return;
    if (clip.mode === "cut") {
      if (subtree(src.id).includes(cwd)) { setMsg("You cannot move a folder into itself."); return; }
      setItems((x) => x.map((i) => (i.id === src.id ? { ...i, parent: cwd, name: unique(i.name, cwd, i.id) } : i))); setClip(null); ev("paste-move"); setMsg(`Moved “${src.name}”.`);
    } else {
      const map = new Map<string, string>(); subtree(src.id).forEach((id) => map.set(id, newId()));
      const copies = subtree(src.id).map((id) => { const o = items.find((i) => i.id === id)!; return { ...o, id: map.get(id)!, parent: id === src.id ? cwd : map.get(o.parent!)!, name: id === src.id ? unique(o.name, cwd) : o.name, sharedWith: undefined }; });
      setItems((x) => [...x, ...copies]); ev("paste-copy"); setMsg(`Copied “${src.name}”.`);
    }
  };
  const openItem = (it: FileItem) => {
    if (it.folder) return go(it.id);
    setOpened((o) => (o.includes(it.name) ? o : [...o, it.name]));
    if (extOf(it.name) === "txt" || extOf(it.name) === "html") setEditor({ id: it.id, text: it.text ?? "" }); else setMsg(`Opened “${it.name}” in its app.`);
  };
  const key = (e: React.KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (renaming || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "F2") { e.preventDefault(); startRename(); }
    else if (e.key === "Delete") del();
    else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "n") { e.preventDefault(); create(true); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c" && sel) { setClip({ mode: "copy", id: sel }); ev("copy"); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "x" && sel) { setClip({ mode: "cut", id: sel }); ev("cut"); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v") paste();
  };

  const list = (isBin ? bin.filter((b) => !bin.some((p) => p.id === b.parent)) : search.trim() ? items.filter((i) => searchHits.includes(i.id)) : kids(cwd));
  const sorted = [...list].sort((a, b) => {
    if (a.folder !== b.folder) return a.folder ? -1 : 1;
    const k = sort === "date" ? a.date.localeCompare(b.date) : sort === "size" ? a.size - b.size : sort === "type" ? extOf(a.name).localeCompare(extOf(b.name)) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name, undefined, { numeric: true });
    return desc ? -k : k;
  });
  const shown = (it: FileItem) => (it.folder || showExt ? it.name : it.name.replace(/\.[^.]+$/, ""));
  const icon = (it: FileItem) => (it.folder ? "📁" : ICON[extOf(it.name)] ?? "📄");
  const tops = items.filter((i) => i.folder && !i.parent);
  const tb = "rounded px-2 py-1 text-xs hover:bg-surface-2 disabled:opacity-40";

  return (
    <div ref={boxRef} tabIndex={0} onKeyDown={key} className="w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-surface text-ink outline-none" data-app="files" onClick={() => setMsg(null)}>
      <div className="flex items-center justify-between bg-surface-2 px-3 py-1.5 text-xs font-semibold"><span>📁 {config.cloud ? "Cloud Drive" : "File Explorer"}</span><span>—  ☐  ✕</span></div>
      <div className="flex flex-wrap items-center gap-1 border-b border-line px-2 py-1.5">
        <button type="button" className={tb} disabled={!hist.length} onClick={() => { setCwd(hist[hist.length - 1]); setHist((h) => h.slice(0, -1)); setSel(null); }} aria-label="Back">←</button>
        <button type="button" className={tb} disabled={isBin || !items.find((i) => i.id === cwd)?.parent} onClick={() => { const p = items.find((i) => i.id === cwd)?.parent; if (p) go(p); }} aria-label="Up">↑</button>
        <div className="mx-1 min-w-48 flex-1 rounded border border-line bg-surface px-2 py-1 text-xs" data-testid="files-path">{isBin ? "🗑️ Recycle Bin" : `${config.cloud ? "☁️ Cloud Drive" : "💻 This PC"} › ${pathOf(items, cwd).split("/").join(" › ")}`}</div>
        <input value={search} onChange={(e) => { setSearch(e.target.value); if (e.target.value.trim()) ev("search"); }} placeholder={`🔍 Search ${isBin ? "" : items.find((i) => i.id === cwd)?.name ?? ""}`} className="w-44 rounded border border-line bg-surface px-2 py-1 text-xs" data-testid="files-search" />
      </div>
      <div className="flex flex-wrap items-center gap-1 border-b border-line px-2 py-1">
        <button type="button" className={tb} onClick={() => create(true)} disabled={isBin} data-testid="files-newfolder">📁+ New folder</button>
        <button type="button" className={tb} onClick={() => create(false)} disabled={isBin} data-testid="files-newfile">📄+ New text file</button>
        <span className="mx-1 h-5 w-px bg-line" />
        <button type="button" className={tb} disabled={!sel || isBin} onClick={() => { setClip({ mode: "cut", id: sel! }); ev("cut"); }} data-testid="files-cut">✂️ Cut</button>
        <button type="button" className={tb} disabled={!sel || isBin} onClick={() => { setClip({ mode: "copy", id: sel! }); ev("copy"); }} data-testid="files-copy">⧉ Copy</button>
        <button type="button" className={tb} disabled={!clip || isBin} onClick={paste} data-testid="files-paste">📋 Paste</button>
        <button type="button" className={tb} disabled={!sel || isBin} onClick={startRename} data-testid="files-rename">✏️ Rename</button>
        <button type="button" className={tb} disabled={!sel} onClick={del} data-testid="files-delete">🗑️ {isBin ? "Delete forever" : "Delete"}</button>
        {isBin && <><button type="button" className={tb} disabled={!sel} onClick={restore} data-testid="files-restore">↩️ Restore</button><button type="button" className={tb} disabled={!bin.length} onClick={() => { setBin([]); ev("empty"); }} data-testid="files-empty">Empty Recycle Bin</button></>}
        {config.cloud && <button type="button" className={tb} disabled={!sel || isBin} onClick={() => setShare({ id: sel!, email: "", role: "view" })} data-testid="files-share">🔗 Share</button>}
        <span className="mx-1 h-5 w-px bg-line" />
        <label className="flex items-center gap-1 text-xs">Sort
          <select value={sort} onChange={(e) => { setSort(e.target.value as FilesState["sort"]); ev("sort"); }} className="rounded border border-line bg-surface px-1" data-testid="files-sort">
            <option value="name">Name</option><option value="date">Date modified</option><option value="size">Size</option><option value="type">Type</option></select></label>
        <button type="button" className={tb} onClick={() => setDesc(!desc)} aria-label="Sort direction" data-testid="files-desc">{desc ? "↓ Z–A / big" : "↑ A–Z / small"}</button>
        <button type="button" className={tb} onClick={() => { setView(view === "icons" ? "details" : "icons"); ev("view"); }} data-testid="files-view">{view === "icons" ? "☰ Details" : "▦ Icons"}</button>
        <label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={showExt} onChange={(e) => { setShowExt(e.target.checked); ev("ext"); }} data-testid="files-ext" /> File name extensions</label>
      </div>
      <div className="flex h-[330px]">
        <nav className="w-40 shrink-0 space-y-0.5 overflow-auto border-r border-line p-2 text-sm">
          {tops.map((f) => <button key={f.id} type="button" onClick={() => go(f.id)} className={`block w-full truncate rounded px-2 py-1 text-left ${cwd === f.id ? "bg-brand-soft font-semibold" : "hover:bg-surface-2"}`} data-nav={f.name}>📁 {f.name}</button>)}
          <button type="button" onClick={() => go("BIN")} className={`block w-full rounded px-2 py-1 text-left ${isBin ? "bg-brand-soft font-semibold" : "hover:bg-surface-2"}`} data-nav="Recycle Bin">🗑️ Recycle Bin ({bin.length})</button>
        </nav>
        <div className="min-w-0 flex-1 overflow-auto p-2" onClick={(e) => { if (e.target === e.currentTarget) setSel(null); }}>
          {search.trim() && <p className="mb-2 text-xs text-muted">Search results for “{search}”: {searchHits.length}</p>}
          {sorted.length === 0 && <p className="p-4 text-sm text-muted">{isBin ? "The Recycle Bin is empty." : "This folder is empty."}</p>}
          {view === "details" && sorted.length > 0 && <div className="grid grid-cols-[1fr_100px_140px_70px] gap-2 border-b border-line px-2 pb-1 text-xs font-semibold text-muted"><span>Name</span><span>Date modified</span><span>Type</span><span className="text-right">Size</span></div>}
          <div className={view === "icons" ? "grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-1" : ""}>
            {sorted.map((it) => {
              const on = sel === it.id;
              const name = renaming === it.id
                ? <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={commitRename} onKeyDown={(e) => { e.stopPropagation(); if (e.key === "Enter") commitRename(); if (e.key === "Escape") setRenaming(null); }} onClick={(e) => e.stopPropagation()} className="w-full rounded border border-brand bg-surface px-1 text-xs" data-testid="files-rename-input" />
                : <span className="break-words">{shown(it)}{search.trim() && <span className="block text-[10px] text-muted">{pathOf(items, it.parent ?? "")}</span>}</span>;
              return view === "icons" ? (
                <div key={it.id} role="button" tabIndex={-1} onClick={() => setSel(it.id)} onDoubleClick={() => !isBin && openItem(it)} data-item={it.name}
                  className={`flex flex-col items-center rounded p-1.5 text-center text-xs ${on ? "bg-brand-soft ring-1 ring-brand" : "hover:bg-surface-2"}`}>
                  <span className="text-3xl">{icon(it)}</span>{name}{it.sharedWith?.length ? <span className="text-[10px] text-brand">🔗 shared</span> : null}
                </div>
              ) : (
                <div key={it.id} role="button" tabIndex={-1} onClick={() => setSel(it.id)} onDoubleClick={() => !isBin && openItem(it)} data-item={it.name}
                  className={`grid grid-cols-[1fr_100px_140px_70px] items-center gap-2 rounded px-2 py-1 text-xs ${on ? "bg-brand-soft" : "hover:bg-surface-2"}`}>
                  <span className="flex items-center gap-1">{icon(it)} {name}</span><span>{it.date}</span><span>{it.folder ? "File folder" : TYPE[extOf(it.name)] ?? "File"}</span><span className="text-right">{it.folder ? "" : `${it.size} KB`}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex justify-between border-t border-line px-3 py-1 text-xs text-muted">
        <span>{sorted.length} item{sorted.length === 1 ? "" : "s"}{sel ? " · 1 selected" : ""}{clip ? ` · ${clip.mode === "cut" ? "cut" : "copied"}: ${items.find((i) => i.id === clip.id)?.name ?? ""}` : ""}</span>
        <span>Shortcuts: F2 rename · Delete · Ctrl+C / Ctrl+X / Ctrl+V · Ctrl+Shift+N new folder</span>
      </div>
      {msg && <p className="border-t border-line bg-brand-soft px-3 py-1.5 text-xs font-semibold">{msg}</p>}
      {editor && (
        <div className="border-t-2 border-line p-2">
          <p className="mb-1 text-xs font-semibold">📝 Notepad: {items.find((i) => i.id === editor.id)?.name}</p>
          <textarea value={editor.text} onChange={(e) => setEditor({ ...editor, text: e.target.value })} rows={4} className="w-full rounded border border-line bg-surface p-2 font-mono text-sm" data-testid="files-editor" />
          <div className="mt-1 flex gap-2">
            <button type="button" className="rounded bg-brand px-3 py-1 text-xs font-semibold text-white" data-testid="files-save" onClick={() => { setItems((x) => x.map((i) => (i.id === editor.id ? { ...i, text: editor.text, size: Math.max(1, Math.ceil(editor.text.length / 1024)), date: today() } : i))); ev("save"); setMsg("Saved."); }}>💾 Save (Ctrl+S)</button>
            <button type="button" className="rounded border border-line px-3 py-1 text-xs" onClick={() => setEditor(null)}>Close</button>
          </div>
        </div>
      )}
      {share && (
        <div className="border-t-2 border-line p-3 text-sm">
          <p className="font-semibold">🔗 Share “{items.find((i) => i.id === share.id)?.name}”</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <input value={share.email} onChange={(e) => setShare({ ...share, email: e.target.value })} placeholder="Email address" className="min-w-56 flex-1 rounded border border-line bg-surface px-2 py-1" data-testid="share-email" />
            <select value={share.role} onChange={(e) => setShare({ ...share, role: e.target.value as "view" | "edit" })} className="rounded border border-line bg-surface px-2" data-testid="share-role"><option value="view">Can view</option><option value="edit">Can edit</option></select>
            <button type="button" className="rounded bg-brand px-3 py-1 font-semibold text-white" data-testid="share-send" onClick={() => {
              if (!/^\S+@\S+\.\S+$/.test(share.email)) { setMsg("Type a full email address."); return; }
              setItems((x) => x.map((i) => (i.id === share.id ? { ...i, sharedWith: [...(i.sharedWith ?? []).filter((w) => w.email !== share.email), { email: share.email.toLowerCase(), role: share.role }] } : i)));
              ev("share"); setShare(null); setMsg("Shared.");
            }}>Send</button>
            <button type="button" className="rounded border border-line px-3 py-1" onClick={() => setShare(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
