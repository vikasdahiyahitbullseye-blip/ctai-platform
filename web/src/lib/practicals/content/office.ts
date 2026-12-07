// Office practicals: Paint (drawing, shapes, text, save/open, select/copy, rotate/flip/resize/crop),
// Writer (typing, editing, formatting, tables and pictures, page layout, mail merge), Slides and Sheet.
import { task, type Practical } from "../types";
import { did as pDid, filled, has, hasText as pText, ofKind, savedAs as pSaved, type PaintConfig, type PaintState, type Shape } from "../apps/paint";
import { count, did as wDid, hasText, listItems, paraWith, savedAs, styled, type WriterConfig, type WriterState } from "../apps/writer";
import { OFFICE_SHEET_SLIDES } from "./officeSheet";

const P = task<PaintState>;
const W = task<WriterState>;

const sh = (id: string, kind: Shape["kind"], x: number, y: number, w: number, h: number, stroke: string, fill: string | null, extra: Partial<Shape> = {}): Shape =>
  ({ id, kind, x, y, w, h, stroke, fill, size: 3, rot: 0, flipH: false, flipV: false, ...extra });
const TREE: Shape[] = [sh("t1", "rect", 70, 190, 24, 60, "#b97a57", "#b97a57"), sh("t2", "ellipse", 42, 120, 80, 80, "#22b14c", "#22b14c")];
const ODDS: Shape[] = [
  sh("o1", "triangle", 60, 80, 90, 70, "#3f48cc", "#00a2e8"),
  sh("o2", "heart", 230, 80, 90, 80, "#ed1c24", "#ffaec9"),
  sh("o3", "star", 400, 90, 60, 60, "#ff7f27", "#fff200"),
  sh("o4", "rect", 60, 230, 140, 50, "#000000", null),
];
const FESTIVAL = "<p>My Favourite Festival</p><p>Diwali is the festival of lights. We clean our homes and draw rangoli with bright colors. In the evening we light diyas and share sweets with our neighbours. The colors of the rangoli make our street look lovely.</p><p>Every year I help my mother make the rangoli.</p>";
const SCIENCE = "<p>Save Water</p><p>Water is precious. Every living thing needs water to survive. We must not waste it.</p><p>Ways to save water</p><p>Turn off the tap while brushing.</p><p>Fix leaking taps quickly.</p><p>Collect rainwater for plants.</p><p>Small steps by each of us can save a lot of water.</p>";
const REPORT = "<p>Our School Trip</p><p>Planning the trip</p><p>Our class planned a trip to the science park. We made a list of things to carry and shared the work in groups.</p><p>At the science park</p><p>We saw a model of the solar system, a weather station and a robot that could draw.</p>";
const LETTER = "<p>Green School, Sector 4</p><p>Dear ,</p><p>We are happy to tell you that you scored  marks in the Computer quiz. Well done!</p><p>Your teacher</p>";


