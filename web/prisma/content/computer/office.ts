// Office applications · Level 1-A … 3-B (Paint in Windows 11, Microsoft Word, PowerPoint and Excel).
import { mcq, tf, num } from "../scratch/practice/types";
import type { CompLesson, PracticeQ } from "./types";

type Part = { lessons: CompLesson[]; test: PracticeQ[] };

export const X1A: Part = {
  lessons: [
    {
      title: "Starting Paint",
      goal: "Open Paint and name the parts of its window.",
      ideas: [
        { h: "The Paint window", body: [
          "**Paint** is a drawing app that comes with Windows. Open it from **Start**: type *paint* and press Enter.",
          "At the top is the **toolbar** with groups: **Selection**, **Image**, **Tools** (pencil, fill, text, eraser, colour picker, magnifier), **Brushes**, **Shapes**, **Size** and **Colours**. The big white area is the **canvas**, where you draw. At the bottom, the **status bar** shows the pointer's position and the picture's size, with a **zoom** slider.",
        ] },
        { h: "Colours", body: [
          "Paint has two colour boxes. **Colour 1** (foreground) is used when you draw with the **left** mouse button. **Colour 2** (background) is used with the **right** button and by the eraser.",
          "Click a colour in the palette to set Colour 1. Click **Edit colours** (the rainbow circle) to mix your own.",
        ] },
      ],
      steps: [
        { h: "Your first drawing", items: ["Open **Paint**.", "Click **Pencil** in Tools and a **blue** colour, and draw a wavy line.", "Click a **brush** in Brushes, set **Size** to a thick line and draw grass in green.", "Press **Ctrl + Z** to undo the last line, then **Ctrl + Y** to redo it."] },
      ],
      words: [["Canvas", "The white drawing area in Paint."], ["Toolbar", "The strip at the top with drawing tools."], ["Colour 1", "The colour used with the left mouse button."], ["Colour 2", "The colour used with the right button and the eraser."], ["Undo", "Ctrl + Z: takes back the last action."]],
      activity: { h: "Doodle rules", items: ["Draw a sun with the pencil and the sky with a brush.", "Use Undo twice and Redo once and see what happens.", "Show your partner where Colour 1 and Colour 2 are."] },
      practice: [
        mcq("The white area where you draw in Paint is the:", ["canvas", "taskbar", "title bar", "status bar"], 0, "You draw on the canvas."),
        mcq("Which tool draws thin free-hand lines?", ["Pencil", "Fill", "Text", "Magnifier"], 0, "The pencil draws thin lines."),
        mcq("Colour 1 is used when you draw with the:", ["left mouse button", "right mouse button", "keyboard", "scroll wheel"], 0, "Left button: Colour 1."),
        mcq("Which shortcut undoes the last action?", ["Ctrl + Z", "Ctrl + Y", "Ctrl + S", "Ctrl + P"], 0, "Ctrl + Z undoes."),
        mcq("Which tool makes the picture look bigger on screen?", ["Magnifier", "Eraser", "Pencil", "Fill"], 0, "The magnifier zooms in."),
        tf("The eraser uses Colour 2.", true, "The eraser paints with the background colour."),
        tf("Paint comes with Windows.", true, "It is a built-in app."),
        mcq("Ctrl + Y will:", ["redo", "undo", "save", "close"], 0, "Ctrl + Y redoes."),
      ],
    },
    {
      title: "Shapes, fill and text",
      goal: "Draw shapes, colour them with Fill, and add text to a picture.",
      ideas: [
        { h: "Shapes", body: [
          "In **Shapes**, choose a line, rectangle, oval, triangle, star, arrow, callout and more. Drag on the canvas to draw it. Hold **Shift** while dragging to get a perfect **square** or **circle**.",
          "Use **Outline** and **Fill** in the Shapes group to choose a solid or no outline, and a solid or no fill. A **callout** shape makes a speech bubble.",
        ] },
        { h: "Fill and text", body: [
          "**Fill with colour** (the paint pot) fills a closed area with Colour 1. If the shape has a gap, the colour leaks out into the background, so close all gaps first.",
          "The **Text** tool (A) lets you click and type. While typing, a text toolbar lets you choose the **font**, **size**, **bold** and **italic**, and a **transparent** or **opaque** background.",
        ] },
      ],
      words: [["Shape", "A ready-made figure such as a rectangle, oval or star."], ["Fill with colour", "The paint-pot tool that colours a closed area."], ["Callout", "A speech-bubble shape."], ["Text tool", "Adds typed words to a picture."]],
      mistakes: [["“The whole background turned red when I used Fill.”", "The shape had a gap. Undo, close the gap, and fill again."]],
      activity: { h: "Make a greeting card", items: ["Draw a house with a rectangle and a triangle. Hold Shift for a square window.", "Fill the walls and roof with colours.", "Add a callout with a greeting typed with the Text tool."] },
      practice: [
        mcq("Which tool colours a closed area?", ["Fill with colour", "Pencil", "Magnifier", "Select"], 0, "The paint pot fills areas."),
        mcq("To draw a perfect circle with the oval shape, hold:", ["Shift", "Ctrl", "Alt", "Tab"], 0, "Shift keeps width and height equal."),
        mcq("A speech-bubble shape is called a:", ["callout", "canvas", "cursor", "crop"], 0, "That is a callout."),
        mcq("Fill spilled into the background. The most likely reason is:", ["the shape had a gap", "the colour was too light", "the mouse was slow", "the file was not saved"], 0, "Colour leaks through gaps."),
        mcq("Which tool adds words to a picture?", ["Text (A)", "Eraser", "Brush", "Fill"], 0, "The Text tool."),
        tf("You can choose a font and size for text in Paint.", true, "The text toolbar has font options."),
        tf("Holding Shift while drawing a rectangle gives a square.", true, "Shift makes equal sides."),
        mcq("A shape with no colour inside has Fill set to:", ["No fill", "Solid colour", "Crayon", "Marker"], 0, "No fill leaves it empty."),
      ],
    },
    {
      title: "Saving and opening drawings",
      goal: "Save a drawing with a name and format, and open it again.",
      ideas: [
        { h: "Saving", body: [
          "Press **Ctrl + S** (or **File → Save**). The first time, choose a folder (like **Pictures**), type a **file name** and click **Save**.",
          "**File → Save as** lets you choose a format: **PNG** (sharp, good default), **JPEG** (small, good for photos), **BMP** (large, no compression), **GIF** (few colours).",
        ] },
        { h: "Opening and using", body: [
          "**File → Open** (Ctrl + O) opens a saved picture. **File → New** (Ctrl + N) starts a blank canvas.",
          "**File → Set as desktop background** makes your drawing the wallpaper. **File → Print** prints it.",
        ] },
      ],
      steps: [
        { h: "Save as PNG", items: ["Press **Ctrl + S**.", "Open **Pictures** on the left.", "Type the name **My House** and keep the type **PNG**.", "Click **Save**. Check the title bar now says *My House.png*."] },
      ],
      words: [["PNG", "A picture format that keeps drawings sharp."], ["JPEG", "A small picture format good for photos."], ["Save as", "Save with a new name or format."], ["Open", "Load a saved file (Ctrl + O)."]],
      activity: { h: "Gallery", items: ["Save your greeting card as PNG in Pictures.", "Close Paint, reopen it, and open your card with Ctrl + O.", "With permission, set it as the desktop background."] },
      practice: [
        mcq("Which shortcut saves a drawing?", ["Ctrl + S", "Ctrl + O", "Ctrl + N", "Ctrl + Z"], 0, "Ctrl + S."),
        mcq("Which shortcut opens a saved drawing?", ["Ctrl + O", "Ctrl + S", "Ctrl + P", "Ctrl + Y"], 0, "Ctrl + O opens."),
        mcq("Which format is good for photos and makes small files?", ["JPEG", "BMP", "EXE", "TXT"], 0, "JPEG is compact for photos."),
        mcq("To choose a different picture format, use:", ["File → Save as", "Undo", "Magnifier", "Shapes"], 0, "Save as lets you pick the format."),
        mcq("Ctrl + N in Paint gives:", ["a new blank canvas", "a new colour", "a new shape", "a new window border"], 0, "N for new."),
        tf("Paint can set your drawing as the desktop background.", true, "File → Set as desktop background."),
        tf("BMP files are usually smaller than PNG files.", false, "BMP is uncompressed and large."),
        mcq("After saving, the file name appears in the:", ["title bar", "Recycle Bin", "taskbar clock", "Start menu power button"], 0, "The title bar shows the name."),
      ],
    },
  ],
  test: [
    mcq("Which tool draws thick, soft strokes?", ["Brush", "Pencil", "Text", "Select"], 0, "Brushes draw thicker strokes."),
    mcq("The colour used with the right mouse button is:", ["Colour 2", "Colour 1", "Outline", "Fill"], 0, "Colour 2."),
    mcq("Which tool fills a closed area with colour?", ["Fill with colour", "Eraser", "Magnifier", "Colour picker"], 0, "The paint pot."),
    mcq("Which tool copies a colour from the picture?", ["Colour picker", "Fill", "Brush", "Text"], 0, "The colour picker (eyedropper) picks a colour."),
    mcq("To draw a perfect square, hold:", ["Shift", "Alt", "Esc", "Enter"], 0, "Shift."),
    mcq("A good default format for drawings is:", ["PNG", "EXE", "MP3", "ZIP"], 0, "PNG keeps drawings sharp."),
    mcq("Ctrl + Z will:", ["undo", "redo", "save", "zoom"], 0, "Ctrl + Z undoes the last action; Ctrl + Y redoes it."),
    tf("The status bar shows the picture size.", true, "It shows size and pointer position."),
    tf("A callout is a speech-bubble shape.", true, "Callouts point at something, like a speech bubble in a comic."),
    mcq("Which saves a copy in another format?", ["Save as", "Undo", "Print", "New"], 0, "Save as."),
  ],
};

