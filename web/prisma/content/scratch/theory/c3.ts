import type { ScratchTheory } from "./types";

// Class 3 · Introduction to Coding
export const T3: Record<number, ScratchTheory> = {
  1: {
    ideas: [
      { h: "What is coding?", body: [
        "**Coding** means giving a computer instructions in a language it understands. A computer is very fast, but it cannot guess. It does **exactly** what we tell it, in **exactly** the order we tell it.",
        "A list of instructions that solves a job is called an **algorithm**. When we write the algorithm in a language the computer understands, it becomes a **program**.",
      ] },
      { h: "Coding is all around us", body: [
        "A washing machine follows a program: fill water, wash, rinse, spin, stop. A traffic light follows a program: green, yellow, red, again and again. A mobile game, a lift and a microwave all run programs.",
        "Good instructions are **clear** (no guessing), **in the right order** and **complete** (no missing step). \"Put on your shoes\" before \"put on your socks\" is the wrong order!",
      ] },
      { h: "From words to Scratch blocks", body: [
        "In Scratch, each instruction is a **block**. Blocks snap together from top to bottom, and the computer runs them in that order, just like reading steps in a recipe.",
      ], blocks: "when flag clicked\nsay [Step 1: Pick up the brush] for (2) seconds\nsay [Step 2: Put toothpaste on it] for (2) seconds\nsay [Step 3: Brush for two minutes] for (2) seconds", caption: "Three instructions, run from top to bottom." },
    ],
    steps: [
      { text: "Write your algorithm on paper first: number each step (1, 2, 3…). Read it aloud and check that a friend could follow it without asking anything." },
      { text: "Click **💻 Try it in the Scratch Lab** at the top of this lesson. A new project opens with the Scratch Cat on the stage." },
      { text: "On the left, click the yellow **Events** circle. Drag **when green flag clicked** into the big empty coding area in the middle." },
      { text: "Click the purple **Looks** circle. Drag **say [Hello!] for (2) seconds** and drop it just under the hat block so it **snaps** on (you will see a grey shadow where it will go)." },
      { text: "Click inside the white box of the say block and type your first step. Add one say block for each step of your algorithm.", blocks: "when flag clicked\nsay [Step 1: Pick up the brush] for (2) seconds\nsay [Step 2: Put toothpaste on it] for (2) seconds" },
      { text: "Click the **green flag** above the stage. The cat reads your algorithm one step at a time. Click the red **stop** sign to stop." },
      { text: "Click **💾 Save** above the editor. Your work is also saved automatically every minute while you change it." },
    ],
    palette: [
      { block: "when flag clicked", use: "Starts the script when the green flag is clicked." },
      { block: "say [Hello!] for (2) seconds", use: "Shows a speech bubble, waits, then the next block runs." },
    ],
    mistakes: [
      ["The blocks run in a strange order.", "Blocks run from top to bottom. Drag them so the first step is just under the hat block."],
      ["Nothing happens when the green flag is clicked.", "The blocks are not joined to **when green flag clicked**. Drag them until they snap under it."],
    ],
  },
  2: {
    ideas: [
      { h: "Scratch is a block language", body: [
        "**Scratch** is a programming language made for learners. Instead of typing words, we **drag and snap blocks** like puzzle pieces. Blocks only fit where they make sense, so it is hard to make a typing mistake.",
        "Scratch was made at MIT, and millions of children use it to make stories, games, animations and music.",
      ] },
      { h: "Three parts you use every time", body: [
        "The **stage** (top right) is where your program shows what it does. A **sprite** is a character or object on the stage, like the Scratch Cat. The **coding area** (middle) is where you build the scripts that tell a sprite what to do.",
        "Every sprite has its own scripts. Click a sprite below the stage to see and change its scripts.",
      ], blocks: "when flag clicked\nsay [Hello! I am the Scratch Cat.] for (2) seconds", caption: "The cat's first script: the green flag makes it say hello." },
    ],
    steps: [
      { text: "Click **💻 Try it in the Scratch Lab**. The Scratch editor opens inside the lesson. Click **⛶ Full screen** if you want more room." },
      { text: "Find the **stage** at the top right. The Scratch Cat is the sprite standing on it." },
      { text: "Look below the stage: the **sprite list** shows a picture of every sprite. The cat is selected (it has a blue border)." },
      { text: "Find the **block palette** on the far left: coloured circles (Motion, Looks, Sound, Events…) and the blocks of the chosen colour." },
      { text: "Drag **when green flag clicked** (Events) and **say [Hello!] for (2) seconds** (Looks) into the coding area and snap them together. Change the words to introduce your cat." },
      { text: "Click the **green flag** to run it. Then click **💾 Save**." },
    ],
    palette: [
      { block: "when flag clicked", use: "The usual way to start a program." },
      { block: "say [Hello!] for (2) seconds", use: "Makes the sprite talk in a speech bubble." },
    ],
    mistakes: [
      ["The script was built, but the wrong sprite talks.", "Scripts belong to the sprite that was selected when you built them. Select the right sprite in the sprite list and build it there."],
      ["A block was dropped in the wrong place.", "Drag it away again. Drag a block back onto the palette to delete it."],
    ],
  },
  3: {
    ideas: [
      { h: "The parts of the Scratch editor", body: [
        "**Stage**: the screen where everything happens. **Green flag** and **stop sign**: above the stage, to start and stop. **Sprite list**: below the stage, all the characters. **Stage/backdrop panel**: at the far right of the sprite list, for the background picture.",
        "**Block palette**: on the left, blocks sorted by colour. **Coding area**: in the middle, where scripts are built. At the top are three tabs: **Code**, **Costumes** (how a sprite looks) and **Sounds**.",
      ] },
      { h: "Block colours tell you what blocks do", body: [
        "**Motion** (blue) moves sprites. **Looks** (purple) changes how they look and makes them talk. **Sound** (pink) plays sounds. **Events** (yellow) starts scripts. **Control** (orange) repeats and waits. **Sensing** (light blue) notices touches and keys. **Operators** (green) does maths. **Variables** (dark orange) remembers numbers.",
      ] },
    ],
    steps: [
      { text: "Open the Scratch Lab with **💻 Try it in the Scratch Lab**." },
      { text: "Point to each part and say its name: stage, green flag, stop sign, sprite list, backdrop panel, block palette, coding area." },
      { text: "Click each coloured circle in the palette (Motion, Looks, Sound, Events, Control…). Watch the list of blocks jump to that colour." },
      { text: "Click the **Costumes** tab at the top. The cat has two costumes. Click the **Code** tab to come back." },
      { text: "Click a block in the palette without dragging it: the selected sprite does it straight away. Try **move (10) steps**." },
      { text: "Use the three buttons at the top right of the stage to make the stage small, normal or full screen." },
    ],
    palette: [
      { block: "move (10) steps", use: "Motion (blue): moves the sprite." },
      { block: "say [Hello!]", use: "Looks (purple): a speech bubble that stays." },
      { block: "play sound [Meow v] until done", use: "Sound (pink): plays a sound." },
      { block: "when flag clicked", use: "Events (yellow): starts a script." },
      { block: "wait (1) seconds", use: "Control (orange): pauses the script." },
    ],
    mistakes: [
      ["The blocks you need have disappeared.", "You are on the Costumes or Sounds tab. Click the **Code** tab at the top left."],
      ["The stage has become very big and covers everything.", "Press **Esc** or click the small-stage button at the top right of the stage."],
    ],
  },
  4: {
    ideas: [
      { h: "Sprites are the actors", body: [
        "A **sprite** is any character or object in your project: an animal, a ball, a button, even a word. Each sprite has its own **scripts**, **costumes** and **sounds**.",
        "Every sprite has a name, a position (x and y), a **size** (100 means normal) and a **direction**. You can see these in the sprite information panel above the sprite list.",
      ] },
      { h: "Adding and changing sprites", body: [
        "The **Choose a Sprite** button (a cat face at the bottom right of the sprite list) lets you pick a sprite from the library, paint your own, get a surprise one or upload a picture.",
        "You can change a sprite's size with the **Size** box, or with blocks while the program runs.",
      ], blocks: "when this sprite clicked\nchange size by (10)", caption: "Each click makes the sprite 10 bigger." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Move the mouse over the **Choose a Sprite** button (bottom right of the sprite list) and click the magnifying glass." },
      { text: "Pick a sprite from the library, for example **Dog1**. It appears on the stage and in the sprite list." },
      { text: "Drag the sprite on the stage to a new place. Watch the **x** and **y** numbers change." },
      { text: "Type **60** in the **Size** box to make it smaller. Type a new name in the **Sprite** box, for example *Bruno*." },
      { text: "To delete a sprite, select it and click the small **bin** on its picture (or right-click it and choose **delete**)." },
      { text: "Build this script for one sprite and click the sprite on the stage to test it.", blocks: "when this sprite clicked\nchange size by (10)" },
      { text: "Add two more sprites to make a scene, then **💾 Save**." },
    ],
    palette: [
      { block: "when this sprite clicked", use: "Starts the script when you click the sprite on the stage." },
      { block: "change size by (10)", use: "Makes the sprite bigger (or smaller with a minus number)." },
      { block: "set size to (100) %", use: "Sets the size exactly; 100 is the normal size." },
    ],
    mistakes: [
      ["You deleted the wrong sprite.", "Click **Edit → Restore Sprite** in the menu at the top of the editor."],
      ["The sprite grew too big to see.", "Type 100 in the Size box, or add **set size to (100) %** under **when green flag clicked**."],
    ],
  },
  5: {
    ideas: [
      { h: "Steps and turns", body: [
        "**Motion** blocks move a sprite. **move (10) steps** moves it forward in the direction it is facing. One step is very small, so 100 steps is about one-fifth of the stage.",
        "**turn right (15) degrees** turns the sprite. A full turn is 360 degrees and a quarter turn is **90 degrees**, like the corner of a square.",
      ] },
      { h: "Facing a direction and going to a place", body: [
        "**point in direction (90)** makes the sprite face a direction: 90 is right, -90 is left, 0 is up and 180 is down.",
        "**go to x: (0) y: (0)** puts the sprite at the centre of the stage. Starting every program by placing the sprite makes it start the same way every time.",
      ], blocks: "when flag clicked\ngo to x: (0) y: (0)\npoint in direction (90)\nmove (100) steps\nturn right (90) degrees\nmove (100) steps", caption: "Start in the middle facing right, walk, turn a corner, walk again." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Click the blue **Motion** circle." },
      { text: "Drag **when green flag clicked** (Events) into the coding area. Under it, snap **go to x: (0) y: (0)** and **point in direction (90)** so the sprite always starts the same way." },
      { text: "Snap **move (10) steps** under them and change 10 to **100**: click the white oval and type the new number." },
      { text: "Snap **turn right (15) degrees** and change 15 to **90**. Then add another **move (100) steps**.", blocks: "when flag clicked\ngo to x: (0) y: (0)\npoint in direction (90)\nmove (100) steps\nturn right (90) degrees\nmove (100) steps" },
      { text: "Click the green flag. The moves happen very fast. Add **wait (1) seconds** (Control) between them to see each step." },
      { text: "Make the sprite walk round a square: four moves and four turns. **💾 Save** your work." },
    ],
    palette: [
      { block: "move (10) steps", use: "Moves forward in the direction the sprite faces." },
      { block: "turn right (15) degrees", use: "Turns clockwise. The other block turns anticlockwise." },
      { block: "point in direction (90)", use: "Faces a direction: 90 right, -90 left, 0 up, 180 down." },
      { block: "go to x: (0) y: (0)", use: "Jumps to a place; (0, 0) is the centre." },
      { block: "glide (1) secs to x: (0) y: (0)", use: "Slides smoothly to a place." },
    ],
    mistakes: [
      ["The sprite moves so fast that you only see the end.", "Put **wait (1) seconds** between the moves, or use **glide** instead of go to."],
      ["The sprite starts in a different place every time.", "Start the script with **go to x: (0) y: (0)** and **point in direction (90)**."],
      ["The sprite walks off the stage.", "Use smaller numbers, or add **if on edge, bounce**."],
    ],
  },
  6: {
    ideas: [
      { h: "Talking and thinking", body: [
        "**Looks** blocks change what a sprite looks like. **say** shows a speech bubble and **think** shows a thought cloud.",
        "**say [Hi!] for (2) seconds** waits until the bubble goes away before the next block. **say [Hi!]** (without seconds) keeps the bubble on and goes straight on.",
      ] },
      { h: "Costumes, size, show and hide", body: [
        "A sprite can have several **costumes** (pictures). **next costume** changes to the next one, which is how sprites seem to walk or wave.",
        "**hide** makes a sprite disappear and **show** brings it back. A hidden sprite is still there, it just cannot be seen.",
      ], blocks: "when flag clicked\nsay [Hi! I am Cat.] for (2) seconds\nnext costume\nthink [What shall I do now?] for (2) seconds", caption: "Talk, change costume, then think." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Click the **Costumes** tab and look at the cat's two costumes. Go back to the **Code** tab." },
      { text: "Click the purple **Looks** circle. Build: **when green flag clicked**, then **say [Hello!] for (2) seconds**. Type your own words." },
      { text: "Add **next costume**, then **think [Hmm...] for (2) seconds**." },
      { text: "Add a second sprite (for example **Dog1**). For it, build a script that waits **2 seconds** and then answers, so the two talk in turn.", blocks: "when flag clicked\nwait (2) seconds\nsay [Hi Cat! Nice to meet you.] for (2) seconds" },
      { text: "Try **hide**, **wait (1) seconds** and **show** to make a sprite vanish and come back." },
      { text: "Click the green flag to test the dialogue, then **💾 Save**." },
    ],
    palette: [
      { block: "say [Hello!] for (2) seconds", use: "Speech bubble for a time." },
      { block: "think [Hmm...] for (2) seconds", use: "Thought cloud for a time." },
      { block: "next costume", use: "Changes to the sprite's next picture." },
      { block: "switch costume to [costume2 v]", use: "Changes to one chosen costume." },
      { block: "show", use: "Makes the sprite appear." },
      { block: "hide", use: "Makes the sprite disappear." },
    ],
    mistakes: [
      ["Both sprites talk at the same time.", "Give the second sprite a **wait** block as long as the first sprite's speech."],
      ["The sprite never comes back.", "It is hidden. Add **show** at the start of the green-flag script."],
    ],
  },
  7: {
    ideas: [
      { h: "Events start scripts", body: [
        "An **event** is something that happens: the green flag is clicked, a key is pressed or a sprite is clicked. **Events** blocks are hat blocks with a round top; a script starts when its event happens.",
        "One sprite can have many scripts, each with its own event. They wait quietly until their event happens.",
      ] },
      { h: "Keys and clicks", body: [
        "**when [space] key pressed** lets the player control the program. You choose the key from the drop-down: letters, numbers, space or the arrow keys.",
        "**when this sprite clicked** runs when someone clicks that sprite on the stage.",
      ], blocks: "when this sprite clicked\nsay [Ouch!] for (1) seconds\n\nwhen [right arrow v] key pressed\nmove (10) steps", caption: "Two scripts, two events." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Click the yellow **Events** circle and look at the hat blocks." },
      { text: "Drag **when this sprite clicked** into the coding area and snap **say [Ouch!] for (1) seconds** under it." },
      { text: "Drag **when [space v] key pressed** to an empty space. Click the drop-down and choose **right arrow**. Snap **move (10) steps** under it." },
      { text: "Make a second key script for the **left arrow** with **move (-10) steps**.", blocks: "when [left arrow v] key pressed\nmove (-10) steps" },
      { text: "Click on the stage once (so it notices your keys), then press the arrow keys and click the sprite to test." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "when flag clicked", use: "Runs when the green flag is clicked." },
      { block: "when [space v] key pressed", use: "Runs when the chosen key is pressed." },
      { block: "when this sprite clicked", use: "Runs when the sprite is clicked." },
      { block: "when backdrop switches to [backdrop1 v]", use: "Runs when the stage changes to that backdrop." },
    ],
    mistakes: [
      ["Pressing keys does nothing.", "Click on the stage first, so the keys go to Scratch and not to another part of the page."],
      ["Both arrow keys move the same way.", "Use a **minus** number for left: **move (-10) steps**."],
    ],
  },
  8: {
    ideas: [
      { h: "Order matters", body: [
        "A **sequence** is a set of instructions that run one after another, from top to bottom. If you change the order, you change what happens.",
        "Think of getting dressed: socks, then shoes. Shoes, then socks gives a funny result. Programs are the same.",
      ] },
      { h: "Predict, then test", body: [
        "Before you click the green flag, read the script and **predict** what will happen. Then run it and compare. If it is different, find the block that is in the wrong place.",
      ], blocks: "when flag clicked\ngo to x: (-150) y: (0)\nglide (2) secs to x: (0) y: (0)\nsay [Hello, everyone!] for (2) seconds\nplay sound [Meow v] until done", caption: "Walk in, greet, then meow." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the script above: **go to**, **glide**, **say** and **play sound**." },
      { text: "Before running, say your prediction aloud: where does the cat start, what does it say, when does it meow?" },
      { text: "Click the green flag and check your prediction." },
      { text: "Now change the order: drag **play sound [Meow v] until done** to just under the hat block. Blocks below a dragged block move with it, so drag carefully and put the others back.", blocks: "when flag clicked\nplay sound [Meow v] until done\ngo to x: (-150) y: (0)\nglide (2) secs to x: (0) y: (0)\nsay [Hello, everyone!] for (2) seconds" },
      { text: "Run it again. What changed? Write one sentence about it." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "go to x: (-150) y: (0)", use: "Puts the sprite at its starting place." },
      { block: "glide (2) secs to x: (0) y: (0)", use: "Slides to the middle in 2 seconds." },
      { block: "play sound [Meow v] until done", use: "Plays the sound and waits for it to finish." },
    ],
    mistakes: [
      ["Dragging one block moved all the blocks under it.", "That is how Scratch works: you pick up a block and everything below it. To move just one block, drag the blocks below it away first, then put them back."],
      ["The sprite says hello before it has walked in.", "The say block is above the glide block. Move it below."],
    ],
  },
  9: {
    ideas: [
      { h: "Adding sounds", body: [
        "**Sound** blocks play sounds. Every sprite has its own sounds, which you can see in the **Sounds** tab. You can choose more from the sound library or record your own.",
      ] },
      { h: "Wait or carry on?", body: [
        "**play sound [Meow] until done** plays the whole sound before the next block runs. **start sound [Meow]** starts the sound and goes straight on, so the sprite can move while the sound plays.",
        "**set volume to (50) %** makes sounds softer; 100% is full volume.",
      ], blocks: "when this sprite clicked\nplay sound [Meow v] until done\nmove (20) steps\nset volume to (50) %\nstart sound [Meow v]", caption: "One sound that waits, then a softer one that does not." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Click the **Sounds** tab: the cat already has **Meow**. Click the **Choose a Sound** button (bottom left) to add one more, for example **Hello** or **Clapping**." },
      { text: "Go back to the **Code** tab and click the pink **Sound** circle. Your new sound is in the drop-down of the sound blocks." },
      { text: "Build: **when this sprite clicked**, **play sound [Meow v] until done**, **move (20) steps**." },
      { text: "Add **set volume to (50) %** and **start sound [Meow v]**. Click the sprite to hear the difference." },
      { text: "Make a greeting: the sprite says hello and plays a sound at the same time, using **start sound** before **say**.", blocks: "when flag clicked\nstart sound [Meow v]\nsay [Hello, friends!] for (2) seconds" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "play sound [Meow v] until done", use: "Plays a sound and waits until it ends." },
      { block: "start sound [Meow v]", use: "Starts a sound and goes on at once." },
      { block: "stop all sounds", use: "Stops every sound." },
      { block: "set volume to (50) %", use: "Sets how loud the sprite's sounds are." },
      { block: "change volume by (-10)", use: "Makes the sound a little softer (or louder)." },
    ],
    mistakes: [
      ["The sound is not in the drop-down.", "Sounds belong to a sprite. Add the sound in the **Sounds** tab of the same sprite."],
      ["The sprite stands still until the sound ends.", "Use **start sound** instead of **play sound until done**."],
    ],
  },
  10: {
    ideas: [
      { h: "The stage has backdrops", body: [
        "A **backdrop** is the picture behind the sprites. The stage can have many backdrops, just as a sprite can have many costumes.",
        "Backdrops set the scene: a park, a classroom, space or the sea. Changing the backdrop is like changing the scene in a play.",
      ] },
      { h: "Switching backdrops in a program", body: [
        "**switch backdrop to [Blue Sky]** (Looks) changes the scene. Any sprite or the stage itself can run it. **when backdrop switches to** (Events) lets sprites react when the scene changes.",
      ], blocks: "when flag clicked\nswitch backdrop to [Blue Sky v]\nsay [Good morning!] for (2) seconds\nswitch backdrop to [Stars v]\nsay [Good night!] for (2) seconds", caption: "A day-and-night scene." },
    ],
    steps: [
      { text: "Open the Scratch Lab. At the far right of the sprite list, move over the **Choose a Backdrop** button and click the magnifying glass." },
      { text: "Choose **Blue Sky**. Do it again and choose **Stars**. Click the **Stage** panel and the **Backdrops** tab to see both." },
      { text: "Click the cat sprite again. In **Looks**, find **switch backdrop to [ v]**." },
      { text: "Build the day-and-night script above. Choose the backdrop names from the drop-downs." },
      { text: "Make the cat react: when the night backdrop comes, it says it is sleepy.", blocks: "when backdrop switches to [Stars v]\nthink [I feel sleepy...] for (2) seconds" },
      { text: "Run it with the green flag and **💾 Save**." },
    ],
    palette: [
      { block: "switch backdrop to [Blue Sky v]", use: "Changes the stage picture." },
      { block: "next backdrop", use: "Goes to the next backdrop in the list." },
      { block: "when backdrop switches to [Stars v]", use: "Starts a script when that backdrop appears." },
    ],
    mistakes: [
      ["The project always starts at night.", "Put **switch backdrop to [Blue Sky v]** right after **when green flag clicked**, so it starts in the morning."],
      ["You cannot find the Backdrops tab.", "Click the **Stage** panel at the right of the sprite list first; the Costumes tab then becomes **Backdrops**."],
    ],
  },
  11: {
    ideas: [
      { h: "How animation works", body: [
        "A cartoon is many pictures shown quickly one after another. In Scratch, switching between **costumes** quickly makes a sprite look as if it is walking, dancing or flying.",
        "The cat has two walking costumes. Switching between them while moving makes it walk.",
      ] },
      { h: "Timing and repeating", body: [
        "Without a pause, Scratch changes costumes too fast to see. **wait (0.2) seconds** slows it down. **repeat (10)** (Control) runs the blocks inside it 10 times, so you do not need to copy the same blocks again and again.",
      ], blocks: "when flag clicked\nrepeat (10)\nnext costume\nmove (10) steps\nwait (0.2) seconds\nend", caption: "Ten small steps, changing costume each time." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Check the cat's costumes in the **Costumes** tab (costume1 and costume2)." },
      { text: "In the **Code** tab, click the orange **Control** circle. Drag **repeat (10)** under **when green flag clicked**. It is shaped like a **C**: blocks go inside its mouth." },
      { text: "Drop **next costume**, **move (10) steps** and **wait (1) seconds** inside the repeat. Change the wait to **0.2**." },
      { text: "Click the green flag. Try waits of 0.1 and 0.5. Which looks most like walking?" },
      { text: "Add **go to x: (-200) y: (0)** before the repeat so the walk always starts on the left.", blocks: "when flag clicked\ngo to x: (-200) y: (0)\nrepeat (20)\nnext costume\nmove (15) steps\nwait (0.2) seconds\nend" },
      { text: "Make a 5–10 second animation and **💾 Save** it." },
    ],
    palette: [
      { block: "next costume", use: "Changes the picture, one frame of the animation." },
      { block: "wait (0.2) seconds", use: "Pauses so the eye can see each frame." },
      { block: "repeat (10)\nend", use: "Runs the blocks inside it a number of times." },
    ],
    mistakes: [
      ["The costumes change but you cannot see it.", "Add **wait (0.2) seconds** inside the repeat."],
      ["The blocks run only once.", "They are under the repeat, not inside it. Drag them into the mouth of the C."],
    ],
  },
  12: {
    ideas: [
      { h: "Plan the story first", body: [
        "A good story has a **beginning** (who, where), a **middle** (what happens) and an **end** (how it finishes). Write it as a short plan or draw it in boxes, like a comic. This is a **storyboard**.",
        "List what you need: sprites (characters), backdrops (scenes), the words each character says, and sounds.",
      ] },
      { h: "Use what you have learnt", body: [
        "**Looks** for talking and costumes, **Motion** for moving, **Sound** for sound effects, **backdrops** for scenes and **Events** to start each part. **wait** blocks make characters take turns.",
      ], blocks: "when flag clicked\nswitch backdrop to [Bedroom 3 v]\nsay [Hi Dog! Want to play?] for (2) seconds\nwait (2) seconds\nsay [Great! Let's go to the park.] for (2) seconds\nswitch backdrop to [Park v]", caption: "Beginning and middle of a two-character story." },
    ],
    steps: [
      { text: "Draw your storyboard: three boxes for beginning, middle and end. Write who speaks and what they say." },
      { text: "Open the Scratch Lab. Add your sprites and backdrops (**Choose a Sprite**, **Choose a Backdrop**)." },
      { text: "For the first character, build the green-flag script with the first backdrop and its lines." },
      { text: "For the second character, use **wait** blocks so it answers after the first character finishes.", blocks: "when flag clicked\nwait (2) seconds\nsay [Yes! I love the park!] for (2) seconds" },
      { text: "Add movement (glide), a sound and the backdrop changes for the middle and the end." },
      { text: "Play the whole story. Fix anything that happens at the wrong time, then **💾 Save** and share it with your teacher." },
    ],
    palette: [
      { block: "switch backdrop to [Park v]", use: "Changes the scene." },
      { block: "say [Hello!] for (2) seconds", use: "Dialogue." },
      { block: "wait (2) seconds", use: "Lets characters take turns." },
      { block: "glide (1) secs to x: (0) y: (0)", use: "Moves a character across the scene." },
      { block: "start sound [Meow v]", use: "Adds a sound effect." },
    ],
    mistakes: [
      ["Characters talk over each other.", "Add up the seconds each one speaks and give the other a **wait** of the same length."],
      ["The story starts in the last scene.", "Set the first backdrop and the sprites' starting places at the top of the green-flag script."],
    ],
  },
};
