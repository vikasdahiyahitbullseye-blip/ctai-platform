"use client";
// HTML/CSS editor: code on the left, a safe live preview on the right (no scripts), a tag checker, snippets,
// built-in pictures and Save as index.html. The page is measured in a hidden shadow root for the task checks.
import { useEffect, useRef, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { cssColour, tagProblems, type El, type HtmlConfig, type HtmlState } from "@/lib/practicals/apps/html";

const pic = (body: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110">${body}</svg>`)}`;
const IMAGES: Record<string, string> = {
  "tiger.png": pic(`<rect width="160" height="110" fill="#fde68a"/><circle cx="80" cy="58" r="38" fill="#f59e0b"/><path d="M52 40l10 8M108 40l-10 8M50 62h14M96 62h14M80 66v10" stroke="#111" stroke-width="5"/><circle cx="66" cy="52" r="5"/><circle cx="94" cy="52" r="5"/>`),
  "earth.png": pic(`<rect width="160" height="110" fill="#0b1530"/><circle cx="80" cy="55" r="40" fill="#2f7de1"/><path d="M55 40c12-10 28-4 22 8s-18 6-22 16c-8-6-8-16 0-24zM90 62c12-8 24 2 16 14s-20 4-16-14z" fill="#3fbf5f"/>`),
  "school.png": pic(`<rect width="160" height="110" fill="#e0f2fe"/><rect x="30" y="45" width="100" height="55" fill="#ef4444"/><path d="M25 48l55-30 55 30z" fill="#7c2d12"/><rect x="70" y="70" width="20" height="30" fill="#fde68a"/>`),
  "logo.png": pic(`<rect width="160" height="110" fill="#fff"/><circle cx="80" cy="55" r="40" fill="#16a34a"/><text x="80" y="64" font-size="26" text-anchor="middle" fill="#fff" font-family="sans-serif">GS</text>`),
};
const SNIPPETS: [string, string][] = [
  ["h1", "<h1>Heading</h1>"], ["p", "<p>A paragraph.</p>"], ["b", "<b>bold</b>"], ["i", "<i>italic</i>"], ["u", "<u>underline</u>"], ["br", "<br>"], ["hr", "<hr>"],
  ["ul", "<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>"], ["ol", "<ol>\n  <li>First</li>\n  <li>Second</li>\n</ol>"],
  ["table", "<table border=\"1\">\n  <tr><th>Name</th><th>Marks</th></tr>\n  <tr><td>Riya</td><td>90</td></tr>\n</table>"],
  ["a", "<a href=\"https://www.greenschool.in\">Green School</a>"], ["img", "<img src=\"earth.png\" alt=\"The Earth\" width=\"160\">"],
  ["style", "<style>\n  h1 { color: blue; }\n</style>"],
];
const START = "<!DOCTYPE html>\n<html>\n<head>\n  <title></title>\n</head>\n<body>\n\n</body>\n</html>\n";

function prepare(code: string) {
  const doc = new DOMParser().parseFromString(code, "text/html");
  doc.querySelectorAll("script,iframe,object,embed,link,meta[http-equiv]").forEach((e) => e.remove());
  doc.querySelectorAll("*").forEach((e) => [...e.attributes].forEach((a) => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) e.removeAttribute(a.name); }));
  doc.querySelectorAll("img").forEach((i) => { const s = i.getAttribute("src") ?? ""; i.setAttribute("src", IMAGES[s.replace(/^\.?\//, "").toLowerCase()] ?? (s.startsWith("data:") ? s : "")); if (!IMAGES[s.toLowerCase()] && s) i.setAttribute("data-missing", s); });
  return doc;
}

export default function Html({ config, onChange }: AppProps<HtmlConfig, HtmlState>) {
  const [code, setCode] = useState(config.start ?? START);
  const [live, setLive] = useState(code);
  const [events, setEvents] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [name, setName] = useState("index.html");
  const [measured, setMeasured] = useState<{ title: string; els: El[]; css: string }>({ title: "", els: [], css: "" });
  const ta = useRef<HTMLTextAreaElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));
  const problems = tagProblems(live);

  useEffect(() => { const t = setTimeout(() => setLive(code), 350); return () => clearTimeout(t); }, [code]);
  useEffect(() => {
    const el = host.current; if (!el) return;
    const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
    const doc = prepare(live);
    const css = [...doc.querySelectorAll("style")].map((s) => s.textContent ?? "").join("\n");
    doc.querySelectorAll("style").forEach((s) => s.remove());
    const scoped = css.replace(/(^|[,{}\s])(html|body)(?=[\s,{.:#[])/gi, "$1.__body");
    root.innerHTML = `<style>.__body{display:block;font-family:Times New Roman,serif;font-size:16px;color:black;background:white}${scoped}</style><div class="__body">${doc.body.innerHTML}</div>`;
    const body = root.querySelector(".__body")!;
    const els: El[] = [];
    const bcs = getComputedStyle(body);
    const styleOf = (cs: CSSStyleDeclaration): El["style"] => ({ color: cssColour(cs.color), background: cssColour(cs.backgroundColor), fontSize: parseFloat(cs.fontSize), textAlign: cs.textAlign === "start" ? "left" : cs.textAlign, fontWeight: Number(cs.fontWeight), fontFamily: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase(), border: parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none", fontStyle: cs.fontStyle });
    els.push({ tag: "body", text: (body.textContent ?? "").trim(), attrs: {}, parent: "", style: styleOf(bcs) });
    body.querySelectorAll("*").forEach((e) => {
      const attrs: Record<string, string> = {}; [...e.attributes].forEach((a) => (attrs[a.name] = a.name === "src" ? e.getAttribute("data-missing") ?? Object.entries(IMAGES).find(([, v]) => v === a.value)?.[0] ?? a.value : a.value));
      const parent = e.parentElement === body ? "body" : e.parentElement!.tagName.toLowerCase();
      els.push({ tag: e.tagName.toLowerCase(), text: (e.textContent ?? "").replace(/\s+/g, " ").trim(), attrs, parent, style: styleOf(getComputedStyle(e)) });
    });
    setMeasured({ title: doc.title, els, css });
  }, [live]);
  useEffect(() => { onChange({ code: live, title: measured.title, els: measured.els, problems, events, saved, css: measured.css }); }, [live, measured, events, saved, onChange]); // eslint-disable-line react-hooks/exhaustive-deps

  const insert = (snip: string) => {
    const t = ta.current!; const a = t.selectionStart, b = t.selectionEnd;
    const next = code.slice(0, a) + snip + code.slice(b); setCode(next);
    requestAnimationFrame(() => { t.focus(); t.selectionStart = t.selectionEnd = a + snip.length; });
    ev("snippet");
  };
  const srcdoc = (() => { const d = prepare(live); const base = d.createElement("base"); base.setAttribute("target", "_blank"); d.head.prepend(base); return `<!DOCTYPE html>${d.documentElement.outerHTML}`; })();
  const lines = code.split("\n").length;

  return (
    <div className="w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-[#1e1e1e] text-[#d4d4d4]" data-app="html">
      <div className="flex items-center justify-between bg-[#323233] px-3 py-1.5 text-xs"><span>🌐 {name} — Web Editor</span>
        <span className="flex items-center gap-2"><input value={name} onChange={(e) => setName(e.target.value)} className="w-28 rounded bg-[#3c3c3c] px-1 text-white" data-testid="html-name" />
          <button type="button" onClick={() => { const n = name.trim().toLowerCase(); if (!/\.html?$/.test(n)) return; setSaved((s) => (s.includes(n) ? s : [...s, n])); ev("save"); }} className="rounded bg-[#0e639c] px-2 py-0.5 text-white" data-testid="html-save">💾 Save</button></span></div>
      <div className="flex flex-wrap gap-1 border-b border-black/40 bg-[#252526] px-2 py-1">{SNIPPETS.map(([k, s]) => <button key={k} type="button" onClick={() => insert(s)} className="rounded bg-[#3c3c3c] px-1.5 py-0.5 font-mono text-[11px] hover:bg-[#505050]" data-snippet={k}>&lt;{k}&gt;</button>)}</div>
      <div className="flex h-[430px]">
        <div className="flex w-1/2 min-w-0 flex-col">
          <div className="flex min-h-0 flex-1 overflow-auto">
            <pre className="select-none px-2 py-2 text-right font-mono text-xs leading-5 text-[#858585]">{Array.from({ length: lines }, (_, i) => i + 1).join("\n")}</pre>
            <textarea ref={ta} value={code} onChange={(e) => { setCode(e.target.value); ev("edit"); }} spellCheck={false} wrap="off"
              onKeyDown={(e) => { if (e.key === "Tab") { e.preventDefault(); insert("  "); } }}
              className="min-h-full flex-1 resize-none bg-transparent py-2 pr-2 font-mono text-xs leading-5 text-[#d4d4d4] outline-none" style={{ height: `${Math.max(400, lines * 20 + 20)}px` }} data-testid="html-code" />
          </div>
          <div className={`max-h-24 overflow-auto border-t border-black/40 px-2 py-1 text-[11px] ${problems.length ? "bg-[#3a1d1d] text-[#f48771]" : "bg-[#1d3a24] text-[#89d185]"}`} data-testid="html-problems">
            {problems.length ? problems.map((p) => <p key={p}>⚠️ {p}</p>) : "✓ No tag problems found."}
          </div>
        </div>
        <div className="flex w-1/2 flex-col border-l border-black/40 bg-white">
          <div className="flex items-center gap-2 bg-[#f1f3f4] px-2 py-1 text-xs text-gray-700"><span className="rounded bg-white px-2 py-0.5 shadow-sm">📄 {measured.title || "(no title)"}</span><span className="text-gray-500">Preview</span></div>
          <iframe title="Preview" sandbox="" srcDoc={srcdoc} className="h-full w-full flex-1 bg-white" data-testid="html-preview" />
        </div>
      </div>
      <div className="bg-[#007acc] px-3 py-0.5 text-[11px] text-white">Pictures you can use: {Object.keys(IMAGES).join(", ")} · Scripts are turned off in the preview</div>
      <div ref={host} aria-hidden className="pointer-events-none fixed -left-[9999px] top-0 w-[380px]" />
    </div>
  );
}