export const X1B: Part = {
  lessons: [
    {
      title: "Select, copy and paste in Paint",
      goal: "Select part of a drawing and copy, cut, paste and delete it.",
      ideas: [
        { h: "Selecting", body: [
          "Use **Selection → Rectangle** to select a box-shaped part, or **Free-form** to draw around an odd shape. **Select all** (Ctrl + A) selects the whole picture. **Transparent selection** leaves out the background colour when you move it.",
          "A selected part has a dotted border. Drag it to **move** it. Press **Delete** to remove it.",
        ] },
        { h: "Copy, cut and paste", body: [
          "**Copy** (Ctrl + C) keeps the original and puts a copy on the **clipboard**. **Cut** (Ctrl + X) removes it and keeps it on the clipboard. **Paste** (Ctrl + V) puts the clipboard content at the top left of the canvas; then drag it into place.",
        ] },
      ],
      words: [["Selection", "Marking part of a picture to work on it."], ["Free-form selection", "Selecting by drawing around any shape."], ["Clipboard", "A temporary store for cut or copied items."], ["Transparent selection", "Moves a selection without its background colour."]],
      activity: { h: "A row of trees", items: ["Draw one tree.", "Select it with the rectangle selection and copy it.", "Paste it four times and drag the copies into a row."] },
      practice: [
        mcq("Which shortcut selects the whole picture?", ["Ctrl + A", "Ctrl + C", "Ctrl + V", "Ctrl + X"], 0, "A for all."),
        mcq("To select an odd shape, use:", ["Free-form selection", "Rectangle selection", "Fill", "Magnifier"], 0, "Free-form follows any outline."),
        mcq("Cut removes the selection and puts it on the:", ["clipboard", "canvas", "Recycle Bin", "taskbar"], 0, "It goes to the clipboard."),
        mcq("Where does pasted content first appear in Paint?", ["Top left of the canvas", "Bottom right", "On the desktop", "In the Recycle Bin"], 0, "Then you drag it into place."),
        tf("Copy keeps the original in its place.", true, "Copy duplicates it."),
        tf("Transparent selection moves the background colour too.", false, "It leaves the background out."),
        mcq("To remove a selected part of the drawing, press:", ["Delete", "Enter", "Tab", "Shift"], 0, "Delete removes it."),
        mcq("Which pair moves a part of a drawing?", ["Cut then Paste", "Copy then Undo", "Save then Open", "Zoom then Fill"], 0, "Cut and paste moves."),
      ],
    },
    {
      title: "Resize, rotate, flip and crop",
      goal: "Change the size and direction of a picture and cut away parts you do not want.",
      ideas: [
        { h: "The Image group", body: [
          "**Resize and skew** (Ctrl + W): change the size by **percentage** or **pixels**; tick **Maintain aspect ratio** to keep the shape from stretching. **Skew** slants the picture by some degrees.",
          "**Rotate**: turn the picture right 90°, left 90° or 180°. **Flip**: **horizontal** (mirror left-right) or **vertical** (upside down).",
          "**Crop**: select the part you want to keep, then click **Crop** (Ctrl + Shift + X); everything outside is removed.",
        ] },
      ],
      steps: [
        { h: "Make a mirror picture", items: ["Draw an arrow pointing right.", "Click **Image → Rotate → Flip horizontal**: it points left.", "Press **Ctrl + W**, set **Percentage** to **50** with **Maintain aspect ratio** ticked, click **OK**.", "Select the arrow with the rectangle selection and click **Crop**."] },
      ],
      words: [["Resize", "Make a picture bigger or smaller."], ["Aspect ratio", "The relation between width and height; keeping it stops stretching."], ["Skew", "Slant a picture by an angle."], ["Flip", "Make a mirror image (horizontal) or turn upside down (vertical)."], ["Crop", "Cut away everything outside a selection."]],
      activity: { h: "Puzzle picture", items: ["Draw a smiley face.", "Make three versions: rotated 90°, flipped vertically and skewed 20°.", "Let your partner guess which tool made each version."] },
      practice: [
        mcq("Which shortcut opens Resize and skew?", ["Ctrl + W", "Ctrl + R", "Ctrl + A", "Ctrl + F"], 0, "Ctrl + W."),
        mcq("To stop a picture stretching when resized, tick:", ["Maintain aspect ratio", "Transparent selection", "Gridlines", "Rulers"], 0, "Aspect ratio keeps the shape."),
        mcq("A mirror image left-to-right is made with:", ["Flip horizontal", "Flip vertical", "Rotate 90°", "Skew"], 0, "Horizontal flip mirrors left-right."),
        mcq("Cutting away everything outside a selection is:", ["crop", "skew", "zoom", "paste"], 0, "Crop keeps only the selected part of the picture."),
        mcq("Slanting a picture by some degrees is:", ["skew", "flip", "crop", "fill"], 0, "Skew slants the picture sideways or up and down by an angle."),
        num("Resizing a 400-pixel-wide picture to 50% makes it how many pixels wide?", 200, "Half of 400 is 200."),
        tf("Rotate 180° turns the picture upside down.", true, "A half turn."),
        tf("Crop makes the picture bigger.", false, "It removes parts, so it gets smaller."),
      ],
    },
    {
      title: "Word basics: typing a document",
      goal: "Open Microsoft Word, type a short document and save it.",
      ideas: [
        { h: "Microsoft Word", body: [
          "**Microsoft Word** is a **word processor**: an app for typing, editing, formatting and printing documents such as letters, stories and reports.",
          "Open it from **Start** → **Word** → **Blank document**. The **ribbon** at the top has **tabs** (File, Home, Insert, Layout, Review, View…); each tab has **groups** of commands. The big white **page** is the document area, with the blinking **cursor**. The **status bar** shows the page number and word count; the **zoom** slider is at the bottom right.",
        ], pic: "ribbon" },
        { h: "Typing rules", body: [
          "Word moves to the next line by itself when a line is full (**word wrap**). Press **Enter** only to start a new **paragraph**.",
          "Leave **one space** after a full stop or comma. Use **Shift** for capitals. A **red wavy line** under a word means a possible spelling mistake; **blue** lines point to grammar.",
        ] },
      ],
      steps: [
        { h: "Type and save a document", items: ["Open **Word** and click **Blank document**.", "Type a heading: *My School*. Press **Enter**.", "Type three sentences about your school without pressing Enter at the end of lines.", "Press **Ctrl + S**, choose **This PC → Documents**, name it **My School**, and click **Save**."] },
      ],
      words: [["Word processor", "An app for typing and formatting documents."], ["Ribbon", "The strip of tabs and commands at the top of Office apps."], ["Word wrap", "Text moving to the next line by itself."], ["Paragraph", "A block of text ended by pressing Enter."]],
      activity: { h: "All about me", items: ["Type a paragraph about yourself (5 sentences).", "Look for red and blue wavy lines and fix them (right-click the word for suggestions).", "Save it as *All About Me* in Documents."] },
      practice: [
        mcq("Microsoft Word is a:", ["word processor", "drawing app", "spreadsheet", "web browser"], 0, "It processes text documents."),
        mcq("The strip of tabs and commands at the top of Word is the:", ["ribbon", "taskbar", "canvas", "status bar"], 0, "The ribbon."),
        mcq("A red wavy line under a word means:", ["a possible spelling mistake", "the word is bold", "the word is a link", "the page is full"], 0, "Red: spelling."),
        mcq("When a line is full, Word moves to the next line by itself. This is:", ["word wrap", "word art", "page break", "copy"], 0, "Word wrap."),
        mcq("You should press Enter:", ["to start a new paragraph", "at the end of every line", "after every word", "never"], 0, "Only for a new paragraph."),
        tf("The status bar in Word shows the word count.", true, "It shows page and word count."),
        tf("Home and Insert are tabs on the ribbon.", true, "They are ribbon tabs."),
        mcq("A blue double line under words usually points to:", ["grammar", "spelling", "a picture", "a table"], 0, "Blue points to grammar."),
      ],
    },
  ],
  test: [
    mcq("Which tool selects an odd-shaped part of a drawing?", ["Free-form selection", "Fill", "Brush", "Eraser"], 0, "Free-form."),
    mcq("Copied items are kept on the:", ["clipboard", "canvas", "ribbon", "desktop"], 0, "The clipboard."),
    mcq("Which turns a picture upside down?", ["Flip vertical", "Flip horizontal", "Skew", "Crop"], 0, "Vertical flip."),
    mcq("Ctrl + W in Paint opens:", ["Resize and skew", "Word", "Save", "New"], 0, "Resize and skew."),
    mcq("What does Crop do in Paint?", ["removes everything outside the selection", "copies the picture", "rotates the picture", "changes colours"], 0, "Crop keeps only the selection."),
    num("A 300-pixel picture resized to 200% is how many pixels wide?", 600, "Double 300 is 600."),
    mcq("Word's commands are arranged in tabs and groups on the:", ["ribbon", "status bar", "taskbar", "title bar"], 0, "The ribbon."),
    tf("In Word, you must press Enter at the end of every line.", false, "Word wraps text; press Enter only for a new paragraph."),
    tf("Ctrl + S saves a Word document.", true, "Ctrl + S saves in every Office app."),
    mcq("A red wavy line under a word suggests:", ["a spelling mistake", "a grammar mistake", "a link", "bold text"], 0, "Spelling."),
  ],
};

