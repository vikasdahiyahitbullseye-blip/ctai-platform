"use client";
// Web browser simulator with made-up websites. Address bar (http/https, typos), back/forward/refresh/home, tabs,
// favourites, history, downloads, the Findit search engine with operators, the BookNest shop, Green City services and BlogTree.
import { useEffect, useState } from "react";
import type { AppProps } from "@/lib/practicals/types";
import { INDEX, search, type BrowserConfig, type BrowserState } from "@/lib/practicals/apps/browser";

const HOSTS = ["www.findit.com", "www.greenschool.in", "www.spacekids.org", "www.wildworld.org", "amazing-facts-4u.biz", "www.booknest.in", "www.greencity.gov.in", "www.blogtree.com", "www.recipebox.in"];
const BOOKS = [
  { id: "b1", title: "The Robot Who Loved Plants", price: 249, emoji: "🤖" },
  { id: "b2", title: "Mystery of the Missing Map", price: 199, emoji: "🗺️" },
  { id: "b3", title: "Fun with Science Experiments", price: 349, emoji: "🧪" },
  { id: "b4", title: "Stories from the Stars", price: 299, emoji: "✨" },
];
const OTHER_POSTS = [
  { id: "p1", by: "Kabir", title: "My first chess tournament", body: "I lost two games but won three! Practising every day really helped." },
  { id: "p2", by: "Meera", title: "Growing tomatoes on the balcony", body: "It took six weeks for the first flower. Water them in the morning, not at noon." },
];
const RUDE = /\b(stupid|idiot|dumb|loser|ugly|shut up|hate you)\b/i;