export const OFFICE_PRACTICALS: Practical[] = [
  // ── office-1A: Paint ─────────────────────────────────────────────────────
  {
    id: "paint-tools", unit: "office-1A", lesson: 1, app: "paint",
    title: "Get to know Paint's tools",
    goal: "Use the pencil, line and shape tools, change colours and use Undo.",
    config: { prompt: "Draw on the white canvas." } satisfies PaintConfig,
    tasks: [
      P("pencil", "Draw something free-hand with the **Pencil** ✏️.", (s) => has(s, "pencil")),
      P("line", "Draw a straight **Line** ╱.", (s) => has(s, "line")),
      P("shapes", "Draw a **Rectangle** ▭ and an **Oval** ◯.", (s) => has(s, "rect") && has(s, "ellipse")),
      P("colours", "Use at least **three different colours** (pick Colour 1, then click a colour box).", (s) => s.colours.filter((c) => c !== "white").length >= 3, "Click Colour 1, choose red, draw; choose blue, draw; and so on."),
      P("undo", "Draw one more shape, then remove it with **↶ Undo** (or Ctrl+Z).", (s) => pDid(s, "undo")),
    ],
  },
  {
    id: "paint-house", unit: "office-1A", lesson: 2, app: "paint",
    title: "Draw a house with shapes, fill and text",
    goal: "Build a picture from shapes, fill them with colour and add a title with the Text tool.",
    config: { prompt: "Draw a house: a square wall, a triangle roof, a door and a sun." } satisfies PaintConfig,
    tasks: [
      P("wall", "Draw the wall with the **Rectangle** tool.", (s) => has(s, "rect")),
      P("roof", "Draw a **Triangle** roof and fill it **red** with the 🪣 Fill tool.", (s) => filled(s, "triangle", "red"), "Pick red as Colour 1, choose 🪣, click inside the triangle."),
      P("sun", "Draw a **yellow sun**: an Oval filled with yellow.", (s) => filled(s, "ellipse", "yellow")),
      P("door", "Add a **door**: a second rectangle, filled with any colour.", (s) => ofKind(s, "rect").length >= 2 && filled(s, "rect")),
      P("text", "Use the **Text** tool **A** to write **My House** on the picture.", (s) => pText(s, "my house")),
    ],
  },
  {
    id: "paint-save", unit: "office-1A", lesson: 3, app: "paint",
    title: "Save and open your drawing",
    goal: "Save a picture with a good name, start a new one and open your saved file again.",
    config: { prompt: "Draw a small garden: a flower (oval) and the grass (line)." } satisfies PaintConfig,
    tasks: [
      P("draw", "Draw at least **two shapes**.", (s) => s.shapes.length >= 2),
      P("save", "**Save as** **my garden** as a **PNG** picture.", (s) => pSaved(s, "my garden", "png"), "Click 💾 Save as, type my garden, choose PNG, click Save."),
      P("new", "Click **📄 New** to start a fresh, empty canvas.", (s) => pDid(s, "new")),
      P("open", "**Open** my garden again.", (s) => s.opened.includes("my garden") && s.shapes.length >= 2),
      P("jpg", "Save a copy of it as a **JPEG** named **garden copy**.", (s) => pSaved(s, "garden copy", "jpg")),
    ],
  },
  // ── office-1B ────────────────────────────────────────────────────────────
  {
    id: "paint-copy", unit: "office-1B", lesson: 1, app: "paint",
    title: "Grow a forest with copy and paste",
    goal: "Select a shape, copy it and paste it many times, then move the copies into place.",
    config: { prompt: "One tree is drawn. Make a forest!", start: TREE } satisfies PaintConfig,
    tasks: [
      P("select", "Use **⬚ Select** and click the tree's leaves.", (s) => s.selected === 1),
      P("copy", "**Copy** the leaves and **paste** them (Ctrl+C, Ctrl+V or the buttons).", (s) => pDid(s, "copy") && pDid(s, "paste")),
      P("three", "Make **three** sets of leaves in all.", (s) => ofKind(s, "ellipse").length >= 3),
      P("trunks", "Copy the **trunk** too, so there are **three trunks**.", (s) => ofKind(s, "rect").length >= 3),
      P("move", "**Drag** a pasted shape to a new place.", (s) => pDid(s, "move")),
    ],
  },
  {
    id: "paint-transform", unit: "office-1B", lesson: 2, app: "paint",
    title: "Rotate, flip, resize and crop",
    goal: "Change shapes with the Image tools: rotate, flip, resize and crop.",
    config: { prompt: "Select a shape first with ⬚ Select, then use the Image group.", start: ODDS } satisfies PaintConfig,
    tasks: [
      P("rotate", "Rotate the **triangle** so it points to the right (**Rotate right 90°**).", (s) => ofKind(s, "triangle").some((t) => t.rot === 90)),
      P("flip", "**Flip** the **heart** upside down (Flip vertical).", (s) => ofKind(s, "heart").some((t) => t.flipV)),
      P("resize", "**Resize** the **star** to 200%.", (s) => ofKind(s, "star").some((t) => t.w >= 115)),
      P("small", "Make the **rectangle** smaller (Resize below 100%).", (s) => ofKind(s, "rect").some((t) => t.w < 140)),
      P("crop", "Select the star and **Crop** the picture to it.", (s) => pDid(s, "crop") && s.canvas.w < 300),
    ],
  },
  {
    id: "writer-first", unit: "office-1B", lesson: 3, app: "writer",
    title: "Type your first document",
    goal: "Type a title and a paragraph, correct mistakes and save the document.",
    config: { prompt: "Click on the page and start typing." } satisfies WriterConfig,
    tasks: [
      W("title", "Type the title **All About Me** and press **Enter**.", (s) => s.paras.length >= 2 && !!paraWith(s, "All About Me")),
      W("para", "Type a paragraph of **at least 20 words** that starts with **My name is**.", (s) => s.paras.some((p) => p.text.trim().toLowerCase().startsWith("my name is") && (p.text.match(/\S+/g) ?? []).length >= 20)),
      W("more", "Add a **third paragraph** about your hobby (press Enter first).", (s) => s.paras.filter((p) => p.text.trim()).length >= 3),
      W("save", "**Save** it as **about me** (Word Document).", (s) => savedAs(s, "about me", "docx")),
    ],
  },
  // ── office-2A: Writer ────────────────────────────────────────────────────
  {
    id: "writer-edit", unit: "office-2A", lesson: 1, app: "writer",
    title: "Edit a document",
    goal: "Use Find & Replace, cut and paste, copy and undo to correct a document.",
    config: { prompt: "This essay uses American spelling and a sentence is in the wrong place.", html: FESTIVAL } satisfies WriterConfig,
    tasks: [
      W("replace", "Use **Find & Replace** to change every **colors** to **colours**.", (s) => count(s, "colors") === 0 && count(s, "colours") >= 2 && wDid(s, "replace"), "Home › 🔍 Find & Replace: Find colors, Replace with colours, Replace All."),
      W("move", "**Cut** the last paragraph (Every year…) and **paste** it as the **second** paragraph, just after the title.", (s) => wDid(s, "cut") && s.text.indexOf("Every year") >= 0 && s.text.indexOf("Every year") < s.text.indexOf("Diwali is")),
      W("word", "Change the word **lovely** to **beautiful**.", (s) => !hasText(s, "lovely") && hasText(s, "beautiful")),
      W("copy", "**Copy** the title and **paste** it at the very end.", (s) => wDid(s, "copy") && count(s, "My Favourite Festival") >= 2),
      W("undo", "Use **Undo** ↶ once (then Redo ↷ if you need it back).", (s) => wDid(s, "undo")),
    ],
  },
  {
    id: "writer-format", unit: "office-2A", lesson: 2, app: "writer",
    title: "Format a poster",
    goal: "Make a plain document look good: fonts, sizes, colours, alignment, bullets and spacing.",
    config: { prompt: "Select text first (drag over it), then use the Home tab.", html: SCIENCE } satisfies WriterConfig,
    tasks: [
      W("title", "Make the title **Save Water** **bold**, size **24** and **centred**.", (s) => styled(s, "Save Water", (r) => r.b && r.size === 24) && paraWith(s, "Save Water")?.align === "center"),
      W("colour", "Colour the title **blue**.", (s) => styled(s, "Save Water", (r) => r.colour === "blue")),
      W("italic", "Make **Water is precious.** *italic* and **underlined**.", (s) => styled(s, "Water is precious.", (r) => r.i && r.u)),
      W("bullets", "Turn the three tips (Turn off…, Fix…, Collect…) into a **bulleted list**.", (s) => listItems(s, "ul").length >= 3),
      W("highlight", "**Highlight** the last sentence in **yellow**.", (s) => styled(s, "Small steps", (r) => r.highlight === "yellow")),
      W("font", "Change the font of the first paragraph to **Georgia** and set its **line spacing to 1.5**.", (s) => styled(s, "Every living thing", (r) => r.font === "Georgia") && paraWith(s, "Every living thing")?.spacing === 1.5),
    ],
  },
  {
    id: "writer-table", unit: "office-2A", lesson: 3, app: "writer",
    title: "Tables, pictures and shapes",
    goal: "Insert a timetable as a table, add a row, and decorate the page with a picture and a shape.",
    config: { prompt: "Make a mini timetable.", html: "<p>My Timetable</p><p><br></p>", tabs: ["home", "insert", "layout"] } satisfies WriterConfig,
    tasks: [
      W("table", "Insert a table with **3 columns** and **3 rows** (Insert › ▦ Table).", (s) => s.tables.some((t) => t.cols === 3 && t.rows >= 3)),
      W("fill", "Type **Day**, **Subject** and **Time** in the first row.", (s) => s.tables.some((t) => (t.cells[0] ?? []).map((c) => c.toLowerCase()).join("|") === "day|subject|time")),
      W("bold", "Make the first row **bold**.", (s) => s.tables.some((t) => t.headerBold && (t.cells[0] ?? []).join("") !== "")),
      W("row", "Add **one more row** (click in the last row, then + Row below).", (s) => s.tables.some((t) => t.rows >= 4) && wDid(s, "addrow")),
      W("pic", "Insert a **picture** and a **shape** on the page.", (s) => s.images.length >= 1 && s.shapes.length >= 1),
    ],
  },
  // ── office-3A ────────────────────────────────────────────────────────────
  {
    id: "writer-layout", unit: "office-3A", lesson: 1, app: "writer",
    title: "Page layout and styles",
    goal: "Use heading styles, page orientation, margins, header, footer and page numbers to finish a report.",
    config: { prompt: "Turn this plain text into a proper report.", html: REPORT } satisfies WriterConfig,
    tasks: [
      W("h1", "Give the title **Our School Trip** the **Heading 1** style.", (s) => paraWith(s, "Our School Trip")?.tag === "h1"),
      W("h2", "Give **Planning the trip** and **At the science park** the **Heading 2** style.", (s) => paraWith(s, "Planning the trip")?.tag === "h2" && paraWith(s, "At the science park")?.tag === "h2"),
      W("orient", "Set the page to **Landscape** with **Narrow** margins (Layout tab).", (s) => s.layout.orientation === "landscape" && s.layout.margins === "narrow"),
      W("header", "Add a **header** with your class, e.g. **Class 7B**.", (s) => s.layout.header.trim().length >= 3),
      W("footer", "Add a **footer** with your school's name and turn on **page numbers**.", (s) => s.layout.footer.trim().length >= 3 && s.layout.pageNumbers),
      W("save", "Save it as a **PDF** named **trip report**.", (s) => savedAs(s, "trip report", "pdf")),
    ],
  },
  {
    id: "writer-merge", unit: "office-3A", lesson: 2, app: "writer",
    title: "Mail merge: one letter, many students",
    goal: "Insert merge fields into a letter, preview it for each student and merge all the letters.",
    config: {
      prompt: "Put the cursor where the name goes, then Mailings › Insert merge field.", html: LETTER,
      merge: { fields: ["Name", "Class", "Marks"], rows: [{ Name: "Aarav", Class: "7A", Marks: "18" }, { Name: "Meera", Class: "7B", Marks: "20" }, { Name: "Kabir", Class: "7A", Marks: "15" }, { Name: "Sara", Class: "7C", Marks: "19" }] },
    } satisfies WriterConfig,
    tasks: [
      W("name", "Insert the **«Name»** field after **Dear**.", (s) => s.merge.fields.includes("Name") && /dear\s*(«name»|aarav|meera|kabir|sara)/i.test(s.text)),
      W("marks", "Insert **«Marks»** after **you scored**.", (s) => s.merge.fields.includes("Marks") && /scored\s*(«marks»|\d+)/i.test(s.text)),
      W("class", "Add a line **Class: «Class»** at the top.", (s) => s.merge.fields.includes("Class") && /class:\s*(«class»|7[abc])/i.test(s.text)),
      W("preview", "**Preview results** and look at the next student with ▶.", (s) => s.merge.previewed),
      W("merge", "**Finish & Merge** to make all 4 letters.", (s) => s.merge.merged === 4 && s.merge.fields.length >= 3),
    ],
  },
  ...OFFICE_SHEET_SLIDES,
];
