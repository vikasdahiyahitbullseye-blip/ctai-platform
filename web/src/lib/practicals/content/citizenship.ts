// Digital citizenship practicals: sorting, ordering, spot-the-warning-sign and password activities (one per lesson).
import { task, type Practical } from "../types";
import { before, inOrder, type OrderConfig, type OrderState } from "../apps/order";
import { allRight, binRight, type SorterConfig, type SorterState } from "../apps/sorter";
import { found, foundAll, type SpotConfig, type SpotState } from "../apps/spot";
import { strong, type PasswordConfig, type PasswordState } from "../apps/password";

const O = task<OrderState>;
const S = task<SorterState>;
const P = task<SpotState>;
const W = task<PasswordState>;
type Item = [label: string, bin: string];
const items = (list: Item[]) => list.map(([label, bin], i) => ({ id: `i${i}`, label, bin }));
const twoBins = (a: [string, string, string], b: [string, string, string]) => [{ id: a[0], label: a[1], icon: a[2] }, { id: b[0], label: b[1], icon: b[2] }];

export const CITIZENSHIP_PRACTICALS: Practical[] = [
  {
    id: "posture", unit: "citizenship-1A", lesson: 1, app: "sorter",
    title: "Sit and look the right way",
    goal: "Sort habits into good and bad posture at the computer.",
    config: {
      prompt: "Is this a good or a bad way to sit and look?",
      bins: twoBins(["good", "Good habit", "✅"], ["bad", "Bad habit", "❌"]),
      items: items([["Back straight against the chair", "good"], ["Feet flat on the floor", "good"], ["Screen an arm's length away", "good"], ["Top of the screen at eye level", "good"], ["Bending close to the screen", "bad"], ["Using the computer in a dark room", "bad"], ["Wrists bent up while typing", "bad"], ["Staring without blinking for an hour", "bad"]]),
    } satisfies SorterConfig,
    tasks: [
      S("good", "Place the four **good** habits.", (s) => binRight(s, "good")),
      S("bad", "Place the four **bad** habits.", (s) => binRight(s, "bad")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "balance", unit: "citizenship-1A", lesson: 2, app: "sorter",
    title: "A balanced day",
    goal: "Sort screen-time choices into healthy and unhealthy.",
    config: {
      prompt: "Is this a healthy way to use screens?",
      bins: twoBins(["healthy", "Healthy", "🌱"], ["unhealthy", "Unhealthy", "⚠️"]),
      items: items([["Follow the 20-20-20 rule: every 20 minutes look 20 feet away for 20 seconds", "healthy"], ["Switch off screens an hour before bed", "healthy"], ["Play outside after homework", "healthy"], ["Keep the phone out of the bedroom at night", "healthy"], ["Watch videos during dinner every day", "unhealthy"], ["Game until midnight on a school night", "unhealthy"], ["Skip playing with friends to stay online", "unhealthy"], ["Feel angry whenever the tablet is taken away", "unhealthy"]]),
    } satisfies SorterConfig,
    tasks: [
      S("healthy", "Place the four **healthy** habits.", (s) => binRight(s, "healthy")),
      S("unhealthy", "Place the four **unhealthy** habits.", (s) => binRight(s, "unhealthy")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "lab-rules", unit: "citizenship-1A", lesson: 3, app: "sorter",
    title: "Computer lab rules",
    goal: "Sort actions into Do and Don't for the computer lab.",
    config: {
      prompt: "Should you do this in the computer lab?",
      bins: twoBins(["do", "Do", "👍"], ["dont", "Don't", "👎"]),
      items: items([["Enter the lab with clean, dry hands", "do"], ["Shut down properly before switching off", "do"], ["Cover the computer with a dust cover", "do"], ["Tell the teacher if something breaks", "do"], ["Eat chips next to the keyboard", "dont"], ["Bang the keys hard", "dont"], ["Pull out cables while the computer is on", "dont"], ["Open the CPU box to look inside", "dont"]]),
    } satisfies SorterConfig,
    tasks: [
      S("do", "Place the four things you **should do**.", (s) => binRight(s, "do")),
      S("dont", "Place the four things you **should not do**.", (s) => binRight(s, "dont")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "private-info", unit: "citizenship-1B", lesson: 1, app: "sorter",
    title: "Private or OK to share?",
    goal: "Decide which details must stay private online.",
    config: {
      prompt: "Can you share this with people online?",
      bins: twoBins(["private", "Keep private", "🔒"], ["ok", "OK to share", "🙂"]),
      items: items([["Your home address", "private"], ["Your password", "private"], ["Your phone number", "private"], ["Your school's name and timings", "private"], ["A photo of you in school uniform", "private"], ["Your favourite colour", "ok"], ["The name of a book you liked", "ok"], ["A drawing of a dragon you made", "ok"]]),
    } satisfies SorterConfig,
    tasks: [
      S("private", "Place all **five private** details.", (s) => binRight(s, "private"), "A uniform shows which school you go to."),
      S("ok", "Place the three things that are **OK to share**.", (s) => binRight(s, "ok")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "stranger-chat", unit: "citizenship-1B", lesson: 2, app: "spot",
    title: "Stranger in the game chat",
    goal: "Spot the warning signs in a chat from someone you do not know, then block and report.",
    config: {
      frame: "chat", title: "SpaceKids game chat — StarRider99", prompt: "Click every message that is a warning sign. Then block and report.",
      parts: [
        { id: "hi", text: "hi! great game, you are really good 😀", style: "them" },
        { id: "me1", text: "thanks", style: "me" },
        { id: "age", text: "I'm 11 too. which school do you go to?", style: "them", clue: "Asking for your school is asking for personal information." },
        { id: "gift", text: "I can give you 5,000 free gems if you send me your password", style: "them", clue: "A free gift for your password is a trick. Never share passwords." },
        { id: "photo", text: "send me a selfie so I know you're real", style: "them", clue: "Never send photos to someone you only know online." },
        { id: "secret", text: "don't tell your parents about our chat ok?", style: "them", clue: "Anyone who asks you to keep secrets from your parents is not safe." },
        { id: "meet", text: "let's meet at the park on Sunday, come alone", style: "them", clue: "Never meet an online stranger. Tell a trusted adult now." },
      ],
    } satisfies SpotConfig,
    tasks: [
      P("secret", "Spot the message asking you to **keep a secret**.", (s) => found(s, "secret")),
      P("meet", "Spot the request to **meet**.", (s) => found(s, "meet")),
      P("all", "Find **all 5** warning signs.", (s) => foundAll(s)),
      P("report", "Press **Block and report** after finding them all.", (s) => foundAll(s) && s.reported),
    ],
  },
  {
    id: "kind-online", unit: "citizenship-1B", lesson: 3, app: "sorter",
    title: "Kind or unkind?",
    goal: "Sort comments into kind and unkind, and remember: think before you post.",
    config: {
      prompt: "Is this comment kind?",
      bins: twoBins(["kind", "Kind", "💚"], ["unkind", "Unkind", "💔"]),
      items: items([["Nice drawing! I like the colours.", "kind"], ["Well played, see you next game!", "kind"], ["Can I help you with that level?", "kind"], ["Sorry, I didn't mean to upset you.", "kind"], ["You're so bad at this, just quit", "unkind"], ["NOBODY LIKES YOU", "unkind"], ["Let's all leave her out of the group", "unkind"], ["Sharing a friend's funny photo without asking", "unkind"]]),
    } satisfies SorterConfig,
    tasks: [
      S("kind", "Place the four **kind** comments.", (s) => binRight(s, "kind")),
      S("unkind", "Place the four **unkind** actions.", (s) => binRight(s, "unkind"), "Leaving someone out on purpose is unkind too."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "strong-password", unit: "citizenship-2A", lesson: 1, app: "password",
    title: "Make a strong password",
    goal: "Create a strong password for Kabir's school account and protect the account.",
    config: { name: "Kabir", birthYear: "2014", pet: "Bruno", school: "Green School" } satisfies PasswordConfig,
    tasks: [
      W("long", "Make it at least **12 characters** long.", (s) => s.length >= 12),
      W("mix", "Use **capitals, small letters, numbers and symbols**.", (s) => s.upper && s.lower && s.digit && s.symbol),
      W("nopersonal", "Do not use Kabir's **name, birth year, pet or school**.", (s) => s.length >= 8 && !s.personal && !s.common),
      W("strong", "Reach **Strong** on the meter and create the account.", (s) => strong(s) && s.saved, "Try three random words joined with symbols and numbers, like Mango!Kite7Rain."),
      W("twostep", "Turn on **two-step verification**.", (s) => s.twoStep),
    ],
  },
  {
    id: "popup", unit: "citizenship-2A", lesson: 2, app: "spot",
    title: "A fake prize pop-up",
    goal: "Spot the signs that a pop-up and its download are unsafe.",
    config: {
      frame: "popup", title: "⚠ CONGRATULATIONS!!!", prompt: "Click every warning sign in this pop-up. Then report it.",
      parts: [
        { id: "url", text: "http://free-prizes-4u.win/claim", style: "url", clue: "No padlock (http, not https) and a strange web address." },
        { id: "title", text: "YOU ARE THE 1,000,000th VISITOR!!!", style: "title", clue: "Big shouty claims that you have won are a classic trick." },
        { id: "body", text: "You have won a new tablet. Your prize is waiting.", style: "body" },
        { id: "timer", text: "Offer ends in 00:59 — hurry!", style: "body", clue: "A countdown rushes you so you don't stop and think." },
        { id: "form", text: "Enter your name, address and parent's card number to claim", style: "body", clue: "Never give personal or bank details to a pop-up." },
        { id: "file", text: "⬇ Download prize_claim.exe", style: "attach", clue: "An unknown .exe download can install malware." },
        { id: "small", text: "Terms apply.", style: "small" },
      ],
    } satisfies SpotConfig,
    tasks: [
      P("url", "Spot the problem with the **web address**.", (s) => found(s, "url")),
      P("file", "Spot the dangerous **download**.", (s) => found(s, "file")),
      P("all", "Find **all 5** warning signs with **no more than 2 wrong clicks**.", (s) => foundAll(s) && s.misses <= 2),
      P("report", "Press **Report as unsafe**.", (s) => foundAll(s) && s.reported),
    ],
  },
  {
    id: "safe-post", unit: "citizenship-2A", lesson: 3, app: "sorter",
    title: "Safe to post?",
    goal: "Decide which photos and posts are safe to share online.",
    config: {
      prompt: "Should this be posted publicly?",
      bins: twoBins(["safe", "Safe to post", "👍"], ["unsafe", "Don't post", "🚫"]),
      items: items([["A photo of your painting (no name on it)", "safe"], ["A sunset from your balcony with no house number", "safe"], ["A picture of a cake you baked", "safe"], ["A selfie showing your house number", "unsafe"], ["\"Going to Goa for 2 weeks, house is empty!\"", "unsafe"], ["Your friend's photo without asking them", "unsafe"], ["A photo of your new library card", "unsafe"], ["Your live location at the park", "unsafe"]]),
    } satisfies SorterConfig,
    tasks: [
      S("safe", "Place the three **safe** posts.", (s) => binRight(s, "safe")),
      S("unsafe", "Place the five posts you should **not** make.", (s) => binRight(s, "unsafe"), "Location, empty home and ID cards help strangers."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "malware-types", unit: "citizenship-2B", lesson: 1, app: "sorter",
    title: "Name the malware",
    goal: "Match each description to the type of malware.",
    config: {
      prompt: "Which kind of malware is this?",
      bins: [{ id: "virus", label: "Virus", icon: "🦠" }, { id: "worm", label: "Worm", icon: "🪱" }, { id: "trojan", label: "Trojan horse", icon: "🐴" }, { id: "spyware", label: "Spyware", icon: "🕵️" }, { id: "ransom", label: "Ransomware", icon: "🔐" }],
      items: items([["Attaches itself to a file and spreads when the file is opened", "virus"], ["Copies itself across a network on its own", "worm"], ["Pretends to be a free game but harms the computer", "trojan"], ["Secretly records the keys you press", "spyware"], ["Locks your files and asks for money", "ransom"], ["Hides in a USB drive's program and spreads to other files", "virus"], ["A 'free screensaver' that opens a back door", "trojan"]]),
    } satisfies SorterConfig,
    tasks: [
      S("trojan", "Place both **Trojan horse** examples.", (s) => binRight(s, "trojan"), "A Trojan pretends to be something useful."),
      S("ransom", "Place the **ransomware** and **spyware** examples.", (s) => binRight(s, "ransom") && binRight(s, "spyware")),
      S("all", "Get **all 7** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "protect", unit: "citizenship-2B", lesson: 2, app: "order",
    title: "Clean an infected pen drive",
    goal: "Put the steps for dealing with a pen drive that may carry a virus in order.",
    config: {
      prompt: "Your friend's pen drive might have a virus. Arrange the safe steps.",
      items: ["Update the antivirus to get the latest virus definitions", "Plug in the pen drive but do not open any file", "Right-click the drive and scan it with the antivirus", "Quarantine or delete anything the antivirus finds", "Scan again to make sure it is clean", "Only then open the files you need"],
      start: [3, 5, 1, 4, 0, 2],
    } satisfies OrderConfig,
    tasks: [
      O("update", "**Update** the antivirus first.", (s) => s.order[0] === "Update the antivirus to get the latest virus definitions"),
      O("scan", "Scan **before** you open any file.", (s) => before(s, "Right-click the drive and scan it with the antivirus", "Only then open the files you need")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "cyberbully", unit: "citizenship-2B", lesson: 3, app: "spot",
    title: "Is this cyberbullying?",
    goal: "Spot the messages in a group chat that are cyberbullying, then block and report.",
    config: {
      frame: "chat", title: "Class 6B group chat", prompt: "Click every message that is cyberbullying. Then block and report.",
      parts: [
        { id: "m1", text: "Aman: who's done the maths homework?", style: "them" },
        { id: "m2", text: "Neha: lol look at Riya's photo 😂😂 so ugly", style: "them", clue: "Mocking someone's looks is cyberbullying." },
        { id: "m3", text: "Kabir: let's make a group without Riya", style: "them", clue: "Leaving someone out on purpose is a form of bullying." },
        { id: "m4", text: "Zoya: I finished Q1-5, can share tips", style: "them" },
        { id: "m5", text: "Neha: everyone share this video of her falling", style: "them", clue: "Spreading an embarrassing video hurts and is bullying." },
        { id: "me", text: "That's mean. Please stop.", style: "me" },
        { id: "m6", text: "Unknown: Riya you'd better not come to school tomorrow", style: "them", clue: "A threat must be reported to a trusted adult straight away." },
      ],
    } satisfies SpotConfig,
    tasks: [
      P("threat", "Spot the **threat**.", (s) => found(s, "m6")),
      P("all", "Find **all 4** bullying messages.", (s) => foundAll(s)),
      P("careful", "Do it with **no wrong clicks** (normal messages are not bullying).", (s) => foundAll(s) && s.misses === 0),
      P("report", "Press **Block and report**.", (s) => foundAll(s) && s.reported),
    ],
  },
  {
    id: "crime-types", unit: "citizenship-3A", lesson: 1, app: "sorter",
    title: "Name the cybercrime",
    goal: "Match each case to the type of cybercrime.",
    config: {
      prompt: "Which cybercrime is this?",
      bins: [{ id: "hack", label: "Hacking", icon: "💻" }, { id: "identity", label: "Identity theft", icon: "🪪" }, { id: "phish", label: "Phishing", icon: "🎣" }, { id: "piracy", label: "Software piracy", icon: "🏴‍☠️" }, { id: "stalk", label: "Cyberstalking", icon: "👁️" }],
      items: items([["Breaking into the school's server to change marks", "hack"], ["Opening a social media account in someone else's name", "identity"], ["Using a stolen Aadhaar number to take a loan", "identity"], ["A fake bank email asking you to 'verify' your PIN", "phish"], ["Selling copied CDs of a paid game", "piracy"], ["Downloading a cracked version of paid software", "piracy"], ["Following someone online and sending them messages every hour", "stalk"]]),
    } satisfies SorterConfig,
    tasks: [
      S("identity", "Place both **identity theft** cases.", (s) => binRight(s, "identity")),
      S("piracy", "Place both **piracy** cases.", (s) => binRight(s, "piracy")),
      S("all", "Get **all 7** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "phishing", unit: "citizenship-3A", lesson: 2, app: "spot",
    title: "Spot the phishing email",
    goal: "Find every sign that this email is a phishing scam, then report it.",
    config: {
      frame: "email", title: "SchoolMail — Inbox", prompt: "Click every warning sign in this email. Then report it.",
      parts: [
        { id: "from", text: "From: BookNest Support <support@booknest-secure-login.xyz>", style: "from", clue: "The sender's domain is not booknest's real address." },
        { id: "subject", text: "Subject: URGENT!! Your account will be DELETED in 24 hours", style: "subject", clue: "Urgency and threats push you to act without thinking." },
        { id: "hello", text: "Dear Customer,", style: "body", clue: "A real company uses your name, not 'Dear Customer'." },
        { id: "body", text: "We noticed unusual activity on your account. Thank you for shopping with us.", style: "body" },
        { id: "link", text: "Click here to verify: http://bit.ly/bkn-verify", style: "link", clue: "A shortened, non-https link hides where it really goes." },
        { id: "ask", text: "Please reply with your password and card number so we can keep your account safe.", style: "body", clue: "No real company ever asks for your password or card number by email." },
        { id: "attach", text: "📎 Account_Form.zip", style: "attach", clue: "An unexpected zip file can hide malware." },
        { id: "sign", text: "BookNest Team", style: "small" },
      ],
    } satisfies SpotConfig,
    tasks: [
      P("from", "Spot the fake **sender address**.", (s) => found(s, "from")),
      P("ask", "Spot the request for **secret details**.", (s) => found(s, "ask")),
      P("all", "Find **all 6** warning signs with **no more than 1 wrong click**.", (s) => foundAll(s) && s.misses <= 1),
      P("report", "Press **Report as unsafe**.", (s) => foundAll(s) && s.reported),
    ],
  },
  {
    id: "report-crime", unit: "citizenship-3A", lesson: 3, app: "order",
    title: "Report a cybercrime",
    goal: "Put the steps for reporting an online fraud in order.",
    config: {
      prompt: "Someone tricked your uncle into sending money online. Arrange the steps.",
      items: ["Stay calm and stop all contact with the scammer", "Tell a trusted adult and call the bank to block the card", "Take screenshots of the messages, payment and sender details", "Call the cybercrime helpline 1930 quickly", "File a complaint on cybercrime.gov.in with the evidence", "Change passwords and turn on two-step verification"],
      start: [4, 2, 5, 0, 3, 1],
    } satisfies OrderConfig,
    tasks: [
      O("stop", "First **stop contact** with the scammer.", (s) => s.order[0] === "Stay calm and stop all contact with the scammer"),
      O("evidence", "Collect **evidence** before filing the online complaint.", (s) => before(s, "Take screenshots of the messages, payment and sender details", "File a complaint on cybercrime.gov.in with the evidence")),
      O("all", "Get every step right and press **Check my order**.", (s) => inOrder(s) && s.checked),
    ],
  },
  {
    id: "footprint", unit: "citizenship-3B", lesson: 1, app: "sorter",
    title: "Active or passive footprint?",
    goal: "Sort traces you leave online into active (you chose to share) and passive (collected without you noticing).",
    config: {
      prompt: "How did this trace get online?",
      bins: twoBins(["active", "Active footprint", "✍️"], ["passive", "Passive footprint", "👣"]),
      items: items([["A comment you wrote on a blog", "active"], ["A photo you posted", "active"], ["Filling in an online form", "active"], ["A review you gave a book", "active"], ["Cookies recording sites you visit", "passive"], ["Your phone's location history", "passive"], ["Your IP address stored by a website", "passive"], ["Search history used to show you ads", "passive"]]),
    } satisfies SorterConfig,
    tasks: [
      S("active", "Place the four **active** traces.", (s) => binRight(s, "active")),
      S("passive", "Place the four **passive** traces.", (s) => binRight(s, "passive"), "Passive traces are collected without you posting anything."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "copyright", unit: "citizenship-3B", lesson: 2, app: "sorter",
    title: "Fair use or plagiarism?",
    goal: "Decide which ways of using other people's work are fair and which break copyright or are plagiarism.",
    config: {
      prompt: "Is this a fair way to use someone's work?",
      bins: twoBins(["fair", "Fair and legal", "✅"], ["wrong", "Plagiarism / copyright breach", "⛔"]),
      items: items([["Quoting two lines and naming the author", "fair"], ["Using a Creative Commons photo and crediting it", "fair"], ["Writing facts from a website in your own words with the source listed", "fair"], ["Using music that is in the public domain", "fair"], ["Copying a whole article into your project as your own", "wrong"], ["Downloading a new film from a pirate site", "wrong"], ["Using a photographer's picture and removing the watermark", "wrong"], ["Asking an AI tool to write your essay and handing it in as yours", "wrong"]]),
    } satisfies SorterConfig,
    tasks: [
      S("fair", "Place the four **fair** uses.", (s) => binRight(s, "fair")),
      S("wrong", "Place the four uses that are **wrong**.", (s) => binRight(s, "wrong")),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
  {
    id: "ethics-ai", unit: "citizenship-3B", lesson: 3, app: "sorter",
    title: "Ethical or not?",
    goal: "Sort uses of computers and AI into ethical and unethical.",
    config: {
      prompt: "Is this an ethical use of computers or AI?",
      bins: twoBins(["ethical", "Ethical", "⚖️"], ["unethical", "Unethical", "🚫"]),
      items: items([["Using AI to translate a notice for a new student", "ethical"], ["Checking AI answers against a textbook", "ethical"], ["Telling your teacher which parts AI helped with", "ethical"], ["Logging out of a shared computer", "ethical"], ["Making a fake video of a classmate with AI", "unethical"], ["Reading someone's email left open on a screen", "unethical"], ["Using a friend's password to see their marks", "unethical"], ["Spreading a forwarded rumour without checking it", "unethical"]]),
    } satisfies SorterConfig,
    tasks: [
      S("ethical", "Place the four **ethical** uses.", (s) => binRight(s, "ethical")),
      S("unethical", "Place the four **unethical** uses.", (s) => binRight(s, "unethical"), "A deepfake of a real person can harm them."),
      S("all", "Get **all 8** right and press **Check**.", (s) => allRight(s) && s.checked),
    ],
  },
];
