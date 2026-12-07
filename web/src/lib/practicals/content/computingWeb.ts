// Computing and Web: HTML pages (structure, headings, formatting, lists, tables, links, images), CSS styling,
// and databases (design, records, primary key, queries, forms and reports).
import { task, type Practical } from "../types";
import { all, codeHas, first, inside, withText, type HtmlConfig, type HtmlState } from "../apps/html";
import { did, field, queryWhere, rowWhere, type DbConfig, type DbState, type Row } from "../apps/db";

const H = task<HtmlState>;
const D = task<DbState>;

const ABOUT_ME = "<!DOCTYPE html>\n<html>\n<head>\n  <title>About Me</title>\n</head>\n<body>\n  <h1>About Me</h1>\n  <p>My name is Riya. I study in Class 6.</p>\n  <p>My hobbies are reading, drawing and chess.</p>\n</body>\n</html>\n";
const PLANETS = "<!DOCTYPE html>\n<html>\n<head>\n  <title>Planets</title>\n</head>\n<body>\n  <h1>The Planets</h1>\n  <p>There are eight planets in our solar system.</p>\n  <h2>Inner planets</h2>\n  <p>Mercury, Venus, Earth and Mars are small and rocky.</p>\n  <h2>Outer planets</h2>\n  <p>Jupiter, Saturn, Uranus and Neptune are giant planets.</p>\n</body>\n</html>\n";
const STUDENTS: Row[] = [
  { StudentID: 101, Name: "Aarav", Class: "7A", Marks: 72, City: "Pune", Bus: true },
  { StudentID: 102, Name: "Meera", Class: "7B", Marks: 95, City: "Delhi", Bus: false },
  { StudentID: 103, Name: "Kabir", Class: "7A", Marks: 38, City: "Pune", Bus: true },
  { StudentID: 104, Name: "Sara", Class: "7C", Marks: 61, City: "Jaipur", Bus: false },
  { StudentID: 105, Name: "Ishaan", Class: "7B", Marks: 54, City: "Delhi", Bus: true },
  { StudentID: 106, Name: "Zoya", Class: "7B", Marks: 88, City: "Pune", Bus: false },
  { StudentID: 107, Name: "Arjun", Class: "7C", Marks: 47, City: "Delhi", Bus: true },
  { StudentID: 108, Name: "Anaya", Class: "7A", Marks: 79, City: "Jaipur", Bus: false },
];
const DB: DbConfig = {
  table: "Students",
  fields: [{ name: "StudentID", type: "Short Text" }, { name: "Name", type: "Short Text" }, { name: "Class", type: "Short Text" }, { name: "Marks", type: "Short Text" }, { name: "City", type: "Short Text" }, { name: "Bus", type: "Yes/No" }],
  rows: STUDENTS.map((r) => ({ ...r, StudentID: String(r.StudentID), Marks: String(r.Marks) })),
};
const DB_READY: DbConfig = { table: "Students", fields: [{ name: "StudentID", type: "Number", pk: true }, { name: "Name", type: "Short Text" }, { name: "Class", type: "Short Text" }, { name: "Marks", type: "Number" }, { name: "City", type: "Short Text" }, { name: "Bus", type: "Yes/No" }], rows: STUDENTS };

