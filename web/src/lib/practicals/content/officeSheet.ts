// Slides and Sheet practicals (office-2B, office-3A lesson 3, office-3B).
import { task, type Practical } from "../types";
import { bullets, did as sDid, indexOf, savedAs as sSaved, slideWith, type Slide, type SlidesConfig, type SlidesState } from "../apps/slides";
import { column, did, isFormula, near, raw, savedAs, val, type SheetConfig, type SheetState } from "../apps/sheet";

const L = task<SlidesState>;
const X = task<SheetState>;

const sl = (id: string, layout: Slide["layout"], title: string, body: string[] = [], extra: Partial<Slide> = {}): Slide =>
  ({ id, layout, title, body, bg: null, transition: null, anims: [], media: [], notes: "", ...extra });
const SOLAR: Slide[] = [
  sl("a", "title", "Our Solar System", ["By Class 6B"]),
  sl("d", "content", "Thank you!", ["Any questions?"]),
  sl("b", "content", "The Sun", ["A star at the centre", "Gives light and heat", "About 4.6 billion years old"]),
  sl("c", "content", "The Planets", ["Eight planets go round the Sun", "Mercury is the closest", "Jupiter is the biggest"]),
];
const VOLCANO: Slide[] = [
  sl("a", "title", "Volcanoes", ["Mountains of fire"]),
  sl("b", "content", "What is a volcano?", ["An opening in the Earth's crust", "Hot magma comes out as lava"]),
  sl("c", "content", "Watch it erupt", ["Ash, gas and lava shoot out"]),
  sl("d", "content", "Staying safe", ["Follow warnings", "Move to high, safe ground"]),
];
const SHOP: Record<string, string> = { A1: "Item", B1: "Price (₹)", A2: "Notebook", B2: "45", A3: "Pencil box", B3: "120", A4: "Geometry set", B4: "85", A5: "Water bottle", B5: "250" };
const MARKS: Record<string, string> = {
  A1: "Name", B1: "Maths", C1: "Science", D1: "English", E1: "Total", F1: "Percent", H1: "Max total", H2: "300",
  A2: "Aarav", B2: "78", C2: "85", D2: "69", A3: "Meera", B3: "92", C3: "88", D3: "95", A4: "Kabir", B4: "35", C4: "52", D4: "41",
  A5: "Sara", B5: "64", C5: "71", D5: "80", A6: "Ishaan", B6: "28", C6: "39", D6: "33", A7: "Zoya", B7: "88", C7: "79", D7: "91",
};
const SCORES: Record<string, string> = {
  A1: "Name", B1: "Marks", C1: "Result",
  A2: "Aarav", B2: "72", A3: "Meera", B3: "95", A4: "Kabir", B4: "38", A5: "Sara", B5: "61", A6: "Ishaan", B6: "29", A7: "Zoya", B7: "84", A8: "Dev", B8: "47",
  E1: "Highest", E2: "Lowest", E3: "Average", E4: "Students", E5: "Passed",
};
const SALES: Record<string, string> = {
  A1: "Month", B1: "Books sold", A2: "Jan", B2: "120", A3: "Feb", B3: "95", A4: "Mar", B4: "160", A5: "Apr", B5: "75", A6: "May", B6: "140", A7: "Jun", B7: "110",
};

