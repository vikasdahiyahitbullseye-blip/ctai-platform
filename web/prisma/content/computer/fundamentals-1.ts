// Computer fundamentals · Level 1-A, 1-B, 2-A.
import { mcq, tf } from "../scratch/practice/types";
import type { CompLesson, PracticeQ } from "./types";

type Part = { lessons: CompLesson[]; test: PracticeQ[] };

export const F1A: Part = {
  lessons: [
    {
      title: "What is a computer?",
      goal: "Say what a computer is and name the three things every computer does: input, process and output.",
      ideas: [
        { h: "A machine that follows instructions", body: [
          "A **computer** is an electronic machine. It takes in **data** (numbers, words, pictures, sounds), works on it by following **instructions**, and gives us a **result**.",
          "A computer needs **electricity** to work, and it does only what it is told. The instructions it follows are called **programs**.",
        ] },
        { h: "Input → Process → Output", body: [
          "Everything a computer does has three steps. **Input**: we give it data, for example by typing on the keyboard. **Process**: the computer works on the data. **Output**: it shows us the result, for example on the screen.",
          "It can also **store** data and results, so we can use them again later.",
          "Example: you type 25 + 17 (input), the computer adds the numbers (process), and 42 appears on the screen (output).",
        ], pic: "ipo" },
      ],
      words: [["Computer", "An electronic machine that takes data, follows instructions and gives results."], ["Data", "Facts such as numbers, words, pictures and sounds given to a computer."], ["Input", "Data we give to the computer."], ["Process", "The work the computer does on the data."], ["Output", "The result the computer gives us."], ["Program", "A set of instructions a computer follows."]],
      mistakes: [["“The computer thinks for itself.”", "A computer only follows instructions written by people. It cannot decide anything on its own."], ["“Output only means the screen.”", "Output can also be printed on paper or heard through speakers."]],
      activity: { h: "Input, process or output?", items: ["Your teacher reads out actions: *typing your name*, *the computer adding marks*, *a song playing*, *clicking the mouse*, *a page printing*.", "Stand up for **input**, raise your hands for **process**, and clap for **output**.", "Then draw the Input → Process → Output diagram in your notebook with one example of your own."] },
      practice: [
        mcq("A computer is a/an ___ machine.", ["electronic", "wooden", "hand-operated", "steam"], 0, "A computer works with electricity, so it is an electronic machine."),
        mcq("What do we call the facts we give to a computer?", ["Data", "Output", "Monitor", "Power"], 0, "Numbers, words, pictures and sounds given to a computer are called data."),
        mcq("Typing your name on the keyboard is an example of:", ["input", "process", "output", "storage"], 0, "Giving data to the computer is input."),
        mcq("Seeing the answer on the screen is an example of:", ["output", "input", "process", "program"], 0, "The result the computer shows us is output."),
        mcq("What is the correct order?", ["Input → Process → Output", "Output → Input → Process", "Process → Output → Input", "Input → Output → Process"], 0, "First we give data, then the computer works on it, then it shows the result."),
        tf("A computer can work without electricity.", false, "A computer is an electronic machine; it needs electricity."),
        tf("A program is a set of instructions for a computer.", true, "The instructions a computer follows are called programs."),
        mcq("A computer adds 12 and 30. Which step is this?", ["Process", "Input", "Output", "Storage"], 0, "Working on the data, such as adding numbers, is processing."),
      ],
    },
    {
      title: "Computers around us",
      goal: "Name places where computers are used and the jobs they help with.",
      ideas: [
        { h: "Computers are everywhere", body: [
          "**At school**: teachers make worksheets and show lessons on smart boards; students learn and practise.",
          "**At home**: we watch films, video-call family, play games, pay bills and learn online.",
          "**In shops**: the billing computer adds up prices and prints the bill. **In banks**: computers keep account records, and **ATMs** give out cash.",
          "**In hospitals**: computers keep patient records and run machines that check heartbeats and take scans. **At railway stations and airports**: computers book tickets and show train and flight times.",
          "**In offices and factories**: computers type letters, keep accounts, and control robots that make cars.",
        ] },
        { h: "Many shapes of computer", body: [
          "Computers come in many shapes: a **desktop** on a table, a **laptop** you can carry, a **tablet** and a **smartphone** with a touchscreen. Computers are also hidden inside **smart TVs**, **washing machines**, **cars** and **ATMs**.",
        ], table: [["Place", "How computers help"], ["School", "Lessons, worksheets, results, online classes"], ["Bank", "Account records, ATMs, online banking"], ["Hospital", "Patient records, scans, monitoring"], ["Railway station", "Ticket booking, train timings"], ["Shop", "Billing, stock records"]] },
      ],
      words: [["Desktop", "A computer that stays on a table."], ["Laptop", "A small computer that can be carried and runs on a battery."], ["Smartphone", "A phone that is also a small computer."], ["ATM", "Automated Teller Machine: a computer that lets people take out money from their bank account."]],
      activity: { h: "Computer hunt", items: ["At home, list every machine that has a computer inside it (a phone, the TV, the microwave…).", "Next to each, write one job it does for your family.", "In class, make a chart of all the machines your class found."] },
      practice: [
        mcq("Which machine gives out cash from a bank account?", ["ATM", "Printer", "Scanner", "Speaker"], 0, "An ATM is a computer that lets people take out money."),
        mcq("At a railway station, computers are used to:", ["book tickets and show train times", "drive the train tracks", "cook food", "sweep the platform"], 0, "Computers book tickets and display arrival and departure times."),
        mcq("Which computer is easiest to carry?", ["Laptop", "Desktop", "Supercomputer", "Mainframe"], 0, "A laptop is small and runs on a battery, so it can be carried."),
        mcq("In a shop, the computer at the counter is mainly used for:", ["billing", "painting walls", "cleaning", "parking"], 0, "The billing computer adds up prices and prints the bill."),
        tf("A smartphone has a computer inside it.", true, "A smartphone is a small computer that can also make calls."),
        tf("Computers are used only in offices.", false, "Computers are used in schools, homes, banks, hospitals, shops and many other places."),
        mcq("How do hospitals use computers?", ["To keep patient records and run scanning machines", "To make medicines grow", "To replace all doctors", "Only to play music"], 0, "Hospitals use computers for records and for machines like scanners and heart monitors."),
        mcq("Which of these does NOT usually have a computer inside?", ["A wooden chair", "A smart TV", "A washing machine", "A car"], 0, "Smart TVs, modern washing machines and cars have small computers inside; a wooden chair does not."),
      ],
    },
    {
      title: "What computers are good at",
      goal: "Explain why computers are useful (speed, accuracy, storage, no tiredness) and what they cannot do.",
      ideas: [
        { h: "Strengths of a computer", body: [
          "**Speed**: a computer can do millions of calculations in one second.",
          "**Accuracy**: when the data and instructions are correct, the result is correct every time.",
          "**Storage**: it can keep huge amounts of data, like thousands of books, photos and songs, and find them quickly.",
          "**Diligence**: it never gets tired or bored, and does the 1000th task as carefully as the first.",
          "**Versatility**: one computer can do many different jobs: write, draw, calculate, play music and more.",
        ] },
        { h: "What a computer cannot do", body: [
          "A computer has **no brain of its own**. It cannot think, feel or decide without instructions. It has **no feelings**: it is never happy, sad or tired.",
          "If we give it wrong data, it gives a wrong result. This is called **GIGO**: *Garbage In, Garbage Out*.",
        ] },
      ],
      words: [["Speed", "Doing work very fast."], ["Accuracy", "Giving correct results."], ["Diligence", "Working without getting tired or bored."], ["Versatility", "Being able to do many kinds of work."], ["GIGO", "Garbage In, Garbage Out: wrong input gives wrong output."]],
      mistakes: [["“The computer made a mistake.”", "Almost always, a person typed wrong data or gave a wrong instruction (GIGO)."]],
      activity: { h: "Race the computer", items: ["Your teacher writes 10 additions on the board. Time how long the class takes to do them.", "Then the teacher types the same additions into the Calculator app on the computer.", "Discuss: which was faster? Which was more accurate? What could the computer *not* do (for example, choose which sums to do)?"] },
      practice: [
        mcq("A computer works for hours without getting tired. This is called:", ["diligence", "speed", "accuracy", "storage"], 0, "Working without tiredness or boredom is diligence."),
        mcq("A computer gives correct results when the data is correct. This is called:", ["accuracy", "versatility", "diligence", "GIGO"], 0, "Giving correct results is accuracy."),
        mcq("GIGO stands for:", ["Garbage In, Garbage Out", "Good Input, Good Output", "Give It, Get Output", "Go In, Go Out"], 0, "GIGO means wrong input gives wrong output."),
        mcq("A computer can write stories, draw pictures and play music. This shows its:", ["versatility", "diligence", "accuracy", "speed"], 0, "Doing many kinds of work is versatility."),
        tf("A computer can feel happy or sad.", false, "A computer has no feelings."),
        tf("A computer can think and decide on its own without instructions.", false, "A computer only follows the instructions it is given."),
        mcq("Riya typed 5 instead of 50 for her marks, so her total was wrong. Why?", ["Wrong input gave a wrong output", "The computer was tired", "The computer was sad", "Computers cannot add"], 0, "The computer added correctly, but the input was wrong: garbage in, garbage out."),
        mcq("Which is NOT a strength of a computer?", ["It has its own feelings", "Speed", "Storage", "Accuracy"], 0, "Computers are fast, accurate and store a lot, but they have no feelings."),
      ],
    },
  ],
  test: [
    mcq("A computer is a machine that:", ["takes data, follows instructions and gives results", "works only with steam", "thinks on its own", "can only play games"], 0, "This is what a computer does."),
    mcq("Clicking the mouse to open a picture is:", ["input", "output", "process", "storage"], 0, "Clicking gives an instruction to the computer, so it is input."),
    mcq("A printed report card is an example of:", ["output", "input", "process", "data"], 0, "Printed results are output."),
    mcq("Which step comes between input and output?", ["Process", "Storage", "Program", "Power"], 0, "Input → Process → Output."),
    mcq("Which of these is a computer you can hold in one hand?", ["Smartphone", "Desktop", "Mainframe", "Printer"], 0, "A smartphone is a small, hand-held computer."),
    mcq("Computers in banks are used for:", ["account records and ATMs", "growing crops", "baking bread", "driving buses"], 0, "Banks keep account records on computers and use ATMs."),
    mcq("A computer does 1000 sums in a blink. This shows:", ["speed", "diligence", "versatility", "GIGO"], 0, "Working very fast is speed."),
    tf("If the input is wrong, the computer still always gives the right answer.", false, "Wrong input gives wrong output (GIGO)."),
    tf("A computer can store thousands of photos and songs.", true, "Storage is one of a computer's strengths."),
    mcq("Which can a computer NOT do?", ["Feel tired after work", "Add numbers", "Store a story", "Show a picture"], 0, "A computer has no feelings and never gets tired."),
  ],
};

