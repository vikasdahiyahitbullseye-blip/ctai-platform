// Operating systems practicals: power, mouse and keyboard, the Windows desktop, windows and Settings,
// File Explorer (create, rename, delete, restore, copy, move, sort, search, extensions) and OS ideas.
import { task, type Practical } from "../types";
import type { MouseConfig, MouseState } from "../apps/mouse";
import { allLines, lineDone, type TypingConfig, type TypingState } from "../apps/typing";
import { modeOf, type DesktopConfig, type DesktopState } from "../apps/desktop";
import { at, did, exists, inBin, type FileItem, type FilesConfig, type FilesState } from "../apps/files";
import { allRight, binRight, type SorterConfig, type SorterState } from "../apps/sorter";
import { before, inOrder, type OrderConfig, type OrderState } from "../apps/order";

const M = task<MouseState>;
const T = task<TypingState>;
const D = task<DesktopState>;
const X = task<FilesState>;
const S = task<SorterState>;
const O = task<OrderState>;

/** A small make-believe PC: top folders plus files and sub-folders. */
const dir = (id: string, name: string, parent: string | null = null, date = "2026-06-01"): FileItem => ({ id, name, folder: true, parent, size: 0, date });
const file = (id: string, name: string, parent: string, size: number, date: string, text?: string): FileItem => ({ id, name, folder: false, parent, size, date, text });
const TOPS = [dir("desk", "Desktop"), dir("docs", "Documents"), dir("down", "Downloads"), dir("pics", "Pictures"), dir("music", "Music")];

const PC_BASIC: FileItem[] = [
  ...TOPS,
  file("f1", "my poem.txt", "docs", 1, "2026-07-02", "The rain taps on my window…"),
  file("f2", "holiday.jpg", "pics", 2400, "2026-05-14"),
  file("f3", "old list.txt", "docs", 1, "2025-11-20", "milk, bread, eggs"),
  file("f4", "song.mp3", "music", 3800, "2026-02-08"),
];
const PC_MESSY: FileItem[] = [
  ...TOPS,
  file("m1", "science project.docx", "desk", 48, "2026-08-11"),
  file("m2", "volcano.jpg", "desk", 1900, "2026-08-10"),
  file("m3", "maths homework.xlsx", "desk", 22, "2026-09-02"),
  file("m4", "birthday.mp4", "down", 52000, "2026-03-15"),
  file("m5", "setup.exe", "down", 9100, "2026-01-30"),
  file("m6", "plants.jpg", "down", 1300, "2026-08-09"),
  dir("sci", "Science", "docs", "2026-07-01"),
  file("m7", "notes.txt", "sci", 2, "2026-07-21", "Plants need light, water and air."),
  file("m8", "report.docx", "sci", 64, "2026-08-01"),
  file("m9", "atlas.pdf", "docs", 5200, "2025-12-12"),
  file("m10", "class photo.png", "pics", 3100, "2026-04-04"),
  file("m11", "drums.mp3", "music", 4100, "2026-06-18"),
];
const PC_TYPES: FileItem[] = [
  ...TOPS,
  file("t1", "story", "docs", 1, "2026-09-01", "Once upon a time…"),
  file("t2", "story.txt", "docs", 1, "2026-09-01", "Once upon a time…"),
  file("t3", "budget.xlsx", "docs", 18, "2026-08-20"),
  file("t4", "talk.pptx", "docs", 340, "2026-08-25"),
  file("t5", "letter.docx", "docs", 30, "2026-08-28"),
  file("t6", "home.html", "docs", 2, "2026-09-03", "<h1>My home page</h1>"),
  file("t7", "photos.zip", "down", 8800, "2026-07-07"),
  file("t8", "game.exe", "down", 15000, "2026-06-06"),
];

