// Computing and Web practicals: robot programming, flowchart and algorithm activities, binary cards,
// an HTML/CSS editor, a database and network activities.
import { task, type Practical } from "../types";
import type { RobotConfig, RobotState } from "../apps/robot";
import { before, inOrder, type OrderConfig, type OrderState } from "../apps/order";
import { allRight, binRight, type SorterConfig, type SorterState } from "../apps/sorter";
import type { BinaryConfig, BinaryState } from "../apps/binary";
import { COMPUTING_WEB_PRACTICALS } from "./computingWeb";

const R = task<RobotState>;
const O = task<OrderState>;
const S = task<SorterState>;
const B = task<BinaryState>;
const F = { k: "F" } as const, Rt = { k: "R" } as const;

export const COMPUTING_PRACTICALS: Practical[] = [
  {
    id: "robot-star", unit: "computing-1A", lesson: 1, app: "robot",
    title: "Guide the robot to the star",
    goal: "Write a sequence of exact steps that takes the robot to the star.",
    config: { w: 5, h: 4, start: { x: 0, y: 3, dir: "E" }, star: { x: 3, y: 1 }, repeat: false, prompt: "The robot faces right (→). Each Move forward is one square." } satisfies RobotConfig,
    tasks: [
      R("run", "Add at least one block and press **▶ Run**.", (s) => s.runs >= 1 && s.blocks >= 1, "Click + Move forward, then ▶ Run."),
      R("reach", "Get the robot to the **star**.", (s) => s.reached, "Three squares right, turn left, then two squares up."),
      R("short", "Reach the star using **6 blocks or fewer**.", (s) => s.reached && s.blocks <= 6, "Move forward ×3, Turn left, Move forward ×2."),
    ],
  },
  {
    id: "robot-stairs", unit: "computing-1A", lesson: 2, app: "robot",
    title: "Climb the stairs with a loop",
    goal: "Spot the repeating pattern in the path and use a Repeat block to make the program short.",
    config: { w: 5, h: 5, start: { x: 0, y: 4, dir: "E" }, star: { x: 4, y: 0 }, gems: [[1, 3], [2, 2], [3, 1]], prompt: "Collect every 💎 on the way up the stairs. The path repeats: right one, up one." } satisfies RobotConfig,
    tasks: [
      R("reach", "Get the robot to the **star**.", (s) => s.reached),
      R("gems", "Collect **all three gems** on the way.", (s) => s.reached && s.allGems, "Go one square right, turn left, one square up, turn right … and again."),
      R("loop", "Do it with a **Repeat** block.", (s) => s.reached && s.allGems && s.usedRepeat, "Add Repeat, click 'Add inside', then add the four blocks of one step."),
      R("short", "Do it with **5 blocks or fewer** (the Repeat counts as one).", (s) => s.reached && s.allGems && s.blocks <= 5, "Repeat 4 times: Move forward, Turn left, Move forward, Turn right."),
    ],
  },
  {
    id: "robot-debug", unit: "computing-1A", lesson: 3, app: "robot",
    title: "Debug the robot's program",
    goal: "Run a program with a bug, find the wrong step and fix it.",
    config: { w: 5, h: 4, start: { x: 0, y: 3, dir: "E" }, star: { x: 3, y: 1 }, repeat: false, program: [F, F, F, Rt, F, F], prompt: "This program should reach the star, but it has a bug." } satisfies RobotConfig,
    tasks: [
      R("follow", "**Follow:** run the program as it is and watch where it goes wrong.", (s) => s.runs >= 1 && !s.reached && s.blocks === 6),
      R("fix", "**Fix** the program so the robot reaches the star.", (s) => s.reached, "Look at the turn: should it be left or right?"),
      R("one", "**Test:** reach the star while keeping exactly **6 blocks** (change only the wrong one).", (s) => s.reached && s.blocks === 6 && s.turns === 1, "Delete Turn right and add Turn left in its place (use ▲ to move it up)."),
    ],
  },
  {
    id: "algo-area", unit: "computing-1B", lesson: 1, app: "order",
    title: "Put an algorithm in order",
    goal: "Arrange the steps of an algorithm that finds the area of a rectangle.",
    config: { prompt: "Put these steps in the right order, from Start to Stop.", items: ["Start", "Read the length L", "Read the width W", "Work out A = L × W", "Print A", "Stop"], start: [4, 2, 5, 0, 3, 1] } satisfies OrderConfig,
    tasks: [
      O("ends", "Put **Start** first and **Stop** last.", (s) => s.order[0] === "Start" && s.order[s.order.length - 1] === "Stop"),
      O("input", "Make sure **both inputs** are read before the calculation.", (s) => before(s, "Read the length L", "Work out A = L × W") && before(s, "Read the width W", "Work out A = L × W")),
      O("all", "Get **every step** in the right place, then press **Check my order**.", (s) => inOrder(s) && s.checked, "Input, then process, then output."),
    ],
  },
  {
    id: "flow-shapes", unit: "computing-1B", lesson: 2, app: "sorter",
    title: "Which flowchart shape?",
    goal: "Choose the right flowchart symbol for each step.",
    config: {
      prompt: "Drop each step into the flowchart shape it should be drawn in.",
      bins: [{ id: "oval", label: "Oval (terminal)", icon: "⬭" }, { id: "para", label: "Parallelogram (input/output)", icon: "▱" }, { id: "rect", label: "Rectangle (process)", icon: "▭" }, { id: "dia", label: "Diamond (decision)", icon: "◇" }],
      items: [
        { id: "a", label: "Start", bin: "oval" }, { id: "b", label: "Stop", bin: "oval" }, { id: "c", label: "Read marks", bin: "para" }, { id: "d", label: "Print the total", bin: "para" },
        { id: "e", label: "Total = A + B", bin: "rect" }, { id: "f", label: "Speed = Distance ÷ Time", bin: "rect" }, { id: "g", label: "Is N > 5?", bin: "dia" }, { id: "h", label: "Is it raining?", bin: "dia" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("dia", "Put both **questions** in the decision shape.", (s) => binRight(s, "dia")),
      S("para", "Put the **input and output** steps in the parallelogram.", (s) => binRight(s, "para")),
      S("all", "Sort **every step** correctly and press **Check my sorting**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "robot-loop", unit: "computing-1B", lesson: 3, app: "robot",
    title: "Loop through the maze",
    goal: "Use a loop to repeat a group of steps until the robot reaches the star.",
    config: { w: 7, h: 5, start: { x: 0, y: 4, dir: "E" }, star: { x: 6, y: 0 }, walls: [[1, 3], [3, 1], [5, 3], [0, 2], [4, 4], [2, 0]], gems: [[2, 4], [4, 2]], prompt: "Find a group of steps that repeats. Avoid the dark walls." } satisfies RobotConfig,
    tasks: [
      R("reach", "Get the robot to the **star** without crashing.", (s) => s.reached),
      R("gems", "Collect **both gems**.", (s) => s.reached && s.allGems, "Try: forward, forward, turn left, forward, forward, turn right."),
      R("loop", "Reach the star and gems with a **Repeat** block and **9 blocks or fewer**.", (s) => s.reached && s.allGems && s.usedRepeat && s.blocks <= 9, "Repeat 2 times: forward, forward, turn left, forward, forward, turn right, then move forward 2 more."),
    ],
  },
  {
    id: "binary-cards", unit: "computing-2A", lesson: 1, app: "binary",
    title: "Binary cards",
    goal: "Turn place-value cards face up and down to make numbers in binary.",
    config: { bits: 5 } satisfies BinaryConfig,
    tasks: [
      B("five", "Make the number **5**.", (s) => s.value === 5),
      B("ten", "Make the number **10**. What happened to the cards for 5?", (s) => s.value === 10),
      B("max", "Make the **largest** number five cards can show.", (s) => s.value === 31),
      B("t21", "Make **21**.", (s) => s.value === 21, "16 + 4 + 1."),
      B("p16", "Show **16** using only one face-up card.", (s) => s.value === 16 && s.bits.filter(Boolean).length === 1),
    ],
  },
  {
    id: "binary-convert", unit: "computing-2A", lesson: 2, app: "binary",
    title: "Convert with the cards",
    goal: "Change numbers between binary and decimal, using the cards to check.",
    config: { bits: 7, ask: [{ id: "q1", q: "45 in binary is …", answer: "101101" }, { id: "q2", q: "100110₂ in decimal is …", answer: "38" }, { id: "q3", q: "100 in binary is …", answer: "1100100" }] } satisfies BinaryConfig,
    tasks: [
      B("c45", "Make **45** on the cards.", (s) => s.value === 45, "32 + 8 + 4 + 1."),
      B("a1", "Type **45 in binary** in the first box and check it.", (s) => s.answers.q1),
      B("a2", "Convert **100110₂** to decimal.", (s) => s.answers.q2, "32 + 4 + 2."),
      B("a3", "Convert **100** to binary (you need 7 cards).", (s) => s.answers.q3 && s.value === 100),
    ],
  },
  {
    id: "binary-hex", unit: "computing-2A", lesson: 3, app: "binary",
    title: "Bytes, octal and hex",
    goal: "Use a full byte of 8 bits and read it in octal and hexadecimal.",
    config: { bits: 8, show: ["octal", "hex"], ask: [{ id: "h1", q: "1010 1111₂ in hex is …", answer: "AF" }, { id: "o1", q: "101 110₂ in octal is …", answer: "56" }, { id: "d1", q: "2F₁₆ in decimal is …", answer: "47" }] } satisfies BinaryConfig,
    tasks: [
      B("ff", "Make the **largest** number one byte can hold.", (s) => s.value === 255),
      B("x2f", "Make the hex number **2F**.", (s) => s.value === 47, "2F = 0010 1111."),
      B("h1", "Answer: **1010 1111₂** in hex.", (s) => s.answers.h1),
      B("o1", "Answer: **101 110₂** in octal.", (s) => s.answers.o1),
      B("d1", "Answer: **2F₁₆** in decimal.", (s) => s.answers.d1),
    ],
  },
  ...COMPUTING_WEB_PRACTICALS,
  {
    id: "net-sizes", unit: "computing-3B", lesson: 1, app: "sorter",
    title: "PAN, LAN, MAN or WAN?",
    goal: "Sort networks by the area they cover.",
    config: {
      prompt: "Which type of network is each one?",
      bins: [{ id: "pan", label: "PAN" }, { id: "lan", label: "LAN" }, { id: "man", label: "MAN" }, { id: "wan", label: "WAN" }],
      items: [
        { id: "a", label: "Phone and wireless earbuds", bin: "pan" }, { id: "b", label: "Smartwatch linked to a phone", bin: "pan" },
        { id: "c", label: "Computers in the school lab", bin: "lan" }, { id: "d", label: "Laptops on home Wi-Fi", bin: "lan" },
        { id: "e", label: "A city's cable TV network", bin: "man" }, { id: "f", label: "A college's campuses across one city", bin: "man" },
        { id: "g", label: "The internet", bin: "wan" }, { id: "h", label: "A bank's branches in many countries", bin: "wan" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("pan", "Find both **PAN** examples.", (s) => binRight(s, "pan")),
      S("wan", "Find both **WAN** examples.", (s) => binRight(s, "wan")),
      S("all", "Sort **all eight** and press **Check my sorting**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "net-devices", unit: "computing-3B", lesson: 2, app: "sorter",
    title: "Which device does it?",
    goal: "Match each job to the network device or protocol that does it.",
    config: {
      prompt: "Drop each job onto the device or protocol that does it.",
      bins: [{ id: "switch", label: "Switch" }, { id: "router", label: "Router" }, { id: "modem", label: "Modem" }, { id: "dns", label: "DNS" }, { id: "smtp", label: "SMTP" }],
      items: [
        { id: "a", label: "Sends data only to the computer it is meant for", bin: "switch" }, { id: "b", label: "Joins all the PCs in a star topology", bin: "switch" },
        { id: "c", label: "Connects the school network to the internet", bin: "router" }, { id: "d", label: "Finds the best path between networks", bin: "router" },
        { id: "e", label: "Converts signals for a phone or cable line", bin: "modem" },
        { id: "f", label: "Turns www.greenschool.in into an IP address", bin: "dns" },
        { id: "g", label: "Sends email to the mail server", bin: "smtp" },
      ],
    } satisfies SorterConfig,
    tasks: [
      S("switch", "Give the **switch** both of its jobs.", (s) => binRight(s, "switch")),
      S("router", "Give the **router** both of its jobs.", (s) => binRight(s, "router")),
      S("all", "Match **every job** and press **Check my sorting**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "app-steps", unit: "computing-3B", lesson: 3, app: "order",
    title: "Making an app, step by step",
    goal: "Put the stages of app development in the right order.",
    config: { prompt: "A class is making a Lost & Found app. Put the stages in order.", items: ["Plan: find the problem and the users", "Design: sketch a wireframe of the screens", "Develop: write the code", "Test: try it with users and fix bugs", "Publish: release it on the app store", "Maintain: update it with fixes and features"], start: [3, 0, 5, 2, 1, 4] } satisfies OrderConfig,
    tasks: [
      O("design", "Make sure the **wireframe** comes before the code.", (s) => before(s, "Design: sketch a wireframe of the screens", "Develop: write the code")),
      O("test", "Make sure **testing** comes before publishing.", (s) => before(s, "Test: try it with users and fix bugs", "Publish: release it on the app store")),
      O("all", "Put **all six stages** in order and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
];
