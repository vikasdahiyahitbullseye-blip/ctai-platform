// Operating systems · Level 1-A … 3-B (Windows 11).
import { mcq, tf, num } from "../scratch/practice/types";
import type { CompLesson, PracticeQ } from "./types";

type Part = { lessons: CompLesson[]; test: PracticeQ[] };

export const O1A: Part = {
  lessons: [
    {
      title: "Switching on and shutting down",
      goal: "Start a computer, sign in, and shut it down the right way.",
      ideas: [
        { h: "Starting the computer", body: [
          "Switch on the **main power** (and the UPS, if there is one). Then press the **power button** on the CPU cabinet or laptop. Switch on the monitor too.",
          "The computer **boots**: it checks its parts and loads **Windows 11**. You then see the **lock screen**. Click or press a key, choose your account, and type the **password or PIN** to sign in. You reach the **desktop**.",
        ] },
        { h: "Shutting down properly", body: [
          "Always **save your work** and close your programs first. Then click **Start → Power → Shut down**. Wait until the screen goes dark, then switch off the monitor and the main power.",
          "**Restart** switches the computer off and on again; it often fixes a computer that is slow or stuck. **Sleep** saves power but keeps your programs open.",
          "Never switch off the main power while Windows is running: you can lose work and damage files.",
        ] },
      ],
      steps: [
        { h: "Shut down Windows 11", items: ["Save your work and close all windows.", "Click the **Start** button (the Windows logo) on the taskbar.", "Click the **Power** button at the bottom right of the Start menu.", "Click **Shut down**. Wait for the screen to go dark, then switch off the monitor and the main switch."] },
      ],
      words: [["Boot", "The computer starting up and loading the operating system."], ["Sign in", "Choosing your account and entering a password or PIN."], ["Shut down", "Closing Windows properly before the power goes off."], ["Restart", "Shutting down and starting again automatically."], ["Sleep", "A low-power state that keeps your work open."]],
      mistakes: [["“Pressing the main switch is the quickest way to turn off.”", "That can lose work and damage files. Use Start → Power → Shut down."]],
      activity: { h: "Lab routine", items: ["In pairs, write the steps to start a computer and the steps to shut it down, in order.", "Swap with another pair and check each other's steps.", "Practise on a lab computer while your partner reads the steps aloud."] },
      practice: [
        mcq("What is the first thing to do before shutting down?", ["Save your work", "Pull out the plug", "Switch off the monitor", "Unplug the mouse"], 0, "Saving first means you do not lose anything."),
        mcq("Where is the Power button for shutting down in Windows 11?", ["In the Start menu", "On the keyboard's space bar", "Inside the Recycle Bin", "In Paint"], 0, "Start → Power → Shut down."),
        mcq("The computer starting and loading Windows is called:", ["booting", "printing", "scanning", "zooming"], 0, "Starting up is called booting."),
        mcq("Which option keeps your programs open while saving power?", ["Sleep", "Shut down", "Restart", "Sign out"], 0, "Sleep keeps your work open in a low-power state."),
        tf("It is fine to switch off the main power while Windows is still running.", false, "This can lose work and damage files."),
        tf("Restarting can help when a computer is slow or stuck.", true, "Restart clears problems by starting fresh."),
        mcq("After the lock screen, you sign in using your:", ["password or PIN", "mouse pad", "printer", "speaker"], 0, "Your password or PIN proves it is your account."),
        mcq("Put in order: A) Click Shut down B) Save work C) Open Start → Power", ["B, C, A", "A, B, C", "C, A, B", "A, C, B"], 0, "Save, open Start → Power, then Shut down."),
      ],
    },
    {
      title: "Using the mouse",
      goal: "Hold the mouse correctly and use click, double-click, right-click, drag and scroll.",
      ideas: [
        { h: "Holding the mouse", body: [
          "Rest your palm on the mouse, with your **index finger** on the **left button** and your **middle finger** on the **right button**. Move the whole mouse on the mouse pad; the **pointer** (arrow) moves on the screen.",
        ] },
        { h: "Mouse actions", body: [
          "**Click**: press and release the left button once, to select something.",
          "**Double-click**: click the left button twice quickly, to open a file or app.",
          "**Right-click**: press the right button once, to open a **shortcut menu** of options.",
          "**Drag and drop**: hold the left button down, move the mouse, then let go, to move things.",
          "**Scroll**: roll the **scroll wheel** to move up and down a page.",
          "The pointer changes shape: an **arrow** for pointing, a **hand** over a link, an **I-beam** in text, and a **spinning circle** when the computer is busy.",
        ] },
      ],
      words: [["Pointer", "The arrow on the screen that moves with the mouse."], ["Click", "Pressing and releasing the left button once."], ["Double-click", "Clicking the left button twice quickly."], ["Right-click", "Pressing the right button to open a shortcut menu."], ["Drag and drop", "Holding the left button to move something, then letting go."]],
      activity: { h: "Mouse skills", items: ["On the desktop, click the Recycle Bin once (it is selected), then double-click it (it opens).", "Right-click the desktop and look at the menu, then press Esc to close it.", "Open a long web page and scroll down and up with the wheel."] },
      practice: [
        mcq("To open a file, you usually:", ["double-click it", "right-click it once", "scroll on it", "drag it away"], 0, "Double-clicking opens files and apps."),
        mcq("A shortcut menu appears when you:", ["right-click", "scroll", "double-click", "move the mouse"], 0, "Right-clicking shows a menu of options."),
        mcq("Moving a picture by holding the left button and letting go is called:", ["drag and drop", "double-click", "scroll", "right-click"], 0, "Hold, move, release: drag and drop."),
        mcq("Which part of the mouse moves a page up and down?", ["Scroll wheel", "Right button", "Cable", "Mouse pad"], 0, "Roll the wheel to scroll."),
        mcq("What does the pointer look like when it is over a web link?", ["A hand", "An I-beam", "An hourglass", "A cross"], 0, "A hand shows you can click a link."),
        tf("A single click usually selects an item.", true, "One click selects; double-click opens."),
        tf("The index finger rests on the right mouse button.", false, "The index finger rests on the left button."),
        mcq("A spinning circle next to the pointer means:", ["the computer is busy", "the mouse is broken", "the file is deleted", "the internet is fast"], 0, "It means wait: the computer is working."),
      ],
    },
    {
      title: "Using the keyboard",
      goal: "Name the groups of keys and use Enter, Backspace, Delete, Shift, Caps Lock and the Spacebar.",
      ideas: [
        { h: "Groups of keys", body: [
          "**Alphabet keys** (A–Z) and **number keys** (0–9) for typing. **Function keys** (F1–F12) along the top do special jobs, like F1 for Help. **Arrow keys** move the cursor. The **number pad** on the right types numbers quickly.",
        ] },
        { h: "Special keys", body: [
          "**Spacebar**: puts a space between words. **Enter**: starts a new line, or says *OK*. **Backspace**: deletes the letter to the **left** of the cursor. **Delete**: deletes the letter to the **right** of the cursor.",
          "**Shift**: hold it to type one capital letter, or the top symbol on a key (Shift + 1 = !). **Caps Lock**: press once to type ALL CAPITALS, again to turn it off. **Tab**: jumps ahead. **Esc**: cancels. **Windows key**: opens Start.",
        ] },
      ],
      words: [["Cursor", "The blinking line that shows where the next letter will appear."], ["Backspace", "Deletes the character to the left of the cursor."], ["Delete", "Deletes the character to the right of the cursor."], ["Shift", "Held down to type a capital letter or a top symbol."], ["Caps Lock", "Turns capital letters on or off."]],
      mistakes: [["“Backspace and Delete do the same thing.”", "Backspace removes to the left; Delete removes to the right of the cursor."]],
      activity: { h: "Type and fix", items: ["Open **Notepad** (Start → type *Notepad*).", "Type your name and your school's name on two lines, using Shift for capitals and Enter for the new line.", "Make a spelling mistake on purpose, then fix it once with Backspace and once with Delete."] },
      practice: [
        mcq("Which key starts a new line?", ["Enter", "Spacebar", "Shift", "Esc"], 0, "Enter moves to a new line."),
        mcq("Which key deletes the letter to the left of the cursor?", ["Backspace", "Delete", "Tab", "Caps Lock"], 0, "Backspace removes the character on the left."),
        mcq("To type ONE capital letter, you hold:", ["Shift", "Caps Lock", "Enter", "Tab"], 0, "Hold Shift and press the letter."),
        mcq("Which key puts a gap between words?", ["Spacebar", "Enter", "Delete", "Esc"], 0, "The spacebar types a space."),
        mcq("F1 to F12 are called:", ["function keys", "arrow keys", "number keys", "alphabet keys"], 0, "They are the function keys."),
        tf("Caps Lock makes every letter a capital until you press it again.", true, "Caps Lock turns capitals on and off."),
        tf("The Delete key removes the letter to the right of the cursor.", true, "Delete removes to the right."),
        mcq("Which key usually cancels or closes a menu?", ["Esc", "Enter", "Shift", "Spacebar"], 0, "Esc means escape: cancel."),
      ],
    },
  ],
  test: [
    mcq("The safe way to turn off a Windows 11 computer is:", ["Start → Power → Shut down", "Pull out the plug", "Press Esc", "Close the monitor"], 0, "Always shut down from the Start menu."),
    mcq("Which option saves power but keeps programs open?", ["Sleep", "Shut down", "Restart", "Boot"], 0, "Sleep keeps your work open."),
    mcq("To see a shortcut menu, you:", ["right-click", "double-click", "scroll", "press Enter"], 0, "Right-click shows options."),
    mcq("Which mouse action opens a folder?", ["Double-click", "Scroll", "Right-click", "Point"], 0, "Double-click opens."),
    mcq("The blinking line where text will appear is the:", ["cursor", "pointer", "icon", "taskbar"], 0, "The cursor shows where you type."),
    mcq("Shift + 1 types:", ["!", "1", "@", "#"], 0, "Shift gives the top symbol: !"),
    mcq("Which key opens the Start menu?", ["Windows key", "Tab", "Backspace", "Caps Lock"], 0, "The Windows logo key opens Start."),
    tf("Backspace deletes to the right of the cursor.", false, "Backspace deletes to the left."),
    tf("The pointer becomes an I-beam over text.", true, "An I-beam shows you can place the cursor in text."),
    mcq("Starting up and loading the operating system is called:", ["booting", "saving", "scrolling", "printing"], 0, "That is booting."),
  ],
};

