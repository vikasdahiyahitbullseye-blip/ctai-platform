// Computer fundamentals · Level 2-B, 3-A, 3-B.
import { mcq, tf, num } from "../scratch/practice/types";
import type { CompLesson, PracticeQ } from "./types";

type Part = { lessons: CompLesson[]; test: PracticeQ[] };

export const F2B: Part = {
  lessons: [
    {
      title: "Data and information",
      goal: "Tell data from information and explain how processing turns one into the other.",
      ideas: [
        { h: "Raw facts and useful results", body: [
          "**Data** is raw facts and figures that, on their own, may not mean much: *45, 38, 50, 41*.",
          "**Information** is data that has been **processed** (sorted, added, compared) so that it is meaningful and useful: *Class 6B's average mark in the maths test is 43.5*.",
          "The computer turns data into information: **data → processing → information**.",
        ] },
        { h: "Kinds of data", body: [
          "Data can be **numbers** (marks, prices), **text** (names, addresses), **pictures** (photos), **sound** (songs, voice notes) or **video**.",
          "Information helps people make **decisions**. A shopkeeper who knows which biscuits sell most can order more of them.",
        ] },
      ],
      words: [["Data", "Raw facts and figures."], ["Information", "Processed data that is meaningful and useful."], ["Processing", "Working on data: sorting, calculating, comparing, arranging."]],
      mistakes: [["“A list of marks is information.”", "A plain list is data. The class average or the topper's name worked out from it is information."]],
      activity: { h: "From data to information", items: ["Each student writes their height in cm on a slip; collect the slips (data).", "In groups, sort them, find the tallest, shortest and the average (processing).", "Write three sentences of information about the class, and one decision it could help with."] },
      practice: [
        mcq("Raw facts and figures are called:", ["data", "information", "output", "hardware"], 0, "Data is unprocessed facts."),
        mcq("Processed, meaningful data is called:", ["information", "data", "software", "input"], 0, "Information is the useful result of processing."),
        mcq("Which is information?", ["The average temperature this week was 31 °C", "29, 31, 33, 30, 32", "Rahul, Asha, Meena", "12, 14, 9"], 0, "The average is worked out from the data, so it is information."),
        mcq("Sorting names in alphabetical order is an example of:", ["processing", "input", "storage", "output"], 0, "Arranging data is processing."),
        tf("Data can be numbers, text, pictures or sound.", true, "All of these are kinds of data."),
        tf("Information is less useful than data.", false, "Information is processed so it is more meaningful and useful."),
        mcq("Data → ___ → Information", ["processing", "printing", "storage", "deleting"], 0, "Processing turns data into information."),
        mcq("A shop finds that milk sells most on Sundays. How can this information help?", ["Order more milk for Sundays", "Close the shop on Sundays", "Stop selling milk", "Change the shop's name"], 0, "Information helps people make good decisions."),
      ],
    },
    {
      title: "Measuring memory",
      goal: "Use the units of memory from bit to petabyte and convert between them.",
      ideas: [
        { h: "Bits and bytes", body: [
          "A computer stores everything using only two digits, **0** and **1**. Each 0 or 1 is called a **bit** (binary digit). It is the smallest unit.",
          "**4 bits = 1 nibble.** **8 bits = 1 byte.** One byte can store one character, such as the letter *A*.",
        ] },
        { h: "Bigger units", body: [
          "Each bigger unit is **1024** times the one before it (1024 = 2¹⁰). **1 KB** (kilobyte) = 1024 bytes; **1 MB** (megabyte) = 1024 KB; **1 GB** (gigabyte) = 1024 MB; **1 TB** (terabyte) = 1024 GB; **1 PB** (petabyte) = 1024 TB.",
          "To go to a **bigger** unit, **divide** by 1024. To go to a **smaller** unit, **multiply** by 1024. Example: 2 GB = 2 × 1024 = 2048 MB.",
          "Roughly: a page of text is a few KB, a photo a few MB, a film a few GB, and a laptop's storage is around 512 GB or 1 TB.",
        ], pic: "units" },
      ],
      words: [["Bit", "A binary digit, 0 or 1; the smallest unit of memory."], ["Nibble", "4 bits."], ["Byte", "8 bits; enough for one character."], ["Kilobyte (KB)", "1024 bytes."], ["Megabyte (MB)", "1024 KB."], ["Gigabyte (GB)", "1024 MB."], ["Terabyte (TB)", "1024 GB."]],
      mistakes: [["“1 KB = 1000 bytes.”", "In computer memory, 1 KB = 1024 bytes, because computers count in powers of 2."], ["“To change GB to MB, divide by 1024.”", "MB is smaller, so there are *more* of them: multiply by 1024."]],
      activity: { h: "How big is it?", items: ["On a Windows 11 computer, open **File Explorer**, right-click a photo, and choose **Properties** to see its size.", "Do the same for a document and a video.", "Write the sizes in order from smallest to largest, and convert one of them to the next unit."] },
      practice: [
        num("How many bits make one byte?", 8, "8 bits = 1 byte."),
        num("How many bits make one nibble?", 4, "4 bits = 1 nibble."),
        num("How many bytes are in 1 KB?", 1024, "1 KB = 1024 bytes."),
        num("How many MB are in 2 GB?", 2048, "2 × 1024 = 2048 MB."),
        num("How many bits are in 3 bytes?", 24, "3 × 8 = 24 bits."),
        mcq("Which is the largest?", ["1 TB", "1 GB", "1 MB", "1 KB"], 0, "TB is 1024 GB, the largest of these."),
        mcq("The smallest unit of memory is the:", ["bit", "byte", "nibble", "kilobyte"], 0, "A bit is a single 0 or 1."),
        num("4096 KB is how many MB?", 4, "4096 ÷ 1024 = 4 MB."),
      ],
    },
    {
      title: "Memory and storage devices",
      goal: "Compare primary memory (RAM, ROM, cache) with secondary storage devices.",
      ideas: [
        { h: "Primary memory", body: [
          "**Primary memory** is inside the computer and works directly with the CPU.",
          "**RAM** (Random Access Memory) holds the programs and files you are using **right now**. It is fast, but **volatile**: everything in it is lost when the power goes off. That is why we save our work.",
          "**ROM** (Read Only Memory) holds the start-up instructions the computer needs to switch on. It is **non-volatile**: it keeps its contents without power, and normally cannot be changed.",
          "**Cache** is a very small, very fast memory close to the CPU that keeps the things it uses most often.",
        ], pic: "memoryTree" },
        { h: "Secondary storage", body: [
          "**Secondary storage** keeps files **permanently**, even when the computer is off. It is slower than RAM but holds much more and costs less.",
          "**Hard disk drive (HDD)**: spinning magnetic disks; large and cheap. **Solid state drive (SSD)**: no moving parts, much faster. **Pen drive** and **memory card**: small and portable. **CD/DVD/Blu-ray**: optical discs read by a laser. **Cloud storage**: files kept on internet servers (like OneDrive or Google Drive).",
        ], table: [["", "RAM", "ROM", "Secondary storage"], ["Keeps data without power?", "No (volatile)", "Yes", "Yes"], ["Can we change its contents?", "Yes", "Normally no", "Yes"], ["Used for", "Work in progress", "Start-up instructions", "Saving files"]] },
      ],
      words: [["RAM", "Random Access Memory: fast, temporary working memory."], ["ROM", "Read Only Memory: keeps start-up instructions permanently."], ["Volatile", "Loses its contents when the power is off."], ["Cache", "Very fast, small memory close to the CPU."], ["Secondary storage", "Permanent storage such as HDD, SSD, pen drive or cloud."], ["Optical disc", "A CD, DVD or Blu-ray disc read by a laser."]],
      mistakes: [["“My work is safe because it was in RAM.”", "RAM is volatile. Unsaved work is lost when the power goes off; save it to storage."], ["“ROM is where I save my files.”", "ROM is read-only; files are saved to secondary storage."]],
      activity: { h: "Check your computer's memory", items: ["On a Windows 11 computer, open **Settings → System → About**.", "Note the **Installed RAM**.", "Open **Settings → System → Storage** and note the total storage. Which is bigger, and by about how many times?"] },
      practice: [
        mcq("Which memory loses its contents when the power goes off?", ["RAM", "ROM", "Hard disk", "Pen drive"], 0, "RAM is volatile."),
        mcq("Which memory holds the start-up instructions?", ["ROM", "RAM", "Cache", "Memory card"], 0, "ROM keeps the instructions needed to switch the computer on."),
        mcq("Which is a portable storage device?", ["Pen drive", "RAM", "ROM", "Cache"], 0, "A pen drive is small and can be carried."),
        mcq("Which storage device has no moving parts and is very fast?", ["SSD", "Hard disk drive", "DVD", "Floppy disk"], 0, "An SSD uses chips, not spinning disks."),
        tf("ROM is non-volatile.", true, "ROM keeps its contents without power."),
        tf("Cache is a very fast memory close to the CPU.", true, "Cache keeps the data the CPU uses most often."),
        mcq("Files saved on internet servers are in:", ["cloud storage", "ROM", "cache", "RAM"], 0, "Cloud storage keeps files online."),
        mcq("Meera was typing when the power went off. She had not saved. What happened to her work?", ["It was lost, because it was only in RAM", "It is safe in ROM", "It moved to the cloud", "It was printed"], 0, "Unsaved work is in RAM, which is volatile."),
      ],
    },
  ],
  test: [
    mcq("Which is data?", ["40, 52, 47, 39", "The class average is 44.5", "The highest score is 52", "Most students passed"], 0, "A plain list of numbers is raw data."),
    mcq("Processing turns data into:", ["information", "hardware", "a virus", "electricity"], 0, "Data → processing → information."),
    num("How many bytes are in 2 KB?", 2048, "2 × 1024 = 2048."),
    num("How many GB are in 3 TB?", 3072, "3 × 1024 = 3072 GB."),
    num("How many nibbles make one byte?", 2, "A byte is 8 bits = 2 nibbles of 4 bits."),
    mcq("Arrange from smallest to largest:", ["bit, byte, KB, MB", "byte, bit, MB, KB", "KB, MB, bit, byte", "MB, KB, byte, bit"], 0, "Bit < byte < KB < MB."),
    mcq("RAM is:", ["volatile working memory", "permanent storage", "a printer", "read-only memory"], 0, "RAM holds work in progress and loses it without power."),
    mcq("Which is NOT secondary storage?", ["RAM", "Hard disk", "SSD", "DVD"], 0, "RAM is primary memory."),
    tf("A DVD is an optical disc.", true, "CDs, DVDs and Blu-ray discs are read by a laser."),
    tf("Cache is larger and slower than a hard disk.", false, "Cache is small but very fast."),
  ],
};

