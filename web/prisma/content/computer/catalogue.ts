// The outline of every Computer module part: title, summary and topics. Lessons live in one file per module.
import type { CompModule, ModuleKey, PartKey } from "./types";

export const MODULES: CompModule[] = [
  { key: "fundamentals", title: "Computer fundamentals", icon: "🖥️", blurb: "What a computer is, its parts, hardware and software, memory, history and what happens inside." },
  { key: "os", title: "Operating systems", icon: "🪟", blurb: "Using Windows 11: the desktop, windows, settings, files and folders, and what an operating system does." },
  { key: "office", title: "Office applications", icon: "📝", blurb: "Paint, Word, PowerPoint and Excel, from first drawings to mail merge, formulas and charts." },
  { key: "internet", title: "Internet", icon: "🌐", blurb: "Browsers and websites, searching well, email, how we connect, and working in the cloud." },
  { key: "citizenship", title: "Digital citizenship", icon: "🛡️", blurb: "Healthy and safe computer use, cyber safety, cybercrime, privacy and ethics." },
  { key: "computing", title: "Computing and Web", icon: "🧠", blurb: "Algorithms and flowcharts, number systems, HTML and CSS, databases and networks." },
  { key: "emerging", title: "Emerging technology", icon: "🚀", blurb: "Smart devices and robots, artificial intelligence, the Internet of Things, AR and VR, 3D printing, drones, big data, blockchain and generative AI." },
];

type Outline = { title: string; summary: string; topics: string[] };