export const O1B: Part = {
  lessons: [
    {
      title: "The Windows 11 desktop",
      goal: "Name the parts of the Windows 11 desktop and say what each is for.",
      ideas: [
        { h: "Parts of the desktop", body: [
          "The **desktop** is the first screen you see after signing in. Its picture is the **background** (wallpaper).",
          "**Icons** are small pictures for apps, files and folders, such as the **Recycle Bin**. Double-click an icon to open it.",
          "The **taskbar** is the bar at the bottom. In its middle are the **Start** button, **Search**, **Task View** and **pinned apps**. On the right is the **notification area** with the **clock**, volume, Wi-Fi and battery.",
        ], pic: "desktop" },
        { h: "Icons and shortcuts", body: [
          "A **shortcut** icon has a small curved arrow on it. It is a quick link to an app or file, not the file itself. Deleting a shortcut does not delete the app.",
          "You can arrange icons: right-click the desktop → **Sort by** (name, size, type, date) or **View** (large, medium or small icons). To hide them all: right-click → **View** → untick **Show desktop icons**.",
        ] },
      ],
      words: [["Desktop", "The main screen of Windows."], ["Icon", "A small picture for an app, file or folder."], ["Taskbar", "The bar along the bottom with Start, Search and open apps."], ["Notification area", "The right end of the taskbar, with the clock, volume and Wi-Fi."], ["Shortcut", "An icon that links to an app or file."]],
      activity: { h: "Desktop tour", items: ["Point to and name each part: background, icons, taskbar, Start, Search, clock.", "Right-click the desktop → View → try large and small icons, then set it back to medium.", "Right-click → Sort by → Name. What changed?"] },
      practice: [
        mcq("The bar at the bottom of the Windows screen is the:", ["taskbar", "title bar", "scroll bar", "menu bar"], 0, "The taskbar runs along the bottom."),
        mcq("Small pictures for apps, files and folders are called:", ["icons", "windows", "cursors", "tabs"], 0, "They are icons."),
        mcq("Where is the clock in Windows 11?", ["In the notification area at the right of the taskbar", "On the Recycle Bin", "In the Start menu only", "In Paint"], 0, "The clock is at the right end of the taskbar."),
        mcq("A small curved arrow on an icon shows that it is a:", ["shortcut", "virus", "folder", "printer"], 0, "The arrow marks a shortcut."),
        mcq("To make desktop icons bigger, right-click the desktop and choose:", ["View → Large icons", "Sort by → Size", "New → Folder", "Refresh"], 0, "View changes the icon size."),
        tf("Deleting a shortcut deletes the app it opens.", false, "A shortcut is only a link; the app stays."),
        tf("The picture behind the icons is called the background or wallpaper.", true, "That is the desktop background."),
        mcq("Which is NOT on the Windows 11 taskbar?", ["The ruler", "The Start button", "Search", "The clock"], 0, "Rulers are in Word, not on the taskbar."),
      ],
    },
    {
      title: "The Start menu and taskbar",
      goal: "Open apps from Start, Search and the taskbar, and pin apps you use often.",
      ideas: [
        { h: "The Start menu", body: [
          "Click **Start** (or press the **Windows key**). The Start menu shows **Pinned** apps at the top, **Recommended** recent files below, **All apps** for the full list, and your **account** and **Power** buttons at the bottom.",
          "The fastest way to find anything is to **type its name** as soon as Start opens: type *paint* and press **Enter**.",
        ] },
        { h: "Using the taskbar", body: [
          "Apps that are **open** show on the taskbar with a small line under them. Click an app's icon to bring it to the front.",
          "**Pin** an app you use often: right-click it in Start → **Pin to taskbar**. **Unpin** it the same way.",
        ] },
      ],
      steps: [
        { h: "Find and pin Paint", items: ["Press the **Windows key**.", "Type **paint**. Paint appears as the best match.", "Right-click **Paint** → **Pin to taskbar**.", "Close Start. Click the new Paint icon on the taskbar to open it."] },
      ],
      words: [["Start menu", "The menu that opens apps, settings and power options."], ["Pinned", "Kept in a fixed place (Start or taskbar) for quick use."], ["All apps", "The list of every app installed."], ["Search", "Typing a name to find apps, files and settings."]],
      activity: { h: "Speed race", items: ["Your teacher calls out an app: Calculator, Notepad, Paint, Clock.", "Open it as fast as you can using Start and typing its name.", "Close it and wait for the next one. Who used the fewest clicks?"] },
      practice: [
        mcq("Which key opens the Start menu?", ["The Windows key", "Shift", "Enter", "F5"], 0, "The Windows logo key opens Start."),
        mcq("The quickest way to open Calculator is to open Start and:", ["type calculator and press Enter", "restart the computer", "open the Recycle Bin", "double-click the clock"], 0, "Typing its name finds it straight away."),
        mcq("Where can you see the list of every installed app?", ["Start → All apps", "Recycle Bin", "The clock", "The desktop background"], 0, "All apps lists everything installed."),
        mcq("To keep an app's icon always on the taskbar, choose:", ["Pin to taskbar", "Delete", "Sort by", "Shut down"], 0, "Pinning keeps it there."),
        tf("Open apps show on the taskbar.", true, "Each open app has an icon on the taskbar."),
        tf("Unpinning an app from the taskbar uninstalls it.", false, "It only removes the icon from the taskbar."),
        mcq("The Power button is found:", ["at the bottom of the Start menu", "on the desktop background", "inside Notepad", "in the Recycle Bin"], 0, "Start menu, bottom right."),
        mcq("Recently opened files are shown in Start under:", ["Recommended", "Pinned", "Power", "Taskbar"], 0, "The Recommended section lists recent files."),
      ],
    },
    {
      title: "Opening, moving and closing windows",
      goal: "Use a window's title bar to move it, and close windows properly.",
      ideas: [
        { h: "Parts of a window", body: [
          "Every app opens in a **window**. The **title bar** at the top shows the app's and file's name. At its right are three buttons: **Minimise** (–), **Maximise** (□) and **Close** (✕).",
          "Below it there may be a **menu bar** or **ribbon** with commands, the **work area** in the middle, and **scroll bars** when the content is bigger than the window.",
        ], pic: "titlebar" },
        { h: "Moving and resizing", body: [
          "To **move** a window, drag its **title bar**. To **resize** it, point at an edge or corner until the pointer becomes a double arrow (↔), then drag.",
          "To **close** a window, click ✕ or press **Alt + F4**. If you have unsaved work, the app asks if you want to save.",
        ] },
      ],
      words: [["Window", "A framed area on the screen where an app runs."], ["Title bar", "The top strip of a window that shows its name."], ["Minimise", "Hide the window to the taskbar."], ["Maximise", "Make the window fill the screen."], ["Scroll bar", "A bar used to see parts of the content that do not fit."]],
      activity: { h: "Window gym", items: ["Open Notepad and Paint.", "Move Notepad by dragging its title bar; make it smaller by dragging a corner.", "Maximise Paint, then close both with ✕ (do not save)."] },
      practice: [
        mcq("Which part of a window do you drag to move it?", ["Title bar", "Scroll bar", "Close button", "Taskbar"], 0, "Drag the title bar to move a window."),
        mcq("Which button closes a window?", ["✕", "–", "□", "⌂"], 0, "The ✕ button closes it."),
        mcq("Which shortcut closes the window you are using?", ["Alt + F4", "Ctrl + C", "Shift + Tab", "Ctrl + Z"], 0, "Alt + F4 closes the active window."),
        mcq("To make a window fill the whole screen, click:", ["Maximise", "Minimise", "Close", "Restart"], 0, "Maximise fills the screen."),
        mcq("When resizing a window, the pointer changes to a:", ["double arrow", "hand", "spinning circle", "pen"], 0, "A double arrow means you can resize."),
        tf("The title bar shows the name of the app or file.", true, "The title bar shows the name."),
        tf("Scroll bars appear when all the content already fits in the window.", false, "They appear when content does not fit."),
        mcq("If you close Notepad with unsaved text, it will:", ["ask whether to save", "print it", "delete Windows", "turn off the computer"], 0, "Apps ask before losing unsaved work."),
      ],
    },
  ],
  test: [
    mcq("The Recycle Bin icon is normally found on the:", ["desktop", "title bar", "scroll bar", "keyboard"], 0, "It sits on the desktop."),
    mcq("What does the Start button do?", ["Opens the Start menu", "Closes all windows", "Prints a page", "Deletes files"], 0, "It opens Start."),
    mcq("Which is at the right end of the taskbar?", ["Clock and volume", "Start button", "Recycle Bin", "Title bar"], 0, "The notification area shows the clock and volume."),
    mcq("To keep Calculator always on the taskbar:", ["Pin to taskbar", "Minimise it", "Sort by name", "Restart"], 0, "Pin it."),
    mcq("The three buttons at the top right of a window are:", ["Minimise, Maximise, Close", "Cut, Copy, Paste", "Bold, Italic, Underline", "Back, Forward, Refresh"], 0, "Minimise, Maximise and Close."),
    mcq("To move a window, drag its:", ["title bar", "close button", "scroll bar", "icon"], 0, "The title bar."),
    mcq("Right-click desktop → View lets you change:", ["icon size", "the password", "the date", "the printer"], 0, "View changes icon size and display."),
    tf("A shortcut icon has a small arrow on it.", true, "The arrow marks a shortcut."),
    tf("Typing an app's name after opening Start finds it quickly.", true, "Search starts as you type."),
    mcq("Which minimises a window?", ["–", "✕", "□", "?"], 0, "The dash minimises."),
  ],
};