type Tab = { stack: string[]; idx: number; key: number };
function parse(u: string) {
  const m = u.match(/^(https?):\/\/([^/?#]+)([^?#]*)(\?[^#]*)?/i);
  return m ? { scheme: m[1].toLowerCase(), host: m[2].toLowerCase(), path: m[3] || "/", query: new URLSearchParams(m[4] ?? "") } : null;
}
/** What a person typed → a full URL (adds https:// and www. like a real browser), or a search. */
function resolve(input: string): string {
  const t = input.trim();
  if (!t) return "";
  if (/^https?:\/\//i.test(t)) { const p = parse(t)!; const h = HOSTS.find((x) => x === p.host || x === `www.${p.host}`) ?? p.host; return `${p.scheme}://${h}${p.path}${p.query.toString() ? `?${p.query}` : ""}`; }
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t)) { const [host, ...rest] = t.split("/"); const h = HOSTS.find((x) => x === host.toLowerCase() || x === `www.${host.toLowerCase()}`) ?? host.toLowerCase(); const scheme = h === "amazing-facts-4u.biz" ? "http" : "https"; return `${scheme}://${h}/${rest.join("/")}`; }
  return `https://www.findit.com/search?q=${encodeURIComponent(t)}`;
}

export default function Browser({ config, onChange }: AppProps<BrowserConfig, BrowserState>) {
  const home = config.home ?? "https://www.findit.com/";
  const [tabs, setTabs] = useState<Tab[]>([{ stack: [config.start ?? home], idx: 0, key: 0 }]);
  const [cur, setCur] = useState(0);
  const [maxTabs, setMaxTabs] = useState(1);
  const [bar, setBar] = useState(config.start ?? home);
  const [visited, setVisited] = useState<string[]>([config.start ?? home]);
  const [typed, setTyped] = useState<string[]>([]);
  const [favs, setFavs] = useState<{ url: string; title: string }[]>([]);
  const [downloads, setDownloads] = useState<string[]>([]);
  const [searches, setSearches] = useState<string[]>([]);
  const [events, setEvents] = useState<string[]>([]);
  const [panel, setPanel] = useState<null | "history" | "downloads" | "favourites">(null);
  const [cart, setCart] = useState<{ id: string; qty: number }[]>([]);
  const [order, setOrder] = useState<BrowserState["order"]>(null);
  const [forms, setForms] = useState<Record<string, Record<string, string>>>({});
  const [posts, setPosts] = useState<BrowserState["posts"]>([]);
  const [comments, setComments] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const ev = (e: string) => setEvents((x) => (x.includes(e) ? x : [...x, e]));
  const tab = tabs[cur];
  const url = tab.stack[tab.idx];
  const p = parse(url);

  useEffect(() => { setBar(url); }, [url]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2500); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    onChange({ url, visited, typed, tabs: tabs.length, maxTabs, favourites: favs.map((f) => f.url), downloads, searches, events, cart, order, forms, posts, comments });
  }, [url, visited, typed, tabs.length, maxTabs, favs, downloads, searches, events, cart, order, forms, posts, comments, onChange]);

  const nav = (u: string, how: "link" | "typed" = "link") => {
    if (!u) return;
    setTabs((ts) => ts.map((t, i) => (i === cur ? { ...t, stack: [...t.stack.slice(0, t.idx + 1), u], idx: t.idx + 1, key: t.key + 1 } : t)));
    setVisited((v) => [...v, u]); setPanel(null);
    const q = parse(u); if (q?.host === "www.findit.com" && q.path === "/search") { const s = q.query.get("q") ?? ""; if (s.trim()) setSearches((x) => [...x, s.trim()]); }
    if (how === "typed") ev("typed"); else ev("link");
  };
  const go = (d: -1 | 1) => { const j = tab.idx + d; if (j < 0 || j >= tab.stack.length) return; setTabs((ts) => ts.map((t, i) => (i === cur ? { ...t, idx: j, key: t.key + 1 } : t))); setVisited((v) => [...v, tab.stack[j]]); ev(d < 0 ? "back" : "forward"); };
  const newTab = (u = home) => { setTabs((ts) => [...ts, { stack: [u], idx: 0, key: 0 }]); setCur(tabs.length); setMaxTabs((m) => Math.max(m, tabs.length + 1)); setVisited((v) => [...v, u]); ev("newtab"); };
  const closeTab = (i: number) => { if (tabs.length < 2) return; setTabs((ts) => ts.filter((_, j) => j !== i)); setCur((c) => (c >= i && c > 0 ? c - 1 : c)); ev("closetab"); };
  const download = (file: string) => { setDownloads((d) => (d.includes(file) ? d : [...d, file])); setToast(`⬇ Downloaded ${file}`); ev("download"); };
  const submit = (key: string, data: Record<string, string>) => { setForms((f) => ({ ...f, [key]: data })); ev(`form:${key}`); };
  const fav = favs.some((f) => f.url === url);
  const secure = p?.scheme === "https";
  const A = ({ to, children, newtab }: { to: string; children: React.ReactNode; newtab?: boolean }) => (
    <a href={to} onClick={(e) => { e.preventDefault(); if (newtab || e.ctrlKey || e.metaKey) newTab(to); else nav(to); }} onAuxClick={(e) => { e.preventDefault(); newTab(to); }} className="text-[#1a0dab] underline hover:text-[#681da8]" data-link={to}>{children}</a>
  );

  // ── pages ───────────────────────────────────────────────────────────────
  const page = (): { title: string; body: React.ReactNode } => {
    if (!p) return { title: "Error", body: <p>That address is not valid.</p> };
    const { host, path, query } = p;
    if (!HOSTS.includes(host)) return { title: "Can't reach this page", body: (
      <div className="p-8 text-center"><p className="text-5xl">😕</p><h1 className="mt-2 text-xl font-bold">Hmm… can&apos;t reach this page</h1><p className="mt-2 text-sm">Check if there is a typo in <b>{host}</b>. The DNS server could not find this name.</p></div>) };
    if (host === "www.findit.com") {
      const q = query.get("q") ?? "";
      const SearchBox = ({ big }: { big?: boolean }) => (
        <form onSubmit={(e) => { e.preventDefault(); const v = String(new FormData(e.currentTarget).get("q") ?? ""); nav(`https://www.findit.com/search?q=${encodeURIComponent(v)}`); ev("search"); }} className={big ? "mx-auto mt-4 flex max-w-md gap-2" : "flex gap-2"}>
          <input name="q" defaultValue={q} className="flex-1 rounded-full border px-4 py-2" placeholder="Search the web" data-testid="findit-q" /><button className="rounded-full bg-[#3b82f6] px-4 text-white" data-testid="findit-go">🔍</button>
        </form>);
      if (path === "/search") {
        const res = search(q);
        return { title: `${q} – Findit Search`, body: (
          <div className="p-4"><div className="mb-3 flex items-center gap-3"><b className="text-xl text-[#3b82f6]">Findit</b><div className="flex-1"><SearchBox /></div></div>
            <p className="mb-2 text-xs text-gray-500">About {res.length} results · Tips: &quot;exact phrase&quot; · -word to leave out · site:greenschool.in · filetype:pdf · cats OR dogs</p>
            {res.length === 0 && <p className="text-sm">No results for <b>{q}</b>. Try fewer or different words.</p>}
            <ol className="space-y-3" data-testid="findit-results">{res.map((d) => <li key={d.url}><p className="text-xs text-green-800">{d.url}{d.type === "pdf" && <span className="ml-1 rounded bg-gray-200 px-1 text-[10px]">PDF</span>}</p><p className="text-base"><A to={d.url}>{d.title}</A></p><p className="text-xs text-gray-600">{d.text.slice(0, 110)}…</p></li>)}</ol>
            <p className="mt-4 text-[11px] text-gray-500">Ads are marked “Sponsored”. Findit has none today.</p></div>) };
      }
      return { title: "Findit", body: <div className="pt-16 text-center"><p className="text-5xl font-black text-[#3b82f6]">Findit</p><SearchBox big /><p className="mt-3 text-xs text-gray-500">A search engine for the practice lab</p></div> };
    }
    if (url.endsWith(".pdf")) { const name = path.split("/").pop()!; return { title: name, body: <div className="m-4 rounded border bg-white p-6 shadow"><p className="text-xs text-gray-500">📕 PDF viewer · {name}</p><h1 className="mt-2 text-lg font-bold">{INDEX.find((d) => d.url === url)?.title ?? name}</h1><p className="mt-2 text-sm">{INDEX.find((d) => d.url === url)?.text}</p><button type="button" onClick={() => download(name)} className="mt-3 rounded bg-gray-800 px-3 py-1 text-sm text-white" data-download={name}>⬇ Download</button></div> }; }
    if (host === "www.greenschool.in") {
      const Nav = () => <nav className="flex gap-4 bg-green-700 px-4 py-2 text-sm text-white">{[["/", "Home"], ["/about", "About"], ["/notices", "Notices"], ["/homework", "Homework"], ["/contact", "Contact"]].map(([h, n]) => <a key={h} href="#" onClick={(e) => { e.preventDefault(); nav(`https://www.greenschool.in${h}`); }} className="hover:underline" data-link={`https://www.greenschool.in${h}`}>{n}</a>)}</nav>;
      const wrap = (title: string, b: React.ReactNode) => ({ title: `${title} – Green School`, body: <div><header className="bg-green-800 px-4 py-3 text-lg font-bold text-white">🌳 Green School, Sector 4</header><Nav /><div className="space-y-2 p-4 text-sm">{b}</div></div> });
      if (path === "/about") return wrap("About", <><h1 className="text-lg font-bold">About us</h1><p>Green School has classes from 1 to 8, a computer lab with 40 computers and a big library.</p><p>Read our <A to="https://www.greenschool.in/notices">notices</A>.</p></>);
      if (path === "/notices") return wrap("Notices", <><h1 className="text-lg font-bold">Notices</h1><ul className="list-disc space-y-1 pl-5">
        <li>Term 1 exam timetable: <button type="button" className="text-[#1a0dab] underline" onClick={() => download("exam-timetable.pdf")} data-download="exam-timetable.pdf">exam-timetable.pdf ⬇</button></li>
        <li>Save Water Week poster: <button type="button" className="text-[#1a0dab] underline" onClick={() => download("save-water.pdf")} data-download="save-water.pdf">save-water.pdf ⬇</button></li>
        <li>School closes for the winter holidays on 24 December.</li></ul></>);
      if (path === "/contact") return wrap("Contact", <><h1 className="text-lg font-bold">Contact the office</h1>
        <form onSubmit={(e) => { e.preventDefault(); submit("greenschool-contact", Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>); setToast("✅ Message sent to the school office."); }} className="max-w-sm space-y-2">
          <input name="name" placeholder="Your name" className="w-full rounded border px-2 py-1" data-field="name" /><textarea name="message" placeholder="Message" className="w-full rounded border px-2 py-1" data-field="message" /><button className="rounded bg-green-700 px-3 py-1 text-white" data-testid="contact-send">Send</button></form></>);
      if (path === "/homework") return wrap("Homework", <><h1 className="text-lg font-bold">Homework: check your facts</h1><p>Search the web, compare two websites and answer.</p>
        <form onSubmit={(e) => { e.preventDefault(); submit("greenschool-homework", Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>); setToast("✅ Homework handed in."); }} className="max-w-md space-y-2">
          <label className="block">1. Where do wild tigers live? <select name="tigers" className="ml-1 rounded border" data-field="tigers"><option value="">choose</option><option>Africa</option><option>Asia</option><option>The Arctic</option></select></label>
          <label className="block">2. Which website can you trust more? <select name="trust" className="ml-1 rounded border" data-field="trust"><option value="">choose</option><option>wildworld.org</option><option>amazing-facts-4u.biz</option></select></label>
          <label className="block">3. One reason why: <input name="why" className="w-full rounded border px-2 py-1" data-field="why" /></label>
          <button className="rounded bg-green-700 px-3 py-1 text-white" data-testid="homework-send">Hand in</button></form></>);
      return wrap("Home", <><h1 className="text-lg font-bold">Welcome to Green School!</h1><p>Learning, growing and caring together. Visit <A to="https://www.greenschool.in/about">About us</A> or see the latest <A to="https://www.greenschool.in/notices">Notices</A>.</p><p>Science help: <A to="https://www.spacekids.org/planets" newtab>SpaceKids planets (opens in a new tab)</A></p></>);
    }
    if (host === "www.spacekids.org") {
      if (path === "/planets/mars") return { title: "Mars – SpaceKids", body: <div className="space-y-2 p-4 text-sm"><h1 className="text-xl font-bold text-orange-700">🔴 Mars, the red planet</h1><p>Mars looks red because its soil has iron rust. It has two small moons and the tallest volcano in the solar system, Olympus Mons.</p><p><A to="https://www.spacekids.org/planets">← All planets</A></p></div> };
      if (path === "/save-water-on-the-space-station") return { title: "Saving water in space", body: <div className="p-4 text-sm"><h1 className="text-xl font-bold">💧 How astronauts save water</h1><p>On the space station, almost all water is cleaned and used again.</p></div> };
      return { title: "Planets – SpaceKids", body: <div className="space-y-2 p-4 text-sm"><h1 className="text-xl font-bold text-indigo-700">🪐 The eight planets</h1><p>Mercury, Venus, Earth, <A to="https://www.spacekids.org/planets/mars">Mars</A>, Jupiter, Saturn, Uranus and Neptune go round the Sun. Jupiter is the biggest.</p>
        <p>Fact sheet: <button type="button" className="text-[#1a0dab] underline" onClick={() => download("planet-facts.pdf")} data-download="planet-facts.pdf">planet-facts.pdf ⬇</button></p></div> };
    }
    if (host === "www.wildworld.org") {
      const tiger = path.includes("tiger");
      return { title: `${tiger ? "Tiger" : "Elephant"} – WildWorld`, body: <div className="space-y-2 p-4 text-sm"><h1 className="text-xl font-bold">{tiger ? "🐯 Tiger" : "🐘 Elephant"}</h1>
        <p className="text-xs text-gray-500">By Dr. Asha Rao, wildlife scientist · Updated March 2026 · <span data-testid="ww-refs">3 references</span></p>
        <p>{tiger ? "Wild tigers live only in Asia, in forests and grasslands from India to Russia. They are endangered: fewer than 6,000 live in the wild." : "Elephants live in Africa and Asia. They live in family herds led by the oldest female."}</p>
        <p className="text-xs">References: Forest Department survey 2025; Wildlife Institute report; National Park records.</p>
        <p><A to={`https://www.wildworld.org/animals/${tiger ? "elephant" : "tiger"}`}>Read about the {tiger ? "elephant" : "tiger"}</A></p></div> };
    }
    if (host === "amazing-facts-4u.biz") return { title: "AMAZING tiger facts!!!", body: (
      <div className="relative space-y-2 bg-yellow-50 p-4 text-sm"><div className="rounded bg-red-600 p-2 text-center font-bold text-white">🎁 CONGRATULATIONS!!! You are visitor 1,000,000. CLICK to claim your prize!</div>
        <h1 className="text-xl font-black text-purple-700">100% TRUE TIGER FACTS!!! 😱</h1><p>Tigers live in AFRICA and the ARCTIC!!! Some tigers can even FLY over rivers!!!</p><p className="text-xs text-gray-400">No author. No date. Share this with everyone!!!</p></div>) };
    if (host === "www.recipebox.in") return { title: "Mango lassi – RecipeBox", body: <div className="space-y-2 p-4 text-sm"><h1 className="text-xl font-bold">🥭 Mango lassi</h1><p>Blend 1 cup mango, 1 cup yoghurt, ½ cup cold milk and a spoon of sugar.</p></div> };
    if (host === "www.booknest.in") {
      const n = cart.reduce((a, c) => a + c.qty, 0);
      const total = cart.reduce((a, c) => a + c.qty * (BOOKS.find((b) => b.id === c.id)?.price ?? 0), 0);
      const head = <header className="flex items-center justify-between bg-[#7c2d12] px-4 py-2 text-white"><b>📚 BookNest</b><span className="flex gap-3 text-sm"><a href="#" onClick={(e) => { e.preventDefault(); nav(`${p.scheme}://www.booknest.in/`); }} data-link="booknest-home">Shop</a><a href="#" onClick={(e) => { e.preventDefault(); nav(`${p.scheme}://www.booknest.in/cart`); }} data-testid="bn-cart">🛒 Cart ({n})</a></span></header>;
      if (path === "/cart") return { title: "Your cart – BookNest", body: <div>{head}<div className="space-y-2 p-4 text-sm"><h1 className="text-lg font-bold">Your cart</h1>
        {cart.length === 0 && <p>Your cart is empty.</p>}
        {cart.map((c) => { const b = BOOKS.find((x) => x.id === c.id)!; return <div key={c.id} className="flex items-center gap-2 border-b py-1"><span className="flex-1">{b.emoji} {b.title}</span><button type="button" className="rounded border px-2" onClick={() => setCart((x) => x.map((y) => (y.id === c.id ? { ...y, qty: Math.max(1, y.qty - 1) } : y)))}>−</button><span data-qty={c.id}>{c.qty}</span><button type="button" className="rounded border px-2" onClick={() => { setCart((x) => x.map((y) => (y.id === c.id ? { ...y, qty: y.qty + 1 } : y))); ev("qty"); }} data-plus={c.id}>+</button><span className="w-16 text-right">₹{b.price * c.qty}</span><button type="button" onClick={() => { setCart((x) => x.filter((y) => y.id !== c.id)); ev("remove"); }} data-remove={c.id}>🗑</button></div>; })}
        <p className="text-right font-bold">Total: ₹{total}</p>
        {cart.length > 0 && <button type="button" className="rounded bg-[#ea580c] px-4 py-1.5 font-semibold text-white" onClick={() => nav(`${p.scheme}://www.booknest.in/checkout`)} data-testid="bn-checkout">Proceed to checkout</button>}</div></div> };
      if (path === "/checkout") return { title: "Checkout – BookNest", body: <div>{head}<div className="space-y-2 p-4 text-sm"><h1 className="text-lg font-bold">Checkout</h1>
        {!secure && <p className="rounded bg-red-100 p-2 text-red-800">⚠️ This page is <b>not secure</b> (http). Do not type your address or payment details here.</p>}
        {order ? <p className="rounded bg-green-100 p-3 font-semibold text-green-900" data-testid="bn-done">✅ Order placed! Order number BN-{1000 + total}. A grown-up will get an email.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>; submit("booknest-checkout", f); setOrder({ total, secure, payment: f.payment ?? "" }); setCart([]); ev("order"); }} className="max-w-sm space-y-2">
            <input name="name" placeholder="Name" className="w-full rounded border px-2 py-1" data-field="name" required /><textarea name="address" placeholder="Delivery address" className="w-full rounded border px-2 py-1" data-field="address" required />
            <select name="payment" className="w-full rounded border px-2 py-1" data-field="payment"><option value="cod">Pay on delivery</option><option value="upi">UPI on a parent&apos;s phone</option></select>
            <p className="text-xs text-gray-500">Total to pay: ₹{total}. Always shop with a grown-up.</p><button className="rounded bg-[#ea580c] px-4 py-1.5 font-semibold text-white" data-testid="bn-place">Place order</button></form>)}</div></div> };
      return { title: "BookNest – books for young readers", body: <div>{head}<div className="grid grid-cols-2 gap-3 p-4 text-sm">{BOOKS.map((b) => <div key={b.id} className="rounded border p-3"><p className="text-3xl">{b.emoji}</p><p className="font-semibold">{b.title}</p><p>₹{b.price}</p><button type="button" className="mt-1 rounded bg-[#ea580c] px-3 py-1 text-white" onClick={() => { setCart((x) => (x.some((y) => y.id === b.id) ? x.map((y) => (y.id === b.id ? { ...y, qty: y.qty + 1 } : y)) : [...x, { id: b.id, qty: 1 }])); ev("addcart"); setToast(`Added “${b.title}” to your cart.`); }} data-add={b.id}>Add to cart</button></div>)}</div></div> };
    }
    if (host === "www.greencity.gov.in") {
      const head = <header className="bg-[#1e3a8a] px-4 py-2 text-white"><b>🏛️ Green City Municipal Corporation</b> <span className="text-xs">· Online services</span></header>;
      if (path === "/complaint") { const f = forms["greencity-complaint"]; return { title: "Register a complaint – Green City", body: <div>{head}<div className="space-y-2 p-4 text-sm"><h1 className="text-lg font-bold">Register a complaint</h1>
        {f ? <p className="rounded bg-green-100 p-3 font-semibold" data-testid="gc-ref">✅ Complaint registered. Your reference number is GC-{(f.problem ?? "x").length * 1111}. Use it to track your complaint.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); submit("greencity-complaint", Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>); }} className="max-w-sm space-y-2">
            <select name="problem" className="w-full rounded border px-2 py-1" data-field="problem"><option value="">Type of problem</option><option>Street light not working</option><option>Garbage not collected</option><option>Water leakage</option><option>Pothole on the road</option></select>
            <input name="place" placeholder="Where? (street / landmark)" className="w-full rounded border px-2 py-1" data-field="place" /><textarea name="details" placeholder="Describe the problem" className="w-full rounded border px-2 py-1" data-field="details" />
            <button className="rounded bg-[#1e3a8a] px-3 py-1 text-white" data-testid="gc-submit">Submit</button></form>)}</div></div> }; }
      if (path === "/library") return { title: "Library card – Green City", body: <div>{head}<div className="space-y-2 p-4 text-sm"><h1 className="text-lg font-bold">Apply for a library card</h1>
        <form onSubmit={(e) => { e.preventDefault(); submit("greencity-library", Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>); setToast("✅ Application received. Collect your card from the City Library."); }} className="max-w-sm space-y-2"><input name="name" placeholder="Name" className="w-full rounded border px-2 py-1" data-field="name" /><select name="branch" className="w-full rounded border px-2 py-1" data-field="branch"><option>Central Library</option><option>Lake Road Library</option></select><button className="rounded bg-[#1e3a8a] px-3 py-1 text-white" data-testid="gc-lib">Apply</button></form></div></div> };
      return { title: "Green City Municipal Services", body: <div>{head}<div className="space-y-2 p-4 text-sm"><h1 className="text-lg font-bold">Citizen services — no queues, 24 × 7</h1><ul className="list-disc pl-5"><li><A to="https://www.greencity.gov.in/complaint">Register a complaint</A></li><li><A to="https://www.greencity.gov.in/library">Apply for a library card</A></li><li>Pay water bill (coming soon)</li></ul></div></div> };
    }
    if (host === "www.blogtree.com") {
      if (path === "/new") return { title: "New post – BlogTree", body: <div className="space-y-2 p-4 text-sm"><h1 className="text-lg font-bold">✍️ Write a new post</h1>
        <form onSubmit={(e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>; setPosts((x) => [...x, { title: f.title ?? "", body: f.body ?? "", tags: f.tags ?? "" }]); ev("publish"); nav("https://www.blogtree.com/"); }} className="space-y-2">
          <input name="title" placeholder="Title" className="w-full rounded border px-2 py-1" data-field="title" /><textarea name="body" rows={5} placeholder="Write your post…" className="w-full rounded border px-2 py-1" data-field="body" /><input name="tags" placeholder="Tags, e.g. science, hobby" className="w-full rounded border px-2 py-1" data-field="tags" />
          <p className="text-xs text-gray-500">Never share your address, phone number or school name in a public post.</p><button className="rounded bg-emerald-600 px-3 py-1 text-white" data-testid="bt-publish">Publish</button></form></div> };
      return { title: "BlogTree", body: <div className="space-y-3 p-4 text-sm"><div className="flex items-center justify-between"><h1 className="text-xl font-bold text-emerald-700">🌱 BlogTree</h1><A to="https://www.blogtree.com/new">✍️ New post</A></div>
        {[...posts.map((x, i) => ({ id: `mine${i}`, by: "You", title: x.title, body: x.body })), ...OTHER_POSTS].map((x) => (
          <article key={x.id} className="rounded border p-3"><h2 className="font-bold">{x.title}</h2><p className="text-xs text-gray-500">by {x.by}</p><p>{x.body}</p>
            {x.by !== "You" && <form onSubmit={(e) => { e.preventDefault(); const c = String(new FormData(e.currentTarget).get("c") ?? "").trim(); if (!c) return; if (RUDE.test(c)) { setToast("⚠️ That comment is unkind. Please rewrite it."); ev("rude"); return; } setComments((y) => [...y, c]); ev("comment"); e.currentTarget.reset(); setToast("💬 Comment posted."); }} className="mt-2 flex gap-2"><input name="c" placeholder="Write a kind comment" className="flex-1 rounded border px-2 py-1" data-comment={x.id} /><button className="rounded border px-2" data-comment-send={x.id}>Post</button></form>}</article>))}</div> };
    }
    return { title: host, body: <p className="p-4">Page not found.</p> };
  };
  const pg = page();
  const B = "flex h-7 w-7 items-center justify-center rounded-full text-sm hover:bg-black/10 disabled:opacity-30";
  const history = [...visited].reverse().filter((u, i, a) => a.indexOf(u) === i);

  return (
    <div className="w-[780px] overflow-hidden rounded-xl border-2 border-ink/60 bg-[#dee1e6] text-[#1b1b1b]" data-app="browser">
      <div className="flex items-end gap-1 px-2 pt-1.5">
        {tabs.map((t, i) => { const tu = t.stack[t.idx]; return (
          <div key={i} className={`flex max-w-[180px] items-center gap-1 rounded-t-lg px-3 py-1.5 text-xs ${i === cur ? "bg-white" : "hover:bg-white/50"}`} onClick={() => { setCur(i); ev("switchtab"); }} data-tab-i={i}>
            <span className="truncate">{i === cur ? pg.title : parse(tu)?.host ?? tu}</span>
            {tabs.length > 1 && <button type="button" onClick={(e) => { e.stopPropagation(); closeTab(i); }} className="ml-1 rounded px-1 hover:bg-black/10" aria-label="Close tab" data-closetab={i}>×</button>}
          </div>); })}
        <button type="button" onClick={() => newTab()} className="mb-1 rounded px-2 text-lg hover:bg-white/50" aria-label="New tab" data-testid="br-newtab">+</button>
      </div>
      <div className="flex items-center gap-1 bg-white px-2 py-1.5">
        <button type="button" className={B} disabled={tab.idx === 0} onClick={() => go(-1)} aria-label="Back" data-testid="br-back">←</button>
        <button type="button" className={B} disabled={tab.idx >= tab.stack.length - 1} onClick={() => go(1)} aria-label="Forward" data-testid="br-fwd">→</button>
        <button type="button" className={B} onClick={() => { setTabs((ts) => ts.map((t, i) => (i === cur ? { ...t, key: t.key + 1 } : t))); ev("refresh"); }} aria-label="Refresh" data-testid="br-refresh">⟳</button>
        <button type="button" className={B} onClick={() => { nav(home); ev("home"); }} aria-label="Home" data-testid="br-home">⌂</button>
        <form className="flex flex-1 items-center gap-1 rounded-full bg-[#f1f3f4] px-3 py-1" onSubmit={(e) => { e.preventDefault(); const u = resolve(bar); setTyped((t) => [...t, bar.trim()]); if (u.includes("findit.com/search")) ev("search"); nav(u, "typed"); }}>
          <span title={secure ? "Connection is secure" : "Not secure"} className={`text-xs ${secure ? "text-green-700" : "font-semibold text-red-600"}`} data-testid="br-lock">{secure ? "🔒" : "⚠️ Not secure"}</span>
          <input value={bar} onChange={(e) => setBar(e.target.value)} onFocus={(e) => e.currentTarget.select()} className="flex-1 bg-transparent text-sm outline-none" data-testid="br-url" spellCheck={false} />
          <button type="button" onClick={() => { if (fav) setFavs((f) => f.filter((x) => x.url !== url)); else { setFavs((f) => [...f, { url, title: pg.title }]); ev("favourite"); } }} aria-label="Add to favourites" className={fav ? "text-yellow-500" : "text-gray-400"} data-testid="br-star">{fav ? "★" : "☆"}</button>
        </form>
        <button type="button" className={B} onClick={() => { setPanel(panel === "history" ? null : "history"); ev("history"); }} aria-label="History" data-testid="br-history">🕘</button>
        <button type="button" className={B} onClick={() => { setPanel(panel === "downloads" ? null : "downloads"); ev("downloads"); }} aria-label="Downloads" data-testid="br-downloads">⬇</button>
      </div>
      <div className="flex min-h-[26px] items-center gap-2 border-b bg-white px-3 pb-1 text-xs" data-testid="br-favbar">
        {favs.length === 0 ? <span className="text-gray-400">Favourites bar: click ☆ to add a page here</span> : favs.map((f) => <button key={f.url} type="button" onClick={() => { nav(f.url); ev("openfav"); }} className="max-w-[160px] truncate rounded px-2 py-0.5 hover:bg-black/5" data-fav={f.url}>⭐ {f.title}</button>)}
      </div>
      <div className="relative h-[380px] overflow-auto bg-white" key={`${cur}-${tab.key}`}>
        {pg.body}
        {panel && (
          <div className="absolute right-2 top-2 z-10 w-80 rounded-lg border bg-white p-3 text-xs shadow-xl" onClick={(e) => e.stopPropagation()}>
            {panel === "history" && <><div className="mb-2 flex justify-between"><b>🕘 History</b><button type="button" className="text-red-600" onClick={() => { setVisited([url]); ev("clearhistory"); }} data-testid="br-clearhist">Clear browsing data</button></div>
              <ul className="max-h-64 space-y-1 overflow-auto">{history.map((u) => <li key={u}><button type="button" className="w-full truncate text-left text-[#1a0dab] hover:underline" onClick={() => { nav(u); ev("openhistory"); }} data-hist={u}>{u}</button></li>)}</ul></>}
            {panel === "downloads" && <><b>⬇ Downloads</b>{downloads.length === 0 ? <p className="mt-2 text-gray-500">No downloads yet.</p> : <ul className="mt-2 space-y-1">{downloads.map((d) => <li key={d} className="flex justify-between"><span>📄 {d}</span><span className="text-gray-500">Saved to Downloads</span></li>)}</ul>}</>}
          </div>
        )}
        {toast && <p className="sticky bottom-2 mx-auto w-fit rounded-full bg-gray-900 px-4 py-1.5 text-xs text-white" data-testid="br-toast">{toast}</p>}
      </div>
    </div>
  );
}