export const X2A: Part = {
  lessons: [
    {
      title: "Editing text in Word",
      goal: "Select, delete, move and copy text, and use Undo, Find and spelling checks.",
      ideas: [
        { h: "Selecting text", body: [
          "Drag across text to select it. **Double-click** selects a word; **triple-click** selects a paragraph; **Ctrl + A** selects everything. **Shift + arrow keys** select letter by letter.",
        ] },
        { h: "Editing tools", body: [
          "**Cut, Copy, Paste** (Ctrl + X, C, V) move and copy text. **Undo** (Ctrl + Z) and **Redo** (Ctrl + Y) fix mistakes.",
          "**Find** (Ctrl + F) shows where a word appears. **Replace** (Ctrl + H) changes one word for another everywhere at once.",
          "**Review → Spelling & Grammar** (F7) checks the whole document. **Thesaurus** (Shift + F7) suggests words with similar meanings (synonyms).",
        ] },
        { h: "Editing and formatting", body: [
          "**Editing** changes the **content** (adding, deleting, moving words). **Formatting** changes how it **looks** (font, colour, alignment).",
        ] },
      ],
      words: [["Select", "Highlight text so you can change it."], ["Find", "Search for a word (Ctrl + F)."], ["Replace", "Change one word for another (Ctrl + H)."], ["Thesaurus", "Suggests synonyms."], ["Editing", "Changing the content of a document."]],
      activity: { h: "Fix the story", items: ["Your teacher gives a story where the hero's name is wrong 6 times and has spelling mistakes.", "Use **Replace** to fix the name everywhere at once.", "Run **Spelling & Grammar** (F7) and use the **Thesaurus** to replace *nice* with a better word."] },
      practice: [
        mcq("Double-clicking a word in Word:", ["selects the word", "deletes it", "prints it", "makes it bold"], 0, "Double-click selects a word."),
        mcq("Which shortcut finds a word in a document?", ["Ctrl + F", "Ctrl + H", "Ctrl + P", "Ctrl + B"], 0, "F for find."),
        mcq("Which shortcut replaces a word everywhere?", ["Ctrl + H", "Ctrl + F", "Ctrl + R", "Ctrl + E"], 0, "Ctrl + H opens Replace."),
        mcq("Which key starts the Spelling & Grammar check?", ["F7", "F1", "F5", "F12"], 0, "F7 opens Review → Spelling & Grammar."),
        mcq("The Thesaurus suggests:", ["synonyms", "pictures", "tables", "page numbers"], 0, "Words with similar meanings."),
        tf("Changing the font colour is editing, not formatting.", false, "Changing the look is formatting."),
        tf("Triple-clicking selects a whole paragraph.", true, "Three clicks: paragraph."),
        mcq("Which selects the whole document?", ["Ctrl + A", "Ctrl + D", "Ctrl + W", "Ctrl + Q"], 0, "A for all."),
      ],
    },
    {
      title: "Formatting text and paragraphs",
      goal: "Change font, size, colour and style, align paragraphs, and add bullets and spacing.",
      ideas: [
        { h: "Font formatting (Home → Font)", body: [
          "Change the **font** (Calibri, Arial, Times New Roman…), **size**, and **colour**. **Bold** (Ctrl + B), **Italic** (Ctrl + I), **Underline** (Ctrl + U). **Text highlight colour** works like a highlighter pen. **Change Case** (Aa) switches between UPPERCASE, lowercase, Sentence case and Capitalise Each Word. **Text effects** add shadows and glow.",
        ] },
        { h: "Paragraph formatting (Home → Paragraph)", body: [
          "**Alignment**: Left (Ctrl + L), Centre (Ctrl + E), Right (Ctrl + R), Justify (Ctrl + J, straight edges on both sides).",
          "**Bullets** (•) for lists in any order; **Numbering** (1, 2, 3) for steps in order. **Line and paragraph spacing** changes the gaps between lines and paragraphs. **Increase/Decrease indent** moves a paragraph in or out.",
          "**Format Painter** (the brush) copies formatting from one piece of text to another.",
        ] },
      ],
      words: [["Font", "The style of the letters."], ["Alignment", "How text lines up: left, centre, right or justified."], ["Bullets", "Symbols at the start of list items."], ["Justify", "Text lines up straight on both edges."], ["Format Painter", "Copies formatting to other text."]],
      activity: { h: "Make a poster", items: ["Type a title and five rules for the computer lab.", "Make the title 28 pt, bold, centred and coloured.", "Turn the rules into a numbered list, set line spacing to 1.5, and use Format Painter to copy a style."] },
      practice: [
        mcq("Ctrl + B makes text:", ["bold", "blue", "bigger", "bulleted"], 0, "B for bold."),
        mcq("Which shortcut centres a paragraph?", ["Ctrl + E", "Ctrl + C", "Ctrl + L", "Ctrl + J"], 0, "Ctrl + E centres."),
        mcq("Text that lines up straight on both left and right edges is:", ["justified", "centred", "left-aligned", "underlined"], 0, "Justify."),
        mcq("For steps that must be followed in order, use:", ["numbering", "bullets", "highlight", "bold"], 0, "Numbers show order."),
        mcq("Which tool copies formatting from one text to another?", ["Format Painter", "Thesaurus", "Find", "Ruler"], 0, "The Format Painter."),
        mcq("Changing 'hello world' to 'HELLO WORLD' uses:", ["Change Case", "Bold", "Bullets", "Indent"], 0, "Change Case → UPPERCASE."),
        tf("Ctrl + I makes text italic.", true, "I for italic."),
        tf("Font size is changed in the Paragraph group.", false, "It is in the Font group."),
      ],
    },
    {
      title: "Tables, pictures and shapes",
      goal: "Insert and format a table, and add pictures, shapes and WordArt.",
      ideas: [
        { h: "Tables", body: [
          "**Insert → Table**: drag over the grid to choose rows and columns. A table is made of **rows** (across), **columns** (down) and **cells** (boxes). Press **Tab** to move to the next cell; Tab in the last cell adds a new row.",
          "The **Table Design** tab has **table styles**, **shading** and **borders**. The **Layout** tab can **insert** or **delete** rows and columns, **merge** cells into one, **split** a cell, set **row height** and **column width**, and **AutoFit** to the contents.",
        ] },
        { h: "Pictures, shapes and WordArt", body: [
          "**Insert → Pictures** adds a picture from your computer or online (check you may use it). **Insert → Shapes** draws shapes. **Insert → WordArt** makes decorative text. **Insert → Symbol** adds ©, ₹, ° and more.",
          "Click a picture to see **sizing handles** (drag corners to resize) and **Layout Options** to set how text **wraps** around it (In line, Square, Tight, Behind text, In front of text).",
        ] },
      ],
      steps: [
        { h: "Make a timetable", items: ["Click **Insert → Table** and drag over **6 columns × 5 rows**.", "Type *Day* and the periods in the first row; press **Tab** to move.", "Select the first row; on **Table Design** choose a **Shading** colour.", "Select two cells for a double period → **Layout → Merge Cells**."] },
      ],
      words: [["Row", "A line of cells across a table."], ["Column", "A line of cells down a table."], ["Cell", "One box in a table."], ["Merge cells", "Join cells into one."], ["Text wrapping", "How text flows around a picture."], ["WordArt", "Decorative, styled text."]],
      activity: { h: "Class newsletter", items: ["Add a WordArt title.", "Insert a picture and set wrap to **Square**.", "Add a small table of upcoming events."] },
      practice: [
        mcq("A single box in a table is a:", ["cell", "row", "column", "border"], 0, "That is a cell."),
        mcq("Which key moves to the next cell in a Word table?", ["Tab", "Enter", "Esc", "Shift"], 0, "Tab moves to the next cell; in the last cell it adds a new row."),
        mcq("Joining two cells into one is called:", ["merging", "splitting", "cropping", "wrapping"], 0, "Merge cells."),
        mcq("Decorative styled text is made with:", ["WordArt", "Find", "Thesaurus", "Undo"], 0, "Insert → WordArt."),
        mcq("To make text flow around a picture's sides, choose wrap:", ["Square", "In line with text", "Behind text", "None"], 0, "Square wraps around the box."),
        num("A table has 4 rows and 5 columns. How many cells does it have?", 20, "4 × 5 = 20."),
        tf("Rows go across a table and columns go down.", true, "Rows across, columns down."),
        tf("The ₹ sign can be inserted from Insert → Symbol.", true, "Symbol has many special characters."),
      ],
    },
  ],
  test: [
    mcq("Ctrl + H in Word opens:", ["Replace", "Help", "Header", "Highlight"], 0, "Replace."),
    mcq("F7 starts:", ["Spelling & Grammar", "Print", "Save As", "Slide show"], 0, "F7 checks spelling and grammar in the whole document."),
    mcq("Ctrl + U makes text:", ["underlined", "uppercase", "undone", "unbold"], 0, "U for underline."),
    mcq("Ctrl + J:", ["justifies text", "joins cells", "jumps to page 1", "opens Insert"], 0, "J for justify."),
    mcq("A list of items in any order should use:", ["bullets", "numbering", "merge", "WordArt"], 0, "Bullets."),
    mcq("Changing the content (adding or deleting words) is:", ["editing", "formatting", "printing", "merging"], 0, "Editing."),
    num("A table of 3 rows and 7 columns has how many cells?", 21, "3 × 7 = 21."),
    mcq("Which tab has Merge Cells and Insert Row?", ["Table Layout", "Review", "View", "References"], 0, "The Layout tab for tables."),
    tf("Format Painter copies formatting.", true, "Click the brush, then the target text, to copy the look."),
    tf("Text highlight colour is in the Paragraph group.", false, "It is in the Font group."),
  ],
};

