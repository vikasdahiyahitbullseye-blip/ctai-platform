import type { ScratchTheory } from "./types";

// Class 6 · Programming Concepts
export const T6: Record<number, ScratchTheory> = {
  1: {
    ideas: [
      { h: "Four ways to think like a programmer", body: [
        "**Decomposition**: break a big problem into small parts (a maze game = player movement + walls + goal + timer). **Pattern recognition**: notice what repeats (all four arrow keys work the same way). **Abstraction**: keep only what matters (the maze walls are just one colour to touch). **Algorithms**: write the steps for each part.",
        "Planning each part separately means each part is small enough to build and test on its own.",
      ] },
      { h: "Abstraction in Scratch", body: [
        "Instead of checking every wall sprite, draw all the walls in **one colour** on the backdrop and check **touching color?**. One block handles every wall. That is abstraction: ignoring details that do not matter.",
      ], blocks: "when [right arrow v] key pressed\nchange x by (5)\nif <touching color [#0000ff]?> then\nchange x by (-5)\nend", caption: "Move right, but step back if you hit a blue wall." },
    ],
    steps: [
      { text: "Make a decomposition map on paper: write **Maze game** in the middle and branch out into its parts (player, walls, goal, timer, win message)." },
      { text: "Open the Scratch Lab. Click the **Stage**, open the **Backdrops** tab and draw a maze with the **rectangle** or **line** tool in one colour (blue)." },
      { text: "Select a small player sprite (set **Size** to about 30). Build the right-arrow script above." },
      { text: "To pick the wall colour in **touching color [ ]?**, click its colour box, then click the **eyedropper** and click a wall on the stage." },
      { text: "Spot the pattern: duplicate the script for left, up and down, changing only the key and the numbers.", blocks: "when [up arrow v] key pressed\nchange y by (5)\nif <touching color [#0000ff]?> then\nchange y by (-5)\nend" },
      { text: "Add a goal sprite and a win message. **💾 Save**.", blocks: "when flag clicked\nwait until <touching (Goal v)?>\nsay [You escaped the maze!] for (2) seconds" },
    ],
    palette: [
      { block: "<touching color [#0000ff]?>", use: "True when touching that colour (all walls at once)." },
      { block: "change x by (5)", use: "One step of movement." },
      { block: "wait until <touching (Goal v)?>", use: "Waits for the goal." },
    ],
    mistakes: [
      ["The player walks through walls.", "The colour in the block does not match the wall exactly. Pick it with the eyedropper."],
      ["The player gets stuck in a wall.", "Step back by the same amount you moved (**+5** then **-5**)."],
    ],
  },
  2: {
    ideas: [
      { h: "Smooth movement through points", body: [
        "A **route** is a list of points (waypoints) to visit. **glide (1) secs to x: y:** slides smoothly from where the sprite is to the next point. Several glides one after another make a path.",
        "The **time** sets the speed: the same distance in less time means faster.",
      ] },
      { h: "Staying on the stage", body: [
        "x stays between -240 and 240 and y between -180 and 180. **if on edge, bounce** turns a moving sprite back at the edge. **point towards** turns a sprite to face the next target.",
      ], blocks: "when flag clicked\ngo to x: (-180) y: (-120)\nglide (1) secs to x: (-60) y: (80)\nglide (1) secs to x: (80) y: (-40)\nglide (1) secs to x: (180) y: (120)", caption: "Three glides make a zig-zag route." },
    ],
    steps: [
      { text: "Choose the **Xy-grid** backdrop and plan four waypoints. Write their x and y." },
      { text: "Open the Scratch Lab. Start with **go to x: y:** for the first point." },
      { text: "Add one **glide (1) secs to x: y:** for each next point. Tip: drag the sprite to the point first; the glide block in the palette fills in its position." },
      { text: "Run it. Change one time to 0.5 and see that part go faster." },
      { text: "Make the sprite face each way it travels with a rotation style.", blocks: "when flag clicked\nset rotation style [left-right v]\ngo to x: (-180) y: (0)\npoint in direction (90)\nglide (2) secs to x: (180) y: (0)\npoint in direction (-90)\nglide (2) secs to x: (-180) y: (0)" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "glide (1) secs to x: (0) y: (0)", use: "Slides to a point in a set time." },
      { block: "glide (1) secs to (random position v)", use: "Slides to a random place or the mouse." },
      { block: "point towards (mouse-pointer v)", use: "Faces a target." },
      { block: "set rotation style [left-right v]", use: "Keeps the picture upright." },
      { block: "if on edge, bounce", use: "Turns back at the edge." },
    ],
    mistakes: [
      ["The route starts from wherever the sprite was left.", "Put **go to x: y:** for the first point at the start."],
      ["The sprite moves backwards with its face pointing the wrong way.", "Use **point in direction** before each glide, with rotation style left-right."],
    ],
  },
  3: {
    ideas: [
      { h: "A loop inside a loop", body: [
        "A **nested loop** is a loop inside another loop. The **inner** loop runs completely **every time** the outer loop goes round once.",
        "If the outer loop repeats 3 times and the inner loop repeats 4 times, the blocks in the inner loop run **3 × 4 = 12** times. This is how grids are made: rows (outer) of columns (inner).",
      ] },
      { h: "Drawing a grid", body: [
        "With the **Pen** extension, **stamp** prints a copy of the sprite's picture on the stage. The inner loop stamps one row; the outer loop moves down to the next row.",
      ], blocks: "when flag clicked\nerase all\ngo to x: (-150) y: (100)\nrepeat (3)\nrepeat (4)\nstamp\nchange x by (80)\nend\nset x to (-150)\nchange y by (-80)\nend", caption: "3 rows × 4 stamps = 12 stamps." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Add the **Pen** extension (**Add Extension** button at the bottom left → **Pen**)." },
      { text: "Set the sprite **Size** to about 40 so 4 fit in a row." },
      { text: "Build the **inner** loop first: **repeat (4)** with **stamp** and **change x by (80)**. Test it: one row." },
      { text: "Now drag a **repeat (3)** around it. After the inner loop (still inside the outer), add **set x to (-150)** and **change y by (-80)**." },
      { text: "Before running, predict how many stamps you will see. Run and count." },
      { text: "Draw a ring of squares with nested loops.", blocks: "when flag clicked\nerase all\npen down\nrepeat (8)\nrepeat (4)\nmove (50) steps\nturn right (90) degrees\nend\nturn right (45) degrees\nend\npen up" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "repeat (3)\nrepeat (4)\nend\nend", use: "A nested loop: the inner one runs fully each time." },
      { block: "stamp", use: "Pen: prints the sprite's picture." },
      { block: "set x to (-150)", use: "Goes back to the start of the row." },
    ],
    mistakes: [
      ["All the stamps are in one long row.", "The **set x** and **change y** blocks are missing or are inside the inner loop. Put them after the inner loop."],
      ["You expected 7 stamps and got 12.", "Repetitions multiply: 3 × 4 = 12, not 3 + 4."],
    ],
  },
  4: {
    ideas: [
      { h: "Rules with several conditions", body: [
        "Real rules often have more than one condition. **and** needs all of them true; **or** needs at least one; **not** reverses one. You can put **and** and **or** inside each other to build longer rules.",
        "Accepting “7” **or** “seven” is an **or** rule. Entering a ride if you are tall enough **and** have a ticket is an **and** rule.",
      ] },
      { h: "Testing rules", body: [
        "List test cases for every combination and the result you expect. Run each one. If one gives the wrong result, the rule has a mistake.",
      ], blocks: "when flag clicked\nask [How many days in a week?] and wait\nif <<(answer) = [7]> or <(answer) = [seven]>> then\nsay [Correct!] for (2) seconds\nelse\nsay [Try again.] for (2) seconds\nend", caption: "Two right answers accepted with or." },
    ],
    steps: [
      { text: "Write your rule in words, for example: *You can ride if age > 9 and height > 120*." },
      { text: "Open the Scratch Lab. Ask for the age and store it in a variable **age**; ask for the height and store it in **height**." },
      { text: "Build **if < > then else** with **< > and < >** inside. Put **(age) > (9)** and **(height) > (120)** in the two holes." },
      { text: "Write a test table with four rows (both true, only age, only height, neither) and test each one." },
      { text: "Add a special pass with **or**.", blocks: "when flag clicked\nif <<<(age) > (9)> and <(height) > (120)>> or <(pass) = [VIP]>> then\nsay [Enjoy the ride!] for (2) seconds\nelse\nsay [Sorry, not today.] for (2) seconds\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "<<> and <>>", use: "All conditions true." },
      { block: "<<> or <>>", use: "At least one true." },
      { block: "<not <>>", use: "Reverses a condition." },
      { block: "if <> then\nelse\nend", use: "Acts on the rule." },
    ],
    mistakes: [
      ["Building and and or together gives strange results.", "Check which block is inside which. The innermost block is worked out first."],
      ["The rule passes a case it should not.", "Test the edge values (age exactly 9 or 10) and use the right comparison."],
    ],
  },
  5: {
    ideas: [
      { h: "Messages control scenes", body: [
        "In bigger projects, **broadcast** messages act like a director: “scene 1, action!”. Each sprite has **when I receive** scripts for each scene it is in.",
        "**broadcast and wait** waits until every script started by that message has finished. That lets the stage play scene 1, then scene 2, in order.",
      ] },
      { h: "Start, pause and end", body: [
        "Use clear message names: **start game**, **pause**, **game over**. One message can start scripts in many sprites at the same time, which keeps them in step.",
      ], blocks: "when flag clicked\nswitch backdrop to [Bedroom 3 v]\nbroadcast [scene 1 v] and wait\nswitch backdrop to [Park v]\nbroadcast [scene 2 v] and wait\nbroadcast [the end v]", caption: "The stage directs the scenes in order." },
    ],
    steps: [
      { text: "Plan the scenes: list what happens in each and which sprites take part." },
      { text: "Open the Scratch Lab. Click the **Stage** and build the director script above. Make each message with **New message**." },
      { text: "For each sprite, add **when I receive [scene 1 v]** with its part of the scene." },
      { text: "Make sprites that are not in a scene hide, and show when their scene starts.", blocks: "when I receive [scene 2 v]\nshow\nglide (2) secs to x: (0) y: (-50)\nsay [What a lovely park!] for (2) seconds\n\nwhen I receive [the end v]\nhide" },
      { text: "Add a pause key that stops the moving scripts but not the director." },
      { text: "Run it and **💾 Save**." },
    ],
    palette: [
      { block: "broadcast [scene 1 v] and wait", use: "Plays a scene and waits for it to finish." },
      { block: "broadcast [the end v]", use: "Sends a message and carries on." },
      { block: "when I receive [scene 1 v]", use: "A sprite's part in a scene." },
      { block: "stop [other scripts in sprite v]", use: "Stops the sprite's other scripts." },
    ],
    mistakes: [
      ["Scene 2 starts before scene 1 is over.", "Use **broadcast and wait**, and make sure scene 1's scripts end (no forever loops)."],
      ["A sprite from scene 1 is still there in scene 2.", "Hide it at the start of scene 2 or at the end of scene 1."],
    ],
  },
  6: {
    ideas: [
      { h: "Making and managing clones", body: [
        "Clones let one sprite become many objects. The parent makes clones (**create clone of**), each clone runs **when I start as a clone**, and each clone removes itself with **delete this clone**.",
        "Control **how many** clones exist with a **repeat** (for example 20) instead of forever, and control their **lifetime** with a timer or a condition.",
      ] },
      { h: "Giving each clone something different", body: [
        "Use **pick random** in the clone script so each clone starts at a different place, size or speed.",
      ], blocks: "when flag clicked\nhide\nrepeat (20)\ncreate clone of (myself v)\nwait (pick random (0.3) to (1)) seconds\nend\n\nwhen I start as a clone\ngo to x: (pick random (-220) to (220)) y: (pick random (-150) to (150))\nset size to (pick random (30) to (80)) %\nshow\nwait (3) seconds\ndelete this clone", caption: "20 stars, each a different size, each lasting 3 seconds." },
    ],
    steps: [
      { text: "Open the Scratch Lab with a sprite such as **Star**." },
      { text: "Build the parent script: **hide**, then **repeat (20)** with **create clone of (myself v)** and a random wait." },
      { text: "Build the clone script: random position and size with **pick random**, **show**, wait 3 seconds, **delete this clone**." },
      { text: "Run it and count the stars. Change 20 to 50." },
      { text: "Make clones disappear when clicked instead of after 3 seconds.", blocks: "when this sprite clicked\nchange [score v] by (1)\ndelete this clone" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "create clone of (myself v)", use: "Makes a copy." },
      { block: "when I start as a clone", use: "Each copy's own script." },
      { block: "delete this clone", use: "Ends a copy's life." },
      { block: "(pick random (30) to (80))", use: "A different value for each clone." },
    ],
    mistakes: [
      ["Clicking the parent sprite also scores.", "Hide the parent. Only clones should be clickable."],
      ["Hundreds of clones pile up and the game slows.", "Use **repeat** or a limit, and delete clones when they are done."],
    ],
  },
  7: {
    ideas: [
      { h: "Who can use a variable?", body: [
        "When you make a variable, Scratch asks: **For all sprites** or **For this sprite only**. A variable for all sprites is **global**: every sprite and the stage share one value (like the score).",
        "A variable **for this sprite only** is **local**: each sprite, and **each clone**, has its own copy. This is perfect for things like each enemy's own speed or health.",
      ] },
      { h: "Local variables and clones", body: [
        "When a clone is made, it gets its own copy of the sprite's local variables. Setting **my speed** in one clone does not change the others.",
      ], blocks: "when I start as a clone\nset [my speed v] to (pick random (2) to (8))\nforever\nmove (my speed) steps\nif on edge, bounce\nend", caption: "Every clone moves at its own speed." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make **score** with **For all sprites**." },
      { text: "Make **my speed** with **For this sprite only**. In the Variables list, local variables show the sprite name in their monitor." },
      { text: "Build a parent script that makes 5 clones, and the clone script above." },
      { text: "Run it: each clone moves at a different speed." },
      { text: "Try making **my speed** for all sprites instead (delete and remake it). Now all clones share one speed. Change it back." },
      { text: "Give each clone its own lives and remove it when they run out.", blocks: "when I start as a clone\nset [my lives v] to (3)\nforever\nif <touching (Ball v)?> then\nchange [my lives v] by (-1)\nwait (0.5) seconds\nend\nif <(my lives) < (1)> then\ndelete this clone\nend\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "set [my speed v] to (5)", use: "Sets a variable (local or global)." },
      { block: "change [score v] by (1)", use: "Changes a shared value." },
      { block: "(my speed)", use: "This sprite's or clone's own value." },
    ],
    mistakes: [
      ["All clones change speed together.", "The variable is for all sprites. Remake it as **For this sprite only**."],
      ["Another sprite cannot see the score.", "The score was made for this sprite only. Make it for all sprites."],
    ],
  },
  8: {
    ideas: [
      { h: "A list holds many values", body: [
        "A **list** is like a variable that holds many values in order, such as a shopping list. Each value is an **item**, and each item has a number: item 1, item 2 and so on.",
        "Use a list when you have many values of the same kind: names, words for a game, high scores.",
      ] },
      { h: "Making and reading lists", body: [
        "Click **Make a List** in Variables. **add [thing] to [list]** puts a new item at the end. **item (1) of [list]** reads an item. **length of [list]** tells how many items there are. The list shows on the stage like a table.",
      ], blocks: "when flag clicked\ndelete all of [words v]\nrepeat (5)\nask [Type a word] and wait\nadd (answer) to [words v]\nend\nsay (join [First: ] (item (1) of [words v])) for (2) seconds", caption: "Collect five words, then read the first one." },
    ],
    steps: [
      { text: "Open the Scratch Lab. In **Variables**, click **Make a List**, name it **words** and click OK. An empty list box appears on the stage." },
      { text: "Build **delete all of [words v]** first, so the list is empty each time." },
      { text: "Add **repeat (5)** with **ask** and **add (answer) to [words v]** inside. Run it and watch the list fill up." },
      { text: "Read items back with **item ( ) of [words v]**. Say the first and the last.", blocks: "when flag clicked\nsay (join [Last: ] (item (length of [words v]) of [words v])) for (2) seconds" },
      { text: "Say a random word from the list.", blocks: "when [space v] key pressed\nsay (item (pick random (1) to (length of [words v])) of [words v]) for (2) seconds" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "add [thing] to [words v]", use: "Adds an item at the end." },
      { block: "(item (1) of [words v])", use: "Reads one item." },
      { block: "(length of [words v])", use: "How many items." },
      { block: "delete all of [words v]", use: "Empties the list." },
      { block: "show list [words v]", use: "Shows the list on the stage." },
    ],
    mistakes: [
      ["The list gets longer every time you run.", "Start with **delete all of [words v]**."],
      ["“item 6 of words” says nothing.", "There are only 5 items. Check **length of** first."],
    ],
  },
  9: {
    ideas: [
      { h: "Changing lists", body: [
        "Lists can change while the program runs: **insert [thing] at (1) of** puts an item at a place and pushes the rest down; **replace item (1) of [list] with [thing]** changes one item; **delete (1) of [list]** removes one.",
        "Item numbers move when you insert or delete: after deleting item 2, the old item 3 becomes item 2.",
      ] },
      { h: "Searching", body: [
        "**[list] contains [thing]?** is true if the item is in the list. **item # of [thing] in [list]** gives its position (0 if it is not there).",
      ], blocks: "when flag clicked\nask [Check a word:] and wait\nif <[words v] contains (answer)?> then\nsay (join [Found at position ] (item # of (answer) in [words v])) for (2) seconds\nelse\nsay [Not in the list.] for (2) seconds\nend", caption: "Search a list and report where the word is." },
    ],
    steps: [
      { text: "Open the Scratch Lab with the **words** list from the last chapter (or fill it again)." },
      { text: "Build the search script above. Test a word that is in the list and one that is not." },
      { text: "Add a script that **inserts** a word at the start and **replaces** the last one.", blocks: "when [i v] key pressed\ninsert [apple] at (1) of [words v]\nreplace item (length of [words v]) of [words v] with [zebra]" },
      { text: "Add a script that removes a word the user types, if it is there.", blocks: "when [d v] key pressed\nask [Which word to remove?] and wait\nif <[words v] contains (answer)?> then\ndelete (item # of (answer) in [words v]) of [words v]\nend" },
      { text: "Watch the list on the stage change after each key. **💾 Save**." },
    ],
    palette: [
      { block: "insert [thing] at (1) of [words v]", use: "Puts an item at a position." },
      { block: "replace item (1) of [words v] with [thing]", use: "Changes one item." },
      { block: "delete (1) of [words v]", use: "Removes one item." },
      { block: "<[words v] contains [thing]?>", use: "Is the item in the list?" },
      { block: "(item # of [thing] in [words v])", use: "Where it is (0 if missing)." },
    ],
    mistakes: [
      ["The wrong item is deleted.", "Item numbers change after insert or delete. Find the position again with **item # of**."],
      ["“Apple” is not found but “apple” is in the list.", "contains ignores capitals, but extra spaces matter. Check for spaces."],
    ],
  },
  10: {
    ideas: [
      { h: "Your own blocks", body: [
        "**My Blocks** lets you make a new block that does a job, like **jump**. You write its steps once under a **define** hat block, then use the new block anywhere, as many times as you like.",
        "Custom blocks make scripts shorter and clearer, and when you change the definition, every use changes too.",
      ] },
      { h: "Inputs", body: [
        "A custom block can have **inputs**, such as **jump (height)**. Inside the definition, the input is a round reporter you can drag into blocks. Each time the block is used, you can give a different height.",
      ], blocks: "define jump (height)\nrepeat (10)\nchange y by ((height) / (10))\nend\nrepeat (10)\nchange y by ((0) - ((height) / (10)))\nend\n\nwhen [space v] key pressed\njump (80)", caption: "A jump block used with height 80." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Click the pink **My Blocks** circle and **Make a Block**." },
      { text: "Type **jump**, then click **Add an input number or text** and name it **height**. Click **OK**. A **define jump (height)** hat appears." },
      { text: "Under **define**, build the two repeat loops above. Drag the **height** reporter from the define block into the division." },
      { text: "Drag the new **jump ( )** block from the palette into a **when [space v] key pressed** script and type 80." },
      { text: "Use the same block with different heights.", blocks: "define jump (height)\nchange y by (height)\nwait (0.3) seconds\nchange y by ((0) - (height))\n\nwhen flag clicked\njump (40)\njump (80)\njump (120)" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "define jump (height)", use: "The definition: what the block does." },
      { block: "((height) / (10))", use: "Using the input inside the definition." },
    ],
    mistakes: [
      ["The custom block does nothing.", "The define block is empty, or the blocks are not attached under it."],
      ["The input cannot be dragged into another sprite's script.", "Custom blocks belong to one sprite. Make it in the sprite that uses it."],
    ],
  },
  11: {
    ideas: [
      { h: "Bugs and debugging", body: [
        "A **bug** is a mistake that makes a program do the wrong thing. **Debugging** is finding and fixing it. Most bugs are **logic errors**: the blocks fit together, but they do not do what you meant.",
        "Common bugs: a block in the wrong order, a block outside a loop, a variable never reset, a wrong number, a condition that is never true.",
      ] },
      { h: "A debugging method", body: [
        "1. **Reproduce**: make the bug happen again. 2. **Look**: show variables on the stage and add **say** blocks to see values. 3. **Change one thing** at a time. 4. **Retest**. 5. **Record** the bug, its cause and the fix.",
      ], blocks: "when flag clicked\nset [score v] to (0)\nforever\nif <touching (Apple v)?> then\nchange [score v] by (1)\nwait (0.5) seconds\nend\nend", caption: "Fixed: without the wait, one touch scored many points." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the apple script without the **wait (0.5) seconds** and touch the apple once. The score jumps by many points: a bug." },
      { text: "Reproduce it: touch the apple again and watch the score monitor." },
      { text: "Find the cause: the forever loop checks many times a second, and the touch lasts for many checks." },
      { text: "Change one thing: add **wait (0.5) seconds** inside the if (or move the apple away). Retest." },
      { text: "Use a say block to see values while the program runs.", blocks: "when flag clicked\nforever\nsay (join [x: ] (x position))\nend" },
      { text: "Write a bug report: *bug, cause, fix, retest result*. Then **💾 Save**." },
    ],
    palette: [
      { block: "say (join [x: ] (x position))", use: "Shows a value while you debug." },
      { block: "show variable [score v]", use: "Watch a variable change." },
      { block: "wait (0.5) seconds", use: "Slows things down so you can see them." },
    ],
    mistakes: [
      ["You changed five things and now nothing works.", "Change **one thing at a time** and test after each change."],
      ["The bug happens only sometimes.", "Write down exactly what you did each time until you find the steps that cause it."],
    ],
  },
  12: {
    ideas: [
      { h: "The parts of a game", body: [
        "**Lives** (chances), **levels** (harder stages), **collision** (what happens when things touch), a **timer** (time limit) and **win/lose states** make a game feel complete.",
        "A **state** is the stage the game is in: **start** (title screen), **play**, **win** or **game over**. Each state shows different things and listens to different keys.",
      ] },
      { h: "Levels", body: [
        "Store the level in a variable. When the player reaches a target, add 1 to the level, broadcast **next level** and make the game harder (faster enemies, less time).",
      ], blocks: "when flag clicked\nset [level v] to (1)\nset [score v] to (0)\nforever\nif <(score) > (((level) * (10)) - (1))> then\nchange [level v] by (1)\nbroadcast [next level v]\nend\nend", caption: "Every 10 points, go up a level." },
    ],
    steps: [
      { text: "Open the Scratch Lab with a game you have made (or a new catch game). Make **level**, **lives** and **state** variables." },
      { text: "Make a **Start** backdrop with the game name and \"Press space to play\"." },
      { text: "On the stage, build the states.", blocks: "when flag clicked\nset [state v] to [start]\nswitch backdrop to [Start v]\nwait until <key (space v) pressed?>\nset [state v] to [play]\nbroadcast [start game v]" },
      { text: "Build the level-up script above. In the enemy sprite, use **when I receive [next level v]** to speed up." },
      { text: "Add the lose state: when lives reach 0, set state to **game over**, switch to a Game Over backdrop and stop the game." },
      { text: "Test each state in order and **💾 Save**." },
    ],
    palette: [
      { block: "set [state v] to [play]", use: "Records which state the game is in." },
      { block: "broadcast [next level v]", use: "Tells all sprites a new level started." },
      { block: "change [lives v] by (-1)", use: "Loses a life." },
      { block: "<(lives) < (1)>", use: "The game-over check." },
    ],
    mistakes: [
      ["Enemies move on the start screen.", "Start enemy movement only **when I receive [start game v]**."],
      ["The level goes up many times at once.", "Check the score against the level target, as above, so it rises only once per target."],
    ],
  },
  13: {
    ideas: [
      { h: "Plan the project", body: [
        "**Requirements** say what the project must do (the player can move, score, and win). A **storyboard** sketches each screen. The **algorithm** gives the steps for each part. **Assets** are the sprites, backdrops and sounds you need. **Milestones** are checkpoints with dates.",
        "A design sheet keeps all of this on one page, so you can check your progress.",
      ] },
      { h: "Building in milestones", body: [
        "Milestone 1: sprites and controls. Milestone 2: the main rule (scoring). Milestone 3: win/lose. Milestone 4: sounds and polish. Save a working version at each milestone.",
      ], blocks: "when flag clicked\nset [score v] to (0)\nsay [Milestone 1: the player can move.] for (2) seconds", caption: "A note at the start reminds you which milestone you are on." },
    ],
    steps: [
      { text: "Fill in the design sheet: title, purpose, users, requirements, storyboard, algorithm, assets list, milestones." },
      { text: "Open the Scratch Lab. Add every asset from your list: **Choose a Sprite**, **Choose a Backdrop**, and sounds in the **Sounds** tab." },
      { text: "Name every sprite clearly (Player, Coin, Enemy) in the sprite panel." },
      { text: "Right-click the coding area → **Add Comment** to write each requirement next to its script." },
      { text: "Build milestone 1 and test it. Then **💾 Save** before starting milestone 2." },
    ],
    palette: [
      { block: "when flag clicked", use: "The starting point of the plan." },
      { block: "broadcast [start game v]", use: "Links the parts of the project." },
    ],
    mistakes: [
      ["The project grows too big to finish.", "Build the requirements first; keep extra ideas for the end."],
      ["Sprites are called Sprite1, Sprite2…", "Rename them, so scripts like **touching (Coin)?** are easy to read."],
    ],
  },
  14: {
    ideas: [
      { h: "A complete project", body: [
        "An integrated project uses what you have learnt: **events**, **loops**, **conditions**, **variables**, **lists**, **clones**, **broadcasts** and **custom blocks**. It should work from start to end, be easy to use, and be explained clearly.",
        "Good projects are **organised**: clear sprite names, comments, custom blocks for repeated jobs, and messages that link the parts.",
      ] },
      { h: "Explaining and testing", body: [
        "Write how it works in a few sentences, and test it with a table: *what I did, what I expected, what happened*. Fix what fails and test again.",
      ], blocks: "define reset game\nset [score v] to (0)\nset [lives v] to (3)\ndelete all of [high scores v]\ngo to x: (0) y: (-140)\n\nwhen flag clicked\nreset game\nbroadcast [start game v]", caption: "A custom block keeps the start tidy." },
    ],
    steps: [
      { text: "Open your project from the planning chapter, or start one from your design sheet." },
      { text: "Build feature by feature, testing each one, and **💾 Save** after each." },
      { text: "Tidy up: name sprites, add comments, and make custom blocks for repeated groups of blocks. Right-click → **Clean up Blocks**." },
      { text: "Fill a test table with at least five tests, including a win and a loss. Fix any failures." },
      { text: "Write your explanation: what it does, how to use it, and one thing you would add next." },
      { text: "**📤 Save and hand in** if your teacher set it, or **💾 Save**." },
    ],
    palette: [
      { block: "define reset game", use: "A custom block for setting up." },
      { block: "broadcast [start game v]", use: "Links the parts." },
      { block: "create clone of (myself v)", use: "Many objects." },
      { block: "add [thing] to [high scores v]", use: "Stores data in a list." },
    ],
    mistakes: [
      ["The project works only the first time.", "Reset everything at the start: variables, lists, positions, costumes and backdrops."],
      ["Others cannot understand how to use it.", "Add instructions on the start screen and in the project notes."],
    ],
  },
};