export const O2A: Part = {
  lessons: [
    {
      title: "Minimise, maximise and switch apps",
      goal: "Work with several open apps: minimise, restore, switch and show the desktop.",
      ideas: [
        { h: "Minimise, maximise and restore", body: [
          "**Minimise** (–) hides a window to the taskbar without closing it; click its taskbar icon to bring it back. **Maximise** (□) fills the screen; when maximised, the button becomes **Restore Down** (two squares), which puts the window back to its earlier size.",
        ] },
        { h: "Switching between apps", body: [
          "Click an app's icon on the taskbar, or press **Alt + Tab**: hold Alt and tap Tab to move through the open windows, then let go.",
          "**Task View** (Windows key + Tab) shows all open windows as tiles and lets you make extra **virtual desktops**.",
          "**Windows key + D** shows the desktop (press again to bring the windows back).",
        ] },
      ],
      steps: [
        { h: "Switch with Alt + Tab", items: ["Open **Notepad**, **Paint** and **Calculator**.", "Hold **Alt** and press **Tab** a few times; a row of windows appears.", "Let go when **Paint** is highlighted: Paint comes to the front.", "Press **Windows key + D** to see the desktop, then again to bring the windows back."] },
      ],
      words: [["Restore Down", "Returns a maximised window to its earlier size."], ["Active window", "The window you are working in, in front of the others."], ["Alt + Tab", "Shortcut to switch between open windows."], ["Task View", "Shows all open windows and virtual desktops."]],
      activity: { h: "Juggle three apps", items: ["Open three apps. Type a number in Calculator, draw a line in Paint, type a word in Notepad.", "Switch between them only with Alt + Tab.", "Minimise all three and bring each back from the taskbar."] },
      practice: [
        mcq("Which shortcut switches between open windows?", ["Alt + Tab", "Ctrl + P", "Shift + Delete", "Ctrl + B"], 0, "Alt + Tab switches windows."),
        mcq("A minimised window goes to the:", ["taskbar", "Recycle Bin", "printer", "desktop background"], 0, "It hides on the taskbar."),
        mcq("When a window is maximised, the middle button becomes:", ["Restore Down", "Close", "Minimise", "Help"], 0, "It turns into Restore Down."),
        mcq("Windows key + D:", ["shows the desktop", "deletes a file", "opens Paint", "shuts down"], 0, "It shows the desktop."),
        mcq("Which shows all open windows as tiles and lets you add a desktop?", ["Task View", "Recycle Bin", "Notepad", "Clock"], 0, "Task View (Windows key + Tab)."),
        tf("Minimising a window closes the app.", false, "It only hides it; the app stays open."),
        tf("The active window is the one in front that you are using.", true, "That is the active window."),
        mcq("Ravi has 4 apps open and wants Paint in front without the mouse. He should:", ["hold Alt and tap Tab until Paint is chosen", "press Esc", "press Caps Lock", "restart"], 0, "Alt + Tab without the mouse."),
      ],
    },
    {
      title: "Snap layouts and multitasking",
      goal: "Place two or more windows side by side with snap layouts.",
      ideas: [
        { h: "Snap", body: [
          "Working with two windows at once (for example, reading a web page while typing notes) is **multitasking**.",
          "**Snap layouts**: point at a window's **Maximise** button (or press **Windows key + Z**) to see layouts, such as two halves or three columns. Click a zone and the window fills it; Windows then offers your other open windows for the remaining zones.",
          "Keyboard: **Windows key + ←** or **→** snaps the window to the left or right half. **Windows key + ↑** maximises.",
          "You can also drag a window's title bar to the left or right edge of the screen to snap it.",
        ] },
      ],
      steps: [
        { h: "Put two apps side by side", items: ["Open **Microsoft Edge** and **Notepad**.", "Point at Notepad's **Maximise** button and choose the **left half** of the two-column layout.", "Click **Edge** in the windows offered for the right half.", "Read something in Edge and type notes in Notepad."] },
      ],
      words: [["Multitasking", "Using more than one app at the same time."], ["Snap layouts", "Ready-made ways to arrange windows side by side."], ["Windows key + Z", "Shows snap layouts for the active window."]],
      activity: { h: "Note-taker", items: ["Snap a web page about your favourite animal to the left and Notepad to the right.", "Write five facts in Notepad.", "Try a three-window layout with Calculator as the third window."] },
      practice: [
        mcq("Using two or more apps at the same time is called:", ["multitasking", "booting", "scrolling", "pinning"], 0, "That is multitasking."),
        mcq("Which shortcut shows the snap layouts?", ["Windows key + Z", "Ctrl + Z", "Alt + F4", "Shift + Tab"], 0, "Windows key + Z opens snap layouts."),
        mcq("Windows key + ← does what?", ["Snaps the window to the left half", "Closes the window", "Opens Start", "Deletes a file"], 0, "It snaps to the left."),
        mcq("You can see snap layouts by pointing at the:", ["Maximise button", "Recycle Bin", "clock", "Start button"], 0, "Point at Maximise."),
        tf("Dragging a window to the side of the screen can snap it.", true, "Drag to an edge to snap."),
        tf("Snap layouts close all other windows.", false, "They arrange windows; nothing closes."),
        mcq("Windows key + ↑ will:", ["maximise the window", "minimise everything", "open Search", "lock the computer"], 0, "Up maximises."),
        num("In a two-column snap layout, how many windows are shown side by side?", 2, "Two halves, two windows."),
      ],
    },
    {
      title: "Personalising Windows: Settings",
      goal: "Change the background, theme, light or dark mode, and the screen saver in Settings.",
      ideas: [
        { h: "The Settings app", body: [
          "**Settings** (Start → Settings, or **Windows key + I**) is where you change how Windows looks and works. Its sections include **System**, **Bluetooth & devices**, **Network & internet**, **Personalisation**, **Apps**, **Accounts**, **Time & language** and **Windows Update**.",
        ] },
        { h: "Personalisation", body: [
          "**Background**: choose a picture, a solid colour or a slideshow. **Colours**: choose **Light** or **Dark** mode and an accent colour. **Themes**: a set of background, colours and sounds together. **Lock screen**: the picture before sign-in; here you also find **Screen saver** settings.",
          "A **screen saver** is a moving picture that appears when the computer is left unused for some minutes. In a school lab, always ask before changing settings.",
        ] },
      ],
      steps: [
        { h: "Change the background and mode", items: ["Press **Windows key + I** to open Settings.", "Click **Personalisation → Background**, and choose a picture.", "Go to **Personalisation → Colours** and set **Choose your mode** to **Dark**, then back to **Light**.", "Go to **Personalisation → Lock screen → Screen saver**, choose **Bubbles**, set **Wait** to 5 minutes and click **OK**."] },
      ],
      words: [["Settings", "The app for changing how Windows looks and works."], ["Theme", "A set of background, colours and sounds."], ["Dark mode", "Dark backgrounds with light text."], ["Screen saver", "A moving picture shown when the computer is not used for a while."]],
      activity: { h: "Design your desktop", items: ["On paper, plan a theme: background picture, light or dark mode and accent colour.", "With your teacher's permission, apply it.", "Explain your choice to a partner, then set the computer back to the school's settings."] },
      practice: [
        mcq("Which shortcut opens Settings?", ["Windows key + I", "Alt + Tab", "Ctrl + S", "Windows key + D"], 0, "Windows key + I opens Settings."),
        mcq("Where do you change the desktop picture?", ["Settings → Personalisation → Background", "Recycle Bin", "Calculator", "Settings → Apps"], 0, "Personalisation → Background."),
        mcq("A set of background, colours and sounds together is a:", ["theme", "shortcut", "folder", "driver"], 0, "That is a theme."),
        mcq("Screen saver settings are found under:", ["Personalisation → Lock screen", "Network & internet", "Accounts → Email", "Apps → Startup"], 0, "Lock screen → Screen saver."),
        mcq("Dark mode means:", ["dark backgrounds with light text", "the screen turns off", "no internet", "the keyboard lights up"], 0, "Dark mode uses dark backgrounds."),
        tf("A screen saver appears when the computer is not used for a while.", true, "It starts after a set wait time."),
        tf("Windows Update is a section in Settings.", true, "Updates are managed in Settings."),
        mcq("Which Settings section changes the date and time?", ["Time & language", "Personalisation", "Apps", "Bluetooth & devices"], 0, "Time & language."),
      ],
    },
  ],
  test: [
    mcq("Restore Down appears when a window is:", ["maximised", "closed", "minimised", "deleted"], 0, "It shows on a maximised window."),
    mcq("Alt + Tab is used to:", ["switch between windows", "close Windows", "copy text", "open Settings"], 0, "It switches windows."),
    mcq("Windows key + Tab opens:", ["Task View", "Paint", "the Recycle Bin", "Notepad"], 0, "Task View."),
    mcq("Windows key + → will:", ["snap the window to the right half", "open Start", "close the app", "lock the screen"], 0, "It snaps right."),
    mcq("Reading a page while typing notes in another app is:", ["multitasking", "booting", "formatting", "scanning"], 0, "Multitasking."),
    mcq("Where would you switch to Dark mode?", ["Settings → Personalisation → Colours", "Settings → Apps", "Recycle Bin", "File Explorer"], 0, "Personalisation → Colours."),
    mcq("Which opens Settings?", ["Windows key + I", "Windows key + D", "Alt + F4", "Ctrl + A"], 0, "Windows key + I."),
    tf("Minimising an app closes it.", false, "It stays open on the taskbar."),
    tf("A theme changes the background, colours and sounds together.", true, "That is a theme."),
    mcq("Screen saver settings are reached from Personalisation →", ["Lock screen", "Start", "Fonts", "Taskbar"], 0, "Lock screen → Screen saver."),
  ],
};