export const X2B: Part = {
  lessons: [
    {
      title: "Making a presentation",
      goal: "Create slides in PowerPoint with layouts and placeholders.",
      ideas: [
        { h: "PowerPoint", body: [
          "**Microsoft PowerPoint** makes **presentations**: a set of **slides** shown one after another, with text, pictures, charts, sound and video.",
          "The window has the **ribbon**, the **slide thumbnails** pane on the left, the current **slide** in the middle, and a **Notes** area below for the speaker.",
        ] },
        { h: "Slides, layouts and placeholders", body: [
          "The first slide uses the **Title Slide** layout. Add slides with **Home → New Slide** (Ctrl + M) and pick a **layout** such as *Title and Content* or *Two Content*.",
          "**Placeholders** are dotted boxes that say *Click to add title* or *Click to add text*. Click inside and type. Delete an empty placeholder by clicking its border and pressing Delete.",
          "To delete a slide, right-click it in the thumbnails → **Delete Slide**. Drag thumbnails to change the order.",
        ] },
      ],
      steps: [
        { h: "A 3-slide presentation", items: ["Open **PowerPoint** → **Blank Presentation**.", "Type a title and your name in the Title Slide placeholders.", "Press **Ctrl + M** for a new slide and type three bullet points.", "Add a third slide with **Home → Layout → Two Content**. Save as **My Hobby**."] },
      ],
      words: [["Presentation", "A set of slides shown one after another."], ["Slide", "One page of a presentation."], ["Layout", "The arrangement of placeholders on a slide."], ["Placeholder", "A dotted box for a title, text or picture."], ["Notes", "Speaker's notes under the slide."]],
      activity: { h: "My hobby", items: ["Make a 4-slide presentation about your hobby: title, what it is, why you like it, a picture.", "Write one line of speaker notes on each slide.", "Present it to a partner."] },
      practice: [
        mcq("One page of a PowerPoint presentation is a:", ["slide", "cell", "sheet", "canvas"], 0, "A slide."),
        mcq("Which shortcut adds a new slide?", ["Ctrl + M", "Ctrl + N", "Ctrl + S", "Ctrl + D"], 0, "Ctrl + M."),
        mcq("A dotted box that says 'Click to add title' is a:", ["placeholder", "cell", "theme", "transition"], 0, "Placeholder."),
        mcq("The arrangement of placeholders on a slide is its:", ["layout", "theme", "animation", "chart"], 0, "Layout."),
        mcq("Where does a speaker type reminders that the audience does not see?", ["Notes", "Title placeholder", "Ribbon", "Status bar"], 0, "The Notes area."),
        tf("You can change slide order by dragging thumbnails.", true, "Drag them in the left pane."),
        tf("The first slide usually has the Title Slide layout.", true, "A new presentation starts with a Title Slide for the title and your name."),
        mcq("To delete a slide, right-click its thumbnail and choose:", ["Delete Slide", "Hide Slide", "New Slide", "Duplicate Slide"], 0, "Delete Slide."),
      ],
    },
    {
      title: "Design and slide show",
      goal: "Apply a theme, add pictures, and run and deliver a slide show.",
      ideas: [
        { h: "Design", body: [
          "The **Design** tab has **themes**: matching colours, fonts and backgrounds for all slides. **Variants** change a theme's colours. **Format Background** changes one slide's background. **Designer** suggests ready layouts when you add pictures.",
          "Use **Insert → Pictures**, **Shapes**, **SmartArt** (diagrams like cycles and lists) and **WordArt** to make slides interesting.",
        ] },
        { h: "Showing slides", body: [
          "**Slide Show → From Beginning** (F5) starts at slide 1; **From Current Slide** is Shift + F5. Move with the **arrow keys**, **Spacebar** or a click. **Esc** ends the show.",
          "Good slides: a few words per slide (around 6 bullet points at most), big text, clear pictures, and the same style on every slide. Look at your audience, not the screen.",
        ] },
      ],
      words: [["Theme", "A set of colours, fonts and backgrounds for all slides."], ["SmartArt", "Ready-made diagrams for lists, cycles and steps."], ["Slide show", "Showing slides full screen to an audience."], ["F5", "Starts the slide show from the beginning."]],
      activity: { h: "Present it", items: ["Apply a theme and a variant to your hobby presentation.", "Add one SmartArt diagram.", "Present to your group with F5, using only the keyboard to move slides."] },
      practice: [
        mcq("Which key starts the slide show from the beginning?", ["F5", "F7", "F2", "F12"], 0, "F5 starts from slide 1; Shift + F5 from the current slide."),
        mcq("Shift + F5 starts the show from:", ["the current slide", "the first slide", "the last slide", "the notes"], 0, "Current slide."),
        mcq("Which key ends a slide show?", ["Esc", "Enter", "Tab", "Shift"], 0, "Esc leaves the slide show and returns to editing."),
        mcq("Matching colours and fonts for all slides come from a:", ["theme", "placeholder", "table", "chart"], 0, "Theme."),
        mcq("A ready-made diagram such as a cycle is:", ["SmartArt", "WordArt", "Clip art", "Format Painter"], 0, "SmartArt."),
        tf("Good slides have lots of small text.", false, "Use few words and big text."),
        tf("You can move to the next slide with the Spacebar.", true, "Spacebar, arrow or click."),
        mcq("Variants on the Design tab change a theme's:", ["colours", "slide numbers", "file name", "speaker notes"], 0, "Variants change colours."),
      ],
    },
    {
      title: "Excel basics",
      goal: "Name the parts of an Excel worksheet, enter data and write simple formulas.",
      ideas: [
        { h: "Workbooks, sheets and cells", body: [
          "**Microsoft Excel** is a **spreadsheet** app: it arranges data in a grid and does calculations.",
          "A file is a **workbook**; it has **worksheets** (tabs at the bottom, like *Sheet1*). **Columns** have letters (A, B, C…), **rows** have numbers (1, 2, 3…). A **cell** is where they meet; its **address** is the column letter then row number: **B3**. The selected cell is the **active cell**. The **Name Box** shows its address; the **formula bar** shows what is in it.",
        ], pic: "sheet" },
        { h: "Data and simple formulas", body: [
          "Cells can hold **text** (Names), **numbers** (45) or **formulas**. A **formula** always starts with **=**. Example: in C2 type **=A2+B2** and press Enter: Excel shows the sum.",
          "Operators: **+** add, **-** subtract, `*` multiply, **/** divide. If you change A2, the answer in C2 updates by itself.",
        ] },
      ],
      steps: [
        { h: "Add up two marks", items: ["Open **Excel** → **Blank workbook**.", "In A1 type **Name**, B1 **Maths**, C1 **Science**, D1 **Total**.", "In row 2 type a name and two marks.", "Click D2, type **=B2+C2**, press **Enter**. Change a mark and watch the total change."] },
      ],
      words: [["Spreadsheet", "A grid of rows and columns for data and calculations."], ["Workbook", "An Excel file."], ["Worksheet", "One sheet (tab) in a workbook."], ["Cell address", "Column letter + row number, like B3."], ["Formula", "A calculation that starts with =."]],
      mistakes: [["“I typed A2+B2 and it just shows the text.”", "A formula must start with = : type =A2+B2."]],
      activity: { h: "Pocket money tracker", items: ["Make columns: Week, Money in, Money spent, Left.", "Enter 4 weeks of numbers.", "In the Left column, use a formula like =B2-C2 for each week."] },
      practice: [
        mcq("An Excel file is called a:", ["workbook", "slide", "document", "canvas"], 0, "Workbook."),
        mcq("Which is a correct cell address?", ["C4", "4C", "CC", "44"], 0, "Column letter then row number."),
        mcq("Every Excel formula starts with:", ["=", "+", "#", "@"], 0, "Formulas start with =."),
        mcq("Which symbol means multiply in Excel?", ["*", "x", "×", "#"], 0, "Excel uses *."),
        mcq("The box that shows the active cell's address is the:", ["Name Box", "formula bar", "ribbon", "status bar"], 0, "Name Box."),
        num("A2 is 15 and B2 is 27. What does =A2+B2 show?", 42, "15 + 27 = 42."),
        num("A1 is 60 and B1 is 4. What does =A1/B1 show?", 15, "60 ÷ 4 = 15."),
        tf("If you change a number used in a formula, the answer updates by itself.", true, "Excel recalculates."),
      ],
    },
  ],
  test: [
    mcq("PowerPoint is used to make:", ["presentations", "spreadsheets", "drawings only", "databases"], 0, "Presentations."),
    mcq("Ctrl + M in PowerPoint:", ["adds a new slide", "makes text bold", "saves", "starts the show"], 0, "New slide."),
    mcq("F5 in PowerPoint:", ["starts the slide show", "adds a slide", "checks spelling", "opens Design"], 0, "Starts the show."),
    mcq("A theme changes:", ["colours, fonts and backgrounds of all slides", "only the first slide's title", "the file name", "the speaker notes"], 0, "All slides' look."),
    mcq("In Excel, columns are named with:", ["letters", "numbers", "colours", "symbols"], 0, "Letters."),
    mcq("The cell where column D meets row 7 is:", ["D7", "7D", "DD7", "D-7"], 0, "Column letter first, then row number: D7."),
    num("A1 = 9 and B1 = 8. What does =A1*B1 show?", 72, "9 × 8 = 72."),
    num("A3 = 50 and B3 = 18. What does =A3-B3 show?", 32, "50 − 18 = 32."),
    tf("A worksheet is a tab inside a workbook.", true, "A workbook (file) can hold many worksheets (tabs)."),
    tf("The formula bar shows the content of the active cell.", true, "Click a cell to see its formula or value in the formula bar."),
  ],
};

