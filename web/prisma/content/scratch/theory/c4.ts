import type { ScratchTheory } from "./types";

// Class 4 · Interactive Programming
export const T4: Record<number, ScratchTheory> = {
  1: {
    ideas: [
      { h: "What you already know", body: [
        "A Scratch project has a **stage** (where things happen), **sprites** (the characters) and **scripts** (the blocks that tell each sprite what to do). Scripts start with an **event** hat block and run from top to bottom: a **sequence**.",
        "The most-used blocks come from five colours: **Events** (start), **Motion** (move), **Looks** (talk, costumes), **Sound** (sounds) and **Control** (wait, repeat).",
      ] },
      { h: "Reading a script", body: [
        "To understand any script, read it like a story: *When the green flag is clicked, go to the middle, say “Let's go!”, move 50 steps, change costume and meow.* If you can read it aloud, you can predict what it does.",
      ], blocks: "when flag clicked\ngo to x: (0) y: (0)\nsay [Let's go!] for (1) seconds\nmove (50) steps\nnext costume\nplay sound [Meow v] until done", caption: "Five blocks from four different colours." },
    ],
    steps: [
      { text: "Open the Scratch Lab with **💻 Try it in the Scratch Lab**." },
      { text: "Build the script above. For each block, say which colour (category) it came from." },
      { text: "Click the green flag. Then read the script aloud and check that it did each step in order." },
      { text: "Right-click the script and choose **Duplicate**. Change the copy so it starts with **when [space v] key pressed** instead.", blocks: "when [space v] key pressed\nturn right (15) degrees\nsay [Spin!] for (1) seconds" },
      { text: "Right-click the empty coding area and choose **Clean up Blocks** to tidy your scripts into a neat column." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "when flag clicked", use: "Events: starts the program." },
      { block: "go to x: (0) y: (0)", use: "Motion: places the sprite." },
      { block: "say [Let's go!] for (1) seconds", use: "Looks: speech bubble." },
      { block: "play sound [Meow v] until done", use: "Sound: plays a sound." },
      { block: "wait (1) seconds", use: "Control: a pause." },
    ],
    mistakes: [
      ["A script with no hat block never runs.", "Every script needs an **Events** hat block at the top (or you must click it to run it)."],
      ["Scripts are piled on top of each other and hard to read.", "Right-click the coding area and choose **Clean up Blocks**."],
    ],
  },
  2: {
    ideas: [
      { h: "The stage is a grid", body: [
        "The stage is **480 steps wide** and **360 steps tall**. Every point on it has two numbers: **x** (across) and **y** (up and down). The centre is **x: 0, y: 0**.",
        "x goes from **-240** (left edge) to **240** (right edge). y goes from **-180** (bottom) to **180** (top). Negative x is left of the centre; negative y is below it.",
      ] },
      { h: "Moving to a point", body: [
        "**go to x: () y: ()** jumps straight to a point. **glide (1) secs to x: () y: ()** slides there. **change x by (10)** moves right 10 steps; **change y by (10)** moves up 10 steps.",
        "The sprite's current x and y always show in the sprite information panel, and in the **x position** and **y position** reporters.",
      ], blocks: "when flag clicked\ngo to x: (-100) y: (100)\nwait (1) seconds\ngo to x: (100) y: (100)\nwait (1) seconds\ngo to x: (100) y: (-100)\nwait (1) seconds\ngo to x: (-100) y: (-100)", caption: "Visiting the four corners of a square." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Click **Choose a Backdrop** and pick **Xy-grid**: a backdrop with the x and y numbers drawn on it." },
      { text: "Drag the sprite around the stage and watch **x** and **y** in the sprite panel. Find the centre (0, 0) and each corner." },
      { text: "In **Motion**, the **go to x: y:** block always shows the sprite's current position. Drag the sprite to a place first, then drag the block in: the numbers are already filled in." },
      { text: "Build the four-corner script above. Run it and check that the sprite visits each point." },
      { text: "Change one **go to** to **glide (1) secs to x: y:** and see the difference." },
      { text: "Use **change x by** and **change y by** with arrow keys to move one step at a time.", blocks: "when [up arrow v] key pressed\nchange y by (10)\n\nwhen [down arrow v] key pressed\nchange y by (-10)" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "go to x: (0) y: (0)", use: "Jumps to a point." },
      { block: "glide (1) secs to x: (0) y: (0)", use: "Slides to a point." },
      { block: "change x by (10)", use: "Moves right (or left with a minus number)." },
      { block: "change y by (10)", use: "Moves up (or down with a minus number)." },
      { block: "set x to (0)", use: "Sets only the x position." },
      { block: "(x position)", use: "Reports where the sprite is across." },
    ],
    mistakes: [
      ["The sprite goes down when you wanted up.", "Up is a **positive** y; down is **negative**."],
      ["The sprite disappears off the stage.", "x must stay between -240 and 240, and y between -180 and 180."],
    ],
  },
  3: {
    ideas: [
      { h: "Direction", body: [
        "**Direction** is where a sprite faces. In Scratch, **90** is right, **-90** is left, **0** is up and **180** is down. **move** always goes the way the sprite faces.",
        "**turn right (15) degrees** turns clockwise; **turn left** turns anticlockwise. Four turns of 90 degrees make a full circle (360 degrees).",
      ] },
      { h: "Rotation style", body: [
        "When a sprite faces left, Scratch normally turns its picture **upside down**. The **rotation style** decides this: **all around** (turns fully), **left-right** (only flips to face left or right) or **don't rotate** (never turns its picture).",
        "For a character walking on the ground, **left-right** looks best.",
      ], blocks: "when flag clicked\nset rotation style [left-right v]\nforever\nmove (5) steps\nif on edge, bounce\nend", caption: "Walks back and forth without turning upside down." },
    ],
    steps: [
      { text: "Open the Scratch Lab. In the sprite panel, click the **Direction** box: a dial appears. Drag the arrow and watch the cat turn." },
      { text: "Below the dial are three buttons for the rotation style. Try each one while the cat faces left." },
      { text: "Build the bouncing script above with **set rotation style [left-right v]** (Motion)." },
      { text: "Click the green flag. The cat walks, bounces off the edge and turns round, staying upright." },
      { text: "Change the style to **all around** and run again. What is different?" },
      { text: "Make the sprite face the mouse pointer while it moves.", blocks: "when flag clicked\nforever\npoint towards (mouse-pointer v)\nmove (3) steps\nend" },
      { text: "Click the red stop sign, then **💾 Save**." },
    ],
    palette: [
      { block: "point in direction (90)", use: "Faces a direction." },
      { block: "turn right (15) degrees", use: "Turns clockwise." },
      { block: "turn left (15) degrees", use: "Turns anticlockwise." },
      { block: "set rotation style [left-right v]", use: "Chooses how the picture turns." },
      { block: "if on edge, bounce", use: "Turns back at the edge of the stage." },
      { block: "point towards (mouse-pointer v)", use: "Faces the mouse or another sprite." },
    ],
    mistakes: [
      ["The sprite walks upside down after bouncing.", "Add **set rotation style [left-right v]**."],
      ["The sprite turns but does not go anywhere.", "Turning only changes direction. Add **move** to go forward."],
    ],
  },
  4: {
    ideas: [
      { h: "Control blocks control the flow", body: [
        "**Control** blocks (orange) decide **when** and **how many times** other blocks run. **wait (1) seconds** pauses the script. **repeat (10)** runs the blocks inside it again and again, a set number of times.",
        "A **C-shaped** block like repeat has a mouth: the blocks inside it are repeated; the blocks below it run afterwards.",
      ] },
      { h: "Why waits matter", body: [
        "Computers are fast. Without a wait, a dance with four moves is over in a blink. A short **wait** after each move lets us see it.",
      ], blocks: "when flag clicked\nrepeat (4)\nturn right (15) degrees\nwait (0.3) seconds\nturn left (15) degrees\nwait (0.3) seconds\nend\nsay [Ta-da!] for (2) seconds", caption: "A wiggle dance done four times, then Ta-da." },
    ],
    steps: [
      { text: "Open the Scratch Lab and click the orange **Control** circle." },
      { text: "Drag **repeat (10)** under **when green flag clicked**. Change 10 to **4**." },
      { text: "Inside the repeat put **turn right (15) degrees**, **wait (0.3) seconds**, **turn left (15) degrees**, **wait (0.3) seconds**." },
      { text: "Below the repeat (not inside), add **say [Ta-da!] for (2) seconds**. Run it." },
      { text: "Add more moves to make your own dance: a costume change, a jump (**change y by**) or a sound.", blocks: "when flag clicked\nrepeat (6)\nchange y by (20)\nnext costume\nwait (0.2) seconds\nchange y by (-20)\nwait (0.2) seconds\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "wait (1) seconds", use: "Pauses the script." },
      { block: "repeat (10)\nend", use: "Repeats the blocks inside a set number of times." },
    ],
    mistakes: [
      ["Ta-da! is said after every move.", "The say block is inside the repeat. Move it below the C."],
      ["The dance is too fast to see.", "Add a **wait** after each move."],
    ],
  },
  5: {
    ideas: [
      { h: "Forever means never stop", body: [
        "**forever** repeats the blocks inside it again and again until the program is stopped. It is used for things that should keep happening: a ball that keeps bouncing, a character that follows the mouse, a game that keeps checking for touches.",
        "**repeat (10)** stops after 10 times and then the blocks below it run. **forever** never ends, so **nothing can be snapped below it** (it has no bump at the bottom).",
      ] },
      { h: "Stopping a forever loop", body: [
        "Click the red **stop sign**, or use **stop [all]** (Control) inside the program, for example when the game is over.",
      ], blocks: "when flag clicked\nforever\nmove (3) steps\nif on edge, bounce\nend", caption: "Moves and bounces until you press stop." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the script above using **forever** from Control." },
      { text: "Click the green flag. The sprite never stops. Click the red stop sign to stop it." },
      { text: "Try to snap a block under the forever loop. It will not fit: there is no bottom bump." },
      { text: "Make a spinning windmill with **turn right (5) degrees** inside a forever." },
      { text: "Add a way to stop the program from inside it.", blocks: "when [s v] key pressed\nstop [all v]" },
      { text: "Compare: change **forever** to **repeat (50)**. When does it stop now? **💾 Save**." },
    ],
    palette: [
      { block: "forever\nend", use: "Repeats the blocks inside without end." },
      { block: "repeat (10)\nend", use: "Repeats a fixed number of times, then goes on." },
      { block: "stop [all v]", use: "Stops every script, like the stop sign." },
    ],
    mistakes: [
      ["A block after the loop never runs.", "Nothing can run after **forever**. Put that block before the loop, or use **repeat** instead."],
      ["The program goes on after you wanted it to finish.", "Add **stop [all v]**, or press the red stop sign."],
    ],
  },
  6: {
    ideas: [
      { h: "Spot the repetition", body: [
        "If you see the same blocks copied again and again, a **loop** can do the work. To draw a square, the sprite moves and turns **four times**: instead of eight blocks, use **repeat (4)** with two blocks inside.",
        "Loops make scripts **shorter**, **easier to read** and **easier to change**: to change the side of the square, change one number instead of four.",
      ] },
      { h: "How many times?", body: [
        "Count how many times the pattern happens. A square has 4 sides, a triangle 3, a hexagon 6. For a shape with n sides, turn **360 ÷ n** degrees each time.",
      ], blocks: "when flag clicked\nrepeat (4)\nmove (100) steps\nturn right (90) degrees\nwait (0.5) seconds\nend", caption: "Four sides of a square with one loop." },
    ],
    steps: [
      { text: "Open the Scratch Lab. First build a square the long way: **move (100) steps** and **turn right (90) degrees**, four times each (eight blocks)." },
      { text: "Notice the pattern: the same two blocks are repeated four times." },
      { text: "Now build it again with **repeat (4)** and only two blocks inside. Add **wait (0.5) seconds** inside so you can see each side." },
      { text: "To see the path, add the **Pen**: click **Add Extension** (the blue button at the bottom left), choose **Pen**, then use **pen down** before the loop.", blocks: "when flag clicked\nerase all\ngo to x: (0) y: (0)\npoint in direction (90)\npen down\nrepeat (4)\nmove (100) steps\nturn right (90) degrees\nend\npen up" },
      { text: "Change it to a triangle: **repeat (3)** and **turn right (120) degrees**. **💾 Save**." },
    ],
    palette: [
      { block: "repeat (4)\nend", use: "Repeats the pattern a set number of times." },
      { block: "pen down", use: "Pen extension: draws a line as the sprite moves." },
      { block: "pen up", use: "Stops drawing." },
      { block: "erase all", use: "Clears all drawings." },
    ],
    mistakes: [
      ["The shape does not close.", "Check the turn: the turns must add up to 360 degrees (for example 4 × 90 or 3 × 120)."],
      ["Old lines stay on the stage.", "Start the script with **erase all**."],
    ],
  },
  7: {
    ideas: [
      { h: "Programs that listen", body: [
        "An **interactive** program reacts to the user. The user can press **keys**, **click a sprite** or move the **mouse**. Each action is an **event** that starts a script.",
        "Games use the arrow keys to move a character: right adds to x, left subtracts from x, up adds to y, down subtracts from y.",
      ] },
      { h: "One script for each control", body: [
        "Give each key its own small script. Keep the same step size (for example 10) for all four, so the movement feels even.",
      ], blocks: "when [right arrow v] key pressed\nchange x by (10)\n\nwhen [left arrow v] key pressed\nchange x by (-10)\n\nwhen [up arrow v] key pressed\nchange y by (10)\n\nwhen [down arrow v] key pressed\nchange y by (-10)", caption: "Four arrow-key controls." },
    ],
    steps: [
      { text: "Open the Scratch Lab and choose a sprite to be your character." },
      { text: "In **Events**, drag **when [space v] key pressed** and pick **right arrow**. Snap **change x by (10)** under it." },
      { text: "Right-click the script, choose **Duplicate**, and change the copy to the **left arrow** with **change x by (-10)**. Do the same for up and down." },
      { text: "Add a mouse control: clicking the sprite makes it say something or play a sound.", blocks: "when this sprite clicked\nplay sound [Meow v] until done\nsay [You found me!] for (1) seconds" },
      { text: "Click the stage once, then test all the controls. **💾 Save**." },
    ],
    palette: [
      { block: "when [right arrow v] key pressed", use: "Runs when that key is pressed." },
      { block: "when this sprite clicked", use: "Runs when the sprite is clicked." },
      { block: "change x by (10)", use: "Moves sideways." },
      { block: "change y by (10)", use: "Moves up or down." },
    ],
    mistakes: [
      ["The sprite only moves once per key press, with a jump.", "That is normal for key events. For smooth movement, use **forever** with **key pressed?** (Sensing) — see the next chapter."],
      ["Two keys do the same thing.", "Check each hat block's drop-down: each script needs a different key."],
    ],
  },
  8: {
    ideas: [
      { h: "Sensing asks questions", body: [
        "**Sensing** blocks (light blue) let a sprite notice things: Is it **touching** another sprite or the edge? Is a **key pressed**? Where is the **mouse**?",
        "Many sensing blocks are **hexagons**: they are yes/no questions (true or false). They fit into the hexagon holes of **if**, **wait until** and **repeat until**.",
      ] },
      { h: "Checking all the time", body: [
        "A question is answered only at the moment the block runs. To notice a touch **whenever** it happens, put the check inside a **forever** loop so it is asked many times every second.",
      ], blocks: "when flag clicked\nforever\npoint towards (mouse-pointer v)\nmove (4) steps\nif <touching (Cat v)?> then\nsay [Caught you!] for (1) seconds\nend\nend", caption: "Follows the mouse and notices when it touches Cat." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Add a second sprite (for example **Dog1**). The cat stays as it is." },
      { text: "Select the dog. In **Control**, drag **forever** and put **if < > then** inside it." },
      { text: "In **Sensing**, drag **touching (mouse-pointer v)?** into the hexagon hole of the if. Change the drop-down to **Cat**." },
      { text: "Inside the if, put **say [Caught you!] for (1) seconds**. Above the if, inside the forever, put **point towards (mouse-pointer v)** and **move (4) steps**." },
      { text: "Run it and move the mouse near the cat. Try smooth movement with **key pressed?**.", blocks: "when flag clicked\nforever\nif <key (right arrow v) pressed?> then\nchange x by (5)\nend\nif <key (left arrow v) pressed?> then\nchange x by (-5)\nend\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "<touching (mouse-pointer v)?>", use: "True when touching the mouse, the edge or a chosen sprite." },
      { block: "<touching color [#ff0000]?>", use: "True when touching that colour." },
      { block: "<key (space v) pressed?>", use: "True while that key is held down." },
      { block: "<mouse down?>", use: "True while the mouse button is held down." },
      { block: "(mouse x)", use: "The mouse's x position." },
      { block: "(distance to (mouse-pointer v))", use: "How far away the mouse or a sprite is." },
    ],
    mistakes: [
      ["The touch is noticed only sometimes.", "Put the **if** inside a **forever** loop so it is checked all the time."],
      ["The hexagon block will not fit.", "Hexagon blocks fit only into hexagon holes, such as the one in **if < > then**."],
    ],
  },
  9: {
    ideas: [
      { h: "Asking the user", body: [
        "**ask [What is your name?] and wait** (Sensing) shows a question and a typing box at the bottom of the stage. The script **waits** until the user types and presses Enter (or clicks the tick).",
        "What the user typed is kept in the **answer** reporter (a round block). You can use **answer** in other blocks, like say.",
      ] },
      { h: "Joining words", body: [
        "**join [Hello, ] (answer)** (Operators) sticks two pieces of text together, so the sprite can say “Hello, Riya”. Remember the **space** after the comma, or the words run together.",
        "Each new **ask** replaces the old answer, so use it before asking again.",
      ], blocks: "when flag clicked\nask [What is your name?] and wait\nsay (join [Hello, ] (answer)) for (2) seconds", caption: "A personal greeting." },
    ],
    steps: [
      { text: "Open the Scratch Lab. In **Sensing**, drag **ask [What's your name?] and wait** under **when green flag clicked**." },
      { text: "In **Looks**, add **say [Hello!] for (2) seconds**." },
      { text: "In **Operators**, drag **join [apple] [banana]** into the white box of the say block. Type **Hello,** (with a space) in the first box." },
      { text: "Drag the **answer** reporter (Sensing) into the second box of join. Run it and type your name." },
      { text: "Ask a second question and use the new answer.", blocks: "when flag clicked\nask [What is your name?] and wait\nsay (join [Hello, ] (answer)) for (2) seconds\nask [What is your favourite colour?] and wait\nsay (join (answer) [ is a lovely colour!]) for (2) seconds" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "ask [What is your name?] and wait", use: "Asks a question and waits for the answer." },
      { block: "(answer)", use: "What the user typed last." },
      { block: "(join [Hello, ] (answer))", use: "Joins two pieces of text." },
    ],
    mistakes: [
      ["The sprite says “Hello,Riya” with no space.", "Type a space after the comma inside the join box."],
      ["The sprite says “answer” instead of the name.", "Use the round **answer** reporter, not the typed word."],
    ],
  },
  10: {
    ideas: [
      { h: "If something is true, do something", body: [
        "**if < > then** (Control) runs the blocks inside it **only when** the condition is true. If it is false, those blocks are skipped and the script goes on below.",
        "The condition is a hexagon block, such as **touching?**, **key pressed?** or a comparison like **(answer) = [7]** from Operators.",
      ] },
      { h: "Comparing answers", body: [
        "**< ( ) = ( ) >** checks whether two things are equal. It ignores capital letters: “Seven” = “seven”. **>** and **<** check bigger and smaller numbers.",
      ], blocks: "when flag clicked\nask [What is 3 + 4?] and wait\nif <(answer) = [7]> then\nsay [Correct!] for (2) seconds\nplay sound [Pop v] until done\nend", caption: "Praise only for the right answer." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build **when green flag clicked** and **ask [What is 3 + 4?] and wait**." },
      { text: "In **Control**, drag **if < > then** under the ask." },
      { text: "In **Operators**, drag **( ) = (50)** into the hexagon hole. Put **answer** in the left box and type **7** in the right box." },
      { text: "Inside the if, add **say [Correct!] for (2) seconds** and a sound. Test with 7 and with a wrong answer." },
      { text: "Make a character react to two situations with two ifs.", blocks: "when flag clicked\nforever\nif <touching (edge v)?> then\nsay [Oops, the edge!] for (1) seconds\nend\nif <touching (mouse-pointer v)?> then\nsay [That tickles!] for (1) seconds\nend\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "if <> then\nend", use: "Runs the blocks inside only if the condition is true." },
      { block: "<(answer) = [7]>", use: "True when both sides are equal." },
      { block: "<(answer) > (50)>", use: "True when the left number is bigger." },
      { block: "<(answer) < (50)>", use: "True when the left number is smaller." },
    ],
    mistakes: [
      ["“Correct!” is said even for wrong answers.", "The say block is below the if, not inside it."],
      ["The right answer is not accepted.", "Check for spaces typed in the compare box: “7 ” is not “7”."],
    ],
  },
  11: {
    ideas: [
      { h: "Sprites can send messages", body: [
        "A **broadcast** is like ringing a bell that every sprite can hear. One sprite **broadcasts** a message, and every script that starts with **when I receive** that message runs.",
        "Messages let sprites take turns without counting seconds, and let one part of a project start another part (a new scene, a game over screen).",
      ] },
      { h: "Naming messages", body: [
        "Give each message a clear name, like **dog's turn** or **game over**. Choose **New message** in the drop-down to make one. **broadcast and wait** waits until all the receiving scripts have finished.",
      ], blocks: "when flag clicked\nsay [Hi Dog!] for (2) seconds\nbroadcast [dog's turn v]\n\nwhen I receive [dog's turn v]\nsay [Woof! Hi Cat!] for (2) seconds", caption: "The cat speaks, then tells the dog it is its turn." },
    ],
    steps: [
      { text: "Open the Scratch Lab and add a second sprite (**Dog1**)." },
      { text: "Select the cat. Build **when green flag clicked** and **say [Hi Dog!] for (2) seconds**." },
      { text: "In **Events**, drag **broadcast [message1 v]** under it. Click the drop-down, choose **New message** and type **dog's turn**." },
      { text: "Select the dog. Drag **when I receive [dog's turn v]** and add **say [Woof! Hi Cat!] for (2) seconds**." },
      { text: "Continue the conversation: the dog broadcasts **cat's turn**, and the cat answers.", blocks: "when I receive [cat's turn v]\nsay [Let's play!] for (2) seconds" },
      { text: "Run it and **💾 Save**." },
    ],
    palette: [
      { block: "broadcast [dog's turn v]", use: "Sends a message to all sprites." },
      { block: "broadcast [dog's turn v] and wait", use: "Sends a message and waits for the replies to finish." },
      { block: "when I receive [dog's turn v]", use: "Starts a script when the message arrives." },
    ],
    mistakes: [
      ["The dog never answers.", "The receive block is in the wrong sprite, or the message names are different. Check both drop-downs."],
      ["Both sprites talk at once.", "Broadcast **after** the say block finishes (use **say for 2 seconds**, not plain **say**)."],
    ],
  },
  12: {
    ideas: [
      { h: "Stories where the reader chooses", body: [
        "In an **interactive story**, the reader makes a choice and the story changes. Plan it as a tree: the beginning, a **question**, and a different scene for each answer.",
        "Use **ask and wait** for the choice, **if** to check the answer, and **broadcast** to start the right scene.",
      ] },
      { h: "Organising scenes", body: [
        "Give each scene its own message (**beach scene**, **forest scene**). The stage switches the backdrop and each sprite reacts with **when I receive**. Keep each scene's scripts together so you can find them.",
      ], blocks: "when flag clicked\nask [Shall we go to the beach or the forest?] and wait\nif <(answer) = [beach]> then\nbroadcast [beach scene v]\nend\nif <(answer) = [forest]> then\nbroadcast [forest scene v]\nend", caption: "The reader's answer picks the scene." },
    ],
    steps: [
      { text: "Plan your story tree on paper: the start, the question, and what happens for each answer." },
      { text: "Open the Scratch Lab. Add the backdrops for every scene and your characters." },
      { text: "Build the choice script above in the main character." },
      { text: "Click the **Stage** and add a receive script for each scene that switches the backdrop.", blocks: "when I receive [beach scene v]\nswitch backdrop to [Beach Malibu v]" },
      { text: "For each character, add **when I receive** scripts to say and do the right things in each scene." },
      { text: "Test every path, including a wrong answer (what if the reader types *mountain*?). Add a friendly message for it, then **💾 Save**." },
    ],
    palette: [
      { block: "ask [Beach or forest?] and wait", use: "Gets the reader's choice." },
      { block: "if <(answer) = [beach]> then\nend", use: "Checks the choice." },
      { block: "broadcast [beach scene v]", use: "Starts the chosen scene." },
      { block: "when I receive [beach scene v]", use: "Each sprite's part in a scene." },
      { block: "switch backdrop to [Beach Malibu v]", use: "Changes the scene picture." },
    ],
    mistakes: [
      ["Nothing happens when the reader types an answer.", "The answer must match exactly what you test (beach, not beaches). Tell the reader what to type."],
      ["Scenes mix together.", "At the start of each scene, hide sprites that do not belong in it."],
    ],
  },
};