export const OFFICE_SHEET_SLIDES: Practical[] = [
  // ── office-2B ────────────────────────────────────────────────────────────
  {
    id: "slides-make", unit: "office-2B", lesson: 1, app: "slides",
    title: "Make a three-slide presentation",
    goal: "Build a short presentation with a title slide, a bullet slide and a two-column slide, then save it.",
    config: { prompt: "Topic: My Favourite Animal." } satisfies SlidesConfig,
    tasks: [
      L("title", "On the **title slide**, type a title and a **subtitle** with your name.", (s) => s.slides[0]?.layout === "title" && s.slides[0].title.trim().length >= 3 && s.slides[0].body.join("").trim().length >= 2),
      L("content", "Add a **Title and Content** slide with **at least 3 bullet points**.", (s) => s.slides.some((x) => x.layout === "content" && x.title.trim() && bullets(x).length >= 3)),
      L("two", "Add a **Two Content** slide with points on **both** sides (e.g. Food | Home).", (s) => s.slides.some((x) => x.layout === "two" && x.body.some((b) => b.trim()) && (x.body2 ?? []).some((b) => b.trim()))),
      L("pic", "Insert a **picture** on any slide.", (s) => s.slides.some((x) => x.media.some((m) => m.kind === "picture"))),
      L("notes", "Write **speaker notes** for slide 2.", (s) => (s.slides[1]?.notes ?? "").trim().length >= 5),
      L("save", "Save it as **my animal** (.pptx).", (s) => sSaved(s, "my animal", "pptx")),
    ],
  },
  {
    id: "slides-design", unit: "office-2B", lesson: 2, app: "slides",
    title: "Design and run a slide show",
    goal: "Fix the slide order, apply a theme and a background, then present the slide show from the beginning.",
    config: { prompt: "The Thank you slide is in the wrong place!", slides: SOLAR } satisfies SlidesConfig,
    tasks: [
      L("order", "Move **Thank you!** to be the **last** slide.", (s) => indexOf(s, "Thank you") === s.slides.length - 1),
      L("theme", "Apply the **Ocean** theme (Design tab).", (s) => s.theme === "Ocean"),
      L("bg", "Give the **The Sun** slide a **cream** background.", (s) => slideWith(s, "The Sun")?.bg === "cream"),
      L("new", "Add one more slide, **Fun Facts**, before Thank you!", (s) => indexOf(s, "Fun Facts") >= 0 && indexOf(s, "Fun Facts") < indexOf(s, "Thank you")),
      L("show", "Run the **Slide Show from the beginning** and click through to the end.", (s) => s.showEnded && s.shown >= s.slides.length && sDid(s, "show")),
    ],
  },
  {
    id: "sheet-basics", unit: "office-2B", lesson: 3, app: "sheet",
    title: "Your first spreadsheet",
    goal: "Type data into cells, add a total with AutoSum, format it and save the workbook.",
    config: { prompt: "A shopping list for the new school year.", cells: SHOP } satisfies SheetConfig,
    tasks: [
      X("add", "Add a new row: **A6** = **Lunch box**, **B6** = **180**.", (s) => String(val(s, "A6")).toLowerCase() === "lunch box" && val(s, "B6") === 180),
      X("label", "Type **Total** in **A7**.", (s) => String(val(s, "A7")).toLowerCase() === "total"),
      X("sum", "In **B7**, use **Σ AutoSum** to add up the prices.", (s) => isFormula(s, "B7", "SUM") && val(s, "B7") === 680, "Click B7, then Home › Σ AutoSum › Sum."),
      X("bold", "Make the headings in **row 1** and the total **bold**.", (s) => !!s.cells.A1?.bold && !!s.cells.B1?.bold && !!s.cells.B7?.bold),
      X("currency", "Format the prices **B2:B7** as **Currency (₹)**.", (s) => ["B2", "B3", "B4", "B5", "B6", "B7"].every((a) => s.cells[a]?.fmt === "currency"), "Click B2, Shift+click B7, then Number format › Currency."),
      X("save", "Save the workbook as **shopping** (.xlsx).", (s) => savedAs(s, "shopping", "xlsx")),
    ],
  },
  // ── office-3A lesson 3 ───────────────────────────────────────────────────
  {
    id: "slides-motion", unit: "office-3A", lesson: 3, app: "slides",
    title: "Transitions, animation and media",
    goal: "Add transitions to every slide, animate text, add a video and audio, and present it.",
    config: { prompt: "Bring the Volcanoes talk to life.", slides: VOLCANO } satisfies SlidesConfig,
    tasks: [
      L("trans", "Choose a **transition** and **Apply to all** slides.", (s) => s.slides.every((x) => x.transition) && sDid(s, "applyall")),
      L("anim", "On **What is a volcano?**, make the **text** **Fly In**.", (s) => !!slideWith(s, "What is a volcano")?.anims.some((a) => a.target === "body" && a.effect === "Fly In")),
      L("title", "Give the **title** of slide 1 a **Zoom** animation.", (s) => !!s.slides[0]?.anims.some((a) => a.target === "title" && a.effect === "Zoom")),
      L("video", "Insert a **video** on **Watch it erupt**.", (s) => !!slideWith(s, "Watch it erupt")?.media.some((m) => m.kind === "video")),
      L("audio", "Add **audio** to the title slide.", (s) => !!s.slides[0]?.media.some((m) => m.kind === "audio")),
      L("show", "Present the whole show to the end.", (s) => s.showEnded && s.shown >= s.slides.length),
    ],
  },
  // ── office-3B: Sheet ─────────────────────────────────────────────────────
  {
    id: "sheet-refs", unit: "office-3B", lesson: 1, app: "sheet",
    title: "Formulas and cell references",
    goal: "Write formulas with relative references, fill them down, and use an absolute reference for the maximum marks.",
    config: { prompt: "Each subject is out of 100, so the total is out of 300 (in H2).", cells: MARKS } satisfies SheetConfig,
    tasks: [
      X("e2", "In **E2**, write a formula that adds Aarav's three marks.", (s) => isFormula(s, "E2") && val(s, "E2") === 232 && /B2/i.test(raw(s, "E2")), "=B2+C2+D2 or =SUM(B2:D2)"),
      X("fill", "**Fill down** E2 to **E7** so every student has a total.", (s) => near(val(s, "E7"), 258) && near(val(s, "E4"), 128) && isFormula(s, "E7"), "Click E2, Shift+click E7, then ⬇ Fill Down (Ctrl+D)."),
      X("f2", "In **F2**, work out the **percentage** using the absolute reference **$H$2**: =E2/$H$2*100.", (s) => isFormula(s, "F2") && /\$H\$2/i.test(raw(s, "F2")) && near(val(s, "F2"), 77.33)),
      X("ffill", "Fill **F2** down to **F7**. The $H$2 must not change!", (s) => /\$H\$2/i.test(raw(s, "F7")) && near(val(s, "F7"), 86)),
      X("change", "Kabir's English mark was wrong: change **D4** to **61**. Watch the total update.", (s) => val(s, "D4") === 61 && near(val(s, "E4"), 148)),
    ],
  },
  {
    id: "sheet-functions", unit: "office-3B", lesson: 2, app: "sheet",
    title: "Functions",
    goal: "Use MAX, MIN, AVERAGE, COUNT, IF and COUNTIF to analyse a class's marks.",
    config: { prompt: "The pass mark is 40.", cells: SCORES } satisfies SheetConfig,
    tasks: [
      X("max", "In **F1**, find the **highest** mark with **MAX**; in **F2**, the **lowest** with **MIN**.", (s) => isFormula(s, "F1", "MAX") && val(s, "F1") === 95 && isFormula(s, "F2", "MIN") && val(s, "F2") === 29),
      X("avg", "In **F3**, find the **average** mark with **AVERAGE**.", (s) => isFormula(s, "F3", "AVERAGE") && near(val(s, "F3"), 60.86)),
      X("count", "In **F4**, **COUNT** how many students have marks.", (s) => isFormula(s, "F4", "COUNT") && val(s, "F4") === 7),
      X("if", "In **C2**, use **IF** to show **Pass** if B2 is 40 or more, otherwise **Fail**. Fill it down to C8.", (s) => isFormula(s, "C2", "IF") && column(s, "C", 2, 8).join(",") === "Pass,Pass,Fail,Pass,Fail,Pass,Pass", '=IF(B2>=40,"Pass","Fail")'),
      X("countif", "In **F5**, use **COUNTIF** to count the students who passed.", (s) => isFormula(s, "F5", "COUNTIF") && val(s, "F5") === 5, '=COUNTIF(C2:C8,"Pass")'),
    ],
  },
  {
    id: "sheet-charts", unit: "office-3B", lesson: 3, app: "sheet",
    title: "Sort, filter and chart",
    goal: "Sort a table, filter it to show only the best months, and make a column chart with a title.",
    config: { prompt: "Book sales at the Green School book fair.", cells: SALES } satisfies SheetConfig,
    tasks: [
      X("chart", "Select **A1:B7** and insert a **Column** chart.", (s) => s.charts.some((c) => c.type === "column" && c.range.toUpperCase() === "A1:B7")),
      X("title", "Give the chart the title **Books sold each month**.", (s) => s.charts.some((c) => c.title.trim().toLowerCase() === "books sold each month")),
      X("sort", "Sort the table by **Books sold**, **largest to smallest**.", (s) => s.sortedBy?.col === "B" && s.sortedBy.desc && val(s, "A2") === "Mar" && val(s, "A7") === "Apr"),
      X("filter", "**Filter** column B to show only months with **120 or more** books.", (s) => did(s, "filter") && s.hidden.length === 3, "Click a cell in column B, Data › Filter >= 120, Apply."),
      X("pie", "Add a **Pie** chart of the same data too.", (s) => s.charts.some((c) => c.type === "pie")),
    ],
  },
];