export const X3A: Part = {
  lessons: [
    {
      title: "Page layout and styles",
      goal: "Set margins, orientation, columns, headers and footers, and use styles for headings.",
      ideas: [
        { h: "Layout tab", body: [
          "**Margins**: the blank space around the page. **Orientation**: **Portrait** (tall) or **Landscape** (wide). **Size**: A4, Letter and others. **Columns**: split text into newspaper-style columns. **Breaks → Page** (Ctrl + Enter) starts a new page.",
          "**Design → Page Borders** adds a border; **Watermark** adds faint text like *DRAFT* behind the page.",
        ] },
        { h: "Headers, footers and styles", body: [
          "**Insert → Header / Footer** puts text at the top or bottom of every page (title, school name). **Insert → Page Number** numbers pages automatically.",
          "**Styles** (Home → Styles), such as **Heading 1**, **Heading 2** and **Normal**, format headings the same way everywhere. With headings styled, **References → Table of Contents** builds a contents page automatically, and the **Navigation Pane** (View) lets you jump between headings.",
        ] },
      ],
      words: [["Margin", "Blank space around the edge of a page."], ["Orientation", "Portrait (tall) or landscape (wide)."], ["Header", "Text repeated at the top of every page."], ["Footer", "Text repeated at the bottom of every page."], ["Style", "A saved set of formatting, like Heading 1."]],
      activity: { h: "Project report", items: ["Write a 2-page report with three headings styled Heading 1.", "Add a header with the title and a footer with page numbers.", "Insert an automatic Table of Contents at the start."] },
      practice: [
        mcq("A wide page is in which orientation?", ["Landscape", "Portrait", "Margin", "Column"], 0, "Landscape is wide."),
        mcq("Text that repeats at the top of every page is the:", ["header", "footer", "margin", "watermark"], 0, "Header."),
        mcq("Which shortcut inserts a page break?", ["Ctrl + Enter", "Ctrl + P", "Shift + Enter", "Alt + Enter"], 0, "Ctrl + Enter."),
        mcq("Faint text like DRAFT behind the page is a:", ["watermark", "header", "style", "margin"], 0, "A watermark."),
        mcq("An automatic contents page needs headings with:", ["Heading styles", "bold only", "bigger margins", "a watermark"], 0, "Heading styles."),
        tf("Margins are the blank spaces around the page.", true, "Layout → Margins sets the top, bottom, left and right spaces."),
        tf("Page numbers must be typed by hand on every page.", false, "Insert → Page Number does it automatically."),
        mcq("Newspaper-style text is made with:", ["Columns", "Orientation", "Watermark", "Size"], 0, "Layout → Columns."),
      ],
    },
    {
      title: "Mail merge",
      goal: "Use mail merge to make personalised letters or certificates for many people.",
      ideas: [
        { h: "What mail merge does", body: [
          "**Mail merge** combines one **main document** (the letter that stays the same) with a **data source** (a list of names, addresses, marks) to make a separate copy for each person.",
          "**Merge fields** like «FirstName» and «Class» are placeholders that are filled from the list. One letter + a list of 40 students = 40 personalised letters.",
        ] },
        { h: "The steps (Mailings tab)", body: [
          "1. **Start Mail Merge → Letters**. 2. **Select Recipients → Type a New List** (or use an existing Excel list). 3. Write the letter and click **Insert Merge Field** where names go. 4. **Preview Results** to check each letter. 5. **Finish & Merge → Edit Individual Documents** (or Print).",
        ] },
      ],
      steps: [
        { h: "Sports Day invitations", items: ["Open a new Word document. Click **Mailings → Start Mail Merge → Letters**.", "Click **Select Recipients → Type a New List**, enter 3 names with **First Name** and **Class**, and save the list.", "Type *Dear* , then **Insert Merge Field → First_Name**, and finish the invitation.", "Click **Preview Results** and use the arrows. Then **Finish & Merge → Edit Individual Documents → All**."] },
      ],
      words: [["Mail merge", "Making many personalised copies from one document and a list."], ["Main document", "The part that is the same for everyone."], ["Data source", "The list of names and details."], ["Merge field", "A placeholder filled from the data source."]],
      activity: { h: "Certificates", items: ["Make a certificate with merge fields for Name and Event.", "Use a list of 5 classmates.", "Preview all 5 and merge them into one new document."] },
      practice: [
        mcq("Mail merge is found on which tab?", ["Mailings", "Insert", "Design", "View"], 0, "Mailings."),
        mcq("The list of names used in a mail merge is the:", ["data source", "main document", "template", "header"], 0, "Data source."),
        mcq("«FirstName» in a letter is a:", ["merge field", "watermark", "footnote", "hyperlink"], 0, "Merge field."),
        mcq("To see each personalised letter before finishing, click:", ["Preview Results", "Undo", "Track Changes", "Word Count"], 0, "Preview Results."),
        num("One letter merged with a list of 35 students makes how many letters?", 35, "One per student."),
        tf("The main document has the parts that are the same for everyone.", true, "Only the merge fields change from one copy to the next."),
        tf("An Excel list can be used as the data source.", true, "Select Recipients → Use an Existing List."),
        mcq("Which is NOT a good use of mail merge?", ["Drawing a picture", "Invitation letters", "Certificates", "Report-card letters"], 0, "Mail merge personalises documents, not drawings."),
      ],
    },
    {
      title: "Transitions, animation and media",
      goal: "Add transitions, animations, audio, video and action buttons in PowerPoint.",
      ideas: [
        { h: "Transitions and animations", body: [
          "A **transition** is the effect **between slides** (Fade, Push, Wipe). Set it on the **Transitions** tab, with its **duration** and whether it advances **on click** or **after** some seconds. **Apply To All** uses it on every slide.",
          "An **animation** moves an **object on a slide**. The **Animations** tab has four kinds: **Entrance** (appears), **Emphasis** (draws attention), **Exit** (leaves) and **Motion Paths** (moves along a path). The **Animation Pane** shows the order; **Start** can be *On Click*, *With Previous* or *After Previous*.",
        ] },
        { h: "Media and action buttons", body: [
          "**Insert → Audio** or **Video** adds sound or a clip; **Playback** settings can start it automatically and trim it.",
          "**Insert → Shapes → Action Buttons** (at the end of the Shapes list) add buttons like Next, Back and Home that jump to another slide when clicked. **Insert → Link** (Ctrl + K) can also link text to a slide or website.",
          "**Views**: **Normal** (editing), **Outline**, **Slide Sorter** (all slides as thumbnails), **Notes Page** and **Reading View**.",
        ] },
      ],
      words: [["Transition", "An effect between one slide and the next."], ["Animation", "An effect on an object within a slide."], ["Animation Pane", "Lists animations and their order."], ["Action button", "A shape that jumps to another slide when clicked."], ["Slide Sorter", "A view showing all slides as thumbnails."]],
      mistakes: [["“Transitions and animations are the same.”", "Transitions are between slides; animations are on objects within a slide."]],
      activity: { h: "Quiz show", items: ["Make a 5-slide quiz: a question slide with three answer buttons.", "Link the right answer to a *Correct!* slide and the others to *Try again* with action buttons.", "Add an entrance animation to each answer and a Fade transition to all slides."] },
      practice: [
        mcq("The effect between one slide and the next is a:", ["transition", "animation", "theme", "layout"], 0, "Transition."),
        mcq("Which animation type makes an object appear?", ["Entrance", "Exit", "Emphasis", "Motion Path"], 0, "Entrance."),
        mcq("Which animation type makes an object leave?", ["Exit", "Entrance", "Emphasis", "Transition"], 0, "Exit animations make an object disappear from the slide."),
        mcq("Which view shows all slides as small thumbnails?", ["Slide Sorter", "Notes Page", "Reading View", "Normal"], 0, "Slide Sorter."),
        mcq("A shape that jumps to another slide when clicked is a(n):", ["action button", "placeholder", "watermark", "SmartArt"], 0, "Action button."),
        tf("Apply To All uses the same transition on every slide.", true, "It saves setting the transition slide by slide."),
        tf("Motion Paths move an object along a path.", true, "The object follows a line, arc or custom path on the slide."),
        mcq("Which shortcut inserts a link?", ["Ctrl + K", "Ctrl + L", "Ctrl + M", "Ctrl + J"], 0, "Ctrl + K."),
      ],
    },
  ],
  test: [
    mcq("Portrait orientation is:", ["tall", "wide", "square", "round"], 0, "Portrait is tall."),
    mcq("Page numbers are added from:", ["Insert → Page Number", "Mailings", "Review", "View → Zoom"], 0, "Insert → Page Number."),
    mcq("A Table of Contents is built from:", ["heading styles", "watermarks", "merge fields", "comments"], 0, "Heading styles."),
    mcq("In mail merge, the letter that is the same for everyone is the:", ["main document", "data source", "merge field", "recipient"], 0, "Main document."),
    mcq("The last step of mail merge is:", ["Finish & Merge", "Start Mail Merge", "Select Recipients", "Insert Merge Field"], 0, "Finish & Merge."),
    mcq("Which animation draws attention to an object already on the slide?", ["Emphasis", "Entrance", "Exit", "Transition"], 0, "Emphasis."),
    mcq("Which tab sets the effect between slides?", ["Transitions", "Animations", "Design", "Review"], 0, "Transitions."),
    tf("Action Buttons are found at the end of the Shapes list.", true, "Insert → Shapes → Action Buttons."),
    tf("A watermark repeats at the bottom of every page like a footer.", false, "A watermark is faint text behind the page."),
    num("A certificate merged with 48 names gives how many certificates?", 48, "One for each name."),
  ],
};

