// Computer fundamentals practicals: sorting, ordering and binary activities (one per lesson).
import { task, type Practical } from "../types";
import { before, inOrder, type OrderConfig, type OrderState } from "../apps/order";
import { allRight, binRight, type SorterConfig, type SorterState } from "../apps/sorter";
import type { BinaryConfig, BinaryState } from "../apps/binary";

const O = task<OrderState>;
const S = task<SorterState>;
const B = task<BinaryState>;
type Item = [label: string, bin: string];
const items = (list: Item[]) => list.map(([label, bin], i) => ({ id: `i${i}`, label, bin }));

export const FUNDAMENTALS_PRACTICALS: Practical[] = [
  {
    id: "machine-or-not", unit: "fundamentals-1A", lesson: 1, app: "sorter",
    title: "Computer or not?",
    goal: "Decide which machines are computers: they take input, process it, store it and give output by following instructions.",
    config: {
      prompt: "Does this machine follow stored instructions to process data?",
      bins: [{ id: "yes", label: "A computer", icon: "💻" }, { id: "no", label: "Not a computer", icon: "🪑" }],
      items: items([["Laptop", "yes"], ["Smartphone", "yes"], ["ATM at a bank", "yes"], ["Smart watch", "yes"], ["Wooden chair", "no"], ["Pencil", "no"], ["Bicycle", "no"], ["Paper notebook", "no"]]),
    } satisfies SorterConfig,
    tasks: [
      S("yes", "Place every **computer** in the right box.", (s) => binRight(s, "yes"), "An ATM and a smart watch both run programs."),
      S("no", "Place every machine or object that is **not a computer**.", (s) => binRight(s, "no")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "computers-around", unit: "fundamentals-1A", lesson: 2, app: "sorter",
    title: "Computers around us",
    goal: "Match each use of a computer to the place where it happens.",
    config: {
      prompt: "Where is the computer being used?",
      bins: [{ id: "school", label: "School", icon: "🏫" }, { id: "hospital", label: "Hospital", icon: "🏥" }, { id: "bank", label: "Bank", icon: "🏦" }, { id: "shop", label: "Shop", icon: "🛒" }],
      items: items([["Smart board showing a lesson", "school"], ["Keeping the attendance register", "school"], ["Scanning an X-ray", "hospital"], ["Watching a patient's heartbeat", "hospital"], ["Taking cash from an ATM", "bank"], ["Updating a passbook", "bank"], ["Scanning barcodes at the counter", "shop"], ["Printing the bill", "shop"]]),
    } satisfies SorterConfig,
    tasks: [
      S("hospital", "Place the two **hospital** uses.", (s) => binRight(s, "hospital")),
      S("bank", "Place the two **bank** uses.", (s) => binRight(s, "bank")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "good-at", unit: "fundamentals-1A", lesson: 3, app: "sorter",
    title: "Computer or human?",
    goal: "Sort jobs into things computers do better and things only people can do.",
    config: {
      prompt: "Who is better at this job?",
      bins: [{ id: "pc", label: "Computers are better", icon: "🤖" }, { id: "human", label: "Only people can", icon: "🧑" }],
      items: items([["Adding 10,000 numbers in a second", "pc"], ["Storing 5,000 photos without forgetting", "pc"], ["Doing the same job 1,000 times without getting tired", "pc"], ["Giving exactly the same answer every time", "pc"], ["Feeling sorry for a sad friend", "human"], ["Deciding what is right and wrong", "human"], ["Thinking up a brand-new game on its own", "human"], ["Tasting whether food is good", "human"]]),
    } satisfies SorterConfig,
    tasks: [
      S("pc", "Place the four jobs **computers** are better at (speed, storage, diligence, accuracy).", (s) => binRight(s, "pc")),
      S("human", "Place the four things **only people** can do.", (s) => binRight(s, "human"), "Computers have no feelings, IQ or tastebuds."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "main-parts", unit: "fundamentals-1B", lesson: 1, app: "sorter",
    title: "The main parts",
    goal: "Match each fact to the main part of a computer it describes.",
    config: {
      prompt: "Which part is this?",
      bins: [{ id: "monitor", label: "Monitor", icon: "🖥️" }, { id: "keyboard", label: "Keyboard", icon: "⌨️" }, { id: "mouse", label: "Mouse", icon: "🖱️" }, { id: "cpu", label: "CPU box", icon: "🗄️" }],
      items: items([["Looks like a TV and shows pictures", "monitor"], ["Its screen shows what you type", "monitor"], ["Has keys with letters and numbers", "keyboard"], ["Has a long Spacebar", "keyboard"], ["Has a left and a right button", "mouse"], ["Moves a pointer on the screen", "mouse"], ["Called the brain of the computer", "cpu"], ["Holds the parts that do the thinking", "cpu"]]),
    } satisfies SorterConfig,
    tasks: [
      S("cpu", "Place both facts about the **CPU box**.", (s) => binRight(s, "cpu")),
      S("mouse", "Place both facts about the **mouse**.", (s) => binRight(s, "mouse")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "in-out", unit: "fundamentals-1B", lesson: 2, app: "sorter",
    title: "Input or output?",
    goal: "Sort devices into input (data goes in) and output (results come out).",
    config: {
      prompt: "Does the device put data in or give results out?",
      bins: [{ id: "in", label: "Input device", icon: "⬅️" }, { id: "out", label: "Output device", icon: "➡️" }],
      items: items([["Keyboard", "in"], ["Mouse", "in"], ["Microphone", "in"], ["Scanner", "in"], ["Webcam", "in"], ["Monitor", "out"], ["Printer", "out"], ["Speakers", "out"], ["Headphones", "out"], ["Projector", "out"]]),
    } satisfies SorterConfig,
    tasks: [
      S("in", "Place all **five input** devices.", (s) => binRight(s, "in"), "A webcam takes pictures in."),
      S("out", "Place all **five output** devices.", (s) => binRight(s, "out")),
      S("all", "Get **all 10** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "ipo", unit: "fundamentals-1B", lesson: 3, app: "order",
    title: "Input, process, output",
    goal: "Put the steps of printing a typed story in the order the parts work.",
    config: {
      prompt: "Arrange the steps from first to last.",
      items: ["You type the story on the keyboard (input)", "The CPU processes the letters", "The story is saved in memory (storage)", "The story appears on the monitor (output)", "You click Print", "The printer prints the story on paper (output)"],
      start: [3, 5, 0, 4, 2, 1],
    } satisfies OrderConfig,
    tasks: [
      O("first", "Start with the **input** step.", (s) => s.order[0] === "You type the story on the keyboard (input)"),
      O("cpu", "The **CPU** must process before anything shows on the monitor.", (s) => before(s, "The CPU processes the letters", "The story appears on the monitor (output)")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "hw-sw", unit: "fundamentals-2A", lesson: 1, app: "sorter",
    title: "Hardware or software?",
    goal: "Sort things you can touch (hardware) from programs (software).",
    config: {
      prompt: "Can you touch it, or is it a set of instructions?",
      bins: [{ id: "hw", label: "Hardware", icon: "🔩" }, { id: "sw", label: "Software", icon: "💿" }],
      items: items([["Keyboard", "hw"], ["Hard disk", "hw"], ["Printer", "hw"], ["RAM chip", "hw"], ["Windows 11", "sw"], ["Paint", "sw"], ["A web browser", "sw"], ["A game app on a phone", "sw"], ["Antivirus program", "sw"], ["Motherboard", "hw"]]),
    } satisfies SorterConfig,
    tasks: [
      S("hw", "Place all **five hardware** parts.", (s) => binRight(s, "hw")),
      S("sw", "Place all **five software** programs.", (s) => binRight(s, "sw")),
      S("all", "Get **all 10** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "sys-app", unit: "fundamentals-2A", lesson: 2, app: "sorter",
    title: "System or application software?",
    goal: "Sort software into system software (runs the computer) and application software (does a job for you).",
    config: {
      prompt: "Does it run the computer or do a job for the user?",
      bins: [{ id: "sys", label: "System software", icon: "⚙️" }, { id: "app", label: "Application software", icon: "📝" }, { id: "util", label: "Utility software", icon: "🧰" }],
      items: items([["Windows", "sys"], ["Linux", "sys"], ["Android", "sys"], ["Printer driver", "sys"], ["Word processor", "app"], ["Spreadsheet", "app"], ["Photo editor", "app"], ["Antivirus", "util"], ["Disk Cleanup", "util"], ["File compressor (zip)", "util"]]),
    } satisfies SorterConfig,
    tasks: [
      S("sys", "Place the **operating systems and driver** in System software.", (s) => binRight(s, "sys"), "A driver lets the OS talk to a device."),
      S("util", "Place the three **utilities** that look after the computer.", (s) => binRight(s, "util")),
      S("all", "Get **all 10** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "install", unit: "fundamentals-2A", lesson: 3, app: "order",
    title: "Install software safely",
    goal: "Put the steps of installing an app safely in order.",
    config: {
      prompt: "Arrange the steps from first to last.",
      items: ["Ask a parent or teacher for permission", "Open the official app store or maker's website", "Check the app's rating, reviews and permissions", "Click Install and wait for it to download", "Accept only the permissions the app really needs", "Open the app from the Start menu"],
      start: [4, 1, 5, 2, 0, 3],
    } satisfies OrderConfig,
    tasks: [
      O("ask", "Put **asking permission** first.", (s) => s.order[0] === "Ask a parent or teacher for permission"),
      O("check", "Check reviews **before** you click Install.", (s) => before(s, "Check the app's rating, reviews and permissions", "Click Install and wait for it to download")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "data-info", unit: "fundamentals-2B", lesson: 1, app: "sorter",
    title: "Data or information?",
    goal: "Sort raw facts (data) from processed, meaningful results (information).",
    config: {
      prompt: "Is this raw data or useful information?",
      bins: [{ id: "data", label: "Data (raw facts)", icon: "🔢" }, { id: "info", label: "Information (meaning)", icon: "💡" }],
      items: items([["78, 92, 65, 88", "data"], ["Riya, Aman, Zoya", "data"], ["32, 34, 31 (°C)", "data"], ["A pile of survey slips", "data"], ["Zoya topped the class with 92 marks", "info"], ["The class average is 80.75", "info"], ["It was hottest on Tuesday", "info"], ["Most students like cricket best", "info"]]),
    } satisfies SorterConfig,
    tasks: [
      S("data", "Place the four pieces of **raw data**.", (s) => binRight(s, "data")),
      S("info", "Place the four pieces of **information**.", (s) => binRight(s, "info"), "Information answers a question."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "memory-units", unit: "fundamentals-2B", lesson: 2, app: "order",
    title: "Units of memory",
    goal: "Arrange the units of memory from smallest to largest.",
    config: {
      prompt: "Smallest at the top, largest at the bottom.",
      items: ["Bit", "Nibble (4 bits)", "Byte (8 bits)", "Kilobyte (1,024 bytes)", "Megabyte (1,024 KB)", "Gigabyte (1,024 MB)", "Terabyte (1,024 GB)"],
      start: [4, 1, 6, 2, 0, 5, 3],
    } satisfies OrderConfig,
    tasks: [
      O("bit", "Put the **bit** at the top — it is the smallest unit.", (s) => s.order[0] === "Bit"),
      O("byte", "A **nibble** comes before a **byte**.", (s) => before(s, "Nibble (4 bits)", "Byte (8 bits)")),
      O("all", "Get the whole ladder right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "primary-secondary", unit: "fundamentals-2B", lesson: 3, app: "sorter",
    title: "Memory and storage",
    goal: "Sort memory into primary memory (inside, works with the CPU) and secondary storage (keeps files for later).",
    config: {
      prompt: "Primary memory or secondary storage?",
      bins: [{ id: "pri", label: "Primary memory", icon: "🧠" }, { id: "sec", label: "Secondary storage", icon: "💾" }],
      items: items([["RAM", "pri"], ["ROM", "pri"], ["Cache memory", "pri"], ["Loses its data when power goes off (volatile)", "pri"], ["Hard disk", "sec"], ["Pen drive", "sec"], ["SSD", "sec"], ["Memory card", "sec"], ["Blu-ray disc", "sec"]]),
    } satisfies SorterConfig,
    tasks: [
      S("pri", "Place **RAM, ROM, cache** and the volatile fact.", (s) => binRight(s, "pri")),
      S("sec", "Place the five **storage** devices.", (s) => binRight(s, "sec")),
      S("all", "Get **all 9** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "history", unit: "fundamentals-3A", lesson: 1, app: "order",
    title: "From abacus to computer",
    goal: "Put the early calculating machines in the order they were invented.",
    config: {
      prompt: "Oldest at the top.",
      items: ["Abacus (about 3000 BC)", "Napier's bones (1617)", "Slide rule (1620s)", "Pascaline (1642)", "Leibniz's stepped reckoner (1673)", "Jacquard loom with punched cards (1804)", "Babbage's Analytical Engine design (1837)", "Hollerith's tabulating machine (1890)"],
      start: [3, 7, 0, 5, 2, 6, 1, 4],
    } satisfies OrderConfig,
    tasks: [
      O("abacus", "Put the **abacus** first.", (s) => s.order[0] === "Abacus (about 3000 BC)"),
      O("pascal", "Napier's bones came **before** the Pascaline.", (s) => before(s, "Napier's bones (1617)", "Pascaline (1642)")),
      O("all", "Get every machine in order and press **Check my order**.", (s) => inOrder(s) && s.checked, "Use the years in brackets."),
    ],
  },
  {
    id: "generations", unit: "fundamentals-3A", lesson: 2, app: "sorter",
    title: "Generations of computers",
    goal: "Match each technology and example to its generation.",
    config: {
      prompt: "Which generation used this?",
      bins: [{ id: "g1", label: "1st", icon: "1️⃣" }, { id: "g2", label: "2nd", icon: "2️⃣" }, { id: "g3", label: "3rd", icon: "3️⃣" }, { id: "g4", label: "4th", icon: "4️⃣" }, { id: "g5", label: "5th", icon: "5️⃣" }],
      items: items([["Vacuum tubes", "g1"], ["ENIAC", "g1"], ["Transistors", "g2"], ["IBM 1401", "g2"], ["Integrated circuits (ICs)", "g3"], ["Microprocessors", "g4"], ["Personal computers (PCs)", "g4"], ["Artificial intelligence", "g5"], ["Voice assistants that understand speech", "g5"]]),
    } satisfies SorterConfig,
    tasks: [
      S("g1", "Place the two **first-generation** items.", (s) => binRight(s, "g1")),
      S("g4", "Place the two **fourth-generation** items.", (s) => binRight(s, "g4")),
      S("all", "Get **all 9** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "types", unit: "fundamentals-3A", lesson: 3, app: "sorter",
    title: "Types of computers",
    goal: "Match each job to the type of computer best suited to it.",
    config: {
      prompt: "Which type of computer would you use?",
      bins: [{ id: "super", label: "Supercomputer", icon: "🚀" }, { id: "main", label: "Mainframe", icon: "🏢" }, { id: "micro", label: "Microcomputer (PC/laptop)", icon: "💻" }, { id: "embedded", label: "Embedded", icon: "🔌" }],
      items: items([["Forecasting the monsoon", "super"], ["Simulating a space mission", "super"], ["Railway ticket booking for the whole country", "main"], ["A big bank's accounts for millions of people", "main"], ["Doing homework at home", "micro"], ["A teacher making a slide show", "micro"], ["Washing machine controls", "embedded"], ["A microwave oven timer", "embedded"]]),
    } satisfies SorterConfig,
    tasks: [
      S("super", "Place the two **supercomputer** jobs.", (s) => binRight(s, "super")),
      S("embedded", "Place the two **embedded** computers.", (s) => binRight(s, "embedded")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "machine-cycle", unit: "fundamentals-3B", lesson: 1, app: "order",
    title: "The machine cycle",
    goal: "Put the steps the CPU follows for one instruction in order.",
    config: {
      prompt: "Arrange the steps of one machine cycle.",
      items: ["The control unit fetches the instruction from memory", "The control unit decodes what the instruction means", "The ALU executes it (for example, adds two numbers)", "The result is stored in a register or memory", "The CPU moves on to fetch the next instruction"],
      start: [2, 4, 0, 3, 1],
    } satisfies OrderConfig,
    tasks: [
      O("fetch", "**Fetch** comes first.", (s) => s.order[0] === "The control unit fetches the instruction from memory"),
      O("decode", "**Decode** comes before **execute**.", (s) => before(s, "The control unit decodes what the instruction means", "The ALU executes it (for example, adds two numbers)")),
      O("all", "Get the whole cycle right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "ports", unit: "fundamentals-3B", lesson: 2, app: "sorter",
    title: "Which port?",
    goal: "Match each device to the port or slot it plugs into.",
    config: {
      prompt: "Where does it plug in?",
      bins: [{ id: "usb", label: "USB port", icon: "🔌" }, { id: "hdmi", label: "HDMI port", icon: "📺" }, { id: "eth", label: "Ethernet (LAN) port", icon: "🌐" }, { id: "audio", label: "Audio jack", icon: "🎧" }, { id: "slot", label: "Slot on the motherboard", icon: "🧩" }],
      items: items([["Pen drive", "usb"], ["USB mouse", "usb"], ["Projector cable", "hdmi"], ["TV used as a big monitor", "hdmi"], ["Network cable from the router", "eth"], ["Wired headphones", "audio"], ["Extra RAM stick", "slot"], ["Graphics card", "slot"]]),
    } satisfies SorterConfig,
    tasks: [
      S("hdmi", "Place the two **HDMI** devices.", (s) => binRight(s, "hdmi")),
      S("slot", "Place the parts that go **inside**, into motherboard slots.", (s) => binRight(s, "slot")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "binary-number", unit: "fundamentals-3B", lesson: 3, app: "binary",
    title: "Binary numbers",
    goal: "Make numbers with binary cards and convert between binary and decimal.",
    config: { bits: 8, ask: [{ id: "q1", q: "25 in binary is …", answer: "11001" }, { id: "q2", q: "1010110₂ in decimal is …", answer: "86" }, { id: "q3", q: "The biggest number 8 bits can hold is …", answer: "255" }] } satisfies BinaryConfig,
    tasks: [
      B("make13", "Turn the cards to make **13** (8 + 4 + 1).", (s) => s.value === 13),
      B("q1", "Type **25 in binary** in the first box.", (s) => s.answers.q1, "25 = 16 + 8 + 1."),
      B("q2", "Change **1010110₂** to decimal.", (s) => s.answers.q2, "64 + 16 + 4 + 2."),
      B("max", "Turn **every card up** and answer the last question.", (s) => s.value === 255 && s.answers.q3),
    ],
  },
];