export const F3A: Part = {
  lessons: [
    {
      title: "Early calculating machines",
      goal: "Describe the machines and people that led to the modern computer.",
      ideas: [
        { h: "From counting beads to gears", body: [
          "**Abacus** (about 3000 BC, China and other places): a frame with rods and beads used to count and calculate. It is still used to teach arithmetic.",
          "**Napier's Bones** (1617, John Napier): numbered rods used for multiplication.",
          "**Pascaline** (1642, Blaise Pascal): one of the first mechanical calculators, using gears; it could add and subtract.",
          "**Stepped Reckoner** (1670s, Gottfried Leibniz): improved on the Pascaline and could also multiply and divide.",
        ] },
        { h: "Punched cards and programmable machines", body: [
          "**Jacquard Loom** (1804, Joseph-Marie Jacquard): a weaving machine controlled by **punched cards**, an early way of giving a machine instructions.",
          "**Difference Engine** (1822) and **Analytical Engine** (1837), by **Charles Babbage**. The Analytical Engine had parts like a modern computer: input, a store (memory), a mill (processor) and output. Babbage is called the **Father of the Computer**.",
          "**Ada Lovelace** wrote steps for the Analytical Engine to calculate numbers, so she is called the **first computer programmer**.",
          "**Tabulating Machine** (1890, Herman Hollerith): used punched cards to count the US census quickly. His company later became part of **IBM**.",
        ] },
      ],
      words: [["Abacus", "A frame with beads on rods used for counting."], ["Pascaline", "Blaise Pascal's mechanical adding machine."], ["Analytical Engine", "Babbage's design for a general-purpose, programmable machine."], ["Punched card", "A card with holes that stand for data or instructions."]],
      mistakes: [["“Ada Lovelace built the Analytical Engine.”", "Babbage designed it; Lovelace wrote programs for it."]],
      activity: { h: "Time-line wall", items: ["In groups, each take one machine from the lesson.", "Make a card with its name, inventor, year and what it could do, with a small drawing.", "Put all the cards in date order on the wall to make a class time-line."] },
      practice: [
        mcq("Who is called the Father of the Computer?", ["Charles Babbage", "Blaise Pascal", "John Napier", "Herman Hollerith"], 0, "Babbage designed the Analytical Engine, with parts like a modern computer."),
        mcq("Who is called the first computer programmer?", ["Ada Lovelace", "Charles Babbage", "Joseph Jacquard", "Gottfried Leibniz"], 0, "Ada Lovelace wrote steps for the Analytical Engine."),
        mcq("The Pascaline was invented by:", ["Blaise Pascal", "John Napier", "Charles Babbage", "Herman Hollerith"], 0, "Blaise Pascal built it in 1642."),
        mcq("Which machine used punched cards to weave patterns?", ["Jacquard Loom", "Abacus", "Pascaline", "Napier's Bones"], 0, "The Jacquard Loom was controlled by punched cards."),
        mcq("Napier's Bones helped with:", ["multiplication", "printing", "weaving", "playing music"], 0, "The numbered rods made multiplication easier."),
        tf("The abacus uses beads on rods.", true, "Beads are moved along rods to count."),
        tf("Hollerith's tabulating machine was used to count a census.", true, "It processed the 1890 US census using punched cards."),
        mcq("Put in order from oldest to newest:", ["Abacus, Pascaline, Analytical Engine", "Pascaline, Abacus, Analytical Engine", "Analytical Engine, Pascaline, Abacus", "Abacus, Analytical Engine, Pascaline"], 0, "Abacus (ancient), Pascaline (1642), Analytical Engine (1837)."),
      ],
    },
    {
      title: "Generations of computers",
      goal: "Describe the five generations of computers and the technology of each.",
      ideas: [
        { h: "Five generations", body: [
          "Each **generation** of computers used a new main technology that made computers smaller, faster, cheaper and more reliable.",
          "**First (about 1940–1956): vacuum tubes.** Huge, room-sized, very hot, used a lot of electricity. Example: **ENIAC**, UNIVAC.",
          "**Second (about 1956–1963): transistors.** Smaller, faster, more reliable, less heat. Example: IBM 1401.",
          "**Third (about 1964–1971): integrated circuits (ICs)**: many transistors on one silicon chip. Keyboards and monitors began to be used. Example: IBM 360.",
          "**Fourth (1971 onwards): microprocessors**: a whole CPU on one chip. This made personal computers and laptops possible. Example: Intel 4004 chip, desktops, laptops.",
          "**Fifth (present and future): artificial intelligence.** Very powerful chips, parallel processing, computers that understand speech and learn from data. Examples: AI assistants, robots.",
        ], pic: "generations" },
      ],
      words: [["Generation", "A stage in computer history based on the main technology used."], ["Vacuum tube", "A glass tube that controlled electricity; used in the first generation."], ["Transistor", "A small electronic switch that replaced vacuum tubes."], ["Integrated circuit (IC)", "Many electronic parts on one small silicon chip."], ["Microprocessor", "A complete CPU on one chip."], ["Artificial intelligence", "Making computers do things that seem to need human intelligence."]],
      mistakes: [["“Each new generation made computers bigger.”", "Each generation made them smaller, faster and cheaper."]],
      activity: { h: "Then and now", items: ["Look at a picture of ENIAC (your teacher will show one) and at a smartphone.", "Make a table comparing size, speed, power used and price.", "Write which generation each belongs to, and why."] },
      practice: [
        mcq("First-generation computers used:", ["vacuum tubes", "microprocessors", "transistors", "integrated circuits"], 0, "Vacuum tubes were the main technology of the first generation."),
        mcq("Which technology belongs to the second generation?", ["Transistors", "Vacuum tubes", "AI", "Microprocessors"], 0, "Transistors replaced vacuum tubes."),
        mcq("A whole CPU on a single chip is called a:", ["microprocessor", "vacuum tube", "punched card", "transistor"], 0, "Microprocessors started the fourth generation."),
        mcq("ENIAC belongs to the:", ["first generation", "third generation", "fourth generation", "fifth generation"], 0, "ENIAC used vacuum tubes."),
        mcq("Which generation is based on artificial intelligence?", ["Fifth", "First", "Second", "Third"], 0, "The fifth generation is about AI."),
        num("How many generations of computers are there?", 5, "There are five generations."),
        tf("Integrated circuits put many electronic parts on one chip.", true, "That is what an IC is."),
        tf("First-generation computers were small and used little electricity.", false, "They were huge and used a lot of power."),
      ],
    },
    {
      title: "Types of computers",
      goal: "Classify computers by size and power, and by how they work.",
      ideas: [
        { h: "By size and power", body: [
          "**Supercomputers**: the fastest and most powerful. Used for weather forecasting, space research and scientific simulations. India's **PARAM** series was built by **C-DAC**; PARAM 8000 (1991) was India's first supercomputer.",
          "**Mainframe computers**: large and powerful; many users work on them at once. Used by banks, railways and airlines for huge numbers of transactions.",
          "**Minicomputers / servers**: medium-sized; serve a company or school network.",
          "**Microcomputers (personal computers)**: for one person at a time: **desktop**, **laptop**, **tablet**, **smartphone**.",
          "**Embedded computers**: small computers built into other machines, like washing machines, cars and ATMs.",
        ] },
        { h: "By how they work", body: [
          "**Analog computers** measure things that change smoothly, such as temperature or speed (e.g., a car's speedometer).",
          "**Digital computers** work with numbers (0s and 1s); almost all modern computers are digital.",
          "**Hybrid computers** combine both; for example, a hospital machine that measures a heartbeat (analog) and shows it as numbers (digital).",
        ] },
      ],
      words: [["Supercomputer", "The fastest, most powerful type of computer."], ["Mainframe", "A large computer used by many people at once for huge workloads."], ["Microcomputer", "A personal computer such as a desktop, laptop or smartphone."], ["Embedded computer", "A small computer built into another machine."], ["Analog", "Works with continuously changing quantities."], ["Digital", "Works with numbers (0s and 1s)."], ["Hybrid", "Combines analog and digital features."]],
      activity: { h: "Which type?", items: ["Your teacher reads out uses: *forecasting monsoon rain*, *booking 10 lakh train tickets a day*, *doing homework*, *controlling a microwave*, *measuring a patient's heartbeat*.", "Write the type of computer best suited to each.", "Explain one choice to the class."] },
      practice: [
        mcq("Which type of computer is used for weather forecasting?", ["Supercomputer", "Laptop", "Embedded computer", "Tablet"], 0, "Weather forecasting needs huge calculations, done by supercomputers."),
        mcq("India's PARAM supercomputers were built by:", ["C-DAC", "NASA", "Microsoft", "Apple"], 0, "C-DAC (Centre for Development of Advanced Computing) built PARAM."),
        mcq("A bank handling millions of transactions mainly uses a:", ["mainframe", "smartphone", "calculator", "joystick"], 0, "Mainframes handle huge numbers of transactions for many users."),
        mcq("A computer inside a washing machine is an:", ["embedded computer", "supercomputer", "mainframe", "analog clock"], 0, "Small computers built into machines are embedded computers."),
        mcq("Which is a microcomputer?", ["Laptop", "PARAM", "Mainframe", "Server room"], 0, "Laptops are personal computers (microcomputers)."),
        tf("Most modern computers are digital.", true, "They work with 0s and 1s."),
        mcq("A computer that combines analog and digital features is:", ["hybrid", "embedded", "mainframe", "micro"], 0, "Hybrid computers use both."),
        mcq("A car's speedometer needle that moves smoothly shows ___ working.", ["analog", "digital", "hybrid", "mainframe"], 0, "It shows a smoothly changing value: analog."),
      ],
    },
  ],
  test: [
    mcq("The Analytical Engine was designed by:", ["Charles Babbage", "Ada Lovelace", "Blaise Pascal", "John Napier"], 0, "Babbage designed it in 1837."),
    mcq("Which early device could multiply and divide using gears?", ["Leibniz's Stepped Reckoner", "Abacus", "Jacquard Loom", "Napier's Bones"], 0, "Leibniz improved on the Pascaline."),
    mcq("Punched cards were first used to control a:", ["weaving loom", "television", "car", "telephone"], 0, "The Jacquard Loom used punched cards in 1804."),
    mcq("Third-generation computers used:", ["integrated circuits", "vacuum tubes", "transistors only", "AI chips"], 0, "ICs were the third-generation technology."),
    mcq("Personal computers became possible because of:", ["microprocessors", "vacuum tubes", "punched cards", "abacuses"], 0, "Microprocessors put the CPU on one chip."),
    mcq("Which is the most powerful type of computer?", ["Supercomputer", "Mainframe", "Laptop", "Smartphone"], 0, "Supercomputers are the fastest."),
    mcq("Many airline staff use one large computer at the same time. It is most likely a:", ["mainframe", "tablet", "embedded computer", "calculator"], 0, "Mainframes serve many users at once."),
    tf("Ada Lovelace is called the first computer programmer.", true, "She wrote steps for the Analytical Engine."),
    tf("Fifth-generation computers use vacuum tubes.", false, "Vacuum tubes were first generation; the fifth is about AI."),
    mcq("A hospital machine measures a heartbeat and shows it as numbers. It is a ___ computer.", ["hybrid", "mainframe", "super", "micro"], 0, "It combines analog measurement with digital display."),
  ],
};