export const X3B: Part = {
  lessons: [
    {
      title: "Formulas and cell references",
      goal: "Write formulas using the order of operations, AutoFill, and relative and absolute references.",
      ideas: [
        { h: "Order of operations", body: [
          "Excel follows this order: **brackets** `( )` → **powers** `^` → **multiply** `*` and **divide** `/` (left to right) → **add** `+` and **subtract** `-` (left to right).",
          "Example: `=2+3*4` gives **14** (3×4 first). `=(2+3)*4` gives **20**.",
        ] },
        { h: "AutoFill and references", body: [
          "The small square at the bottom-right of a selected cell is the **fill handle**. Drag it to **AutoFill**: copy a formula down a column, or continue a series (1, 2, 3… or Jan, Feb, Mar…).",
          "A **relative reference** (A2) changes when the formula is copied: `=A2*B2` in row 2 becomes `=A3*B3` in row 3. An **absolute reference** (**$A$2**) never changes, useful for one fixed value such as a tax rate. Press **F4** to add the $ signs. A **mixed reference** fixes only the column ($A2) or the row (A$2).",
          "A **range** is a block of cells written with a colon: **A1:A10**.",
        ] },
      ],
      words: [["Fill handle", "The small square used to AutoFill."], ["Relative reference", "A cell reference that changes when copied (A2)."], ["Absolute reference", "A reference that stays fixed ($A$2)."], ["Range", "A block of cells, like B2:B10."], ["Order of operations", "Brackets, powers, × ÷, then + −."]],
      mistakes: [["“=10+20/2 is 15.”", "Division comes first: 20/2 = 10, then 10 + 10 = 20."]],
      activity: { h: "Shop bill", items: ["Make columns Item, Price, Quantity, Amount. Enter 5 items.", "In D2 type `=B2*C2` and AutoFill it down.", "Put a GST rate of 5% in F1 and work out GST for each item with `=D2*$F$1`."] },
      practice: [
        num("What does =2+3*4 give?", 14, "Multiply first: 3×4 = 12, then +2."),
        num("What does =(2+3)*4 give?", 20, "Brackets first: 5×4."),
        num("What does =10+20/2 give?", 20, "Divide first: 20/2 = 10, then +10."),
        num("What does =2^3 give?", 8, "2 × 2 × 2 = 8."),
        mcq("Which is an absolute reference?", ["$B$3", "B3", "B$", "3B"], 0, "$ before column and row fixes it."),
        mcq("Which key adds $ signs to a reference?", ["F4", "F2", "F7", "F5"], 0, "F4 toggles absolute references."),
        mcq("=A2*B2 in row 2 is AutoFilled to row 5. It becomes:", ["=A5*B5", "=A2*B2", "=A5*B2", "=$A$5*B5"], 0, "Relative references change with the row."),
        mcq("B2:B10 is called a:", ["range", "formula", "chart", "function"], 0, "A range of cells."),
      ],
    },
    {
      title: "Functions",
      goal: "Use SUM, AVERAGE, MAX, MIN, COUNT and IF.",
      ideas: [
        { h: "Ready-made formulas", body: [
          "A **function** is a built-in formula. It has a **name** and **arguments** in brackets: **=SUM(B2:B10)**.",
          "**SUM** adds; **AVERAGE** finds the mean; **MAX** the largest; **MIN** the smallest; **COUNT** counts cells with numbers. **AutoSum** (Σ on the Home tab, or **Alt + =**) inserts SUM quickly.",
          "**IF** makes a decision: **=IF(B2>=40,\"Pass\",\"Fail\")** shows *Pass* when B2 is 40 or more, otherwise *Fail*. Comparison operators: =, >, <, >=, <=, <> (not equal).",
        ] },
      ],
      steps: [
        { h: "Class results", items: ["Enter 6 names in A2:A7 and their marks in B2:B7.", "In B8 type **=SUM(B2:B7)**; in B9 **=AVERAGE(B2:B7)**.", "In B10 **=MAX(B2:B7)** and in B11 **=MIN(B2:B7)**.", "In C2 type **=IF(B2>=40,\"Pass\",\"Fail\")** and AutoFill down to C7."] },
      ],
      words: [["Function", "A built-in formula such as SUM or AVERAGE."], ["Argument", "The values or range a function works on."], ["AutoSum", "The Σ button that inserts SUM."], ["IF", "A function that chooses between two results."]],
      activity: { h: "Weather data", items: ["Enter a week's maximum temperatures.", "Find the average, highest and lowest with functions.", "Use IF to mark days above 35 as *Hot*."] },
      practice: [
        mcq("Which function finds the largest value?", ["MAX", "MIN", "SUM", "COUNT"], 0, "MAX returns the largest number in a range; MIN the smallest."),
        mcq("Which function finds the mean?", ["AVERAGE", "SUM", "MAX", "IF"], 0, "AVERAGE."),
        num("B1:B4 holds 10, 20, 30 and 40. What does =SUM(B1:B4) give?", 100, "10+20+30+40 = 100."),
        num("B1:B4 holds 10, 20, 30 and 40. What does =AVERAGE(B1:B4) give?", 25, "100 ÷ 4 = 25."),
        num("A1:A5 holds 7, 3, 9, 1 and 5. What does =MIN(A1:A5) give?", 1, "The smallest is 1."),
        mcq("B2 is 35. What does =IF(B2>=40,\"Pass\",\"Fail\") show?", ["Fail", "Pass", "35", "Error"], 0, "35 is less than 40."),
        mcq("Which operator means 'not equal to' in Excel?", ["<>", "!=", "=/", "><"], 0, "<> means not equal."),
        mcq("Which shortcut inserts AutoSum?", ["Alt + =", "Ctrl + S", "Shift + F3", "Ctrl + Σ"], 0, "Alt + =."),
      ],
    },
    {
      title: "Sorting, filtering and charts",
      goal: "Sort and filter data and make a chart from it.",
      ideas: [
        { h: "Sort and filter (Data tab)", body: [
          "**Sort** arranges rows: **A→Z** (ascending) or **Z→A** (descending), or by numbers smallest to largest. Select the whole table first so each row stays together; **Custom Sort** can sort by two columns.",
          "**Filter** adds drop-down arrows to the headings; choose values to **show only matching rows** (for example, only Class 7B). The other rows are hidden, not deleted.",
        ] },
        { h: "Charts (Insert tab)", body: [
          "A **chart** shows numbers as a picture. **Column/Bar** charts compare amounts; **Line** charts show change over time; **Pie** charts show parts of a whole.",
          "Select the data with its headings and click **Insert → Recommended Charts**. A chart has a **title**, **axes**, **legend** and **data labels**; change them with the **+** button beside the chart.",
        ] },
      ],
      steps: [
        { h: "Chart the results", items: ["Select your names and marks (A1:B7).", "Click **Data → Sort Largest to Smallest** on the marks column.", "Click **Insert → Recommended Charts → Clustered Column → OK**.", "Click the chart title and type *Class Test Results*."] },
      ],
      words: [["Sort", "Arrange rows in order."], ["Filter", "Show only the rows that match."], ["Chart", "A picture of data."], ["Legend", "The key that explains a chart's colours."], ["Axis", "The horizontal or vertical scale of a chart."]],
      activity: { h: "Favourite fruit survey", items: ["Survey 20 classmates on their favourite fruit and enter the counts.", "Make a pie chart and a column chart of the same data.", "Discuss which chart shows the results more clearly, and why."] },
      practice: [
        mcq("To show only the rows for Class 7B, use:", ["Filter", "Sort", "Merge", "AutoSum"], 0, "Filter shows matching rows."),
        mcq("Which chart best shows parts of a whole?", ["Pie", "Line", "Column", "Scatter"], 0, "Pie charts show parts of a whole."),
        mcq("Which chart best shows temperature changing over a month?", ["Line", "Pie", "Doughnut", "Table"], 0, "Line charts show change over time."),
        mcq("Charts are inserted from the:", ["Insert tab", "Data tab", "Review tab", "View tab"], 0, "Insert → Charts."),
        mcq("Sorting marks from largest to smallest is:", ["descending", "ascending", "filtering", "merging"], 0, "Largest first is descending."),
        tf("Filtering deletes the rows that do not match.", false, "It only hides them."),
        tf("The legend explains what the colours in a chart mean.", true, "The legend is the key that matches colours to data series."),
        mcq("Before sorting a table, select all of it so that:", ["each row stays together", "the chart appears", "the file saves", "the font changes"], 0, "Otherwise one column could be sorted alone."),
      ],
    },
  ],
  test: [
    num("What does =20-4*3 give?", 8, "4×3 = 12 first; 20−12 = 8."),
    num("What does =(20-4)*3 give?", 48, "16×3 = 48."),
    mcq("$C$1 is a(n):", ["absolute reference", "relative reference", "range", "function"], 0, "Fixed with $."),
    mcq("Dragging the fill handle to copy a formula is:", ["AutoFill", "AutoSum", "Filter", "Sort"], 0, "AutoFill."),
    num("A1:A3 holds 4, 8 and 12. What does =MAX(A1:A3) give?", 12, "12 is the largest."),
    num("A1:A4 holds 5, a blank, 9 and the text 'abc'. What does =COUNT(A1:A4) give?", 2, "COUNT counts only cells with numbers: 5 and 9."),
    mcq("C2 is 75. What does =IF(C2>50,\"Yes\",\"No\") show?", ["Yes", "No", "75", "50"], 0, "75 > 50."),
    mcq("Which chart compares amounts for different items?", ["Column", "Pie", "Line", "None"], 0, "Column charts compare."),
    tf("Sort and Filter are on the Data tab.", true, "Data → Sort & Filter; Home → Sort & Filter also has them."),
    tf("A pie chart is best for showing change over time.", false, "Use a line chart for change over time."),
  ],
};