export const OS_PRACTICALS: Practical[] = [
  // ── os-1A ───────────────────────────────────────────────────────────────
  {
    id: "power-off", unit: "os-1A", lesson: 1, app: "desktop",
    title: "Switch off the right way",
    goal: "Use the Start menu to close your work and shut the computer down safely, then switch it on again.",
    config: { prompt: "Never just pull the plug! Save your work, close your apps and use Shut down." } satisfies DesktopConfig,
    tasks: [
      D("start", "Open the **Start menu** (the ⊞ button on the taskbar).", (s) => s.startOpened),
      D("open", "Open **Notepad** and type a word.", (s) => s.opened.includes("notepad")),
      D("save", "Save your note: **File › Save**.", (s) => s.notepadSaved.trim().length > 0, "Type a word in Notepad, then click 💾 File › Save."),
      D("off", "Shut down properly: **Start › ⏻ Power › Shut down**, after saving or closing your apps.", (s) => s.poweredOffProperly, "Save your note first (or close Notepad), then use Power › Shut down."),
      D("on", "Press the **power button** to switch the computer on again.", (s) => s.poweredOffProperly && s.power === "on"),
    ],
  },
  {
    id: "mouse-skills", unit: "os-1A", lesson: 2, app: "mouse",
    title: "Mouse skills playground",
    goal: "Practise every mouse action: click, double-click, right-click, drag and drop, scroll and point.",
    config: { balloons: 6 } satisfies MouseConfig,
    tasks: [
      M("click", "**Click** to pop all the balloons.", (s) => s.popped >= s.balloons, "Point at a balloon and press the left button once."),
      M("double", "**Double-click** the folder to open it.", (s) => s.opened, "Press the left button twice, quickly, without moving the mouse."),
      M("right", "**Right-click** the picture and choose **Properties**.", (s) => s.menu === "Properties"),
      M("drag", "**Drag and drop** every file into the folder.", (s) => s.dropped.length >= s.toDrop, "Hold the left button down on a file, move it onto the folder, then let go."),
      M("scroll", "**Scroll** to the end of the list.", (s) => s.scrolledEnd, "Roll the mouse wheel, or drag the scroll bar."),
      M("hover", "**Point** (hover) at the button to see its tooltip.", (s) => s.hovered),
      M("triple", "**Triple-click** the sentence to select the whole line.", (s) => s.tripleOk, "Click three times quickly."),
    ],
  },
  {
    id: "keyboard-keys", unit: "os-1A", lesson: 3, app: "typing",
    title: "Keyboard practice",
    goal: "Type lines exactly, using Shift, Caps Lock, the Spacebar, Enter and Backspace.",
    config: { prompt: "Type each line exactly as shown, then press Enter.", lines: ["my cat is fat", "I Like Maths", "GREEN SCHOOL", "Class 3, Roll No. 12!"] } satisfies TypingConfig,
    tasks: [
      T("l1", "Type **my cat is fat** (use the **Spacebar** between words) and press **Enter**.", (s) => lineDone(s, 0) && s.space && s.enters >= 1),
      T("shift", "Type **I Like Maths**: hold **Shift** for each capital letter.", (s) => lineDone(s, 1) && s.shift),
      T("caps", "Type **GREEN SCHOOL** with **Caps Lock** on.", (s) => lineDone(s, 2) && s.caps, "Press Caps Lock once, type, then press it again to switch it off."),
      T("sym", "Type **Class 3, Roll No. 12!** (Shift + 1 makes **!**).", (s) => lineDone(s, 3)),
      T("fix", "Make a mistake on purpose and fix it with **Backspace**.", (s) => s.backspaces >= 1),
      T("all", "Finish **all four lines** exactly.", (s) => allLines(s)),
    ],
  },
  // ── os-1B ───────────────────────────────────────────────────────────────
  {
    id: "desktop-tour", unit: "os-1B", lesson: 1, app: "desktop",
    title: "Explore the desktop",
    goal: "Open programs from desktop icons, use Show desktop and find the clock.",
    config: { prompt: "The desktop is your work table. Icons are shortcuts to your apps." } satisfies DesktopConfig,
    tasks: [
      D("icon", "**Double-click** the File Explorer icon on the desktop to open it.", (s) => s.opened.includes("explorer")),
      D("np", "Open **Notepad** from its desktop icon too.", (s) => s.opened.includes("notepad")),
      D("show", "Click **Show desktop** (the thin strip at the far right of the taskbar) to hide every window.", (s) => s.desktopShown),
      D("clock", "Open the **Clock** app (search for it in Start).", (s) => s.opened.includes("clock"), "Open Start and type 'clock'."),
    ],
  },
  {
    id: "start-taskbar", unit: "os-1B", lesson: 2, app: "desktop",
    title: "Start menu and taskbar",
    goal: "Search for an app, pin it to the taskbar and open it from there.",
    config: { prompt: "The Start menu holds all your apps. The taskbar keeps your favourites one click away." } satisfies DesktopConfig,
    tasks: [
      D("search", "Open Start and **search** for Calculator, then open it.", (s) => s.searchedOpen.includes("calculator"), "Type 'calc' in the search box."),
      D("sum", "Use the Calculator to work out **125 × 8**.", (s) => s.calc === "1000"),
      D("pin", "**Pin** Paint to the taskbar (right-click it in Start › Pin to taskbar).", (s) => s.pinned.includes("paint")),
      D("open", "Open **Paint** from its taskbar button.", (s) => s.pinned.includes("paint") && s.opened.includes("paint")),
    ],
  },
  {
    id: "window-parts", unit: "os-1B", lesson: 3, app: "desktop",
    title: "Open, move and close windows",
    goal: "Use the title bar and its buttons to move, resize and close windows.",
    config: { prompt: "Every window has a title bar with — (minimise), ☐ (maximise) and ✕ (close)." } satisfies DesktopConfig,
    tasks: [
      D("two", "Open **two** apps at the same time.", (s) => s.open.length >= 2),
      D("move", "**Move** a window by dragging its title bar.", (s) => s.moved.length >= 1),
      D("max", "**Maximise** a window so it fills the screen.", (s) => s.maximised.length >= 1),
      D("close", "**Close** a window with ✕.", (s) => s.closed.length >= 1),
      D("none", "Close **every** window so the desktop is clear.", (s) => s.closed.length >= 2 && s.open.length === 0),
    ],
  },
  // ── os-2A ───────────────────────────────────────────────────────────────
  {
    id: "min-max-switch", unit: "os-2A", lesson: 1, app: "desktop",
    title: "Minimise, maximise and switch",
    goal: "Work with several apps: minimise one, bring it back from the taskbar and switch between them.",
    config: { prompt: "Open three apps and practise moving between them." } satisfies DesktopConfig,
    tasks: [
      D("three", "Open **three** apps.", (s) => s.open.length >= 3),
      D("min", "**Minimise** one window (—).", (s) => s.minimised.length >= 1),
      D("back", "Bring it back by clicking its **taskbar button**.", (s) => s.restoredFromTaskbar),
      D("switch", "**Switch** between windows at least 3 times (click a window or its taskbar button).", (s) => s.switches >= 3),
      D("tv", "Open **Task view** to see all your windows at once.", (s) => s.taskView),
    ],
  },
  {
    id: "snap", unit: "os-2A", lesson: 2, app: "desktop",
    title: "Snap two apps side by side",
    goal: "Use snap layouts to put Notepad and Calculator next to each other.",
    config: { prompt: "Hover over ☐ (maximise) to see the snap layouts, then choose a half." } satisfies DesktopConfig,
    tasks: [
      D("left", "Snap **Notepad** to the **left** half.", (s) => s.snapped.left === "notepad"),
      D("right", "Snap **Calculator** to the **right** half.", (s) => s.snapped.right === "calculator"),
      D("use", "With both snapped, work out **48 ÷ 6** on the Calculator.", (s) => s.snapped.left === "notepad" && s.snapped.right === "calculator" && s.calc === "8"),
      D("note", "Type the answer in Notepad and save it.", (s) => modeOf(s, "notepad") === "left" && s.notepadSaved.includes("8")),
    ],
  },
  {
    id: "personalise", unit: "os-2A", lesson: 3, app: "desktop",
    title: "Personalise Windows",
    goal: "Use Settings to change the background, mode, accent colour and display, and to read about your PC.",
    config: { prompt: "Open ⚙️ Settings from the Start menu." } satisfies DesktopConfig,
    tasks: [
      D("open", "Open **Settings**.", (s) => s.opened.includes("settings")),
      D("bg", "Change the desktop **background** to **Sunset**.", (s) => s.background === "Sunset"),
      D("dark", "Switch to **dark mode**.", (s) => s.theme === "dark"),
      D("accent", "Pick a **green** accent colour.", (s) => s.accent === "#10893e"),
      D("display", "In **Display**, turn on **Night light** and set brightness below 70%.", (s) => s.nightLight && s.brightness < 70),
      D("about", "Open **System › About** to see your PC's details.", (s) => s.aboutSeen),
    ],
  },
  // ── os-2B ───────────────────────────────────────────────────────────────
  {
    id: "folders", unit: "os-2B", lesson: 1, app: "files",
    title: "Find your way around folders",
    goal: "Open folders, go back up, and open a file inside a folder.",
    config: { items: PC_MESSY, start: "docs", prompt: "Files live inside folders, and folders can live inside other folders." } satisfies FilesConfig,
    tasks: [
      X("sci", "Open the **Science** folder inside Documents (double-click it).", (s) => s.cwd === "Documents/Science"),
      X("open", "Open **notes.txt** to read it.", (s) => s.opened.includes("notes.txt")),
      X("up", "Go **up** one level back to Documents (↑).", (s) => s.opened.includes("notes.txt") && s.cwd === "Documents"),
      X("pics", "Use the **navigation pane** on the left to open **Pictures**.", (s) => s.cwd === "Pictures"),
    ],
  },
  {
    id: "create-rename-save", unit: "os-2B", lesson: 2, app: "files",
    title: "Create, rename and save",
    goal: "Make a folder for your work, create a text file inside it, write in it and save.",
    config: { items: PC_BASIC, start: "docs", prompt: "Keep your work tidy: one folder per subject." } satisfies FilesConfig,
    tasks: [
      X("folder", "In Documents, create a **new folder** named **English**.", (s) => !!at(s, "Documents/English")?.folder, "Click 📁+ New folder, type English, press Enter."),
      X("file", "Inside **English**, create a **new text file** named **diary.txt**.", (s) => exists(s, "Documents/English/diary.txt")),
      X("save", "Open diary.txt, **write a sentence** and **Save**.", (s) => (at(s, "Documents/English/diary.txt")?.text ?? "").trim().split(/\s+/).length >= 3, "Double-click the file, type, then click 💾 Save."),
      X("rename", "**Rename** **my poem.txt** to **rain poem.txt** (select it, then F2 or ✏️ Rename).", (s) => exists(s, "Documents/rain poem.txt") && !exists(s, "Documents/my poem.txt")),
    ],
  },
  {
    id: "recycle", unit: "os-2B", lesson: 3, app: "files",
    title: "Delete and the Recycle Bin",
    goal: "Delete files, rescue one from the Recycle Bin and empty the bin.",
    config: { items: PC_BASIC, start: "docs", prompt: "Deleted files wait in the Recycle Bin until you empty it." } satisfies FilesConfig,
    tasks: [
      X("del", "**Delete** **old list.txt**.", (s) => !exists(s, "Documents/old list.txt") && inBin(s, "old list.txt")),
      X("oops", "Oops! Also delete **my poem.txt**, then open the **Recycle Bin**.", (s) => inBin(s, "my poem.txt") && s.cwd === "Recycle Bin"),
      X("restore", "**Restore** my poem.txt so it goes back to Documents.", (s) => exists(s, "Documents/my poem.txt") && did(s, "restore")),
      X("empty", "**Empty** the Recycle Bin so old list.txt is gone for ever.", (s) => did(s, "empty") && !inBin(s, "old list.txt") && !exists(s, "Documents/old list.txt")),
    ],
  },
  // ── os-3A ───────────────────────────────────────────────────────────────
  {
    id: "copy-move", unit: "os-3A", lesson: 1, app: "files",
    title: "Tidy the desktop: copy and move",
    goal: "Move files to the right folders with Cut and Paste, and keep a backup with Copy and Paste.",
    config: { items: PC_MESSY, start: "desk", prompt: "The Desktop is messy. Put each file where it belongs." } satisfies FilesConfig,
    tasks: [
      X("move1", "**Move** (Cut, Paste) **volcano.jpg** from the Desktop into **Pictures**.", (s) => exists(s, "Pictures/volcano.jpg") && !exists(s, "Desktop/volcano.jpg")),
      X("move2", "Move **science project.docx** into **Documents/Science**.", (s) => exists(s, "Documents/Science/science project.docx") && !exists(s, "Desktop/science project.docx")),
      X("copy", "**Copy** **maths homework.xlsx** into Documents, keeping the one on the Desktop too.", (s) => exists(s, "Documents/maths homework.xlsx") && exists(s, "Desktop/maths homework.xlsx")),
      X("keys", "Do one copy or move with the **keyboard shortcuts** (Ctrl+C or Ctrl+X, then Ctrl+V).", (s) => did(s, "paste-copy") || did(s, "paste-move"), "Click the file, press Ctrl+X, open the folder, press Ctrl+V."),
      X("photo", "Move **plants.jpg** from Downloads into Pictures.", (s) => exists(s, "Pictures/plants.jpg") && !exists(s, "Downloads/plants.jpg")),
    ],
  },
  {
    id: "sort-search", unit: "os-3A", lesson: 2, app: "files",
    title: "Sort, search and view",
    goal: "Change the view, sort files by size and date, and search to find a lost file.",
    config: { items: PC_MESSY, start: "down", prompt: "Big files fill up the disk. Find them, and find a lost note." } satisfies FilesConfig,
    tasks: [
      X("details", "Switch to **Details** view so you can see sizes and dates.", (s) => s.view === "details"),
      X("size", "Sort Downloads by **Size**, biggest first.", (s) => s.sort === "size" && s.desc && s.cwd === "Downloads"),
      X("date", "Open Documents and sort by **Date modified**, newest first.", (s) => s.sort === "date" && s.desc && s.cwd === "Documents"),
      X("search", "From Documents, **search** for **notes** to find the lost note.", (s) => s.searchHits.some((p) => p.toLowerCase() === "documents/science/notes.txt")),
    ],
  },
  {
    id: "extensions", unit: "os-3A", lesson: 3, app: "files",
    title: "File types and extensions",
    goal: "Show file name extensions, find each file's type and fix a file that has no extension.",
    config: { items: PC_TYPES, start: "docs", prompt: "The letters after the dot tell Windows which app opens a file." } satisfies FilesConfig,
    tasks: [
      X("show", "Turn on **File name extensions**.", (s) => s.showExt),
      X("details", "Use **Details** view and sort by **Type**.", (s) => s.view === "details" && s.sort === "type"),
      X("fix", "The file **story** has no extension. Rename it to **story2.txt**.", (s) => exists(s, "Documents/story2.txt") && !exists(s, "Documents/story")),
      X("html", "Open **home.html**, add a line of text and Save it.", (s) => (at(s, "Documents/home.html")?.text ?? "").length > "<h1>My home page</h1>".length),
      X("exe", "An unknown **.exe** program is in Downloads. Delete it to be safe.", (s) => inBin(s, "game.exe")),
    ],
  },
  // ── os-3B ───────────────────────────────────────────────────────────────
  {
    id: "os-jobs", unit: "os-3B", lesson: 1, app: "sorter",
    title: "What does the OS do?",
    goal: "Sort everyday events into the job of the operating system that handles each one.",
    config: {
      prompt: "Which job of the OS is at work?",
      bins: [{ id: "proc", label: "Process management", icon: "⚙️" }, { id: "mem", label: "Memory management", icon: "🧠" }, { id: "file", label: "File management", icon: "📁" }, { id: "dev", label: "Device management", icon: "🖨️" }, { id: "sec", label: "Security", icon: "🔒" }],
      items: [
        { id: "a", label: "Music keeps playing while you type a story", bin: "proc" },
        { id: "b", label: "A frozen app is ended from Task Manager", bin: "proc" },
        { id: "c", label: "A closed app's RAM is given to a new app", bin: "mem" },
        { id: "d", label: "Too many tabs: the PC uses virtual memory", bin: "mem" },
        { id: "e", label: "A folder is renamed and moved", bin: "file" },
        { id: "f", label: "Files are listed by date in a folder", bin: "file" },
        { id: "g", label: "A new printer works after its driver loads", bin: "dev" },
        { id: "h", label: "A pen drive appears as drive E:", bin: "dev" },
        { id: "i", label: "The PC asks for your PIN at sign-in", bin: "sec" },
        { id: "j", label: "A guest user cannot open your files", bin: "sec" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("proc", "Place both **process management** examples.", (s) => binRight(s, "proc")),
      S("mem", "Place both **memory management** examples.", (s) => binRight(s, "mem")),
      S("rest", "Place the file, device and security examples.", (s) => binRight(s, "file") && binRight(s, "dev") && binRight(s, "sec")),
      S("all", "Get **all 10** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "cui-gui", unit: "os-3B", lesson: 2, app: "sorter",
    title: "CUI or GUI? Which OS?",
    goal: "Tell command-line and graphical interfaces apart, and match operating systems to devices.",
    config: {
      prompt: "Sort each card.",
      bins: [{ id: "cui", label: "CUI (type commands)", icon: "⌨️" }, { id: "gui", label: "GUI (click icons)", icon: "🖱️" }, { id: "mob", label: "Mobile OS", icon: "📱" }],
      items: [
        { id: "a", label: "C:\\> dir /w", bin: "cui" },
        { id: "b", label: "Typing 'mkdir Science' to make a folder", bin: "cui" },
        { id: "c", label: "Needs you to remember exact commands", bin: "cui" },
        { id: "d", label: "Windows 11 desktop with a Start menu", bin: "gui" },
        { id: "e", label: "Double-clicking a folder icon to open it", bin: "gui" },
        { id: "f", label: "Uses windows, icons, menus and a pointer", bin: "gui" },
        { id: "g", label: "Android on a phone", bin: "mob" },
        { id: "h", label: "iOS on a tablet", bin: "mob" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("cui", "Place all the **CUI** cards.", (s) => binRight(s, "cui")),
      S("gui", "Place all the **GUI** cards.", (s) => binRight(s, "gui")),
      S("all", "Get **every** card right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "disk-cleanup", unit: "os-3B", lesson: 3, app: "order",
    title: "Keep the PC healthy",
    goal: "Put the steps of a safe PC tune-up in order, using the right utility programs.",
    config: {
      prompt: "Arrange the tune-up from first to last.",
      items: ["Back up important files to a pen drive", "Run a full antivirus scan", "Uninstall programs you no longer use", "Run Disk Cleanup to remove temporary files", "Defragment (optimise) the hard disk", "Restart the computer"],
      start: [3, 5, 1, 4, 0, 2],
    } satisfies OrderConfig,
    tasks: [
      O("backup", "Put **Back up** before everything else.", (s) => s.order[0] === "Back up important files to a pen drive"),
      O("clean", "Clean up and uninstall **before** you defragment.", (s) => before(s, "Run Disk Cleanup to remove temporary files", "Defragment (optimise) the hard disk") && before(s, "Uninstall programs you no longer use", "Defragment (optimise) the hard disk")),
      O("all", "Get the whole order right and press **Check my order**.", (s) => inOrder(s) && s.checked, "Back up, scan, uninstall, clean up, defragment, restart."),
    ],
  },
];