export const O2B: Part = {
  lessons: [
    {
      title: "Files and folders",
      goal: "Explain what files and folders are and open them in File Explorer.",
      ideas: [
        { h: "Files and folders", body: [
          "A **file** is a single piece of saved work: a story, a drawing, a song or a photo. Each file has a **name** and a **type**.",
          "A **folder** is a container that keeps related files together, like a file cover. Folders can hold other folders (**subfolders**). Organising work into folders makes it easy to find.",
        ] },
        { h: "File Explorer", body: [
          "**File Explorer** shows your files and folders. Open it from the yellow folder icon on the taskbar or with **Windows key + E**.",
          "On the left is the **navigation pane** (Home, Documents, Pictures, This PC, drives). The **address bar** at the top shows where you are (for example *This PC › Documents › Science*). The main area shows the files and folders inside.",
        ], pic: "explorer" },
      ],
      words: [["File", "A single piece of saved work with a name."], ["Folder", "A container for files and other folders."], ["Subfolder", "A folder inside another folder."], ["File Explorer", "The Windows app for working with files and folders."], ["Address bar", "Shows the path to the current folder."]],
      activity: { h: "Folder tree on paper", items: ["Draw a folder called *My Work* with subfolders *English*, *Maths* and *Computers*.", "Write two file names that could go in each.", "Open File Explorer and find your Documents folder."] },
      practice: [
        mcq("A single piece of saved work, like a story, is a:", ["file", "folder", "taskbar", "window"], 0, "Saved work is a file."),
        mcq("A container that holds files is a:", ["folder", "pixel", "cursor", "printer"], 0, "Folders hold files."),
        mcq("Which shortcut opens File Explorer?", ["Windows key + E", "Windows key + I", "Alt + Tab", "Ctrl + P"], 0, "E for Explorer."),
        mcq("A folder inside another folder is called a:", ["subfolder", "shortcut", "theme", "driver"], 0, "That is a subfolder."),
        mcq("Which part of File Explorer shows the path, like This PC › Documents?", ["Address bar", "Scroll bar", "Taskbar", "Title bar of Paint"], 0, "The address bar shows the path."),
        tf("A folder can contain other folders.", true, "Folders can hold subfolders."),
        tf("The navigation pane is on the left side of File Explorer.", true, "It lists Home, Documents, This PC and drives."),
        mcq("Why do we keep files in folders?", ["To find them easily", "To make them bigger", "To make them colourful", "To delete them faster"], 0, "Folders keep work organised."),
      ],
    },
    {
      title: "Create, rename and save",
      goal: "Create a folder, give it a clear name, and save a file into it.",
      ideas: [
        { h: "Creating and renaming", body: [
          "In File Explorer, click **New → Folder** (or press **Ctrl + Shift + N**), type a name and press **Enter**.",
          "To **rename**, select the file or folder and press **F2** (or right-click → **Rename**), type the new name, press Enter.",
          "Good names are short and clear: *Science Project 2026*, not *New folder (3)*. File names cannot contain these characters: `\\ / : * ? \" < > |`",
        ] },
        { h: "Save and Save As", body: [
          "**Save** (Ctrl + S) keeps your latest changes. The first time, Windows asks **where** to save and **what name** to use. **Save As** saves a copy with a new name or in a new place.",
          "To **open** a file later, double-click it in File Explorer, or use the app's **File → Open**.",
        ] },
      ],
      steps: [
        { h: "Make a folder and save into it", items: ["Open **File Explorer** and click **Documents**.", "Click **New → Folder**, type **Class Work**, press **Enter**.", "Open **Notepad**, type a sentence, press **Ctrl + S**.", "In the Save dialog, open **Documents → Class Work**, type the name **My first note** and click **Save**."] },
      ],
      words: [["Save", "Store your work so it is kept."], ["Save As", "Save a copy with a new name or location."], ["Rename", "Change the name of a file or folder (F2)."], ["Dialog box", "A small window that asks you to choose options."]],
      mistakes: [["“Save As and Save are the same.”", "Save updates the same file; Save As makes a new copy with another name or place."]],
      activity: { h: "Organise", items: ["Create folders *English*, *Maths* and *Computers* inside *Class Work*.", "Save one Notepad file into each.", "Rename one folder to a better name using F2."] },
      practice: [
        mcq("Which shortcut saves your work?", ["Ctrl + S", "Ctrl + N", "Ctrl + Z", "Alt + Tab"], 0, "S for save."),
        mcq("Which key renames a selected file?", ["F2", "F5", "Esc", "Tab"], 0, "F2 renames."),
        mcq("Which shortcut creates a new folder in File Explorer?", ["Ctrl + Shift + N", "Ctrl + S", "Alt + F4", "Windows key + D"], 0, "Ctrl + Shift + N."),
        mcq("To save a copy of a file with a new name, use:", ["Save As", "Save", "Delete", "Minimise"], 0, "Save As makes a copy."),
        mcq("Which is the best folder name?", ["Science Project 2026", "New folder (3)", "asdfgh", "1"], 0, "Clear names help you find things."),
        tf("A file name can contain the * character.", false, "\\ / : * ? \" < > | are not allowed."),
        tf("The first time you save, Windows asks for a name and a place.", true, "That is the Save dialog."),
        mcq("To open a saved file, you can:", ["double-click it in File Explorer", "press F2", "empty the Recycle Bin", "unpin it"], 0, "Double-click opens it."),
      ],
    },
    {
      title: "Deleting and the Recycle Bin",
      goal: "Delete files safely, and restore them from the Recycle Bin.",
      ideas: [
        { h: "Deleting", body: [
          "Select a file or folder and press **Delete** (or click the **bin** icon). Deleted items from the hard disk go to the **Recycle Bin**, so you can get them back.",
          "**Shift + Delete** deletes **permanently** without using the Recycle Bin. Files deleted from a **pen drive** usually do not go to the Recycle Bin either. Be careful!",
        ] },
        { h: "The Recycle Bin", body: [
          "Open the **Recycle Bin** from the desktop. To get a file back, right-click it → **Restore**: it returns to its old folder.",
          "**Empty Recycle Bin** deletes everything in it for good and frees space on the disk.",
          "Never delete or change other people's files without permission.",
        ] },
      ],
      words: [["Recycle Bin", "Where deleted files wait until they are restored or removed for good."], ["Restore", "Return a deleted file to where it was."], ["Permanent delete", "Deleting without the Recycle Bin (Shift + Delete)."], ["Empty Recycle Bin", "Delete everything in the Recycle Bin for good."]],
      activity: { h: "Lost and found", items: ["Make a Notepad file called *test* and save it in Class Work.", "Delete it, then open the Recycle Bin and **Restore** it.", "Check it is back in Class Work."] },
      practice: [
        mcq("Where do files go when you delete them from the hard disk?", ["Recycle Bin", "Printer", "Start menu", "Taskbar"], 0, "They go to the Recycle Bin."),
        mcq("To get a deleted file back, open the Recycle Bin and choose:", ["Restore", "Empty", "Rename", "Sort"], 0, "Restore returns it."),
        mcq("Which deletes a file permanently, skipping the Recycle Bin?", ["Shift + Delete", "Ctrl + Delete", "Alt + Tab", "F2"], 0, "Shift + Delete is permanent."),
        mcq("Emptying the Recycle Bin:", ["deletes its files for good", "restores all files", "prints them", "renames them"], 0, "It removes them permanently."),
        tf("A restored file goes back to its old folder.", true, "Restore puts it back where it was."),
        tf("Files deleted from a pen drive always go to the Recycle Bin.", false, "Usually they are deleted straight away."),
        mcq("You found a classmate's file on a lab computer. You should:", ["leave it alone", "delete it", "rename it", "move it to the Recycle Bin"], 0, "Never change others' files without permission."),
        mcq("Emptying the Recycle Bin also:", ["frees space on the disk", "makes the screen brighter", "adds new apps", "connects to Wi-Fi"], 0, "Deleted files stop taking up space."),
      ],
    },
  ],
  test: [
    mcq("Which app shows files and folders?", ["File Explorer", "Paint", "Calculator", "Clock"], 0, "File Explorer."),
    mcq("Windows key + E opens:", ["File Explorer", "Settings", "Start", "Task View"], 0, "E for Explorer."),
    mcq("F2 is used to:", ["rename", "delete", "save", "print"], 0, "F2 renames."),
    mcq("Ctrl + S:", ["saves", "selects all", "closes", "searches"], 0, "Ctrl + S saves."),
    mcq("Save As is used to:", ["save a copy with a new name or place", "delete a file", "open Start", "restore a file"], 0, "Save As makes a copy."),
    mcq("A file deleted from the hard disk goes to:", ["the Recycle Bin", "the printer", "the cloud", "the clock"], 0, "The Recycle Bin."),
    mcq("To bring back a deleted file:", ["Recycle Bin → Restore", "Shift + Delete", "Empty Recycle Bin", "Restart"], 0, "Restore it."),
    tf("Shift + Delete sends the file to the Recycle Bin.", false, "It deletes permanently."),
    tf("Folders can contain subfolders.", true, "A folder inside another folder is a subfolder; this builds a tree."),
    mcq("Which character is NOT allowed in a file name?", ["?", "-", "_", "2"], 0, "? is not allowed."),
  ],
};

