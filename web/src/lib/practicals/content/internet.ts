// Internet practicals: browsing, web addresses, tabs, favourites, history and downloads, searching (with operators),
// checking sources, email (reply, forward, Cc/Bcc, attachments, netiquette), online shopping and services, cloud and blogs.
import { task, type Practical } from "../types";
import { did, form, searched, visitedLike, type BrowserConfig, type BrowserState } from "../apps/browser";
import { did as mDid, has, sentWhere, shouting, type MailConfig, type MailState, type Msg } from "../apps/mail";
import { at, did as fDid, exists, type FileItem, type FilesConfig, type FilesState } from "../apps/files";
import { allRight, binRight, type SorterConfig, type SorterState } from "../apps/sorter";
import { before, inOrder, type OrderConfig, type OrderState } from "../apps/order";

const W = task<BrowserState>;
const E = task<MailState>;
const C = task<FilesState>;
const S = task<SorterState>;
const O = task<OrderState>;
const words = (t: string) => (t.match(/[A-Za-z']+/g) ?? []).length;

const INBOX: Msg[] = [
  { id: "m1", from: "anjali.mehra@greenschool.in", name: "Ms. Anjali Mehra", to: ["class6b@greenschool.in"], subject: "Science project due Friday", body: "Dear students,\nPlease send me your science project by Friday. Reply to tell me your topic.\n\nMs. Mehra", date: "2026-09-14 09:10" },
  { id: "m2", from: "kabir@greenschool.in", name: "Kabir", to: ["riya@greenschool.in", "meera@greenschool.in"], cc: ["zoya@greenschool.in"], subject: "Group meeting on Saturday?", body: "Hi all,\nCan we meet in the library on Saturday at 10 to plan our poster?\nKabir", date: "2026-09-14 11:30" },
  { id: "m3", from: "events@greenschool.in", name: "Green School Events", to: ["students@greenschool.in"], subject: "Science fair on 3 October", body: "The school science fair is on 3 October from 9 am. Parents are welcome!", date: "2026-09-13 16:00", attachments: ["science-fair-invite.pdf"] },
  { id: "m4", from: "winner-team@prize-claim-now.biz", name: "PRIZE WINNER TEAM", to: ["riya@greenschool.in"], subject: "YOU WON A FREE PHONE!!! Claim in 1 hour", body: "Congratulations!!! Send your home address and your parents' bank details to claim your FREE phone NOW!!!", date: "2026-09-14 12:02" },
  { id: "m5", from: "library@greenschool.in", name: "School Library", to: ["riya@greenschool.in"], subject: "Book due back", body: "Your book 'Stories from the Stars' is due back on Monday.", date: "2026-09-12 08:00" },
];
const MAIL: MailConfig = { me: "riya@greenschool.in", myName: "Riya", inbox: INBOX, files: ["science-project.docx", "volcano-photo.jpg", "poster.png", "class-list.xlsx"] };

const dir = (id: string, name: string, parent: string | null = null): FileItem => ({ id, name, folder: true, parent, size: 0, date: "2026-09-01" });
const file = (id: string, name: string, parent: string, size: number, text?: string): FileItem => ({ id, name, folder: false, parent, size, date: "2026-09-10", text });
const DRIVE: FileItem[] = [
  dir("my", "My Drive"), dir("shared", "Shared with me"),
  file("d1", "poster.png", "my", 820), file("d2", "science notes.txt", "my", 2, "Volcanoes form where plates meet."),
  dir("dh", "Homework", "my"), file("d3", "maths sums.xlsx", "dh", 14),
  file("d4", "class timetable.pdf", "shared", 120),
];

export const INTERNET_PRACTICALS: Practical[] = [
  // ── internet-1A ──────────────────────────────────────────────────────────
  {
    id: "net-or-not", unit: "internet-1A", lesson: 1, app: "sorter",
    title: "Does it need the internet?",
    goal: "Sort activities into those that need the internet and those that work without it.",
    config: {
      prompt: "Think: does this need to connect to computers far away?",
      bins: [{ id: "net", label: "Needs the internet", icon: "🌐" }, { id: "off", label: "Works without it", icon: "💻" }],
      items: [
        { id: "a", label: "Video call with Grandma in another city", icon: "📹", bin: "net" },
        { id: "b", label: "Sending an email to your teacher", icon: "✉️", bin: "net" },
        { id: "c", label: "Watching a new video on a video website", icon: "▶️", bin: "net" },
        { id: "d", label: "Searching the web for tiger facts", icon: "🔍", bin: "net" },
        { id: "e", label: "Drawing in Paint", icon: "🎨", bin: "off" },
        { id: "f", label: "Using the Calculator app", icon: "🧮", bin: "off" },
        { id: "g", label: "Typing a story in a word processor", icon: "📝", bin: "off" },
        { id: "h", label: "Playing a game already on the computer", icon: "🎮", bin: "off" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("net", "Put all the **internet** activities in their box.", (s) => binRight(s, "net")),
      S("off", "Put all the **offline** activities in their box.", (s) => binRight(s, "off")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "net-uses", unit: "internet-1A", lesson: 2, app: "sorter",
    title: "What we do on the internet",
    goal: "Sort what people do online into communicating, learning, fun and services.",
    config: {
      prompt: "Which kind of use is each one?",
      bins: [{ id: "talk", label: "Communicate", icon: "💬" }, { id: "learn", label: "Learn and find out", icon: "📚" }, { id: "fun", label: "Fun", icon: "🎵" }, { id: "serv", label: "Shop and services", icon: "🛒" }],
      items: [
        { id: "a", label: "Email a friend", bin: "talk" }, { id: "b", label: "Video call a cousin", bin: "talk" },
        { id: "c", label: "Read an online encyclopedia", bin: "learn" }, { id: "d", label: "Join an online class", bin: "learn" },
        { id: "e", label: "Listen to songs online", bin: "fun" }, { id: "f", label: "Watch a cartoon online", bin: "fun" },
        { id: "g", label: "Buy a book from an online shop", bin: "serv" }, { id: "h", label: "Book train tickets", bin: "serv" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("talk", "Place both **communicate** cards.", (s) => binRight(s, "talk")),
      S("learn", "Place both **learn** cards.", (s) => binRight(s, "learn")),
      S("all", "Get **every** card right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "first-browse", unit: "internet-1A", lesson: 3, app: "browser",
    title: "Visit your first website",
    goal: "Type a web address in the browser, click a link and go back.",
    config: { prompt: "The address bar is at the top. Click it, type, then press Enter." } satisfies BrowserConfig,
    tasks: [
      W("type", "Type **greenschool.in** in the address bar and press **Enter**.", (s) => s.typed.some((t) => /greenschool\.in/i.test(t)) && visitedLike(s, "greenschool.in")),
      W("link", "Click the **About us** link.", (s) => visitedLike(s, "greenschool.in/about") && did(s, "link")),
      W("back", "Press **← Back** to return to the home page.", (s) => did(s, "back")),
      W("lock", "Look for the **🔒 padlock**. Then visit **spacekids.org/planets**.", (s) => visitedLike(s, "spacekids.org/planets")),
    ],
  },
  // ── internet-1B ──────────────────────────────────────────────────────────
  {
    id: "web-addresses", unit: "internet-1B", lesson: 1, app: "browser",
    title: "Web addresses",
    goal: "Type full web addresses, open a page by its path, see what a typo does and spot a page that is not secure.",
    config: { prompt: "A web address (URL) looks like https://www.greenschool.in/notices" } satisfies BrowserConfig,
    tasks: [
      W("full", "Type the full address **https://www.greenschool.in/notices**.", (s) => s.typed.some((t) => /^https:\/\/www\.greenschool\.in\/notices/i.test(t))),
      W("path", "Change only the **path**: open **greenschool.in/contact**.", (s) => s.typed.some((t) => /greenschool\.in\/contact/i.test(t))),
      W("typo", "Make a typo on purpose: type **greenschol.in** and see the error.", (s) => s.visited.some((u) => /greenschol\.in/i.test(u) && !/greenschool/i.test(u))),
      W("http", "Visit **http://amazing-facts-4u.biz/tigers**. Notice **⚠️ Not secure**.", (s) => visitedLike(s, "amazing-facts-4u.biz")),
      W("domain", "Visit a **.org** site: **wildworld.org/animals/tiger**.", (s) => visitedLike(s, "wildworld.org/animals/tiger")),
    ],
  },
  {
    id: "moving-around", unit: "internet-1B", lesson: 2, app: "browser",
    title: "Moving around the web",
    goal: "Use links, Back, Forward, Refresh, Home and tabs.",
    config: { prompt: "Start at the school website.", start: "https://www.greenschool.in/" } satisfies BrowserConfig,
    tasks: [
      W("links", "Click **two different links** on the school website.", (s) => new Set(s.visited.filter((u) => /greenschool\.in\/\w/.test(u))).size >= 2 && did(s, "link")),
      W("backfwd", "Use **← Back** and then **→ Forward**.", (s) => did(s, "back") && did(s, "forward")),
      W("refresh", "**⟳ Refresh** the page.", (s) => did(s, "refresh")),
      W("tab", "Open the SpaceKids link in a **new tab** (it says so), so you have **two tabs**.", (s) => s.maxTabs >= 2 && visitedLike(s, "spacekids.org")),
      W("close", "**Close** a tab with **×**.", (s) => did(s, "closetab")),
      W("home", "Press **⌂ Home** to go to the start page.", (s) => did(s, "home")),
    ],
  },
  {
    id: "fav-history", unit: "internet-1B", lesson: 3, app: "browser",
    title: "Favourites, history and downloads",
    goal: "Save a favourite, find a page again in History and download a file.",
    config: { prompt: "Your teacher asks for the exam timetable.", start: "https://www.greenschool.in/" } satisfies BrowserConfig,
    tasks: [
      W("fav", "Open **Notices** and add it to your **favourites** (☆).", (s) => s.favourites.some((u) => /greenschool\.in\/notices/.test(u))),
      W("away", "Go to **spacekids.org/planets**, then open Notices from the **favourites bar**.", (s) => did(s, "openfav") && visitedLike(s, "spacekids.org")),
      W("dl", "**Download** the **exam-timetable.pdf** file.", (s) => s.downloads.includes("exam-timetable.pdf")),
      W("dlpanel", "Open the **⬇ Downloads** list to see it.", (s) => did(s, "downloads") && s.downloads.length > 0),
      W("hist", "Open **🕘 History** and reopen the SpaceKids page from it.", (s) => did(s, "openhistory")),
    ],
  },
  // ── internet-2A ──────────────────────────────────────────────────────────
  {
    id: "search-basics", unit: "internet-2A", lesson: 1, app: "browser",
    title: "Use a search engine",
    goal: "Search with good keywords, read the results and open the best one.",
    config: { prompt: "Findit is the search engine on the start page." } satisfies BrowserConfig,
    tasks: [
      W("kw", "Search for **planets**.", (s) => searched(s, (q) => /planets?/i.test(q))),
      W("open", "Open a **SpaceKids** result from the list.", (s) => visitedLike(s, "spacekids.org") && did(s, "link")),
      W("q", "Find out **which planet is red**: search with **2 or more keywords** (e.g. red planet).", (s) => searched(s, (q) => q.trim().split(/\s+/).length >= 2 && /red|mars/i.test(q))),
      W("mars", "Open the page about **Mars**.", (s) => visitedLike(s, "/planets/mars")),
      W("bar", "Search straight from the **address bar**: type **mango lassi** there and press Enter.", (s) => s.typed.some((t) => /mango lassi/i.test(t)) && searched(s, (q) => /mango lassi/i.test(q))),
    ],
  },
  {
    id: "search-tricks", unit: "internet-2A", lesson: 2, app: "browser",
    title: "Smart search tricks",
    goal: "Use quotes, minus, site: and filetype: to get exactly what you need.",
    config: { prompt: "Each trick narrows down the results. Watch the number of results change." } satisfies BrowserConfig,
    tasks: [
      W("quotes", 'Search for the exact phrase **"save water"** (with the quotes).', (s) => searched(s, (q) => /"save water"/i.test(q))),
      W("minus", "Search **planets** but leave out Mars: **planets -mars**.", (s) => searched(s, (q) => /planets/i.test(q) && /-mars/i.test(q))),
      W("site", "Search only the school site: **exam site:greenschool.in**.", (s) => searched(s, (q) => /site:(www\.)?greenschool\.in/i.test(q))),
      W("pdf", "Find a PDF: **summer drinks filetype:pdf**, open it and **download** it.", (s) => searched(s, (q) => /filetype:pdf/i.test(q)) && s.downloads.includes("summer-drinks.pdf")),
      W("or", "Search for **tiger OR elephant**.", (s) => searched(s, (q) => /\bOR\b/.test(q))),
    ],
  },
  {
    id: "check-facts", unit: "internet-2A", lesson: 3, app: "browser",
    title: "Check what you find",
    goal: "Compare two websites, decide which one to trust and hand in your answer.",
    config: { prompt: "Homework: where do wild tigers live? Search for tiger facts." } satisfies BrowserConfig,
    tasks: [
      W("search", "Search for **tiger facts**.", (s) => searched(s, (q) => /tiger/i.test(q))),
      W("both", "Open **both** the WildWorld tiger page and the amazing-facts-4u page.", (s) => visitedLike(s, "wildworld.org/animals/tiger") && visitedLike(s, "amazing-facts-4u.biz")),
      W("hw", "Go to **greenschool.in/homework** and answer: tigers live in **Asia**; trust **wildworld.org**; give a reason.", (s) => form(s, "greenschool-homework")?.tigers === "Asia" && form(s, "greenschool-homework")?.trust === "wildworld.org" && words(form(s, "greenschool-homework")?.why ?? "") >= 3),
    ],
  },
  // ── internet-2B ──────────────────────────────────────────────────────────
  {
    id: "email-parts", unit: "internet-2B", lesson: 1, app: "sorter",
    title: "Valid email addresses",
    goal: "Spot which email addresses are written correctly.",
    config: {
      prompt: "An email address is username@domain, with no spaces.",
      bins: [{ id: "ok", label: "Valid address", icon: "✅" }, { id: "bad", label: "Not valid", icon: "❌" }],
      items: [
        { id: "a", label: "riya.sharma@greenschool.in", bin: "ok" }, { id: "b", label: "kabir_7b@mailbox.com", bin: "ok" },
        { id: "c", label: "office@greencity.gov.in", bin: "ok" }, { id: "d", label: "riya sharma@greenschool.in", bin: "bad" },
        { id: "e", label: "kabir.greenschool.in", bin: "bad" }, { id: "f", label: "meera@@mailbox.com", bin: "bad" },
        { id: "g", label: "@greenschool.in", bin: "bad" }, { id: "h", label: "zoya@mailbox", bin: "bad" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("ok", "Find all **three valid** addresses.", (s) => binRight(s, "ok")),
      S("bad", "Put every **broken** address in Not valid.", (s) => binRight(s, "bad")),
      S("all", "Get them **all** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "email-reply", unit: "internet-2B", lesson: 2, app: "mail",
    title: "Write, reply and forward",
    goal: "Read your inbox, reply to your teacher, reply all to a group, forward a message and deal with spam.",
    config: MAIL,
    tasks: [
      E("reply", "Open Ms. Mehra's email and **Reply** with your project topic (at least 8 words).", (s) => sentWhere(s, (m) => m.kind === "reply" && m.ref === "m1" && words(m.body.split("On ")[0]) >= 8)),
      E("replyall", "Kabir wrote to a group. **Reply all** to say if you can come.", (s) => sentWhere(s, (m) => m.kind === "replyall" && m.ref === "m2" && m.to.length + m.cc.length >= 3)),
      E("fwd", "**Forward** the Science fair email to your parent at **mum@homemail.in**.", (s) => sentWhere(s, (m) => m.kind === "forward" && m.ref === "m3" && has(m.to, "mum@homemail.in"))),
      E("new", "**Compose** a new email to **kabir@greenschool.in** with a subject.", (s) => sentWhere(s, (m) => m.kind === "new" && has(m.to, "kabir@greenschool.in") && m.subject.trim().length >= 3)),
      E("spam", "The prize email is a trick. **Report it as spam**.", (s) => s.spam.includes("m4") && mDid(s, "spam")),
    ],
  },
  {
    id: "email-cc", unit: "internet-2B", lesson: 3, app: "mail",
    title: "Attachments, Cc, Bcc and netiquette",
    goal: "Send your project as an attachment, use Cc and Bcc correctly and follow email manners.",
    config: MAIL,
    tasks: [
      E("sig", "Add a **signature** in ⚙ Settings (your name and class).", (s) => s.signature.trim().length >= 4),
      E("attach", "Email **science-project.docx** to **anjali.mehra@greenschool.in** as an **attachment**.", (s) => sentWhere(s, (m) => has(m.to, "anjali.mehra@greenschool.in") && m.attachments.includes("science-project.docx"))),
      E("cc", "In that email, **Cc** your parent **mum@homemail.in**.", (s) => sentWhere(s, (m) => has(m.to, "anjali.mehra@greenschool.in") && has(m.cc, "mum@homemail.in"))),
      E("bcc", "Invite **kabir@**, **meera@** and **zoya@greenschool.in** to your birthday using **Bcc** so they can't see each other's addresses.", (s) => sentWhere(s, (m) => ["kabir@greenschool.in", "meera@greenschool.in", "zoya@greenschool.in"].every((w) => has(m.bcc, w)))),
      E("manners", "Every email you send has a **subject**, a greeting and **no SHOUTING** in capitals.", (s) => s.sent.length >= 2 && s.sent.every((m) => m.subject.trim() && !shouting(m.body) && /\b(hi|hello|dear|good (morning|afternoon|evening))\b/i.test(m.body))),
    ],
  },
  // ── internet-3A ──────────────────────────────────────────────────────────
  {
    id: "connections", unit: "internet-3A", lesson: 1, app: "sorter",
    title: "Ways to connect",
    goal: "Sort internet connections into wired, wireless and mobile.",
    config: {
      prompt: "How does each connection carry the data?",
      bins: [{ id: "wired", label: "Wired", icon: "🔌" }, { id: "wifi", label: "Wireless (local / satellite)", icon: "📶" }, { id: "mobile", label: "Mobile network", icon: "📱" }],
      items: [
        { id: "a", label: "Fibre-optic broadband", bin: "wired" }, { id: "b", label: "DSL over a telephone line", bin: "wired" }, { id: "c", label: "Dial-up modem", bin: "wired" },
        { id: "d", label: "Wi-Fi from a home router", bin: "wifi" }, { id: "e", label: "Satellite internet for a mountain village", bin: "wifi" },
        { id: "f", label: "4G on a phone", bin: "mobile" }, { id: "g", label: "5G", bin: "mobile" }, { id: "h", label: "Phone hotspot sharing mobile data", bin: "mobile" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("wired", "Place the **three wired** connections.", (s) => binRight(s, "wired")),
      S("mobile", "Place the **mobile** connections.", (s) => binRight(s, "mobile")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "services", unit: "internet-3A", lesson: 2, app: "order",
    title: "How an email travels",
    goal: "Put the journey of an email in order, from Send to the inbox.",
    config: {
      prompt: "Arrange the steps from first to last.",
      items: ["You click Send", "Your email app passes the message to your mail server (SMTP)", "The mail server asks DNS where the other domain's mail server is", "The message travels across the internet to that server", "It waits in your friend's mailbox on their server", "Your friend's app downloads it and shows it in the inbox"],
      start: [3, 0, 5, 2, 4, 1],
    } satisfies OrderConfig,
    tasks: [
      O("first", "Put **You click Send** first.", (s) => s.order[0] === "You click Send"),
      O("dns", "DNS must be asked **before** the message travels.", (s) => before(s, "The mail server asks DNS where the other domain's mail server is", "The message travels across the internet to that server")),
      O("all", "Get the whole journey right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "shop-gov", unit: "internet-3A", lesson: 3, app: "browser",
    title: "Shop safely and use e-services",
    goal: "Buy books on a secure shopping site and register a complaint on the city's e-governance portal.",
    config: { prompt: "Your parent says you may order two books. Then report the broken street light near your home." } satisfies BrowserConfig,
    tasks: [
      W("https", "Open **booknest.in** and check the **🔒** in the address bar (https).", (s) => s.visited.some((u) => /^https:\/\/www\.booknest\.in/.test(u))),
      W("cart", "Add **two different** books to the cart.", (s) => s.cart.length >= 2 || (s.order !== null && did(s, "addcart"))),
      W("qty", "In the cart, change one book's **quantity** to 2.", (s) => s.cart.some((c) => c.qty >= 2) || did(s, "qty")),
      W("order", "**Check out** on the secure page and choose **Pay on delivery**.", (s) => !!s.order && s.order.secure && s.order.payment === "cod"),
      W("gov", "On **greencity.gov.in**, register a complaint: **Street light not working**, with the place and details.", (s) => form(s, "greencity-complaint")?.problem === "Street light not working" && (form(s, "greencity-complaint")?.place ?? "").trim().length >= 3 && (form(s, "greencity-complaint")?.details ?? "").trim().length >= 5),
    ],
  },
  // ── internet-3B ──────────────────────────────────────────────────────────
  {
    id: "cloud-or-local", unit: "internet-3B", lesson: 1, app: "sorter",
    title: "Cloud or this device?",
    goal: "Decide where each file or app lives: in the cloud or only on this computer.",
    config: {
      prompt: "Cloud = stored on servers on the internet and reachable from any device.",
      bins: [{ id: "cloud", label: "In the cloud", icon: "☁️" }, { id: "local", label: "Only on this device", icon: "💻" }],
      items: [
        { id: "a", label: "A document in an online drive that you open on your phone too", bin: "cloud" },
        { id: "b", label: "Photos that back up automatically to an online account", bin: "cloud" },
        { id: "c", label: "An email in a web mail inbox", bin: "cloud" },
        { id: "d", label: "A slide deck edited by three classmates at once", bin: "cloud" },
        { id: "e", label: "A drawing saved to the C: drive", bin: "local" },
        { id: "f", label: "A file on a pen drive in your pocket", bin: "local" },
        { id: "g", label: "A game installed on the computer that works without internet", bin: "local" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("cloud", "Find the **four** cloud examples.", (s) => binRight(s, "cloud")),
      S("local", "Find the **three** local examples.", (s) => binRight(s, "local")),
      S("all", "Get **every** card right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "cloud-share", unit: "internet-3B", lesson: 2, app: "files",
    title: "Store and share in the cloud",
    goal: "Organise your online drive, create a file and share it with the right permissions.",
    config: { items: DRIVE, start: "my", cloud: true, prompt: "Your group project lives in the cloud drive." } satisfies FilesConfig,
    tasks: [
      C("folder", "In **My Drive**, create a folder named **Group Project**.", (s) => !!at(s, "My Drive/Group Project")?.folder),
      C("file", "Inside it, create **ideas.txt** and write at least five words.", (s) => (at(s, "My Drive/Group Project/ideas.txt")?.text ?? "").trim().split(/\s+/).length >= 5),
      C("edit", "**Share** ideas.txt with **kabir@greenschool.in** so he **can edit**.", (s) => !!at(s, "My Drive/Group Project/ideas.txt")?.sharedWith?.some((w) => w.email === "kabir@greenschool.in" && w.role === "edit")),
      C("view", "Share **poster.png** with **anjali.mehra@greenschool.in** as **view only**.", (s) => !!at(s, "My Drive/poster.png")?.sharedWith?.some((w) => w.email === "anjali.mehra@greenschool.in" && w.role === "view")),
      C("move", "Move **poster.png** into **Group Project**.", (s) => exists(s, "My Drive/Group Project/poster.png") && fDid(s, "paste-move")),
    ],
  },
  {
    id: "blog", unit: "internet-3B", lesson: 3, app: "browser",
    title: "Write a blog post",
    goal: "Publish a short, safe blog post and leave a kind comment on someone else's post.",
    config: { prompt: "BlogTree is a blogging site for the class.", start: "https://www.blogtree.com/" } satisfies BrowserConfig,
    tasks: [
      W("post", "Click **New post** and publish a post with a **title** and **at least 40 words**.", (s) => s.posts.some((p) => p.title.trim().length >= 3 && words(p.body) >= 40)),
      W("tags", "Give your post at least one **tag**.", (s) => s.posts.some((p) => p.tags.trim().length >= 2)),
      W("safe", "Keep it safe: no phone numbers or home address in the post.", (s) => s.posts.length > 0 && s.posts.every((p) => !/\d{6,}/.test(p.body.replace(/\s/g, "")) && !/\b(my address|i live at|house no)\b/i.test(p.body))),
      W("comment", "Leave a **kind comment** (at least 5 words) on a classmate's post.", (s) => s.comments.some((c) => words(c) >= 5)),
    ],
  },
];