export const F3B: Part = {
  lessons: [
    {
      title: "The CPU and how it works",
      goal: "Name the units of the CPU, draw the block diagram of a computer, and explain the machine cycle.",
      ideas: [
        { h: "Three units of the CPU", body: [
          "The **CPU** (Central Processing Unit) carries out every instruction. It has three main units:",
          "**ALU (Arithmetic Logic Unit)**: does arithmetic (+, −, ×, ÷) and logical comparisons (is 7 > 5? are two words equal?).",
          "**CU (Control Unit)**: the manager. It fetches instructions, works out what they mean, and tells the other parts what to do and when.",
          "**MU (Memory Unit) / registers**: very small, very fast storage inside the CPU that holds the data and instruction being worked on right now.",
        ], pic: "cpu" },
        { h: "The machine cycle", body: [
          "The CPU repeats a cycle billions of times a second: **Fetch** (get the next instruction from memory) → **Decode** (work out what it means) → **Execute** (carry it out, often in the ALU) → **Store** (save the result).",
          "**Clock speed** tells how many cycles happen per second, measured in **gigahertz (GHz)**; 3 GHz is about 3 billion cycles per second. Modern CPUs have several **cores**, each of which can work on its own task.",
        ] },
      ],
      words: [["ALU", "Arithmetic Logic Unit: does calculations and comparisons."], ["Control Unit", "Directs and coordinates all parts of the computer."], ["Register", "A tiny, very fast memory inside the CPU."], ["Machine cycle", "Fetch, decode, execute, store."], ["Clock speed", "How many cycles the CPU does per second, in GHz."], ["Core", "A processing unit inside the CPU; more cores can do more tasks at once."]],
      mistakes: [["“The CU does the calculations.”", "The ALU calculates; the CU controls and directs."]],
      activity: { h: "Be the CPU", items: ["Your teacher writes simple instructions on cards (e.g. *add 4 and 6*, *is 9 > 12?*).", "One student is the CU (reads and decodes the card), one is the ALU (works it out), one is the Register (holds the result on a mini-whiteboard).", "Run through five cards, naming each step of the machine cycle aloud."] },
      practice: [
        mcq("Which unit of the CPU does calculations?", ["ALU", "CU", "Monitor", "ROM"], 0, "The Arithmetic Logic Unit does arithmetic and logic."),
        mcq("Which unit controls and coordinates the other parts?", ["Control Unit", "ALU", "Printer", "Speaker"], 0, "The CU is the manager of the computer."),
        mcq("Checking whether 15 is greater than 9 is a ___ operation.", ["logical", "printing", "storage", "input"], 0, "Comparisons are logical operations, done in the ALU."),
        mcq("What is the correct order of the machine cycle?", ["Fetch, decode, execute, store", "Decode, fetch, store, execute", "Execute, store, fetch, decode", "Store, execute, decode, fetch"], 0, "Get the instruction, understand it, do it, save the result."),
        mcq("Clock speed is measured in:", ["GHz", "GB", "km/h", "°C"], 0, "Gigahertz: billions of cycles per second."),
        tf("Registers are tiny, very fast memories inside the CPU.", true, "They hold the data being worked on right now."),
        tf("A CPU with more cores can work on more tasks at the same time.", true, "Each core can run its own task."),
        mcq("ALU stands for:", ["Arithmetic Logic Unit", "Automatic Large Unit", "Add Load Use", "All Logic Uses"], 0, "Arithmetic Logic Unit."),
      ],
    },
    {
      title: "Motherboard, ports and new hardware",
      goal: "Identify the main components on a motherboard and the common ports, and describe new trends in hardware.",
      ideas: [
        { h: "Inside the cabinet", body: [
          "The **motherboard** is the main circuit board. Every part connects to it: the **CPU** (with a **fan/heat sink** to keep it cool), **RAM** sticks in their slots, the **storage** (SSD/HDD), and the **graphics card (GPU)** that draws pictures on the screen.",
          "The **SMPS** (power supply) turns the electricity from the wall into the low voltages the parts need.",
        ] },
        { h: "Ports", body: [
          "**Ports** are sockets where devices plug in. **USB** (Type-A and the newer reversible **Type-C**): keyboards, mice, pen drives, phones. **HDMI**: monitors, TVs and projectors (picture and sound). **Ethernet (LAN)**: wired network/internet. **Audio jack**: headphones and microphones. **Charging port** on laptops.",
          "Many devices now connect **wirelessly** using **Wi-Fi** or **Bluetooth**.",
        ], pic: "ports" },
        { h: "New trends in hardware", body: [
          "**Touchscreens** and **styluses**; **wearables** like smartwatches and fitness bands; **VR/AR headsets** that show 3-D worlds; **3D printers** that build objects layer by layer; **voice assistants** and **smart speakers**; **foldable phones**; and chips designed for **AI**.",
        ] },
      ],
      words: [["Motherboard", "The main circuit board that connects all parts."], ["GPU", "Graphics Processing Unit: draws images and video."], ["SMPS", "Switched-Mode Power Supply: gives the right power to each part."], ["Port", "A socket where a device is plugged in."], ["USB", "Universal Serial Bus: a common port for many devices."], ["HDMI", "A port that carries picture and sound to a screen."], ["Wearable", "A small computer worn on the body, such as a smartwatch."]],
      activity: { h: "Port detective", items: ["Look at the back of a desktop or the sides of a laptop in the lab (do not open anything).", "Draw each port you see and label it (USB, HDMI, Ethernet, audio…).", "Next to each, write one device that could be connected to it."] },
      practice: [
        mcq("The main circuit board inside a computer is the:", ["motherboard", "keyboard", "monitor", "mouse pad"], 0, "Every part connects to the motherboard."),
        mcq("Which port connects a laptop to a projector with picture and sound?", ["HDMI", "Audio jack", "Ethernet", "Charging port"], 0, "HDMI carries both picture and sound."),
        mcq("Which port is used for a wired network cable?", ["Ethernet", "HDMI", "USB Type-C", "Audio jack"], 0, "Ethernet (LAN) is for wired networks."),
        mcq("Which part draws images and video on the screen?", ["GPU", "SMPS", "ROM", "Keyboard"], 0, "The Graphics Processing Unit handles images."),
        mcq("A smartwatch is an example of a:", ["wearable", "mainframe", "port", "motherboard"], 0, "Wearables are small computers worn on the body."),
        tf("USB Type-C plugs can be inserted either way up.", true, "Type-C is reversible."),
        tf("A 3D printer builds objects layer by layer.", true, "That is how 3D printing works."),
        mcq("What does the SMPS do?", ["Supplies the right power to the parts", "Stores files", "Shows pictures", "Connects to Wi-Fi"], 0, "The power supply changes mains electricity to the voltages the parts need."),
      ],
    },
    {
      title: "The binary number system",
      goal: "Explain why computers use binary and convert numbers between decimal and binary.",
      ideas: [
        { h: "Why binary?", body: [
          "Inside a computer, each tiny switch is either **off** or **on**. So computers use the **binary** number system, which has only two digits: **0** (off) and **1** (on). Our usual system is **decimal**, with ten digits 0–9.",
          "In decimal, place values go up in tens: 1, 10, 100… In binary, they go up in **twos**: **1, 2, 4, 8, 16, 32, 64, 128**…",
        ] },
        { h: "Binary to decimal", body: [
          "Write the place values above the digits and add the ones under each **1**. Example: **1101₂** → 8 + 4 + 0 + 1 = **13**.",
        ], pic: "binary" },
        { h: "Decimal to binary", body: [
          "Keep **dividing by 2** and write down each **remainder**. Then read the remainders from **bottom to top**.",
          "Example: 13 ÷ 2 = 6 r **1**; 6 ÷ 2 = 3 r **0**; 3 ÷ 2 = 1 r **1**; 1 ÷ 2 = 0 r **1**. Reading upwards: **1101₂**.",
        ], table: [["Decimal", "Binary"], ["0", "0"], ["1", "1"], ["2", "10"], ["5", "101"], ["8", "1000"], ["10", "1010"], ["15", "1111"]] },
        { h: "Adding in binary", body: [
          "Rules: 0 + 0 = 0; 0 + 1 = 1; 1 + 0 = 1; **1 + 1 = 10** (write 0, carry 1); 1 + 1 + 1 = 11 (write 1, carry 1). Example: 101 + 011 = 1000 (5 + 3 = 8).",
        ] },
      ],
      words: [["Binary", "A number system with two digits, 0 and 1 (base 2)."], ["Decimal", "Our usual number system with ten digits (base 10)."], ["Base", "How many digits a number system uses."], ["Place value", "The value of a digit's position: 1, 2, 4, 8… in binary."]],
      mistakes: [["“Read the remainders from top to bottom.”", "Read them from the bottom up: the last remainder is the leftmost digit."], ["“In binary, 1 + 1 = 2.”", "There is no digit 2 in binary: 1 + 1 = 10."]],
      activity: { h: "Binary cards", items: ["Make 5 cards with dots: 16, 8, 4, 2, 1. Put them in a row, largest on the left.", "Show a number by turning face-up only the cards that add up to it (face-up = 1, face-down = 0).", "Show 9, 21 and 30, and write each in binary."] },
      practice: [
        mcq("The binary number system uses the digits:", ["0 and 1", "0 to 9", "1 and 2", "0 to 7"], 0, "Binary has only two digits."),
        num("Convert 1010₂ to decimal.", 10, "8 + 0 + 2 + 0 = 10."),
        num("Convert 111₂ to decimal.", 7, "4 + 2 + 1 = 7."),
        num("Convert 10011₂ to decimal.", 19, "16 + 0 + 0 + 2 + 1 = 19."),
        mcq("What is 6 in binary?", ["110", "101", "111", "011"], 0, "6 = 4 + 2 → 110."),
        mcq("What is 12 in binary?", ["1100", "1010", "1110", "1001"], 0, "12 = 8 + 4 → 1100."),
        mcq("In binary, 1 + 1 =", ["10", "2", "11", "0"], 0, "Write 0 and carry 1, giving 10."),
        mcq("101₂ + 010₂ =", ["111₂", "110₂", "1000₂", "101₂"], 0, "5 + 2 = 7 = 111₂."),
      ],
    },
  ],
  test: [
    mcq("Which unit of the CPU is called the manager of the computer?", ["Control Unit", "ALU", "Register", "GPU"], 0, "The CU directs all parts."),
    mcq("Adding two numbers is done in the:", ["ALU", "CU", "SMPS", "HDMI port"], 0, "The ALU does arithmetic."),
    mcq("Which step comes right after 'fetch' in the machine cycle?", ["Decode", "Execute", "Store", "Print"], 0, "Fetch → decode → execute → store."),
    mcq("Which port would you use to connect a pen drive?", ["USB", "HDMI", "Ethernet", "Audio jack"], 0, "Pen drives plug into USB ports."),
    mcq("RAM sticks are fitted into slots on the:", ["motherboard", "monitor", "keyboard", "printer"], 0, "The motherboard connects all main parts."),
    num("Convert 1110₂ to decimal.", 14, "8 + 4 + 2 = 14."),
    mcq("What is 9 in binary?", ["1001", "1010", "1100", "0111"], 0, "9 = 8 + 1 → 1001."),
    num("Convert 100000₂ to decimal.", 32, "The only 1 is in the 32s place."),
    mcq("110₂ + 011₂ =", ["1001₂", "1000₂", "111₂", "1011₂"], 0, "6 + 3 = 9 = 1001₂."),
    tf("A CPU with a clock speed of 3 GHz does about 3 billion cycles per second.", true, "Giga means billion."),
  ],
};