export const OUTLINE: Record<ModuleKey, Record<PartKey, Outline>> = {
  fundamentals: {
    "1A": { title: "Meet the computer", summary: "What a computer is, where we use computers, and what they are good at.", topics: ["What a computer is", "Input, process, output", "Computers around us", "Strengths and limits of computers"] },
    "1B": { title: "Parts of a computer", summary: "The main parts, input and output devices, and how the parts work together.", topics: ["Monitor, CPU, keyboard, mouse", "Input devices", "Output devices", "Processing and storage"] },
    "2A": { title: "Hardware and software", summary: "The difference between hardware and software, and the kinds of software.", topics: ["Hardware and software", "System software", "Application software", "Free, paid and open-source software"] },
    "2B": { title: "Data, memory and storage", summary: "Data and information, units of memory, and primary and secondary storage.", topics: ["Data and information", "Bits, bytes and bigger units", "RAM, ROM and cache", "Storage devices"] },
    "3A": { title: "History and types of computers", summary: "From the abacus to AI: calculating machines, five generations and kinds of computers.", topics: ["Early calculating machines", "Computer generations", "Types of computers", "Supercomputers in India"] },
    "3B": { title: "Inside the computer", summary: "The CPU and its units, the motherboard and ports, and the binary number system.", topics: ["CPU: ALU, CU and registers", "Motherboard and ports", "New trends in hardware", "Binary numbers"] },
  },
  os: {
    "1A": { title: "Starting with the computer", summary: "Switching on and off safely, using the mouse and keyboard.", topics: ["Starting and shutting down", "Mouse actions", "Keyboard keys", "Sitting correctly"] },
    "1B": { title: "The Windows desktop", summary: "The desktop, icons, taskbar, Start menu and opening and closing windows.", topics: ["Desktop and icons", "Taskbar and Start menu", "Opening, moving and closing windows", "Desktop background"] },
    "2A": { title: "Working with Windows", summary: "Minimise, maximise, switch between apps, and change simple settings.", topics: ["Title bar buttons", "Switching apps", "Settings: background, theme, screen saver", "Snap layouts"] },
    "2B": { title: "Files and folders", summary: "Create, name, open, save, rename and delete files and folders; the Recycle Bin.", topics: ["Files and folders", "File Explorer", "Create, rename, delete", "Recycle Bin"] },
    "3A": { title: "File management", summary: "Copy and move between drives and devices, sort and search, and file formats.", topics: ["Copy and move", "Drives and pen drives", "Sort and search", "File extensions"] },
    "3B": { title: "Operating systems and utilities", summary: "What an operating system does, kinds of OS, CUI and GUI, and utility programs.", topics: ["Functions of an OS", "Types of OS", "CUI and GUI", "Utilities: cleanup, backup, antivirus, compression"] },
  },
  office: {
    "1A": { title: "Drawing with Paint", summary: "Paint tools, shapes, colours, text and saving a drawing.", topics: ["Starting Paint", "Pencil, brushes, fill", "Shapes and colours", "Saving and opening"] },
    "1B": { title: "Paint editing and Word basics", summary: "Select, resize, rotate and crop in Paint; typing first documents in Word.", topics: ["Select, copy, paste", "Resize, rotate, flip, crop", "Starting Word", "Typing and saving a document"] },
    "2A": { title: "Microsoft Word", summary: "Edit and format documents, and add tables, pictures and shapes.", topics: ["Editing text", "Formatting text and paragraphs", "Tables", "Pictures, shapes and WordArt"] },
    "2B": { title: "PowerPoint and Excel basics", summary: "Make a presentation; enter data and simple formulas in a spreadsheet.", topics: ["Slides and layouts", "Design and slide show", "Excel cells and data", "Simple formulas"] },
    "3A": { title: "Advanced Office", summary: "Mail merge, page layout, transitions, animation and media.", topics: ["Page layout and styles", "Mail merge", "Transitions and animation", "Audio, video and action buttons"] },
    "3B": { title: "Spreadsheets", summary: "Formulas, cell references, functions, sorting, filtering and charts.", topics: ["Formulas and order of operations", "Relative and absolute references", "SUM, AVERAGE, MAX, MIN, IF", "Sorting, filtering and charts"] },
  },
  internet: {
    "1A": { title: "Hello, internet", summary: "What the internet is, what we use it for, and opening a website in a browser.", topics: ["What the internet is", "Uses of the internet", "Web browser", "Opening a website"] },
    "1B": { title: "Websites and browsing", summary: "Web addresses, links, tabs, back and forward, and bookmarks.", topics: ["Web address (URL)", "Links", "Tabs, back and forward", "Bookmarks and history"] },
    "2A": { title: "Searching the web", summary: "Search engines, choosing good keywords, and checking if a source is reliable.", topics: ["Search engines", "Keywords", "Reading search results", "Reliable sources"] },
    "2B": { title: "Email", summary: "Email addresses, writing, replying, attachments and good manners online.", topics: ["Email address", "Compose, reply, forward", "Attachments, CC and BCC", "Netiquette"] },
    "3A": { title: "Connecting and internet services", summary: "How devices connect, ISPs and Wi-Fi, and services like e-commerce and video calls.", topics: ["Requirements to connect", "Ways to connect", "Internet services", "E-commerce and e-governance"] },
    "3B": { title: "Cloud and online work", summary: "Cloud storage, sharing and working together online, blogs and podcasts.", topics: ["Cloud computing", "Storing and sharing files", "Working together online", "Blogs and podcasts"] },
  },
  citizenship: {
    "1A": { title: "Healthy computer habits", summary: "Sitting correctly, screen time, and taking care of the computer and the lab.", topics: ["Posture and eyes", "Screen time", "Caring for devices", "Computer lab rules"] },
    "1B": { title: "Safe and kind online", summary: "Keeping personal details private, trusted adults, and being kind online.", topics: ["Personal information", "Telling a trusted adult", "Strangers online", "Being kind online"] },
    "2A": { title: "Cyber safety", summary: "Strong passwords, safe websites, pop-ups, and safe sharing.", topics: ["Strong passwords", "Safe websites", "Pop-ups and downloads", "Sharing photos safely"] },
    "2B": { title: "Viruses and cyberbullying", summary: "Viruses and malware, antivirus and firewalls, and dealing with cyberbullying.", topics: ["Viruses and malware", "How infections spread", "Antivirus and firewall", "Cyberbullying"] },
    "3A": { title: "Cybercrime", summary: "Hacking, phishing, identity theft and online fraud, the law and how to report.", topics: ["Types of cybercrime", "Phishing and scams", "IT Act and cyber cells", "Reporting"] },
    "3B": { title: "Privacy and ethics", summary: "Digital footprint, privacy settings, copyright, plagiarism and fair use of AI.", topics: ["Digital footprint", "Privacy", "Copyright and plagiarism", "Ethics and AI"] },
  },
  computing: {
    "1A": { title: "Step-by-step thinking", summary: "Instructions in order, simple algorithms from daily life, and finding mistakes.", topics: ["Following instructions", "Sequences", "Everyday algorithms", "Fixing wrong steps"] },
    "1B": { title: "Algorithms and flowcharts", summary: "Writing algorithms and drawing flowcharts with decisions and loops.", topics: ["Algorithm", "Flowchart symbols", "Decisions", "Loops"] },
    "2A": { title: "Number systems", summary: "Decimal, binary, octal and hexadecimal, conversions and binary sums.", topics: ["Place value", "Binary ↔ decimal", "Binary addition", "Octal and hexadecimal"] },
    "2B": { title: "Web pages with HTML", summary: "Tags, document structure, headings, paragraphs, lists, links and images.", topics: ["HTML document", "Basic tags", "Lists and tables", "Links and images"] },
    "3A": { title: "CSS and databases", summary: "Styling pages with CSS, and storing data in tables, fields and records.", topics: ["CSS properties", "Database and DBMS", "Tables, fields, records", "Queries, forms, reports"] },
    "3B": { title: "Networks and apps", summary: "Networks, devices, topologies and protocols, and how apps are made.", topics: ["Types of networks", "Network devices", "Topologies and protocols", "App development"] },
  },
  emerging: {
    "1A": { title: "Smart machines around us", summary: "Smart devices, robots that help people, and talking to voice assistants safely.", topics: ["What makes a device smart", "Robots at home, in factories and in space", "Voice assistants", "Using smart machines safely"] },
    "1B": { title: "Robots and sensors", summary: "How robots sense the world, how sensors, controller and motors work together, and programming a robot.", topics: ["Sensors", "Sense, think, act", "Controller and actuators", "Programming a robot with Repeat"] },
    "2A": { title: "Artificial intelligence", summary: "What AI is, how machines learn from examples, and using AI carefully.", topics: ["What AI is", "Learning from examples", "AI in everyday life", "Mistakes and bias"] },
    "2B": { title: "Internet of Things", summary: "Things that connect to the internet, smart homes, farms and cities, and keeping IoT safe.", topics: ["What IoT is", "Smart homes, farms and cities", "Data from sensors", "IoT security"] },
    "3A": { title: "New ways to see and make", summary: "Augmented and virtual reality, 3D printing, and drones.", topics: ["AR, VR and MR", "3D printing", "Drones and their uses", "Flying drones safely and legally"] },
    "3B": { title: "Data, trust and generative AI", summary: "Cloud computing and big data, blockchain, and using generative AI responsibly.", topics: ["Cloud computing and big data", "Data science", "Blockchain", "Generative AI and deepfakes"] },
  },
};