export const COMPUTING_WEB_PRACTICALS: Practical[] = [
  // ── computing-2B: HTML ───────────────────────────────────────────────────
  {
    id: "html-first", unit: "computing-2B", lesson: 1, app: "html",
    title: "Build your first web page",
    goal: "Write the skeleton of an HTML page with a title, a heading and paragraphs, and save it as index.html.",
    config: { prompt: "Type between <body> and </body>. The preview updates as you type." } satisfies HtmlConfig,
    tasks: [
      H("title", "Put **My First Page** inside the **<title>** tag (it shows on the browser tab).", (s) => s.title.trim().toLowerCase() === "my first page"),
      H("h1", "Add an **<h1>** heading with your name.", (s) => !!first(s, "h1")?.text.trim()),
      H("p", "Add **two paragraphs** (<p>) about yourself.", (s) => all(s, "p").filter((p) => p.text.trim().length >= 5).length >= 2),
      H("clean", "Make sure every tag is **closed**: the checker under the code shows ✓.", (s) => s.problems.length === 0 && all(s, "p").length >= 2 && codeHas(s, "</h1>")),
      H("save", "Save the page as **index.html**.", (s) => s.saved.includes("index.html")),
    ],
  },
  {
    id: "html-format", unit: "computing-2B", lesson: 2, app: "html",
    title: "Headings, paragraphs and formatting",
    goal: "Organise a page with heading levels and use formatting tags for bold, italic, underline, line breaks and rules.",
    config: { start: PLANETS, prompt: "Improve the Planets page." } satisfies HtmlConfig,
    tasks: [
      H("bold", "Make the word **eight** bold with **<b>**.", (s) => !!withText(s, "b", "eight") || !!withText(s, "strong", "eight")),
      H("italic", "Make **small and rocky** italic with **<i>**.", (s) => !!withText(s, "i", "small and rocky") || !!withText(s, "em", "small and rocky")),
      H("h3", "Add an **<h3>** heading **Fun fact** with a paragraph under it.", (s) => !!withText(s, "h3", "fun fact")),
      H("u", "**Underline** the word **Jupiter** with **<u>**.", (s) => !!withText(s, "u", "jupiter")),
      H("hr", "Put a line (**<hr>**) between the two sections and a line break (**<br>**) in any paragraph.", (s) => all(s, "hr").length >= 1 && all(s, "br").length >= 1),
    ],
  },
  {
    id: "html-lists", unit: "computing-2B", lesson: 3, app: "html",
    title: "Lists, tables, links and images",
    goal: "Add a bulleted and a numbered list, a table, a link and a picture with alt text.",
    config: { start: ABOUT_ME, prompt: "Grow your About Me page." } satisfies HtmlConfig,
    tasks: [
      H("ul", "Add a **bulleted list** (<ul>) of three hobbies.", (s) => inside(s, "li", "ul").length >= 3),
      H("ol", "Add a **numbered list** (<ol>) of your three favourite foods, in order.", (s) => inside(s, "li", "ol").length >= 3),
      H("table", "Add a **table** of your timetable with a header row (**<th>**) and at least **2 more rows**.", (s) => all(s, "tr").length >= 3 && all(s, "th").length >= 2),
      H("link", "Add a **link** to **https://www.greenschool.in** with the words My school.", (s) => all(s, "a").some((a) => /greenschool\.in/i.test(a.attrs.href ?? "") && /my school/i.test(a.text))),
      H("img", "Show the picture **earth.png** with **alt** text describing it.", (s) => all(s, "img").some((i) => i.attrs.src === "earth.png" && (i.attrs.alt ?? "").trim().length >= 3)),
    ],
  },
  // ── computing-3A ─────────────────────────────────────────────────────────
  {
    id: "css-style", unit: "computing-3A", lesson: 1, app: "html",
    title: "Style a page with CSS",
    goal: "Use an internal style sheet to set colours, fonts, sizes, alignment, a border and a class.",
    config: { start: PLANETS.replace("</head>", "  <style>\n\n  </style>\n</head>"), prompt: "Write your CSS rules inside <style> … </style>." } satisfies HtmlConfig,
    tasks: [
      H("bg", "Give the page (**body**) a **lightyellow** background.", (s) => first(s, "body")?.style.background === "lightyellow"),
      H("h1", "Make the **h1** **navy** and **centred**.", (s) => first(s, "h1")?.style.color === "navy" && first(s, "h1")?.style.textAlign === "center"),
      H("font", "Set every **p** to the **Arial** font at **18px**.", (s) => all(s, "p").length > 0 && all(s, "p").every((p) => p.style.fontFamily === "arial" && p.style.fontSize === 18)),
      H("h2", "Give the **h2** headings a **border**.", (s) => all(s, "h2").length > 0 && all(s, "h2").every((h) => h.style.border)),
      H("class", "Make a class **.fact** with **color: green** and use it on one paragraph (class=\"fact\").", (s) => all(s, "p").some((p) => (p.attrs.class ?? "").split(/\s+/).includes("fact") && p.style.color === "green") && /\.fact\s*\{/.test(s.css)),
    ],
  },
  {
    id: "db-design", unit: "computing-3A", lesson: 2, app: "db",
    title: "Design a database table",
    goal: "Fix the table's design: choose data types, set a primary key, add a field and records, and sort.",
    config: { ...DB, prompt: "Every field was made as Short Text. Fix the design so the database can work with numbers." } satisfies DbConfig,
    tasks: [
      D("types", "In **Design view**, make **StudentID** and **Marks** the **Number** data type.", (s) => field(s, "StudentID")?.type === "Number" && field(s, "Marks")?.type === "Number"),
      D("pk", "Set **StudentID** as the **primary key** 🔑.", (s) => !!field(s, "StudentID")?.pk),
      D("field", "Add a new field **Email** (Short Text).", (s) => field(s, "Email")?.type === "Short Text"),
      D("record", "In the Datasheet, add a new student: **109, Dev, 7C, 66, Pune**.", (s) => { const r = rowWhere(s, "Name", "Dev"); return !!r && r.StudentID === 109 && r.Marks === 66 && String(r.Class).toUpperCase() === "7C"; }),
      D("sort", "**Sort** the datasheet by **Marks**, highest first.", (s) => s.sortedBy?.field === "Marks" && s.sortedBy.desc),
    ],
  },
  {
    id: "db-query", unit: "computing-3A", lesson: 3, app: "db",
    title: "Queries, forms and reports",
    goal: "Find records with queries, add a record through a form and make a grouped report.",
    config: { ...DB_READY, prompt: "The Students table is ready. Ask it questions!" } satisfies DbConfig,
    tasks: [
      D("q1", "Make a query showing **Name** and **Marks** of students in **7B**, highest marks first. Save it as **Class 7B**.", (s) => queryWhere(s, (q) => q.name.toLowerCase() === "class 7b" && q.results.length === 3 && q.fields.includes("Name") && q.fields.includes("Marks") && q.results[0]?.Name === "Meera")),
      D("q2", "Find students with **Marks >= 60** who **live in Pune**. Save the query as **Toppers Pune**.", (s) => queryWhere(s, (q) => q.name.toLowerCase() === "toppers pune" && q.results.length === 2)),
      D("like", "Use **like A*** on Name to find every name that starts with **A**. Save it as **A names**.", (s) => queryWhere(s, (q) => q.criteria.some((c) => c.op === "like" && /^a\*$/i.test(c.value.trim())) && q.results.length === 3)),
      D("form", "Use the **Form** to add a new record: **110, Rohan, 7A, 83, Delhi**.", (s) => did(s, "formnew") && !!rowWhere(s, "Name", "Rohan") && rowWhere(s, "Name", "Rohan")!.Marks === 83),
      D("report", "Create a **report** grouped by **Class** showing the **average Marks**.", (s) => s.report?.groupBy === "Class" && s.report.avg === "Marks"),
    ],
  },
];
