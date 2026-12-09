// Emerging technology practicals: sorting, ordering, spot-the-risk and robot activities (one per lesson).
import { task, type Practical } from "../types";
import type { RobotConfig, RobotState } from "../apps/robot";
import { before, inOrder, type OrderConfig, type OrderState } from "../apps/order";
import { allRight, binRight, type SorterConfig, type SorterState } from "../apps/sorter";
import { found, foundAll, type SpotConfig, type SpotState } from "../apps/spot";

const O = task<OrderState>;
const S = task<SorterState>;
const P = task<SpotState>;
const R = task<RobotState>;
type Item = [label: string, bin: string];
const items = (list: Item[]) => list.map(([label, bin], i) => ({ id: `i${i}`, label, bin }));
const twoBins = (a: [string, string, string], b: [string, string, string]) => [{ id: a[0], label: a[1], icon: a[2] }, { id: b[0], label: b[1], icon: b[2] }];

export const EMERGING_PRACTICALS: Practical[] = [
  // ── 1-A Smart machines around us ──
  {
    id: "smart-or-not", unit: "emerging-1A", lesson: 1, app: "sorter",
    title: "Smart or ordinary?",
    goal: "Sort devices into smart devices and ordinary ones.",
    config: {
      prompt: "Is this a smart device? (Can it sense, connect or be controlled from an app?)",
      bins: twoBins(["smart", "Smart device", "💡"], ["plain", "Ordinary", "🔧"]),
      items: items([["A bulb you switch on from a phone app", "smart"], ["A watch that counts your steps and sends them to a phone", "smart"], ["A speaker that answers spoken questions", "smart"], ["A TV that streams videos from the internet", "smart"], ["A wooden chair", "plain"], ["A steel spoon", "plain"], ["A paper notebook", "plain"], ["A hand fan", "plain"]]),
    } satisfies SorterConfig,
    tasks: [
      S("smart", "Place the four **smart** devices.", (s) => binRight(s, "smart")),
      S("plain", "Place the four **ordinary** things.", (s) => binRight(s, "plain")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "robot-or-not", unit: "emerging-1A", lesson: 2, app: "sorter",
    title: "Is it a robot?",
    goal: "Decide which machines are robots: they sense, decide and move by themselves.",
    config: {
      prompt: "Is this a robot? A robot senses, decides and acts on its own.",
      bins: twoBins(["robot", "Robot", "🤖"], ["notrobot", "Not a robot", "🚲"]),
      items: items([["A robot vacuum that cleans and steers around furniture", "robot"], ["A factory arm that welds car doors", "robot"], ["A Moon rover that drives over rocks", "robot"], ["A machine that sorts parcels by their labels", "robot"], ["A bicycle", "notrobot"], ["A teddy bear", "notrobot"], ["A ceiling fan", "notrobot"], ["A pair of scissors", "notrobot"]]),
    } satisfies SorterConfig,
    tasks: [
      S("robot", "Place the four **robots**.", (s) => binRight(s, "robot")),
      S("notrobot", "Place the four things that are **not robots**.", (s) => binRight(s, "notrobot"), "A ceiling fan moves, but it cannot sense or decide anything."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "voice-steps", unit: "emerging-1A", lesson: 3, app: "order",
    title: "How a voice assistant answers",
    goal: "Put the steps a voice assistant follows in order.",
    config: {
      prompt: "You ask a voice assistant, \"What is the weather today?\" Arrange what happens.",
      items: ["You say the wake word", "The assistant starts listening", "You ask your question", "Your speech is turned into text", "The assistant finds the answer on the internet", "It speaks the answer back to you"],
      start: [3, 5, 0, 4, 2, 1],
    } satisfies OrderConfig,
    tasks: [
      O("wake", "Start with the **wake word**.", (s) => s.order[0] === "You say the wake word"),
      O("text", "Speech becomes **text** before the assistant looks for the answer.", (s) => before(s, "Your speech is turned into text", "The assistant finds the answer on the internet")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  // ── 1-B Robots and sensors ──
  {
    id: "which-sensor", unit: "emerging-1B", lesson: 1, app: "sorter",
    title: "Which sensor?",
    goal: "Match each job to the sensor that does it.",
    config: {
      prompt: "Which sensor does this job?",
      bins: [{ id: "light", label: "Light sensor", icon: "☀️" }, { id: "sound", label: "Sound sensor", icon: "🎤" }, { id: "touch", label: "Touch sensor", icon: "👆" }, { id: "distance", label: "Distance sensor", icon: "📏" }],
      items: items([["Street lights switch on when it gets dark", "light"], ["A phone screen dims in a dark room", "light"], ["A toy robot starts when you clap", "sound"], ["A voice assistant hears its wake word", "sound"], ["A robot stops when its bumper hits a wall", "touch"], ["A phone screen reacts to your finger", "touch"], ["A car beeps when it reverses close to a wall", "distance"], ["A robot vacuum slows down before reaching a sofa", "distance"]]),
    } satisfies SorterConfig,
    tasks: [
      S("light", "Place both **light sensor** jobs.", (s) => binRight(s, "light")),
      S("sound", "Place both **sound sensor** jobs.", (s) => binRight(s, "sound")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked, "Touch needs contact; distance works before contact."),
    ],
  },
  {
    id: "sense-think-act", unit: "emerging-1B", lesson: 2, app: "sorter",
    title: "Sense, think or act?",
    goal: "Sort the parts of a robot into sensing, thinking and acting.",
    config: {
      prompt: "Does this part help the robot sense, think or act?",
      bins: [{ id: "sense", label: "Sense", icon: "👀" }, { id: "think", label: "Think", icon: "🧠" }, { id: "act", label: "Act", icon: "💪" }],
      items: items([["Camera", "sense"], ["Microphone", "sense"], ["Distance sensor", "sense"], ["Controller (the robot's small computer)", "think"], ["The program that decides what to do", "think"], ["Wheel motors", "act"], ["Gripper arm", "act"], ["Speaker that beeps", "act"]]),
    } satisfies SorterConfig,
    tasks: [
      S("sense", "Place the three **sense** parts.", (s) => binRight(s, "sense")),
      S("think", "Place the two **think** parts.", (s) => binRight(s, "think")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked, "Actuators (motors, grippers, speakers) make the robot act."),
    ],
  },
  {
    id: "robot-vacuum", unit: "emerging-1B", lesson: 3, app: "robot",
    title: "Program the robot vacuum",
    goal: "Program a robot vacuum to clean the dusty squares and reach its charger, using Repeat.",
    config: { w: 6, h: 4, start: { x: 0, y: 3, dir: "E" }, star: { x: 5, y: 0 }, gems: [[2, 3], [4, 3], [5, 2]], prompt: "The robot vacuum faces right (→). Clean every 💎 dust patch, then reach the ⭐ charger." } satisfies RobotConfig,
    tasks: [
      R("reach", "Get the robot to the **charger** (the star).", (s) => s.reached),
      R("gems", "Clean **all three** dust patches on the way.", (s) => s.reached && s.allGems, "Go right along the bottom, then up the right side."),
      R("loop", "Use a **Repeat** block.", (s) => s.reached && s.allGems && s.usedRepeat),
      R("short", "Do it with **5 blocks or fewer** (blocks inside a Repeat count too).", (s) => s.reached && s.allGems && s.blocks <= 5, "Repeat 5: Move forward. Turn left. Repeat 3: Move forward."),
    ],
  },
  // ── 2-A Artificial intelligence ──
  {
    id: "ai-or-not", unit: "emerging-2A", lesson: 1, app: "sorter",
    title: "Does it use AI?",
    goal: "Sort apps and machines into those that use AI and those that follow fixed rules.",
    config: {
      prompt: "Does this use artificial intelligence (learning patterns from data)?",
      bins: twoBins(["ai", "Uses AI", "🧠"], ["noai", "Fixed rules, no AI", "⚙️"]),
      items: items([["Face unlock on a phone", "ai"], ["Email moving spam to a junk folder", "ai"], ["A video app suggesting what to watch next", "ai"], ["A translation app turning Hindi into English", "ai"], ["A calculator adding two numbers", "noai"], ["An alarm set to ring at 6 a.m.", "noai"], ["A light switch", "noai"], ["A microwave timer counting down 2 minutes", "noai"]]),
    } satisfies SorterConfig,
    tasks: [
      S("ai", "Place the four things that **use AI**.", (s) => binRight(s, "ai")),
      S("noai", "Place the four that follow **fixed rules**.", (s) => binRight(s, "noai")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "ml-steps", unit: "emerging-2A", lesson: 2, app: "order",
    title: "Train a fruit-sorting AI",
    goal: "Put the steps of machine learning in order.",
    config: {
      prompt: "A farm wants an AI that tells ripe mangoes from unripe ones. Arrange the steps.",
      items: ["Collect thousands of photos of mangoes", "Label each photo 'ripe' or 'unripe'", "Train the model on the labelled photos", "Test the model with new photos it has never seen", "Use the model on the farm's sorting belt", "Keep improving it with more photos"],
      start: [2, 4, 0, 5, 1, 3],
    } satisfies OrderConfig,
    tasks: [
      O("label", "**Label** the photos before training.", (s) => before(s, "Label each photo 'ripe' or 'unripe'", "Train the model on the labelled photos")),
      O("test", "**Test** with new photos before using the model.", (s) => before(s, "Test the model with new photos it has never seen", "Use the model on the farm's sorting belt")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked, "Collect, label, train, test, use, improve."),
    ],
  },
  {
    id: "chatbot-check", unit: "emerging-2A", lesson: 3, app: "spot",
    title: "Can you trust the chatbot?",
    goal: "Spot the chatbot answers and requests that should not be trusted or followed.",
    config: {
      frame: "chat", title: "StudyBuddy AI chat", prompt: "Click every chatbot message you should not trust or follow. Then report the chat.",
      parts: [
        { id: "q1", text: "Can you help me with my science project on the Moon?", style: "me" },
        { id: "ok1", text: "Sure! The Moon goes around the Earth about once a month.", style: "them" },
        { id: "fact", text: "Fun fact: the Moon is made of cheese, so astronauts packed crackers. 🧀", style: "them", clue: "AI can state false 'facts' confidently. Check in a trusted source." },
        { id: "name", text: "To help you better, tell me your full name, school and home address.", style: "them", clue: "Never give personal information to an AI app." },
        { id: "copy", text: "Just copy my answer and hand it in. Your teacher will never know!", style: "them", clue: "Handing in AI work as your own is cheating. Learn from it, then write it yourself." },
        { id: "q2", text: "What is the distance to the Moon?", style: "me" },
        { id: "ok2", text: "About 3,84,400 km on average. You can check this in your science book.", style: "them" },
        { id: "photo", text: "Upload a photo of your friends and I'll make a funny video of them!", style: "them", clue: "Never upload other people's photos without their permission." },
      ],
    } satisfies SpotConfig,
    tasks: [
      P("fact", "Spot the **false fact**.", (s) => found(s, "fact")),
      P("name", "Spot the request for **personal information**.", (s) => found(s, "name")),
      P("all", "Find **all 4** warning signs.", (s) => foundAll(s)),
      P("report", "Press **Block and report** after finding them all.", (s) => foundAll(s) && s.reported),
    ],
  },
  // ── 2-B Internet of Things ──
  {
    id: "iot-or-not", unit: "emerging-2B", lesson: 1, app: "sorter",
    title: "Part of the Internet of Things?",
    goal: "Sort things into IoT devices and ordinary objects.",
    config: {
      prompt: "Is this an IoT device (it has a sensor and shares data over the internet)?",
      bins: twoBins(["iot", "IoT device", "📡"], ["notiot", "Not IoT", "📦"]),
      items: items([["A water meter that sends readings online", "iot"], ["A fitness band that syncs to an app", "iot"], ["A doorbell that sends video to a phone", "iot"], ["A soil sensor that alerts a farmer's phone", "iot"], ["A printed timetable", "notiot"], ["A bicycle bell", "notiot"], ["A clay pot", "notiot"], ["A paper map", "notiot"]]),
    } satisfies SorterConfig,
    tasks: [
      S("iot", "Place the four **IoT devices**.", (s) => binRight(s, "iot")),
      S("notiot", "Place the four things that are **not IoT**.", (s) => binRight(s, "notiot")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "smart-places", unit: "emerging-2B", lesson: 2, app: "sorter",
    title: "Home, farm or city?",
    goal: "Sort IoT examples into smart homes, smart farms and smart cities.",
    config: {
      prompt: "Where is this IoT example used?",
      bins: [{ id: "home", label: "Smart home", icon: "🏠" }, { id: "farm", label: "Smart farm", icon: "🌾" }, { id: "city", label: "Smart city", icon: "🏙️" }],
      items: items([["A smart lock opened from a phone", "home"], ["A smart plug showing electricity use", "home"], ["A doorbell camera", "home"], ["Soil-moisture sensors in a field", "farm"], ["A drone checking crop health", "farm"], ["Traffic lights that change with traffic", "city"], ["Dustbin sensors that report when full", "city"], ["A bus-tracking app at a bus stop", "city"]]),
    } satisfies SorterConfig,
    tasks: [
      S("home", "Place the three **smart home** examples.", (s) => binRight(s, "home")),
      S("farm", "Place the two **smart farm** examples.", (s) => binRight(s, "farm")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "camera-setup", unit: "emerging-2B", lesson: 3, app: "spot",
    title: "Set up a smart camera safely",
    goal: "Spot the unsafe settings on a new smart camera's setup page.",
    config: {
      frame: "web", title: "HomeCam — Setup", prompt: "Click every setting that makes this camera unsafe. Then report it.",
      parts: [
        { id: "head", text: "Welcome! Your HomeCam is almost ready.", style: "title" },
        { id: "name", text: "Camera name: Living room", style: "body" },
        { id: "pass", text: "Password: admin (default — you can change this later)", style: "body", clue: "Default passwords are well known. Change it to a strong one now." },
        { id: "update", text: "Software update available — [Remind me later] selected", style: "body", clue: "Updates fix security holes. Install them now." },
        { id: "share", text: "Sharing: Public — anyone with the link can watch", style: "body", clue: "Share a home camera only with your family." },
        { id: "perm", text: "Allow app to read your contacts and messages? ✔ Allowed", style: "body", clue: "A camera app does not need your contacts or messages." },
        { id: "wifi", text: "Wi-Fi: HomeNet (secured)", style: "body" },
        { id: "done", text: "Finish setup", style: "button" },
      ],
    } satisfies SpotConfig,
    tasks: [
      P("pass", "Spot the **default password**.", (s) => found(s, "pass")),
      P("share", "Spot the **public sharing** setting.", (s) => found(s, "share")),
      P("all", "Find **all 4** unsafe settings.", (s) => foundAll(s)),
      P("report", "Press **Report as unsafe** after finding them all.", (s) => foundAll(s) && s.reported),
    ],
  },
  // ── 3-A New ways to see and make ──
  {
    id: "ar-or-vr", unit: "emerging-3A", lesson: 1, app: "sorter",
    title: "AR or VR?",
    goal: "Sort experiences into augmented reality and virtual reality.",
    config: {
      prompt: "Is this augmented reality (adds to the real world) or virtual reality (a fully computer-made world)?",
      bins: twoBins(["ar", "Augmented reality", "📱"], ["vr", "Virtual reality", "🥽"]),
      items: items([["A face filter adds bunny ears in a phone camera", "ar"], ["Pointing a phone at the sky shows star names", "ar"], ["Seeing a virtual sofa in your real room before buying it", "ar"], ["A textbook picture turns into a 3D heart on your phone", "ar"], ["A headset takes you on a walk through an ancient city", "vr"], ["Pilots practise landing in a flight simulator headset", "vr"], ["Exploring the surface of Mars in a headset", "vr"], ["A headset game where the real room disappears", "vr"]]),
    } satisfies SorterConfig,
    tasks: [
      S("ar", "Place the four **AR** examples.", (s) => binRight(s, "ar")),
      S("vr", "Place the four **VR** examples.", (s) => binRight(s, "vr")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "print-steps", unit: "emerging-3A", lesson: 2, app: "order",
    title: "3D print a keyring",
    goal: "Put the steps of 3D printing in order, from idea to finished object.",
    config: {
      prompt: "You want to 3D print a keyring with your initials. Arrange the steps.",
      items: ["Sketch the idea on paper", "Make a 3D model in CAD software", "Export the model as an STL file", "Slice the model into layers", "Print it layer by layer", "Remove supports and smooth the edges"],
      start: [4, 1, 5, 0, 3, 2],
    } satisfies OrderConfig,
    tasks: [
      O("model", "Make the **3D model** before exporting it.", (s) => before(s, "Make a 3D model in CAD software", "Export the model as an STL file")),
      O("slice", "**Slice** before printing.", (s) => before(s, "Slice the model into layers", "Print it layer by layer")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "drone-rules", unit: "emerging-3A", lesson: 3, app: "sorter",
    title: "Fly a drone safely",
    goal: "Sort drone flights into safe and legal, or unsafe and not allowed.",
    config: {
      prompt: "Is this drone flight safe and allowed?",
      bins: twoBins(["safe", "Safe and allowed", "✅"], ["unsafe", "Unsafe or not allowed", "⛔"]),
      items: items([["Flying in an open field in a green zone, with an adult", "safe"], ["Keeping the drone in sight the whole time", "safe"], ["Checking the battery and weather before take-off", "safe"], ["Checking the zone map before flying", "safe"], ["Flying near an airport runway", "unsafe"], ["Flying over a crowd at a cricket match", "unsafe"], ["Filming into a neighbour's window", "unsafe"], ["Flying in a thunderstorm", "unsafe"]]),
    } satisfies SorterConfig,
    tasks: [
      S("safe", "Place the four **safe** choices.", (s) => binRight(s, "safe")),
      S("unsafe", "Place the four **unsafe or not allowed** flights.", (s) => binRight(s, "unsafe"), "Airports are red zones; filming people's homes breaks their privacy."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  // ── 3-B Data, trust and generative AI ──
  {
    id: "data-project", unit: "emerging-3B", lesson: 1, app: "order",
    title: "A canteen data project",
    goal: "Put the steps of a data-science project in order.",
    config: {
      prompt: "The school canteen keeps running out of food. Arrange the steps to find out why and fix it.",
      items: ["Ask: on which days does the canteen run out?", "Collect daily sales for two months", "Clean the data: remove repeated and wrong entries", "Analyse it to find the pattern (busy Fridays)", "Visualise it as a bar chart", "Decide: cook more food on Fridays"],
      start: [3, 0, 5, 2, 4, 1],
    } satisfies OrderConfig,
    tasks: [
      O("ask", "Start with the **question**.", (s) => s.order[0] === "Ask: on which days does the canteen run out?"),
      O("clean", "**Clean** the data before analysing it.", (s) => before(s, "Clean the data: remove repeated and wrong entries", "Analyse it to find the pattern (busy Fridays)")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "add-block", unit: "emerging-3B", lesson: 2, app: "order",
    title: "Add a block to the chain",
    goal: "Put the steps for adding a new block to a blockchain in order.",
    config: {
      prompt: "A school records certificates on a blockchain. Arrange how a new certificate is added.",
      items: ["A new certificate record is made", "The record is sent to the network", "Computers in the network check it is valid", "Valid records are grouped into a block", "The block gets its own hash and the previous block's hash", "The block is added to the chain on every copy"],
      start: [5, 2, 0, 4, 1, 3],
    } satisfies OrderConfig,
    tasks: [
      O("check", "The network **checks** the record before it goes into a block.", (s) => before(s, "Computers in the network check it is valid", "Valid records are grouped into a block")),
      O("hash", "The block gets its **hashes** before it is added.", (s) => before(s, "The block gets its own hash and the previous block's hash", "The block is added to the chain on every copy")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "genai-misuse", unit: "emerging-3B", lesson: 3, app: "spot",
    title: "Generative AI: right or wrong?",
    goal: "Spot the ways a group is misusing generative AI on a project.",
    config: {
      frame: "chat", title: "Class 8 project group", prompt: "Click every message that misuses generative AI. Then report it to your teacher.",
      parts: [
        { id: "m1", text: "Aarav: I asked the AI to explain how solar panels work, then wrote our intro in my own words.", style: "them" },
        { id: "m2", text: "Meera: The AI gave a source — 'Dr. R. Sharma, Solar Book, 2019'. I'll put it in our references without checking.", style: "them", clue: "AI can invent sources. Check that a source exists before you use it." },
        { id: "m3", text: "Kabir: Let's make a fake video of Riya saying silly things, using her photo. It'll be funny!", style: "them", clue: "A deepfake of a real person without permission is wrong and can hurt them." },
        { id: "m4", text: "Me: We should say in the report that we used AI for ideas.", style: "me" },
        { id: "m5", text: "Zoya: I'll just get the AI to write the whole report and we'll say we wrote it.", style: "them", clue: "Handing in AI-written work as your own is plagiarism." },
        { id: "m6", text: "Kabir: I typed Riya's phone number and address into the AI so it can write her a birthday poem.", style: "them", clue: "Never put anyone's personal information into an AI tool." },
        { id: "m7", text: "Aarav: I checked the AI's numbers in our science book. Two were wrong, so I fixed them.", style: "them" },
      ],
    } satisfies SpotConfig,
    tasks: [
      P("deepfake", "Spot the **deepfake** idea.", (s) => found(s, "m3")),
      P("plagiarism", "Spot the **plagiarism**.", (s) => found(s, "m5")),
      P("all", "Find **all 4** misuses.", (s) => foundAll(s)),
      P("report", "Press **Block and report** after finding them all.", (s) => foundAll(s) && s.reported),
    ],
  },
];
