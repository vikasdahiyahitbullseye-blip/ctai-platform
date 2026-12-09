import type { ScratchTheory } from "./types";

// Class 8 · Computational Thinking and Applications
export const T8: Record<number, ScratchTheory> = {
  1: {
    ideas: [
      { h: "A method for solving problems", body: [
        "Good problem solvers follow steps: **understand** the problem (inputs, outputs, rules), **plan** (decompose, write an algorithm), **build**, **test**, and **reflect** (what could be better?).",
        "Writing the inputs and outputs first stops you building the wrong thing. For a fare calculator, the inputs are distance and age; the output is the fare.",
      ] },
      { h: "From algorithm to Scratch", body: [
        "Write the algorithm in plain steps first (pseudocode), then turn each step into blocks. Each **IF** in the plan becomes an **if** block; each **REPEAT** becomes a loop.",
      ], blocks: "when flag clicked\nask [Distance in km?] and wait\nset [fare v] to ((answer) * (8))\nask [Age?] and wait\nif <(answer) < (12)> then\nset [fare v] to ((fare) / (2))\nend\nsay (join [Fare: ₹] (round (fare))) for (3) seconds", caption: "Rule: ₹8 per km, half price under 12." },
    ],
    steps: [
      { text: "Write the problem on paper: inputs, outputs and rules." },
      { text: "Write the algorithm in numbered steps (pseudocode)." },
      { text: "Open the Scratch Lab. Turn each step into blocks, as in the fare calculator above." },
      { text: "Test it with values you can check by hand: 10 km, age 30 → ₹80; 10 km, age 8 → ₹40." },
      { text: "Reflect: add a minimum fare of ₹20.", blocks: "when flag clicked\nif <(fare) < (20)> then\nset [fare v] to (20)\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "ask [Distance in km?] and wait", use: "Input." },
      { block: "set [fare v] to ((answer) * (8))", use: "Processing." },
      { block: "say (join [Fare: ₹] (fare)) for (3) seconds", use: "Output." },
    ],
    mistakes: [
      ["The program solves a different problem.", "Write the inputs, outputs and rules before building."],
      ["The second ask replaced the first answer.", "Store each answer in a variable right after asking."],
    ],
  },
  2: {
    ideas: [
      { h: "Making algorithms faster", body: [
        "Two programs can give the same answer but take very different numbers of steps. **Optimising** means doing the same job in fewer steps.",
        "Ideas: **stop early** when the answer is found; **avoid repeating** work (store a result in a variable); use a **smarter method** (binary search on a sorted list halves the search each step).",
      ] },
      { h: "Counting steps", body: [
        "Add a **steps** counter inside the loop to measure the work. Compare two versions with the same data.",
      ], blocks: "when flag clicked\nset [low v] to (1)\nset [high v] to (length of [sorted v])\nset [steps v] to (0)\nrepeat until <(low) > (high)>\nchange [steps v] by (1)\nset [mid v] to ([floor v] of (((low) + (high)) / (2)))\nif <(item (mid) of [sorted v]) = (target)> then\nsay (join [Found in steps: ] (steps)) for (3) seconds\nstop [this script v]\nend\nif <(item (mid) of [sorted v]) < (target)> then\nset [low v] to ((mid) + (1))\nelse\nset [high v] to ((mid) - (1))\nend\nend\nsay [Not found.] for (2) seconds", caption: "Binary search: check the middle and throw away half." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Fill a list **sorted** with 1, 2, 3 … 100.", blocks: "when [f v] key pressed\ndelete all of [sorted v]\nset [n v] to (1)\nrepeat (100)\nadd (n) to [sorted v]\nchange [n v] by (1)\nend" },
      { text: "Set **target** to 73 and run a linear search with a steps counter. Note the number of steps." },
      { text: "Build the binary search above (variables: low, high, mid, steps, target). Run it with 73." },
      { text: "Compare: linear search needs up to 100 steps, binary search at most 7." },
      { text: "Make linear search stop early with **stop [this script v]** when found, and count again." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "([floor v] of (((low) + (high)) / (2)))", use: "The middle position." },
      { block: "stop [this script v]", use: "Stops early once done." },
      { block: "change [steps v] by (1)", use: "Measures the work." },
    ],
    mistakes: [
      ["Binary search gives wrong answers.", "The list must be sorted, smallest first."],
      ["The search loops forever.", "low and high must move past mid (mid + 1 and mid − 1)."],
    ],
  },
  3: {
    ideas: [
      { h: "Parallel lists", body: [
        "Scratch lists hold one value per item. To store records with several fields (a student's name **and** marks), use **parallel lists**: **names** and **marks**, where item 3 of each belongs to the same student.",
        "Keep them in step: always add, delete or move items in **both** lists together.",
      ] },
      { h: "Looking up a record", body: [
        "Find the position in one list with **item # of**, then read the same position in the other list.",
      ], blocks: "when flag clicked\nask [Whose mark?] and wait\nset [pos v] to (item # of (answer) in [names v])\nif <(pos) = (0)> then\nsay [No such student.] for (2) seconds\nelse\nsay (join (join (answer) [ scored ]) (item (pos) of [marks v])) for (3) seconds\nend", caption: "Look up in names, read from marks." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make two lists, **names** and **marks**." },
      { text: "Build a script that adds a student to both lists.", blocks: "when [a v] key pressed\nask [Name?] and wait\nadd (answer) to [names v]\nask [Mark?] and wait\nadd (answer) to [marks v]" },
      { text: "Add four students. Check both lists have the same length." },
      { text: "Build the look-up script above and test a name in the lists and one that is not." },
      { text: "Delete a student from both lists together.", blocks: "when [d v] key pressed\nask [Remove whom?] and wait\nset [pos v] to (item # of (answer) in [names v])\nif <(pos) > (0)> then\ndelete (pos) of [names v]\ndelete (pos) of [marks v]\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "(item # of [Asha] in [names v])", use: "Finds the position." },
      { block: "(item (pos) of [marks v])", use: "Reads the matching field." },
      { block: "delete (pos) of [marks v]", use: "Removes from one list (do both)." },
    ],
    mistakes: [
      ["Names and marks no longer match.", "Something was added or deleted in only one list. Always change both."],
      ["The look-up says the wrong mark.", "Check both lists were filled in the same order."],
    ],
  },
  4: {
    ideas: [
      { h: "Decision tables", body: [
        "A **decision table** lists every combination of conditions and the action for each. With two yes/no conditions there are 4 rows; with three, 8 rows. It makes sure no case is forgotten.",
        "Example: *member?* and *spent over ₹500?* → 4 rows, each with a discount.",
      ] },
      { h: "From table to blocks", body: [
        "Each row becomes a branch. Nested **if … else** blocks cover the table neatly: the outer if checks one condition, the inner ifs check the other.",
      ], blocks: "when flag clicked\nif <(member) = [yes]> then\nif <(spent) > (500)> then\nset [discount v] to (20)\nelse\nset [discount v] to (10)\nend\nelse\nif <(spent) > (500)> then\nset [discount v] to (5)\nelse\nset [discount v] to (0)\nend\nend\nsay (join [Discount: ] (join (discount) [%])) for (2) seconds", caption: "Four rows, four branches." },
    ],
    steps: [
      { text: "Draw the decision table: columns *member?*, *spent > 500?*, *discount*. Fill in all 4 rows." },
      { text: "Open the Scratch Lab. Make **member**, **spent** and **discount**; ask for member and spent at the start." },
      { text: "Build the nested ifs above, one branch per row." },
      { text: "Test all 4 rows from your table, plus the boundary spent = 500." },
      { text: "Simplify where rows share a result, using **and**/**or**.", blocks: "when flag clicked\nif <<(member) = [no]> and <not <(spent) > (500)>>> then\nsay [No discount this time.] for (2) seconds\nend" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "if <> then\nif <> then\nelse\nend\nelse\nend", use: "Nested decisions." },
      { block: "<<> and <not <>>>", use: "Combined conditions." },
      { block: "set [discount v] to (20)", use: "The action for a row." },
    ],
    mistakes: [
      ["One case gives no result.", "A row is missing. Check the table has 2 × 2 = 4 rows and each has a branch."],
      ["Spending exactly 500 gives the wrong discount.", "Decide if 500 counts, and use > or a > 499 check to match."],
    ],
  },
  5: {
    ideas: [
      { h: "Showing data as pictures", body: [
        "A chart makes data easy to understand at a glance. A **bar chart** draws one bar per value, with the bar's height in proportion to the value.",
        "With the **Pen**, a bar is a thick line: put the pen down at the bottom, move up by the value (times a scale), and lift it.",
      ] },
      { h: "Scaling", body: [
        "If values are up to 100 but you have 250 pixels of height, multiply each value by **2.5** so the tallest bar fits.",
      ], blocks: "when flag clicked\nerase all\nset pen size to (30)\nset [i v] to (1)\nrepeat (length of [sales v])\npen up\ngo to x: (((i) * (60)) - (220)) y: (-150)\npen down\nchange y by ((item (i) of [sales v]) * (2.5))\npen up\nchange [i v] by (1)\nend", caption: "A bar chart from a list." },
    ],
    steps: [
      { text: "Open the Scratch Lab and add the **Pen** extension." },
      { text: "Make a list **sales** with 6 values between 10 and 100." },
      { text: "Hide the sprite and build the bar chart script above." },
      { text: "Colour the bars differently with **change pen color by**.", blocks: "when [c v] key pressed\nset pen (color v) to (0)\nset [i v] to (1)\nrepeat (length of [sales v])\npen up\ngo to x: (((i) * (60)) - (220)) y: (-150)\npen down\nchange y by ((item (i) of [sales v]) * (2.5))\npen up\nchange pen (color v) by (15)\nchange [i v] by (1)\nend" },
      { text: "Change a value in the list and redraw. Add a label above each bar with **stamp** or a say block." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "set pen size to (30)", use: "Bar width." },
      { block: "change y by ((item (i) of [sales v]) * (2.5))", use: "Bar height, scaled." },
      { block: "change pen (color v) by (15)", use: "Different colour per bar." },
      { block: "erase all", use: "Clears the old chart." },
    ],
    mistakes: [
      ["Bars go off the top of the stage.", "Use a smaller scale."],
      ["Bars are joined by lines.", "Lift the pen before moving to the next bar."],
    ],
  },
  6: {
    ideas: [
      { h: "Simulations with chance", body: [
        "Many real things involve **chance**: dice, coins, weather. A simulation can repeat a random event many times and count the results to estimate **probability**.",
        "Roll a dice 600 times and each number should come up about 100 times. The more trials, the closer to the expected result.",
      ] },
      { h: "Counting results in a list", body: [
        "A list with one item per outcome (six for a dice) works as a tally. Each roll adds 1 to the matching item.",
      ], blocks: "when flag clicked\ndelete all of [tally v]\nrepeat (6)\nadd (0) to [tally v]\nend\nrepeat (600)\nset [roll v] to (pick random (1) to (6))\nreplace item (roll) of [tally v] with ((item (roll) of [tally v]) + (1))\nend", caption: "600 dice rolls tallied in a list." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make a list **tally** and a variable **roll**." },
      { text: "Build the dice simulation above and run it. Look at the six counts." },
      { text: "Run it again. The counts change, but stay near 100." },
      { text: "Change 600 to 60 and to 6000. Which gives counts closest to equal (in proportion)?" },
      { text: "Simulate two coins and count how often both are heads.", blocks: "when [h v] key pressed\nset [both v] to (0)\nrepeat (1000)\nif <<(pick random (1) to (2)) = (1)> and <(pick random (1) to (2)) = (1)>> then\nchange [both v] by (1)\nend\nend\nsay (join [Both heads: ] (both)) for (3) seconds" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "(pick random (1) to (6))", use: "A random event." },
      { block: "replace item (roll) of [tally v] with ((item (roll) of [tally v]) + (1))", use: "Adds one to a tally." },
      { block: "repeat (600)", use: "Many trials." },
    ],
    mistakes: [
      ["The tally list is empty and nothing counts.", "Fill it with six zeros first."],
      ["Results after 10 rolls look unfair.", "Small numbers of trials vary a lot. Use hundreds."],
    ],
  },
  7: {
    ideas: [
      { h: "What is AI?", body: [
        "**Artificial intelligence (AI)** is when computers do tasks that seem to need human intelligence: recognising pictures, understanding speech, making suggestions.",
        "Some AI follows **rules** written by people (if the message contains “hello”, reply “hi”). Modern AI **learns from data**: shown thousands of examples, it finds patterns by itself (this is **machine learning**).",
      ] },
      { h: "Learning from examples", body: [
        "A simple way to “learn” is to store examples with their labels, then guess a label for a new item by finding the most similar stored example. Better and more varied examples give better guesses.",
      ], blocks: "when flag clicked\nask [Animal weight in kg?] and wait\nif <(answer) < (10)> then\nsay [I guess: cat] for (2) seconds\nelse\nsay [I guess: dog] for (2) seconds\nend", caption: "A rule-based classifier: a person wrote the rule." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the rule-based guesser above and test it." },
      { text: "Notice its limits: a 12 kg cat is labelled a dog. The rule is too simple." },
      { text: "Make lists **weights** and **labels** and add training examples (4 kg cat, 30 kg dog, 6 kg cat …)." },
      { text: "Build a guesser that learns from the examples: it picks the label of the closest weight.", blocks: "when [g v] key pressed\nask [Weight?] and wait\nset [best v] to (1)\nset [i v] to (1)\nrepeat (length of [weights v])\nif <([abs v] of ((item (i) of [weights v]) - (answer))) < ([abs v] of ((item (best) of [weights v]) - (answer)))> then\nset [best v] to (i)\nend\nchange [i v] by (1)\nend\nsay (join [I guess: ] (item (best) of [labels v])) for (2) seconds" },
      { text: "Add more examples and test again. Discuss: what happens if all examples are cats?" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "([abs v] of ((a) - (b)))", use: "How far apart two values are." },
      { block: "add [cat] to [labels v]", use: "Adds a training label." },
      { block: "(item (best) of [labels v])", use: "The closest example's label." },
    ],
    mistakes: [
      ["The guesser always says the same thing.", "The training data has only one kind. Add varied examples."],
      ["Labels do not match weights.", "Add to both lists together, in the same order."],
    ],
  },
  8: {
    ideas: [
      { h: "A rule-based chatbot", body: [
        "A **chatbot** has a conversation with the user. A simple one looks for **keywords** in what you type (“hello”, “weather”, “bye”) and replies with a matching answer.",
        "Store keywords and replies in **parallel lists**, so adding knowledge means adding items, not more blocks.",
      ] },
      { h: "Limits and responsibility", body: [
        "The bot does not understand; it only matches words. It should say when it does not know, and never pretend to be a person. Real AI assistants must also be tested for fairness and safety.",
      ], blocks: "when flag clicked\nforever\nask [Say something:] and wait\nset [reply v] to [Sorry, I do not know that yet.]\nset [i v] to (1)\nrepeat (length of [keywords v])\nif <(answer) contains (item (i) of [keywords v])?> then\nset [reply v] to (item (i) of [replies v])\nend\nchange [i v] by (1)\nend\nsay (reply) for (2) seconds\nend", caption: "Keywords and replies from two lists." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Make lists **keywords** and **replies**." },
      { text: "Fill them in pairs: hello → Hi there!, school → What is your favourite subject?, bye → Goodbye!" },
      { text: "Build the chatbot loop above (variables **reply** and **i**)." },
      { text: "Chat with it. Note questions it gets wrong and add new keyword pairs." },
      { text: "Let the user teach it new words.", blocks: "when [t v] key pressed\nask [Teach me a keyword:] and wait\nadd (answer) to [keywords v]\nask [What should I reply?] and wait\nadd (answer) to [replies v]" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "<(answer) contains [hello]?>", use: "Spots a keyword." },
      { block: "(item (i) of [replies v])", use: "The matching reply." },
      { block: "ask [Say something:] and wait", use: "User input." },
    ],
    mistakes: [
      ["“shello” triggers hello.", "contains finds the word inside other words. Add spaces or choose clearer keywords."],
      ["The bot replies with the wrong answer.", "The keyword and reply lists are out of step. Check matching positions."],
    ],
  },
  9: {
    ideas: [
      { h: "Simulations you can control", body: [
        "An interactive simulation lets the user change inputs **while it runs**. A **slider** on a variable monitor is the easiest control: drag it and the simulation reacts at once.",
        "Show the important values on the stage so users can see cause and effect.",
      ] },
      { h: "Using sliders", body: [
        "Right-click a variable monitor and choose **slider**; right-click again for **change slider range** to set the minimum and maximum.",
      ], blocks: "when flag clicked\nforever\nchange [angle v] by (speed)\ngo to x: (([sin v] of (angle)) * (radius)) y: (([cos v] of (angle)) * (radius))\nend", caption: "A planet orbit; speed and radius are sliders." },
    ],
    steps: [
      { text: "Open the Scratch Lab with a **Planet** sprite and a **Sun** in the middle of the stage." },
      { text: "Make **angle**, **speed** and **radius**. Show **speed** and **radius** on the stage." },
      { text: "Right-click each monitor → **slider**, then **change slider range**: speed 0–10, radius 50–170." },
      { text: "Build the orbit script above and drag the sliders while it runs." },
      { text: "Add a pen trail to see the path, and a reset key.", blocks: "when [space v] key pressed\nerase all\nset [angle v] to (0)\npen down" },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "([sin v] of (angle))", use: "For circular motion." },
      { block: "change [angle v] by (speed)", use: "Moves round the orbit." },
      { block: "show variable [speed v]", use: "Shows the control." },
    ],
    mistakes: [
      ["The slider goes to 100 and the planet flies off.", "Set a sensible **slider range**."],
      ["The planet circles round the wrong point.", "Add the Sun's x and y to the planet's position."],
    ],
  },
  10: {
    ideas: [
      { h: "A full game", body: [
        "A complete game has a **title screen**, **instructions**, **play** with rising difficulty, **win and lose** screens, and a **high score**. It is built from all your skills: clones, lists, broadcasts, custom blocks and variables.",
        "Plan the **game states** and which sprites are active in each.",
      ] },
      { h: "Saving the high score", body: [
        "Keep a **high score** variable. At game over, compare the score and update it if beaten. (It resets if the project reloads; cloud variables can keep it but need a Scratch account.)",
      ], blocks: "when I receive [game over v]\nif <(score) > (high score)> then\nset [high score v] to (score)\nsay [New high score!] for (2) seconds\nend\nswitch backdrop to [Game Over v]", caption: "Update the high score at game over." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Write the game design: states, sprites, controls, rules, scoring." },
      { text: "Build the title screen and a **start game** broadcast." },
      { text: "Build the player controls and enemies as clones that speed up over time.", blocks: "when I receive [start game v]\nrepeat until <(lives) < (1)>\ncreate clone of (myself v)\nwait ((2) - ((level) / (10))) seconds\nend" },
      { text: "Add lives, levels and the game-over script above." },
      { text: "Play-test with friends and adjust the difficulty. **💾 Save** after each feature." },
    ],
    palette: [
      { block: "set [high score v] to (score)", use: "Keeps the best score." },
      { block: "create clone of (myself v)", use: "Spawns enemies." },
      { block: "switch backdrop to [Game Over v]", use: "Changes the game state's screen." },
      { block: "stop [all v]", use: "Ends the game." },
    ],
    mistakes: [
      ["Clones from the last game still move.", "Delete clones on **game over** and when the flag is clicked."],
      ["The high score is lost after reloading.", "That is normal in Scratch. Show it on the title screen during a session."],
    ],
  },
  11: {
    ideas: [
      { h: "Designing for users", body: [
        "**User interface (UI)** design is how a program looks and is used. Good UI is **clear** (readable text, obvious buttons), **consistent** (same style everywhere), gives **feedback** (something happens on every click), and is **accessible** (big targets, good colour contrast, not relying on colour alone).",
        "Think about who will use it: young children need bigger buttons and pictures.",
      ] },
      { h: "Buttons that feel alive", body: [
        "A button can grow when the mouse is over it and play a sound when clicked. These small effects tell users what is clickable.",
      ], blocks: "when flag clicked\nforever\nif <touching (mouse-pointer v)?> then\nset size to (115) %\nelse\nset size to (100) %\nend\nend\n\nwhen this sprite clicked\nstart sound (Pop v)\nbroadcast [open settings v]", caption: "Hover and click feedback." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Sketch the screen layout: title, buttons, information area." },
      { text: "Make button sprites in the **Costumes** tab with the same shape, colour and font." },
      { text: "Add the hover and click script above to each button." },
      { text: "Make a second costume for a pressed look and switch to it briefly when clicked.", blocks: "when this sprite clicked\nswitch costume to (pressed v)\nwait (0.15) seconds\nswitch costume to (normal v)" },
      { text: "Test with a classmate: can they use it without help? Note what confused them and improve it." },
      { text: "**💾 Save** your work." },
    ],
    palette: [
      { block: "<touching (mouse-pointer v)?>", use: "Mouse over a button." },
      { block: "set size to (115) %", use: "Hover feedback." },
      { block: "start sound (Pop v)", use: "Click feedback." },
      { block: "switch costume to (pressed v)", use: "A pressed look." },
    ],
    mistakes: [
      ["Users cannot tell what is a button.", "Make buttons look alike and react on hover."],
      ["Text is hard to read on the backdrop.", "Use strong contrast, e.g. dark text on a light box."],
    ],
  },
  12: {
    ideas: [
      { h: "Quality means handling bad input", body: [
        "A quality program does not break when users make mistakes. **Input validation** checks the input before using it: is it a number? Is it in range? Is it empty?",
        "If the input is wrong, explain the problem and **ask again** in a loop until it is valid.",
      ] },
      { h: "A validation loop", body: [
        "**repeat until** the input is valid. Inside, ask, then check. The program moves on only when the input passes every check.",
      ], blocks: "when flag clicked\nset [valid v] to [no]\nrepeat until <(valid) = [yes]>\nask [Enter your age (5-18):] and wait\nif <<((answer) * (1)) = (answer)> and <<(answer) > (4)> and <(answer) < (19)>>> then\nset [valid v] to [yes]\nelse\nsay [Please type a number from 5 to 18.] for (2) seconds\nend\nend\nsay (join [Thanks! Age: ] (answer)) for (2) seconds", caption: "Keep asking until the age is valid." },
    ],
    steps: [
      { text: "Open the Scratch Lab. Build the validation loop above." },
      { text: "Test with valid data (10), boundary data (5, 18, 4, 19), invalid data (abc, -3) and empty input (just press Enter)." },
      { text: "Check that empty input is caught. If not, add a length check.", blocks: "when flag clicked\nif <(length of (answer)) = (0)> then\nsay [You did not type anything.] for (2) seconds\nend" },
      { text: "Write a quality checklist: no crash on bad input, clear messages, correct results, easy to use." },
      { text: "Go through the checklist and fix anything that fails. **💾 Save**." },
    ],
    palette: [
      { block: "repeat until <(valid) = [yes]>", use: "Ask again until valid." },
      { block: "<((answer) * (1)) = (answer)>", use: "Is it a number?" },
      { block: "(length of (answer))", use: "Is it empty?" },
    ],
    mistakes: [
      ["Typing letters gives a strange result.", "Check the input is a number before using it."],
      ["The error message does not say what to do.", "Say what is expected: “Please type a number from 5 to 18.”"],
    ],
  },
  13: {
    ideas: [
      { h: "Managing a project", body: [
        "Project management keeps a project on track: break it into **tasks**, estimate **time**, set **milestones**, give **roles** in a team, and **track progress** (to do, doing, done).",
        "Expect problems. Keep a **risk list** (“the sounds may take longer”) and a plan B (use built-in sounds).",
      ] },
      { h: "Working as a team", body: [
        "Teams split sprites or features between members. Agree on names for messages and shared variables first, so the parts fit together. In Scratch, a sprite can be exported and imported into another project (right-click the sprite → **export**).",
      ], blocks: "when flag clicked\nbroadcast [setup v] and wait\nbroadcast [start game v]", caption: "Agreed message names let separate parts work together." },
    ],
    steps: [
      { text: "List every task for the project, estimate its time, and put tasks into to do / doing / done columns." },
      { text: "Agree team roles (designer, coder, tester) and shared names for messages and variables." },
      { text: "Open the Scratch Lab. Each member builds their part; right-click a finished sprite → **export** to share it." },
      { text: "Import a teammate's sprite: hover over **Choose a Sprite** → **Upload Sprite**." },
      { text: "Join the parts with the agreed broadcasts and test together. Update the task board. **💾 Save**." },
    ],
    palette: [
      { block: "broadcast [setup v] and wait", use: "Agreed message between parts." },
      { block: "when I receive [start game v]", use: "A teammate's part starts." },
    ],
    mistakes: [
      ["Parts do not work together.", "Messages or variable names differ. Agree them at the start and check spelling."],
      ["The project is not finished in time.", "Build the must-have features first; track progress weekly."],
    ],
  },
  14: {
    ideas: [
      { h: "The capstone project", body: [
        "A capstone shows everything you can do. It solves a **real problem** or serves a real audience, uses **advanced features** (lists, clones, custom blocks, validation, simulation or AI ideas), is **tested**, and is **presented** clearly.",
        "Judges look for: the problem solved, how well it works, code quality, testing evidence and the presentation.",
      ] },
      { h: "Reflection", body: [
        "Reflect honestly: what worked, what was difficult, how you solved problems, and what you would do next. Reflection shows how you think, not just what you built.",
      ], blocks: "define show result (value)\nsay (join [Result: ] (value)) for (2) seconds\nadd (value) to [history v]\n\nwhen flag clicked\ndelete all of [history v]\nshow result (42)", caption: "Custom blocks and lists keep a big project tidy." },
    ],
    steps: [
      { text: "Choose a real problem and a user. Write requirements and a design (storyboard, data, algorithm)." },
      { text: "Open the Scratch Lab. Build the core features first, then the advanced ones. **💾 Save** after each." },
      { text: "Test with a full test plan (normal, boundary, invalid); fix and retest." },
      { text: "Tidy: names, comments, custom blocks, **Clean up Blocks**; add instructions on the first screen." },
      { text: "Prepare a 3-minute presentation: problem, demo, how it works, testing, reflection." },
      { text: "**📤 Save and hand in**." },
    ],
    palette: [
      { block: "define show result (value)", use: "A tidy reusable block." },
      { block: "add (value) to [history v]", use: "Keeps data." },
      { block: "broadcast [start v]", use: "Links the parts." },
    ],
    mistakes: [
      ["The project is impressive but does not solve the problem.", "Check every feature against the requirements."],
      ["No evidence of testing.", "Keep the test plan with results and show it in the presentation."],
    ],
  },
};
