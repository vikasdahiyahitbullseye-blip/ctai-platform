// A web browser with made-up websites: address bar, http/https, links, back/forward/refresh/home, tabs,
// favourites, history, downloads, a search engine with operators, an online shop, a city services portal and a blog.
export type BrowserConfig = { prompt?: string; home?: string; start?: string };
export type BrowserState = {
  url: string; visited: string[]; typed: string[]; tabs: number; maxTabs: number; favourites: string[]; downloads: string[];
  searches: string[]; events: string[]; cart: { id: string; qty: number }[]; order: { total: number; secure: boolean; payment: string } | null;
  forms: Record<string, Record<string, string>>; posts: { title: string; body: string; tags: string }[]; comments: string[];
};

export type Doc = { url: string; title: string; text: string; type: "html" | "pdf" };
/** What the search engine knows about. Every URL here exists in the browser. */
export const INDEX: Doc[] = [
  { url: "https://www.greenschool.in/", title: "Green School – Home", text: "green school welcome sector 4 classes sports computer lab notices", type: "html" },
  { url: "https://www.greenschool.in/notices", title: "Notices – Green School", text: "notices exam timetable holidays save water week", type: "html" },
  { url: "https://www.greenschool.in/files/exam-timetable.pdf", title: "Exam timetable (PDF) – Green School", text: "exam timetable term 1 maths science english computer", type: "pdf" },
  { url: "https://www.greenschool.in/files/save-water.pdf", title: "Save water week poster (PDF)", text: "save water week poster tips turn off the tap", type: "pdf" },
  { url: "https://www.spacekids.org/planets", title: "The eight planets – SpaceKids", text: "planets solar system mercury venus earth mars jupiter saturn uranus neptune biggest planet jupiter", type: "html" },
  { url: "https://www.spacekids.org/planets/mars", title: "Mars, the red planet – SpaceKids", text: "mars red planet iron rust two moons olympus mons volcano planets", type: "html" },
  { url: "https://www.spacekids.org/files/planet-facts.pdf", title: "Planet fact sheet (PDF) – SpaceKids", text: "planet facts sheet sizes distances moons planets", type: "pdf" },
  { url: "https://www.wildworld.org/animals/tiger", title: "Tiger – WildWorld Encyclopedia", text: "tiger big cat stripes asia india forests endangered wild tigers live in asia", type: "html" },
  { url: "https://www.wildworld.org/animals/elephant", title: "Elephant – WildWorld Encyclopedia", text: "elephant asia africa trunk tusks herds", type: "html" },
  { url: "http://amazing-facts-4u.biz/tigers", title: "100% TRUE tiger facts!!! You won't believe #7", text: "tiger facts tigers live in africa and the arctic tigers can fly", type: "html" },
  { url: "https://www.booknest.in/", title: "BookNest – books for young readers", text: "booknest books shop buy stories comics science", type: "html" },
  { url: "https://www.greencity.gov.in/", title: "Green City Municipal Services", text: "green city government services complaint street light library water bill", type: "html" },
  { url: "https://www.blogtree.com/", title: "BlogTree – write your own blog", text: "blog write posts share stories blogtree", type: "html" },
  { url: "https://www.recipebox.in/mango-lassi", title: "Mango lassi recipe – RecipeBox", text: "mango lassi recipe yoghurt milk sugar summer drink", type: "html" },
  { url: "https://www.recipebox.in/files/summer-drinks.pdf", title: "Summer drinks (PDF) – RecipeBox", text: "summer drinks mango lassi lemonade buttermilk recipe", type: "pdf" },
  { url: "https://www.spacekids.org/save-water-on-the-space-station", title: "How astronauts save water – SpaceKids", text: "astronauts save water space station recycle", type: "html" },
];

/** Search with operators: "exact phrase", -exclude, site:domain, filetype:pdf, OR. */
export function search(q: string, index: Doc[] = INDEX): Doc[] {
  let rest = q.toLowerCase();
  const phrases: string[] = []; rest = rest.replace(/"([^"]+)"/g, (_, p) => { phrases.push(p.trim()); return " "; });
  let site: string | null = null; rest = rest.replace(/\bsite:(\S+)/g, (_, d) => { site = d.replace(/^www\./, ""); return " "; });
  let ftype: string | null = null; rest = rest.replace(/\bfiletype:(\S+)/g, (_, t) => { ftype = t; return " "; });
  const minus: string[] = []; rest = rest.replace(/(^|\s)-(\S+)/g, (_, s, w) => { minus.push(w); return " "; });
  const groups = rest.split(/\s+or\s+/).map((g) => g.split(/\s+/).filter(Boolean));
  const hay = (d: Doc) => `${d.title} ${d.text}`.toLowerCase();
  const words = groups.filter((g) => g.length);
  // A page matches a group when at least half its words appear; more matching words rank higher.
  const score = (h: string) => Math.max(0, ...words.map((g) => { const n = g.filter((w) => h.includes(w)).length; return n >= Math.ceil(g.length / 2) ? n / g.length : 0; }));
  return index
    .map((d) => ({ d, h: hay(d) }))
    .filter(({ d, h }) => {
      if (site && !d.url.toLowerCase().includes(site)) return false;
      if (ftype && d.type !== ftype) return false;
      if (phrases.some((p) => !h.includes(p))) return false;
      if (minus.some((m) => h.includes(m))) return false;
      return words.length ? score(h) > 0 : phrases.length > 0 || !!site || !!ftype;
    })
    .sort((a, b) => score(b.h) - score(a.h))
    .map(({ d }) => d);
}

const low = (s: string) => s.toLowerCase();
export const did = (s: BrowserState, e: string) => s.events.includes(e);
export const visitedLike = (s: BrowserState, part: string) => s.visited.some((u) => low(u).includes(low(part)));
export const searched = (s: BrowserState, test: (q: string) => boolean) => s.searches.some(test);
export const form = (s: BrowserState, key: string) => s.forms[key];