export const F1B: Part = {
  lessons: [
    {
      title: "The main parts of a computer",
      goal: "Name the main parts of a desktop computer and say what each one does.",
      ideas: [
        { h: "Four main parts", body: [
          "**Monitor**: looks like a TV. It shows words, pictures and videos. It is also called the **screen**.",
          "**CPU (cabinet)**: the box that holds the computer's **brain**. All the work is done here. It is also called the **system unit**.",
          "**Keyboard**: has keys with letters, numbers and symbols. We use it to type.",
          "**Mouse**: we move it to point at things on the screen, and **click** to choose them.",
        ], pic: "parts" },
        { h: "Other useful parts", body: [
          "**Speakers** play sound. A **printer** prints on paper. A **webcam** takes pictures and videos. A **microphone** records sound. A **UPS** gives power for a few minutes when the electricity goes off, so you can save your work.",
          "A **laptop** has all the main parts joined together: the screen, keyboard and a **touchpad** instead of a mouse.",
        ] },
      ],
      words: [["Monitor", "The screen that shows our work."], ["CPU", "Central Processing Unit: the brain of the computer."], ["Keyboard", "Used to type letters, numbers and symbols."], ["Mouse", "Used to point and click on the screen."], ["UPS", "Uninterruptible Power Supply: keeps the computer on for a short time when the power goes off."], ["Touchpad", "The flat pad on a laptop that works like a mouse."]],
      mistakes: [["“The monitor is the computer.”", "The monitor only shows things. The real work is done by the CPU."]],
      activity: { h: "Label the computer", items: ["In the computer lab, find the monitor, CPU cabinet, keyboard, mouse and speakers.", "Draw a computer in your notebook and label each part.", "Write one line under each label saying what the part does."] },
      practice: [
        mcq("Which part is called the brain of the computer?", ["CPU", "Monitor", "Mouse", "Speaker"], 0, "The CPU does all the work, so it is called the brain."),
        mcq("Which part looks like a TV and shows our work?", ["Monitor", "Keyboard", "Mouse", "CPU"], 0, "The monitor is the screen."),
        mcq("We use the ___ to type letters and numbers.", ["keyboard", "mouse", "monitor", "speaker"], 0, "The keyboard has keys for typing."),
        mcq("What does a UPS do?", ["Keeps the computer on for a short time when the power goes off", "Prints pages", "Plays music", "Takes photos"], 0, "A UPS gives backup power so we can save our work."),
        mcq("On a laptop, what works like a mouse?", ["Touchpad", "Speaker", "Webcam", "Printer"], 0, "The touchpad lets you move the pointer and click."),
        tf("The CPU is also called the system unit.", true, "The cabinet holding the CPU is called the system unit."),
        tf("Speakers are used to show pictures.", false, "Speakers play sound; the monitor shows pictures."),
        mcq("Which part do you move to point at things on the screen?", ["Mouse", "Monitor", "UPS", "Printer"], 0, "Moving the mouse moves the pointer on the screen."),
      ],
    },
    {
      title: "Input and output devices",
      goal: "Sort devices into input devices and output devices, and give examples of each.",
      ideas: [
        { h: "Input devices", body: [
          "**Input devices** send data and instructions **into** the computer.",
          "Examples: **keyboard** (typing), **mouse** (pointing and clicking), **microphone** (sound), **scanner** (copies a paper page into the computer), **webcam** (pictures and video), **touchscreen** (touching), **joystick** (games).",
        ] },
        { h: "Output devices", body: [
          "**Output devices** bring results **out** of the computer to us.",
          "Examples: **monitor** (shows), **printer** (prints on paper), **speakers** and **headphones** (sound), **projector** (shows on a big screen).",
          "A **touchscreen** is both: we touch it (input) and it shows pictures (output).",
        ], pic: "io", table: [["Input device", "Output device"], ["Keyboard", "Monitor"], ["Mouse", "Printer"], ["Microphone", "Speakers"], ["Scanner", "Projector"], ["Webcam", "Headphones"]] },
      ],
      words: [["Input device", "A device that sends data into the computer."], ["Output device", "A device that gives results out of the computer."], ["Scanner", "Copies a picture or page from paper into the computer."], ["Projector", "Shows the computer screen on a big wall or screen."], ["Hard copy", "Output printed on paper."], ["Soft copy", "Output seen on the screen."]],
      mistakes: [["“The printer is an input device because we put paper in it.”", "The printer puts results *out* on paper, so it is an output device."], ["“The microphone gives sound out.”", "The microphone takes sound *in*; speakers give sound out."]],
      activity: { h: "In or out?", items: ["Make two columns in your notebook: **IN** and **OUT**.", "Look around the computer lab and write each device in the right column.", "Circle any device that could go in both columns."] },
      practice: [
        mcq("Which of these is an input device?", ["Microphone", "Speaker", "Printer", "Monitor"], 0, "A microphone sends sound into the computer."),
        mcq("Which of these is an output device?", ["Printer", "Keyboard", "Scanner", "Mouse"], 0, "A printer gives results out on paper."),
        mcq("Which device copies a page from a book into the computer?", ["Scanner", "Projector", "Speaker", "Headphones"], 0, "A scanner turns a paper page into a picture on the computer."),
        mcq("Which device is both input and output?", ["Touchscreen", "Keyboard", "Printer", "Microphone"], 0, "We touch it to give input, and it shows output."),
        mcq("A printed page is called a:", ["hard copy", "soft copy", "file copy", "screen copy"], 0, "Output on paper is a hard copy."),
        tf("A webcam is an output device.", false, "A webcam takes pictures into the computer, so it is an input device."),
        tf("A projector shows the computer screen on a big wall.", true, "A projector is an output device used in classrooms and halls."),
        mcq("Aman wants to listen to a story without disturbing others. He should use:", ["headphones", "a scanner", "a microphone", "a joystick"], 0, "Headphones are an output device for sound that only the wearer hears."),
      ],
    },
    {
      title: "How the parts work together",
      goal: "Explain how input, processing, storage and output work together, using the parts of a computer.",
      ideas: [
        { h: "Following the data", body: [
          "When you type a story: the **keyboard** sends each letter (input) → the **CPU** works on it (process) → the **monitor** shows it (output). When you save it, it goes to **storage**.",
          "The **CPU** is like the brain. **Memory** is like a notebook it uses while working. **Storage** is like a cupboard where work is kept for later.",
        ], pic: "ipo" },
        { h: "Storage devices", body: [
          "The **hard disk** or **SSD** inside the computer keeps files even when the computer is switched off.",
          "A **pen drive** (USB drive) is small and can carry files from one computer to another. A **memory card** is used in cameras and phones.",
        ] },
      ],
      words: [["Storage", "Where files are kept for later, even when the computer is off."], ["Hard disk", "The main storage device inside many computers."], ["SSD", "Solid State Drive: fast storage with no moving parts."], ["Pen drive", "A small storage device that plugs into a USB port."]],
      activity: { h: "Act it out", items: ["In groups of four, one student is the Keyboard, one the CPU, one the Monitor and one the Storage.", "The Keyboard passes a number on a slip to the CPU; the CPU doubles it and passes it to the Monitor, who shows it to the class; then it goes to Storage.", "Swap roles and try with a different job (for example, add 10)."] },
      practice: [
        mcq("Where is a saved story kept when the computer is switched off?", ["In storage, like the hard disk", "On the monitor", "In the mouse", "In the speakers"], 0, "Storage keeps files even when the computer is off."),
        mcq("Which device can carry files from one computer to another?", ["Pen drive", "Monitor", "Speaker", "Keyboard"], 0, "A pen drive plugs into a USB port and is easy to carry."),
        mcq("You type a letter and it appears on the screen. Which part did the processing?", ["CPU", "Keyboard", "Monitor", "Pen drive"], 0, "The CPU works on the data."),
        mcq("Storage is like a:", ["cupboard where work is kept", "loudspeaker", "pencil", "light bulb"], 0, "Storage keeps work for later, like a cupboard."),
        tf("An SSD is a kind of storage device.", true, "An SSD stores files and is faster than a hard disk."),
        tf("A memory card is used in cameras and phones.", true, "Memory cards store photos and files in small devices."),
        mcq("Put the parts in order for typing and seeing a word: ", ["Keyboard → CPU → Monitor", "Monitor → CPU → Keyboard", "CPU → Keyboard → Monitor", "Monitor → Keyboard → CPU"], 0, "Input (keyboard), process (CPU), output (monitor)."),
        mcq("Which is NOT a storage device?", ["Speaker", "Hard disk", "Pen drive", "Memory card"], 0, "A speaker is an output device for sound."),
      ],
    },
  ],
  test: [
    mcq("The CPU is kept inside the:", ["cabinet (system unit)", "monitor", "mouse", "keyboard"], 0, "The CPU is inside the cabinet, also called the system unit."),
    mcq("Which part shows our work?", ["Monitor", "Mouse", "UPS", "Microphone"], 0, "The monitor is the screen."),
    mcq("Which is an input device?", ["Scanner", "Projector", "Speaker", "Printer"], 0, "A scanner sends a page's picture into the computer."),
    mcq("Which is an output device?", ["Headphones", "Webcam", "Mouse", "Joystick"], 0, "Headphones give sound out."),
    mcq("Which device is used mostly to play games?", ["Joystick", "Scanner", "Printer", "Pen drive"], 0, "A joystick is an input device for games."),
    mcq("A page shown on the monitor is a:", ["soft copy", "hard copy", "paper copy", "card copy"], 0, "Output seen on screen is a soft copy."),
    tf("The keyboard is an output device.", false, "We type into the computer with it, so it is an input device."),
    tf("A touchscreen is both an input and an output device.", true, "It takes our touch and shows pictures."),
    mcq("Which part keeps files when the computer is switched off?", ["Hard disk", "Monitor", "Speaker", "Mouse"], 0, "The hard disk is a storage device."),
    mcq("A UPS is useful when:", ["the electricity suddenly goes off", "you want to print", "you want to scan a photo", "the mouse is lost"], 0, "A UPS gives a few minutes of power so you can save and shut down."),
  ],
};