export const O3A: Part = {
  lessons: [
    {
      title: "Copy and move",
      goal: "Copy and move files and folders, between folders and between drives.",
      ideas: [
        { h: "Copy or move?", body: [
          "**Copy** makes a second copy; the original stays where it was. **Move** takes the file away from the old place and puts it in the new one.",
          "Keyboard: **Ctrl + C** (copy) or **Ctrl + X** (cut, for moving), then go to the new folder and press **Ctrl + V** (paste). File Explorer also has Cut, Copy and Paste buttons in its command bar.",
        ] },
        { h: "Dragging between folders and drives", body: [
          "Dragging a file to another folder **on the same drive** moves it. Dragging it to a **different drive** (like a pen drive) copies it. Hold **Ctrl** while dragging to copy, or **Shift** to move.",
          "A **drive** is a storage device shown with a letter: **C:** is usually the computer's own disk; a pen drive might be **D:** or **E:**. They are listed under **This PC**.",
        ] },
      ],
      steps: [
        { h: "Copy your work to a pen drive", items: ["Plug the pen drive into a **USB port**. It appears under **This PC** (for example *USB Drive (E:)*).", "Open **Documents → Class Work** and select the files (hold **Ctrl** and click to select several).", "Press **Ctrl + C**, open the pen drive, press **Ctrl + V**.", "When finished, click the **USB icon** in the notification area → **Eject** before pulling out the pen drive."] },
      ],
      words: [["Copy", "Make a duplicate; the original stays."], ["Cut", "Remove an item so it can be pasted elsewhere (move)."], ["Paste", "Put the copied or cut item in the new place."], ["Drive", "A storage device with a letter, like C: or E:."], ["Eject", "Safely disconnect a removable drive."]],
      mistakes: [["“Pulling out the pen drive straight away is fine.”", "Eject it first, or files still being written can be damaged."]],
      activity: { h: "Backup drill", items: ["Copy your Class Work folder to a pen drive.", "Check the files open from the pen drive.", "Eject safely. Discuss why keeping a copy (backup) is useful."] },
      practice: [
        mcq("Which shortcut copies a selected file?", ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + Z"], 0, "C for copy."),
        mcq("Which shortcut cuts a file so it can be moved?", ["Ctrl + X", "Ctrl + C", "Ctrl + A", "Ctrl + S"], 0, "X for cut."),
        mcq("Which shortcut pastes?", ["Ctrl + V", "Ctrl + P", "Ctrl + C", "Ctrl + B"], 0, "Ctrl + V pastes."),
        mcq("Dragging a file to a folder on the same drive will:", ["move it", "copy it", "delete it", "rename it"], 0, "Same drive: move."),
        mcq("Dragging a file onto a pen drive will:", ["copy it", "move it", "delete it", "print it"], 0, "Different drive: copy."),
        tf("After copying, the original file stays in its place.", true, "Copy keeps the original."),
        tf("You should eject a pen drive before pulling it out.", true, "Ejecting protects the files."),
        mcq("The computer's own main disk is usually drive:", ["C:", "A:", "Z:", "P:"], 0, "C: is the main disk."),
      ],
    },
    {
      title: "Sort, search and view",
      goal: "Find files quickly by sorting, changing the view and searching.",
      ideas: [
        { h: "Sort and view", body: [
          "In File Explorer, **Sort** arranges files by **Name**, **Date modified**, **Type** or **Size**, in ascending or descending order.",
          "**View** changes how files look: **Large icons** (good for pictures), **List**, or **Details** (a table with name, date, type and size).",
        ] },
        { h: "Search", body: [
          "Type in the **search box** at the top right of File Explorer to search the open folder and its subfolders. Search by part of a name (*poem*), or a type such as `*.jpg` (all JPEG pictures).",
          "You can also search from **Start**: type a file's name and look under **Documents** or **Photos** results.",
        ] },
      ],
      words: [["Sort", "Arrange items in an order, by name, date, type or size."], ["Details view", "Shows files in a table with their information."], ["Search box", "Where you type to find files."], ["Ascending", "Smallest to largest, or A to Z."]],
      activity: { h: "Find it fast", items: ["Your teacher hides a file called *treasure.txt* somewhere in Documents.", "Use the search box to find it.", "Then sort the Documents folder by Date modified to see the newest file first."] },
      practice: [
        mcq("Which view shows files in a table with size and date?", ["Details", "Large icons", "Tiles", "Content"], 0, "Details shows a table."),
        mcq("To see your newest file first, sort by:", ["Date modified, newest first", "Name", "Size", "Type"], 0, "Sort by date, descending."),
        mcq("Where is the search box in File Explorer?", ["At the top right", "On the taskbar clock", "In the Recycle Bin", "In Paint"], 0, "Top right."),
        mcq("Searching *.jpg finds:", ["all JPEG pictures", "all Word files", "all folders", "nothing"], 0, "* means any name; .jpg means JPEG images."),
        mcq("Sorting A to Z is called:", ["ascending order", "descending order", "random order", "reverse order"], 0, "A to Z is ascending."),
        tf("Large icons view is helpful for looking at pictures.", true, "You can see the pictures."),
        tf("File Explorer search only looks in the Recycle Bin.", false, "It searches the open folder and its subfolders."),
        mcq("You want your biggest files first. Sort by:", ["Size, largest first", "Name", "Type", "Date created"], 0, "Sort by size, descending."),
      ],
    },
    {
      title: "File types and extensions",
      goal: "Recognise common file extensions and show them in File Explorer.",
      ideas: [
        { h: "Extensions", body: [
          "A file's full name has two parts: the **name** and the **extension**, separated by a dot: *poem*.**docx**. The extension tells Windows the file **type** and which app opens it.",
        ], table: [["Extension", "Type", "Opens with"], [".docx", "Word document", "Word"], [".xlsx", "Excel workbook", "Excel"], [".pptx", "PowerPoint presentation", "PowerPoint"], [".txt", "Plain text", "Notepad"], [".jpg / .png", "Picture", "Photos, Paint"], [".mp3", "Sound / music", "Media Player"], [".mp4", "Video", "Media Player"], [".pdf", "Document for reading/printing", "Edge, PDF reader"], [".zip", "Compressed folder", "File Explorer"], [".exe", "Program (application)", "Runs itself"]] },
        { h: "Showing extensions", body: [
          "Windows hides extensions at first. In File Explorer, click **View → Show → File name extensions** to see them.",
          "Do not change an extension when renaming: renaming *photo.jpg* to *photo.txt* does not change the picture, it only confuses Windows. Be careful with **.exe** files from unknown places: they can be harmful.",
        ] },
      ],
      words: [["Extension", "The letters after the dot in a file name that show its type."], ["File type", "The kind of file: document, picture, sound, video, program."], ["Compressed (.zip)", "Files squeezed together to take less space."], ["Executable (.exe)", "A program file that runs when opened."]],
      activity: { h: "Extension detective", items: ["Turn on **File name extensions**.", "Find one file of each type in the table on the lab computer.", "Write its name, extension and the app that opens it."] },
      practice: [
        mcq("A file named report.docx was most likely made in:", ["Word", "Excel", "Paint", "Notepad"], 0, ".docx is a Word document."),
        mcq("Which extension is a picture?", [".jpg", ".mp3", ".xlsx", ".exe"], 0, ".jpg is a picture."),
        mcq("Which extension is a PowerPoint presentation?", [".pptx", ".docx", ".txt", ".zip"], 0, ".pptx."),
        mcq("An .mp4 file is a:", ["video", "spreadsheet", "program", "text file"], 0, ".mp4 is video."),
        mcq("Where do you turn on file name extensions?", ["File Explorer → View → Show → File name extensions", "Settings → Time & language", "Paint → Resize", "Recycle Bin → Restore"], 0, "View → Show."),
        tf("Renaming photo.jpg to photo.txt turns it into a text file.", false, "It only confuses Windows; the picture is unchanged."),
        tf("A .zip file is a compressed folder.", true, "ZIP files hold compressed files."),
        mcq("Which file type should you be most careful about opening from an unknown source?", [".exe", ".txt", ".jpg", ".mp3"], 0, ".exe files run programs and can be harmful."),
      ],
    },
  ],
  test: [
    mcq("Ctrl + X then Ctrl + V will:", ["move the file", "copy the file", "delete the file", "rename the file"], 0, "Cut and paste moves."),
    mcq("Holding Ctrl while dragging a file will:", ["copy it", "move it", "delete it", "open it"], 0, "Ctrl + drag copies."),
    mcq("Before removing a pen drive, you should:", ["eject it", "empty the Recycle Bin", "restart", "turn off the monitor"], 0, "Eject safely."),
    mcq("Which view is a table with name, date, type and size?", ["Details", "Large icons", "List", "Tiles"], 0, "Details."),
    mcq("Sorting Z to A is:", ["descending", "ascending", "random", "grouped"], 0, "Z to A is descending."),
    mcq("budget.xlsx opens in:", ["Excel", "Word", "Paint", "Notepad"], 0, ".xlsx is Excel."),
    mcq("song.mp3 is a:", ["sound file", "picture", "program", "presentation"], 0, ".mp3 is audio."),
    tf("The extension tells Windows which app opens the file.", true, ".docx opens in Word, .png in Photos, and so on."),
    tf("A pen drive is shown under This PC with a drive letter.", true, "For example E:."),
    mcq("Which type of file runs a program?", [".exe", ".pdf", ".png", ".txt"], 0, ".exe is executable."),
  ],
};

export const O3B: Part = {
  lessons: [
    {
      title: "What an operating system does",
      goal: "Explain the main functions of an operating system.",
      ideas: [
        { h: "The manager of the computer", body: [
          "An **operating system (OS)** is the system software that manages the hardware and lets us run other programs. It is the link between the **user**, the **applications** and the **hardware**.",
        ] },
        { h: "Functions of an OS", body: [
          "**Process management**: decides which program uses the CPU and when, so many programs can run together.",
          "**Memory management**: gives each program a part of RAM and takes it back when the program closes.",
          "**File management**: creates, saves, names, finds, copies and deletes files and folders.",
          "**Device management**: controls devices like the printer, keyboard and pen drive, using **drivers**.",
          "**Security**: user accounts, passwords and permissions protect data.",
          "**User interface**: gives us a way to talk to the computer, with icons and windows or typed commands.",
        ] },
      ],
      words: [["Operating system", "System software that manages the computer and runs programs."], ["Process", "A program that is running."], ["Memory management", "Sharing RAM among running programs."], ["Device management", "Controlling input, output and storage devices."], ["User interface", "The way a user communicates with the computer."]],
      activity: { h: "Task Manager", items: ["Press **Ctrl + Shift + Esc** to open **Task Manager**.", "Open the **Processes** page and find the apps you have open, with their CPU and memory use.", "Open Paint and watch a new process appear. Which OS functions are you seeing?"] },
      practice: [
        mcq("Which OS function decides which program uses the CPU?", ["Process management", "File management", "Security", "User interface"], 0, "Process management schedules the CPU."),
        mcq("Giving each running program part of the RAM is:", ["memory management", "device management", "file management", "printing"], 0, "Memory management."),
        mcq("Creating, copying and deleting files is:", ["file management", "process management", "memory management", "booting"], 0, "File management."),
        mcq("Controlling a printer through its driver is:", ["device management", "file management", "security", "processing"], 0, "Device management."),
        mcq("Passwords and user accounts are part of:", ["security", "memory management", "device management", "scrolling"], 0, "Security."),
        tf("The OS acts as a link between the user and the hardware.", true, "That is its main role."),
        tf("A running program is called a process.", true, "Running programs are processes."),
        mcq("Which shortcut opens Task Manager?", ["Ctrl + Shift + Esc", "Ctrl + S", "Alt + Tab", "Windows key + I"], 0, "Ctrl + Shift + Esc."),
      ],
    },
    {
      title: "Types of OS, CUI and GUI",
      goal: "Name types of operating systems and compare CUI and GUI.",
      ideas: [
        { h: "Types of operating systems", body: [
          "**Single-user, single-task**: one user, one program at a time (old MS-DOS). **Single-user, multitasking**: one user, many programs (Windows, macOS). **Multi-user**: many users share one computer at once (Linux/Unix servers). **Real-time**: responds instantly; used in robots, aircraft and medical machines. **Mobile OS**: Android and iOS for phones and tablets. **Batch** systems process jobs in groups without the user, and **time-sharing** systems give each user a small slice of CPU time in turns.",
        ] },
        { h: "CUI and GUI", body: [
          "A **CUI** (Character User Interface, or command line) is used by **typing commands**, such as *dir* to list files. Example: MS-DOS, the Windows **Command Prompt**.",
          "A **GUI** (Graphical User Interface) uses **windows, icons, menus and a pointer** (WIMP). Example: Windows 11, macOS, Android.",
        ], table: [["CUI", "GUI"], ["Type commands", "Click icons and menus"], ["Must remember commands", "Easy to learn"], ["Uses less memory", "Needs more memory"], ["Text only", "Pictures, colours, sound"]] },
      ],
      words: [["CUI", "Character User Interface: commands are typed."], ["GUI", "Graphical User Interface: windows, icons, menus and pointer."], ["Real-time OS", "Responds immediately; used in machines that must not wait."], ["Multi-user OS", "Lets many users use one computer at the same time."]],
      activity: { h: "Try the command line", items: ["Open **Command Prompt** (Start → type *cmd*).", "Type **dir** and press Enter to list files; type **cls** to clear the screen.", "Compare: how would you see the same files in File Explorer? Which was easier?"] },
      practice: [
        mcq("Windows 11 has which kind of interface?", ["GUI", "CUI only", "No interface", "Batch only"], 0, "It uses windows and icons."),
        mcq("In a CUI, the user:", ["types commands", "clicks icons", "uses touch only", "draws pictures"], 0, "CUI means typed commands."),
        mcq("Which OS type is used in a robot arm that must react instantly?", ["Real-time", "Batch", "Single-task", "Mobile"], 0, "Real-time systems respond immediately."),
        mcq("Android is an example of a:", ["mobile OS", "word processor", "browser", "CUI only"], 0, "Android runs phones and tablets."),
        mcq("WIMP stands for windows, icons, menus and:", ["pointer", "printer", "pixels", "programs"], 0, "W-I-M-P: pointer."),
        tf("A CUI usually needs less memory than a GUI.", true, "Text needs less memory than graphics."),
        tf("MS-DOS was a single-user, single-task OS.", true, "It ran one program at a time for one user."),
        mcq("Many users sharing one powerful computer at the same time use a:", ["multi-user OS", "single-task OS", "real-time OS", "mobile OS"], 0, "Multi-user."),
      ],
    },
    {
      title: "Utility programs",
      goal: "Use utilities that keep a computer clean, safe and backed up.",
      ideas: [
        { h: "Keeping the computer healthy", body: [
          "**Utility programs** are system software that maintain the computer.",
          "**Antivirus**: finds and removes harmful software. Windows 11 has **Windows Security**. **Disk Cleanup** / **Storage Sense**: deletes temporary and unneeded files to free space. **Defragment and Optimise Drives**: rearranges a hard disk's data so it is read faster (SSDs are optimised differently).",
          "**Backup**: keeps copies of files, on another drive or in the cloud (OneDrive), in case of loss. **File compression**: squeezes files into a smaller **.zip** file: right-click → **Compress to ZIP file**; extract with **Extract All**. **Task Manager**: shows running programs and can end one that is not responding.",
        ] },
      ],
      steps: [
        { h: "Compress and extract", items: ["In File Explorer, right-click your **Class Work** folder → **Compress to ZIP file**.", "A file *Class Work.zip* appears. Compare its size with the folder (right-click → Properties).", "Right-click the ZIP → **Extract All** → **Extract** to get the files back."] },
        { h: "Run a quick virus scan", items: ["Open Start, type **Windows Security**, open it.", "Click **Virus & threat protection → Quick scan**.", "Read the result: *No current threats* means the scan found nothing."] },
      ],
      words: [["Utility program", "System software that maintains the computer."], ["Antivirus", "Finds and removes harmful software."], ["Disk Cleanup", "Removes unneeded files to free space."], ["Backup", "A spare copy of files kept safely."], ["Compression", "Making files smaller, for example into a .zip."]],
      activity: { h: "Utility match", items: ["Your teacher reads problems: *disk is full*, *a virus warning*, *an app froze*, *email attachment is too big*, *laptop might get stolen*.", "Choose the utility that helps each one.", "Explain one choice to the class."] },
      practice: [
        mcq("Which utility frees space by removing temporary files?", ["Disk Cleanup", "Paint", "Calculator", "Snipping Tool"], 0, "Disk Cleanup removes unneeded files."),
        mcq("Windows 11's built-in antivirus is part of:", ["Windows Security", "Notepad", "File Explorer", "Clock"], 0, "Windows Security."),
        mcq("Making a folder smaller to email it is called:", ["compression", "defragmenting", "booting", "formatting"], 0, "Compression into a .zip."),
        mcq("To get files out of a ZIP, choose:", ["Extract All", "Restore", "Eject", "Sort by"], 0, "Extract All unzips them."),
        mcq("An app has frozen. Which utility can end it?", ["Task Manager", "Disk Cleanup", "Paint", "Backup"], 0, "Task Manager → End task."),
        tf("A backup is a spare copy of your files.", true, "Backups protect against loss."),
        tf("Utility programs are application software.", false, "They are system software."),
        mcq("Which utility rearranges a hard disk's data so it is read faster?", ["Defragment and Optimise Drives", "Antivirus", "Compression", "Task View"], 0, "Defragmenting speeds up hard disks."),
      ],
    },
  ],
  test: [
    mcq("Sharing RAM between programs is called:", ["memory management", "file management", "device management", "user interface"], 0, "Memory management."),
    mcq("An OS controls a printer using a:", ["driver", "virus", "theme", "shortcut"], 0, "Drivers connect devices."),
    mcq("Which interface uses typed commands?", ["CUI", "GUI", "WIMP", "Touch"], 0, "A CUI (character user interface) needs typed commands; a GUI uses icons and clicks."),
    mcq("Which is a GUI operating system?", ["Windows 11", "MS-DOS", "Command Prompt", "Batch file"], 0, "Windows 11 uses graphics."),
    mcq("An aircraft's control system needs a:", ["real-time OS", "batch OS", "single-task OS", "word processor"], 0, "Real-time responds instantly."),
    mcq("Which makes a smaller .zip file?", ["Compress to ZIP file", "Disk Cleanup", "Task Manager", "Windows Update"], 0, "Compression."),
    mcq("Which utility finds and removes harmful software?", ["Antivirus", "Backup", "Compression", "Defragmenter"], 0, "Antivirus."),
    tf("iOS is a mobile operating system.", true, "iOS runs iPhones and iPads."),
    tf("A GUI is usually harder to learn than a CUI.", false, "GUIs are easier to learn."),
    mcq("Ctrl + Shift + Esc opens:", ["Task Manager", "Settings", "File Explorer", "Start"], 0, "Task Manager."),
  ],
};