export const F2A: Part = {
  lessons: [
    {
      title: "Hardware and software",
      goal: "Tell hardware from software and explain why a computer needs both.",
      ideas: [
        { h: "Things you can touch, and things you cannot", body: [
          "**Hardware** is every part of a computer that we can **see and touch**: the monitor, keyboard, mouse, CPU, printer and the chips inside.",
          "**Software** is a set of **programs** (instructions) that tell the hardware what to do. We can see what software does on the screen, but we cannot touch it. Examples: Windows 11, Paint, Word, a web browser, games.",
        ] },
        { h: "They need each other", body: [
          "Hardware without software is like a body without a mind: it cannot do anything useful. Software without hardware is like a song with no one to sing it: it has nowhere to run.",
          "Think of a music player: the speakers and buttons are hardware; the songs and the app that plays them are software.",
        ] },
      ],
      words: [["Hardware", "The parts of a computer we can see and touch."], ["Software", "Programs that tell the hardware what to do."], ["Program", "A set of instructions written in a language the computer understands."], ["Install", "To put software onto a computer so it can be used."]],
      mistakes: [["“A CD with a game on it is software.”", "The CD is hardware (you can touch it); the game stored on it is software."]],
      activity: { h: "Touch test", items: ["Your teacher shows a list: keyboard, Paint, printer, Windows 11, mouse, a game, a pen drive, a browser.", "If you can touch it, write it under **Hardware**; if not, under **Software**.", "Explain with a partner why a computer needs both."] },
      practice: [
        mcq("Which of these is hardware?", ["Keyboard", "Paint", "Windows 11", "A game app"], 0, "The keyboard can be touched, so it is hardware."),
        mcq("Which of these is software?", ["Microsoft Word", "Printer", "Mouse", "Monitor"], 0, "Word is a program, so it is software."),
        mcq("Software is a set of:", ["programs", "wires", "screens", "keys"], 0, "Software is made of programs: sets of instructions."),
        tf("We can touch software with our hands.", false, "Software cannot be touched; we only see what it does."),
        tf("A computer needs both hardware and software to do useful work.", true, "Hardware does the work; software tells it what to do."),
        mcq("A pen drive has a story file on it. Which is software?", ["The story file", "The pen drive", "The USB plug", "The cap"], 0, "The pen drive is hardware; the file stored on it is software/data."),
        mcq("Putting a new program onto a computer is called:", ["installing", "printing", "scanning", "charging"], 0, "We install software to use it."),
        mcq("Hardware without software is like:", ["a body without a mind", "a book with many pages", "a car with fuel", "a song with a singer"], 0, "Hardware cannot do anything useful without software telling it what to do."),
      ],
    },
    {
      title: "System software and application software",
      goal: "Sort software into system software and application software, with examples of each.",
      ideas: [
        { h: "Two families of software", body: [
          "**System software** runs and manages the computer itself. The most important is the **operating system (OS)**, such as **Windows 11**, **macOS**, **Linux**, **Android** and **iOS**. Without an OS the computer cannot start.",
          "System software also includes **utility programs** (antivirus, disk cleanup, backup), **device drivers** (help the OS talk to a printer or mouse) and **language translators** (turn programs into machine language).",
          "**Application software** helps **us** do a particular job: writing (Word), drawing (Paint), presentations (PowerPoint), calculations (Excel), browsing (Edge, Chrome), learning apps and games.",
        ], pic: "softwareTree" },
        { h: "General and special purpose", body: [
          "**General purpose** applications can be used by anyone for many jobs, like a word processor. **Special purpose** applications are made for one job, like a railway ticket booking system, a school fee system, or a hospital's patient records.",
        ], table: [["System software", "Application software"], ["Runs the computer", "Does a job for the user"], ["Starts when the computer starts", "Opened when we need it"], ["Windows 11, Android, antivirus, drivers", "Word, Paint, Excel, browsers, games"]] },
      ],
      words: [["Operating system", "System software that runs the computer and lets us use other programs."], ["Utility program", "Software that keeps the computer working well, such as antivirus or backup."], ["Device driver", "Software that helps the operating system work with a device such as a printer."], ["Application software", "Software that helps a user do a specific job."]],
      mistakes: [["“Antivirus is application software because I open it.”", "Antivirus is a utility: it looks after the computer itself, so it is system software."]],
      activity: { h: "Software sort", items: ["Open the Start menu on a Windows 11 computer and look at the list of apps.", "Write down 8 programs you see and mark each **S** (system) or **A** (application).", "Compare with a partner; discuss any you disagreed on."] },
      practice: [
        mcq("Windows 11 is an example of:", ["an operating system", "a game", "a printer", "a word processor"], 0, "Windows 11 runs the computer: it is an operating system."),
        mcq("Which is application software?", ["Microsoft PowerPoint", "Device driver", "Windows 11", "Disk cleanup"], 0, "PowerPoint helps us make presentations, a user's job."),
        mcq("Which software helps the computer work with a new printer?", ["Device driver", "Paint", "A game", "A browser"], 0, "A driver lets the operating system talk to a device."),
        mcq("Antivirus is a kind of:", ["utility program (system software)", "game", "presentation software", "hardware"], 0, "Antivirus looks after the computer, so it is a utility."),
        mcq("A railway ticket booking program is:", ["special purpose application software", "an operating system", "a device driver", "hardware"], 0, "It is made for one particular job."),
        tf("A computer cannot start without an operating system.", true, "The OS starts and manages the computer."),
        tf("Android is an operating system for phones and tablets.", true, "Android and iOS are mobile operating systems."),
        mcq("Which pair is correct?", ["Excel – application software", "Windows – application software", "Word – system software", "Antivirus – hardware"], 0, "Excel helps the user calculate: application software."),
      ],
    },
    {
      title: "Getting and using software",
      goal: "Explain how software is installed or used online, and the difference between free, paid and open-source software.",
      ideas: [
        { h: "Installed apps and web apps", body: [
          "Some software is **installed** on the computer, for example from the **Microsoft Store**. It is stored on the computer and can often work without the internet.",
          "Other software runs in a **web browser**: you open a website and use it there (web apps), like online word processors or this learning platform. It needs the internet, but nothing has to be installed.",
          "Software makers release **updates** to fix problems and add features. Keeping software updated also keeps the computer safer.",
        ] },
        { h: "Who can use and change it?", body: [
          "**Paid (proprietary) software** must be bought, and its code is secret; for example Microsoft Office. **Freeware** is free to use but its code is still secret. **Open-source software** is free, and anyone can see and improve its code; for example LibreOffice, Firefox and Linux.",
          "Software comes with a **licence** that says how it may be used. Copying paid software without paying is called **piracy**, and it is against the law.",
        ] },
      ],
      steps: [
        { h: "Find which apps are installed (Windows 11)", items: ["Click **Start** and then **All apps** to see installed programs.", "Open **Settings → Apps → Installed apps** to see each app's size.", "Open **Microsoft Store** and look at the **Library** to see app updates (ask your teacher before installing anything)."] },
      ],
      words: [["Licence", "Rules from the maker about how software may be used."], ["Open-source software", "Free software whose code anyone can see and improve."], ["Freeware", "Software that is free to use but whose code is not shared."], ["Piracy", "Copying or using paid software without paying for it."], ["Update", "A newer version that fixes problems or adds features."], ["Web app", "Software used inside a web browser, without installing it."]],
      mistakes: [["“Free software is always open source.”", "Freeware is free but its code is secret. Open source means the code is shared."]],
      activity: { h: "Find the licence", items: ["With your teacher, open the **About** or **Help** page of two programs (for example Paint and a browser).", "Find the version number and who made it.", "Discuss: is each one paid, freeware or open source?"] },
      practice: [
        mcq("Software whose code anyone can see and improve is called:", ["open-source software", "pirated software", "hardware", "a virus"], 0, "Open source means the code is shared openly."),
        mcq("Copying paid software without paying is called:", ["piracy", "updating", "installing", "scanning"], 0, "Piracy is using or copying paid software illegally."),
        mcq("A program you use inside a web browser without installing is a:", ["web app", "device driver", "pen drive", "printer"], 0, "Web apps run in the browser."),
        mcq("Why should software be kept updated?", ["Updates fix problems and improve safety", "Updates make the screen bigger", "Updates remove the keyboard", "Updates are never useful"], 0, "Updates fix bugs, add features and close security gaps."),
        tf("Freeware is always open source.", false, "Freeware is free to use, but its code may be secret."),
        tf("A licence tells how software may be used.", true, "The licence sets the rules from the software's maker."),
        mcq("Which of these is open-source software?", ["LibreOffice", "Microsoft Office", "A pirated game", "A printer"], 0, "LibreOffice is free and open source."),
        mcq("In Windows 11, where can you see the list of installed apps with their sizes?", ["Settings → Apps → Installed apps", "Recycle Bin", "Paint → File", "Calculator"], 0, "The Installed apps page in Settings lists every app."),
      ],
    },
  ],
  test: [
    mcq("Which is hardware?", ["Printer", "Paint", "Chrome", "Windows 11"], 0, "A printer can be touched."),
    mcq("Which is software?", ["Excel", "Mouse", "CPU", "Speaker"], 0, "Excel is a program."),
    mcq("The most important system software is the:", ["operating system", "game", "printer", "spreadsheet"], 0, "The OS runs and manages the computer."),
    mcq("Which is a mobile operating system?", ["iOS", "PowerPoint", "Paint", "Excel"], 0, "iOS runs iPhones and iPads."),
    mcq("A school fee management program is:", ["special purpose application software", "a device driver", "a utility", "an operating system"], 0, "It is made for one particular job."),
    mcq("Which helps the operating system work with a scanner?", ["Device driver", "Word", "A browser", "A game"], 0, "Drivers connect devices to the OS."),
    tf("Disk cleanup is a utility program.", true, "Utilities keep the computer working well."),
    tf("Using pirated software is legal.", false, "Piracy is against the law."),
    mcq("Linux is:", ["an open-source operating system", "a paid word processor", "a game console", "a printer"], 0, "Linux is a free, open-source OS."),
    mcq("Hardware and software:", ["need each other to do useful work", "do not work together", "are the same thing", "are both things we can touch"], 0, "Hardware does the work; software tells it what to do."),
  ],
};
