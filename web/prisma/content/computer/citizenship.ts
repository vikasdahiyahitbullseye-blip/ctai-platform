// Digital citizenship · Level 1-A … 3-B (healthy habits, online safety, cyber safety, viruses and
// cyberbullying, cybercrime and the law in India, privacy and ethics).
import { mcq, tf, num } from "../scratch/practice/types";
import type { CompLesson, PracticeQ } from "./types";

type Part = { lessons: CompLesson[]; test: PracticeQ[] };

export const D1A: Part = {
  lessons: [
    {
      title: "Sitting and looking the right way",
      goal: "Sit correctly at a computer and look after your eyes.",
      ideas: [
        { h: "Good posture", body: [
          "Sit **straight** with your **back** against the chair and your **feet flat** on the floor (or on a footrest). Keep your **shoulders relaxed** and your **wrists straight** while typing.",
          "The **top of the screen** should be at or just below eye level, about an **arm's length** away. Bad posture can cause back, neck and wrist pain.",
        ] },
        { h: "Caring for your eyes", body: [
          "Follow the **20-20-20 rule**: every **20 minutes**, look at something **20 feet** (about 6 metres) away for **20 seconds**.",
          "Blink often, keep the room well lit, and do not use screens in the dark. Turn down very bright screens; Windows has a **Night light** setting for evenings.",
        ] },
      ],
      words: [["Posture", "The way you hold your body when sitting or standing."], ["20-20-20 rule", "Every 20 minutes, look 20 feet away for 20 seconds."], ["Eye strain", "Tired, sore eyes from looking at a screen too long."], ["Night light", "A Windows setting that makes the screen warmer in the evening."]],
      activity: { h: "Posture check", items: ["Sit at a computer the way you normally do. A partner checks back, feet, wrists and screen distance.", "Fix one thing.", "Practise the 20-20-20 rule once during the class."] },
      practice: [
        mcq("While using a computer, your feet should be:", ["flat on the floor", "on the desk", "crossed under the chair", "on the CPU"], 0, "Flat on the floor or a footrest."),
        mcq("The screen should be about how far from your eyes?", ["An arm's length", "A finger's length", "Touching your nose", "Across the room"], 0, "About an arm's length."),
        num("In the 20-20-20 rule, after how many minutes should you rest your eyes?", 20, "Every 20 minutes."),
        mcq("In the 20-20-20 rule, you look at something how far away?", ["20 feet", "20 centimetres", "2 feet", "200 feet"], 0, "About 6 metres."),
        mcq("Sitting badly for a long time can cause:", ["back and neck pain", "faster internet", "more storage", "better eyesight"], 0, "Pain in back, neck and wrists."),
        tf("You should blink often when using a screen.", true, "Blinking keeps eyes moist."),
        tf("Using a bright screen in a dark room is good for your eyes.", false, "Keep the room lit."),
        mcq("While typing, your wrists should be:", ["straight", "bent up sharply", "resting on the keys", "twisted"], 0, "Keep wrists straight."),
      ],
    },
    {
      title: "Screen time and balance",
      goal: "Balance time on screens with play, sleep and family time.",
      ideas: [
        { h: "Screen time", body: [
          "**Screen time** is the time spent on phones, tablets, computers, TV and games. Too much can cause tiredness, poor sleep, eye strain and less time for friends and outdoor play.",
          "Agree on screen-time rules with your family. Keep screens away **one hour before bed** and out of the bedroom at night. Take a break to move every hour.",
        ] },
        { h: "A balanced day", body: [
          "A healthy day has **sleep**, **school**, **outdoor play**, **reading**, **family time**, **hobbies** and some screen time. Screens for learning and creating are better than endless scrolling.",
        ] },
      ],
      words: [["Screen time", "Time spent using screens."], ["Balance", "Sharing time sensibly between activities."], ["Break", "A short rest from the screen."], ["Habit", "Something you do regularly."]],
      activity: { h: "My day pie", items: ["Draw a circle for 24 hours and divide it into sleep, school, play, screens and more.", "Compare it with a partner's.", "Make one change for a better balance."] },
      practice: [
        mcq("Time spent on phones, TV and computers is called:", ["screen time", "free time", "bedtime", "lunchtime"], 0, "Screen time."),
        mcq("Screens should be put away how long before bed?", ["About one hour", "One minute", "Never", "Ten seconds"], 0, "About an hour helps sleep."),
        mcq("Which is a healthy break from the screen?", ["Playing outside", "Switching to another screen", "Watching TV", "Playing a phone game"], 0, "Move your body."),
        mcq("Too much screen time can cause:", ["poor sleep", "stronger eyes", "more friends", "faster typing always"], 0, "Poor sleep and tiredness."),
        tf("Using a computer to make a project is a good use of screen time.", true, "Creating and learning are good uses."),
        tf("Keeping a phone in bed at night helps you sleep better.", false, "It disturbs sleep."),
        mcq("Who should help you set screen-time rules?", ["Your family", "A stranger online", "An advert", "A game"], 0, "Agree rules with family."),
        mcq("A balanced day includes:", ["sleep, school, play, family time and some screens", "only games", "only TV", "no sleep"], 0, "A mix of activities."),
      ],
    },
    {
      title: "Caring for computers and lab rules",
      goal: "Handle computers carefully and follow computer lab rules.",
      ideas: [
        { h: "Caring for devices", body: [
          "Keep **food and drinks away** from computers. Use **clean, dry hands**. Do not bang the keyboard or pull cables. Cover the computer when not in use to keep out **dust**.",
          "**Shut down** properly (Start → Power → Shut down) before switching off the main power. Do not move a computer while it is on.",
        ] },
        { h: "Lab rules", body: [
          "Enter the lab only with a teacher. Walk, do not run. Use only the computer you are given. Do not open or change settings, install software or plug in pen drives without permission. Save your work in your own folder. Leave your place neat.",
          "Report any problem (a spark, burning smell, loose wire) to your teacher **at once**; never touch wires.",
        ] },
      ],
      words: [["Shut down", "Turn off a computer safely using the Start menu."], ["Dust cover", "A cloth or plastic cover to protect a computer."], ["Lab rules", "Rules for safe and fair use of the computer lab."], ["Permission", "Being allowed to do something."]],
      activity: { h: "Lab poster", items: ["In groups, make a poster of 6 lab rules with drawings.", "Act out one rule while others guess it.", "Put the best poster on the lab wall."] },
      practice: [
        mcq("Food and drinks near a computer can:", ["spill and damage it", "make it faster", "clean the keys", "charge it"], 0, "Spills damage computers."),
        mcq("Before switching off the main power, you should:", ["shut down the computer", "pull out the cable", "press the monitor button only", "close the door"], 0, "Shut down first."),
        mcq("If you see a spark from a socket in the lab, you should:", ["tell the teacher at once", "touch it", "ignore it", "pour water on it"], 0, "Tell the teacher immediately."),
        mcq("A cover keeps a computer safe from:", ["dust", "electricity", "the internet", "files"], 0, "Dust can clog fans and damage parts, so cover the computer."),
        tf("You may install any game on a lab computer.", false, "Only with permission."),
        tf("You should use clean, dry hands on the keyboard.", true, "Dirt and water can damage the keys."),
        mcq("Where should you save your work in the lab?", ["In your own folder", "On a friend's desktop", "In the Recycle Bin", "Nowhere"], 0, "In your own folder."),
        mcq("In the computer lab you should:", ["walk", "run", "jump", "eat lunch"], 0, "Walk safely."),
      ],
    },
  ],
  test: [
    mcq("Good posture means sitting:", ["straight with feet flat", "slouched", "sideways", "on one leg"], 0, "Straight, feet flat."),
    mcq("The 20-20-20 rule protects your:", ["eyes", "keyboard", "files", "password"], 0, "Looking far away regularly rests your eyes."),
    num("In the 20-20-20 rule, for how many seconds do you look away?", 20, "20 seconds."),
    mcq("The Windows setting that makes the screen warmer in the evening is:", ["Night light", "Recycle Bin", "Task View", "Snap"], 0, "Night light."),
    mcq("Which helps you sleep well?", ["No screens before bed", "Gaming until midnight", "Phone under the pillow", "Bright screen in the dark"], 0, "Screens off before bed."),
    mcq("You should plug in a pen drive in the lab:", ["only with permission", "whenever you like", "never ask", "to install games"], 0, "Ask first."),
    mcq("Which is the safe way to turn off a computer?", ["Start → Power → Shut down", "Pull the plug", "Hit the CPU", "Close the monitor"], 0, "Shut down properly."),
    tf("Drinks should be kept away from computers.", true, "Spills cause damage."),
    tf("Screen time for learning and creating is better than endless scrolling.", true, "Use screens well."),
    mcq("If you see a loose wire in the lab, you should:", ["tell the teacher and not touch it", "pull it out", "tape it yourself", "ignore it"], 0, "Tell the teacher."),
  ],
};

export const D1B: Part = {
  lessons: [
    {
      title: "Keeping personal information private",
      goal: "Know which information is private and never share it online.",
      ideas: [
        { h: "Private information", body: [
          "**Personal information** tells people who you are or where to find you: your **full name**, **home address**, **phone number**, **school name**, **passwords**, **date of birth**, and **photos** in uniform or near your home.",
          "Keep it **private**. Never share it with people you meet online or on unknown websites, games or apps.",
        ] },
        { h: "Usernames and passwords", body: [
          "Use a **nickname** as a username, not your real name. Keep your **password secret** from everyone except your parents. Do not write it on a sticky note on the screen.",
        ] },
      ],
      words: [["Personal information", "Details that identify you or show where you are."], ["Private", "Kept to yourself and trusted adults."], ["Username", "The name you use on a website or app."], ["Password", "A secret word that keeps your account safe."]],
      activity: { h: "Share or not?", items: ["Sort 12 cards (favourite colour, home address, pet's name, phone number…) into *OK to share* and *Keep private*.", "Discuss the tricky ones with your class.", "Make up a safe nickname for yourself."] },
      practice: [
        mcq("Which should you keep private online?", ["Your home address", "Your favourite colour", "Your favourite fruit", "Your favourite sport"], 0, "Your address shows where you live."),
        mcq("A safe username is:", ["a nickname like StarReader", "your full name", "your phone number", "your school and class"], 0, "Use a nickname."),
        mcq("Who may know your password?", ["Your parents", "Your best friend", "A new online friend", "Everyone in class"], 0, "Only your parents or guardian."),
        mcq("A game chat friend asks for your school name. You should:", ["not share it", "share it", "share your address too", "send a photo"], 0, "Keep it private."),
        tf("Your phone number is personal information.", true, "Keep it private."),
        tf("It is safe to post a photo of yourself in school uniform for everyone to see.", false, "It shows your school."),
        mcq("Writing your password on a sticky note on the screen is:", ["unsafe", "safe", "smart", "required"], 0, "Anyone can read it."),
        mcq("Your date of birth is:", ["personal information", "public information", "a username", "a URL"], 0, "Keep it private."),
      ],
    },
    {
      title: "Stranger danger online",
      goal: "Recognise unsafe contact online and know what to do.",
      ideas: [
        { h: "People are not always who they say", body: [
          "Someone online may say they are a child of your age but could be an adult. Never agree to **meet** someone you only know online. Do not send photos or turn on your camera for strangers.",
          "Be careful of messages that offer **free gifts**, ask you to **keep secrets**, or make you feel scared or uncomfortable.",
        ] },
        { h: "Stop, Block, Tell", body: [
          "If something online worries you: **Stop** (do not reply), **Block** the person, and **Tell** a trusted adult (parent, teacher). Keep the message as proof; a grown-up can **report** it.",
        ] },
      ],
      words: [["Stranger", "Someone you do not know in real life."], ["Block", "Stop a person from contacting you."], ["Report", "Tell the website or app about bad behaviour."], ["Trusted adult", "A grown-up you can talk to safely, like a parent or teacher."]],
      activity: { h: "What would you do?", items: ["Your teacher reads 5 situations (a stranger offers free game coins…).", "Hold up a Stop, Block or Tell card for each.", "Name three trusted adults you can talk to."] },
      practice: [
        mcq("Someone you met in a game asks to meet you in the park. You should:", ["say no and tell a trusted adult", "go alone", "go with a friend without telling anyone", "send your address"], 0, "Never meet online strangers."),
        mcq("The three steps when something online worries you are:", ["Stop, Block, Tell", "Reply, Share, Forget", "Like, Comment, Share", "Save, Print, Close"], 0, "Stop, Block, Tell."),
        mcq("A message says 'You won a free phone! Send your address.' This is:", ["a trick", "a real prize", "a teacher's message", "safe"], 0, "Free-gift messages are tricks."),
        mcq("Blocking someone means:", ["they cannot contact you", "you become friends", "you share files", "you meet them"], 0, "It stops contact."),
        tf("Someone who says they are 10 years old online is always 10.", false, "People can pretend."),
        tf("If an online friend asks you to keep a secret from your parents, you should tell a trusted adult.", true, "Secrets like that are a warning sign."),
        mcq("Which is a trusted adult?", ["Your teacher", "An online gamer", "A pop-up ad", "A stranger in chat"], 0, "Teacher, parent, guardian."),
        mcq("A stranger asks you to turn on your camera. You should:", ["refuse and tell an adult", "turn it on", "send a photo instead", "share your screen"], 0, "Refuse and tell."),
      ],
    },
    {
      title: "Being kind online",
      goal: "Be respectful and kind online, and know what to do about unkind behaviour.",
      ideas: [
        { h: "Think before you post", body: [
          "Behind every screen is a **real person** with feelings. Before you post or send, use **THINK**: Is it **T**rue? **H**elpful? **I**nspiring? **N**ecessary? **K**ind?",
          "What you post can stay online for a long time and can be copied by others, even if you delete it.",
        ] },
        { h: "Being an upstander", body: [
          "If you see someone being hurt online, do not join in or share it. Be an **upstander**: support the person, and tell a trusted adult. Being a good member of the online world is called being a good **digital citizen**.",
        ] },
      ],
      words: [["Digital citizen", "Someone who uses technology safely, kindly and responsibly."], ["THINK", "True, Helpful, Inspiring, Necessary, Kind."], ["Upstander", "Someone who helps when they see unkindness."], ["Respect", "Treating others the way you want to be treated."]],
      activity: { h: "Kind comment wall", items: ["Your teacher puts up pretend posts.", "Write a kind, helpful comment on sticky notes for each.", "Change one unkind sample comment into a kind one."] },
      practice: [
        mcq("In THINK, the K stands for:", ["Kind", "Keyboard", "Keep", "Key"], 0, "Kind: would this post hurt anyone?"),
        mcq("In THINK, the T stands for:", ["True", "Typed", "Tiny", "Tablet"], 0, "True: check that what you post is correct."),
        mcq("Someone who helps a person being hurt online is an:", ["upstander", "outsider", "uploader", "updater"], 0, "Upstander."),
        mcq("You see a mean message about a classmate in a group. You should:", ["not share it and tell an adult", "forward it", "add a laughing emoji", "make it worse"], 0, "Do not join in; tell an adult."),
        mcq("A good digital citizen:", ["uses technology safely and kindly", "posts mean jokes", "shares passwords", "copies others' work"], 0, "Safe, kind and responsible."),
        tf("Things you post online can stay there for a long time.", true, "They can be copied and saved."),
        tf("Words online cannot hurt people.", false, "Real people read them."),
        mcq("Before posting, you should think whether it is:", ["true and kind", "long", "colourful", "in capitals"], 0, "Use THINK."),
      ],
    },
  ],
  test: [
    mcq("Which is safe to share with an online friend?", ["Your favourite book", "Your home address", "Your password", "Your phone number"], 0, "A favourite book reveals nothing private."),
    mcq("Your password should be shared with:", ["your parents only", "your classmates", "online friends", "anyone who asks"], 0, "Only parents."),
    mcq("A good username is:", ["a nickname", "your full name and city", "your phone number", "your birthday"], 0, "A nickname."),
    mcq("If someone online makes you uncomfortable, first:", ["stop replying", "send a photo", "share your address", "keep it secret"], 0, "Stop, then block and tell."),
    mcq("A free-prize message asking for your details is:", ["a trick", "a gift", "safe", "from school"], 0, "A trick."),
    mcq("THINK reminds you to check if a post is:", ["true, helpful, inspiring, necessary and kind", "long and loud", "funny only", "in colour"], 0, "THINK."),
    mcq("Someone who supports a person being bullied is an:", ["upstander", "bystander who laughs", "hacker", "uploader"], 0, "Upstander."),
    tf("You should never meet someone you only know online without a trusted adult's permission and presence.", true, "Safety first."),
    tf("Deleting a post always removes every copy of it.", false, "Others may have copied it."),
    mcq("Blocking a person:", ["stops them contacting you", "sends them your details", "makes them your friend", "deletes your computer"], 0, "Stops contact."),
  ],
};

export const D2A: Part = {
  lessons: [
    {
      title: "Strong passwords",
      goal: "Create strong passwords and keep accounts safe.",
      ideas: [
        { h: "Weak and strong", body: [
          "A **weak password** is short or easy to guess: *123456*, *password*, your name or birthday.",
          "A **strong password** is long (at least **12 characters**) and mixes **uppercase**, **lowercase**, **numbers** and **symbols**. A **passphrase** of random words is strong and easy to remember: *Tiger!Mango7Kite*.",
        ] },
        { h: "Keeping accounts safe", body: [
          "Use a **different password** for each important account. Never share it. Change it if you think someone knows it. **Two-step verification** (a code sent to a phone) adds extra safety. Always **log out** on shared computers and do not let the browser save passwords there.",
        ] },
      ],
      words: [["Strong password", "Long and mixes letters, numbers and symbols."], ["Passphrase", "A password made of several words."], ["Two-step verification", "A second check, like a code, after the password."], ["Log out", "Sign out of an account."]],
      mistakes: [["“My password is my pet's name because nobody knows it.”", "Pet names, birthdays and names are easy to guess. Use a long passphrase."]],
      activity: { h: "Password builder", items: ["Pick three random words and add a number and a symbol to make a passphrase (do not use it for real).", "Rate sample passwords from weak to strong.", "Explain why *Asha2014* is weak."] },
      practice: [
        mcq("Which password is strongest?", ["Blue!Rocket92Lamp", "123456", "password", "riya2013"], 0, "Long and mixed."),
        mcq("A strong password should be at least how long?", ["12 characters", "3 characters", "4 characters", "1 character"], 0, "12 or more."),
        mcq("A password made of several random words is a:", ["passphrase", "username", "URL", "virus"], 0, "Passphrase."),
        mcq("A code sent to a phone after you type your password is:", ["two-step verification", "spam", "a cookie", "a pop-up"], 0, "Two-step verification."),
        mcq("Why is 'birthday' a weak password idea?", ["Others can guess it", "It is too long", "It has symbols", "It is a passphrase"], 0, "Easy to guess."),
        tf("You should use the same password for every account.", false, "Use different passwords."),
        tf("You should log out of your account on a shared computer.", true, "Otherwise the next person can use your account."),
        num("How many character types are mixed in a strong password (uppercase, lowercase, numbers, symbols)?", 4, "Four types."),
      ],
    },
    {
      title: "Safe websites, pop-ups and downloads",
      goal: "Spot safe websites and avoid harmful pop-ups and downloads.",
      ideas: [
        { h: "Safe websites", body: [
          "Look for **https://** and the **padlock** 🔒 in the address bar: the connection is **encrypted** (scrambled so others cannot read it). Check the address is spelled correctly: *amaz0n-offers.xyz* is not Amazon.",
        ] },
        { h: "Pop-ups and downloads", body: [
          "**Pop-ups** are small windows that appear on their own. Some say *You won!* or *Your computer has a virus, click here*. Do not click inside them; close the tab, or tell an adult. Browsers have a **pop-up blocker**.",
          "Download only from **official** sites or app stores, with permission. Avoid *free* versions of paid games, which often hide **malware**.",
        ] },
      ],
      words: [["https", "A secure, encrypted web connection."], ["Padlock", "The lock icon showing a secure site."], ["Encrypted", "Scrambled so only the right person can read it."], ["Pop-up", "A window that appears on its own."], ["Malware", "Harmful software."]],
      activity: { h: "Safe or suspicious?", items: ["Look at 6 screenshots of web addresses and pop-ups.", "Circle the clues that show danger.", "Make a class checklist for safe downloading."] },
      practice: [
        mcq("Which address is most likely safe?", ["https://www.irctc.co.in", "http://free-tickets-win.xyz", "irctc-0ffer.click", "win.free.prize"], 0, "Official and https."),
        mcq("The padlock in the address bar means the connection is:", ["encrypted", "slow", "deleted", "offline"], 0, "Encrypted and secure."),
        mcq("A pop-up says 'Your PC has a virus! Click to fix'. You should:", ["close it and tell an adult", "click it", "type your password", "download the fix"], 0, "Do not click."),
        mcq("Harmful software is called:", ["malware", "hardware", "firmware", "freeware"], 0, "Malware."),
        mcq("The safest place to download an app is:", ["the official app store", "a pop-up", "an unknown link in a chat", "a chain message"], 0, "Official stores."),
        tf("A free copy of a paid game from an unknown site may contain malware.", true, "Very often."),
        tf("Every website with nice pictures is safe.", false, "Looks can trick you."),
        mcq("Scrambling data so only the right person can read it is:", ["encryption", "deletion", "formatting", "printing"], 0, "Encryption."),
      ],
    },
    {
      title: "Sharing photos and posts safely",
      goal: "Share photos and posts safely and respect others' permission.",
      ideas: [
        { h: "Before you share", body: [
          "Photos can show more than you think: your **school logo**, **house number**, **location** tags. Turn off **location** for the camera app. Share only with people you know, using **privacy settings** (Friends only, not Public).",
          "Always **ask permission** before posting a photo of someone else. Respect it if they say no.",
        ] },
        { h: "Age rules and screenshots", body: [
          "Most social media apps need you to be at least **13**. Remember that anyone can take a **screenshot** of what you send, so do not send anything you would not want everyone to see.",
        ] },
      ],
      words: [["Privacy settings", "Choices about who can see what you post."], ["Location tag", "Information showing where a photo was taken."], ["Screenshot", "A picture of what is on a screen."], ["Consent", "Permission given by someone."]],
      activity: { h: "Photo check", items: ["Look at sample photos and find clues that reveal private information.", "Write how to make each photo safe to share.", "Practise asking a classmate for permission to share a group photo."] },
      practice: [
        mcq("Before posting a photo of a friend, you should:", ["ask their permission", "post it quickly", "tag their address", "make it public"], 0, "Ask permission (consent)."),
        mcq("Which detail in a photo can reveal where you live?", ["The house number", "The sky", "A flower", "A cloud"], 0, "House numbers reveal location."),
        mcq("Choosing who can see your posts is done with:", ["privacy settings", "Format Painter", "Task Manager", "a modem"], 0, "Privacy settings."),
        mcq("Most social media apps require users to be at least:", ["13", "5", "8", "21"], 0, "13 years."),
        tf("Anyone can screenshot a message you send.", true, "So think before sending."),
        tf("Location tags on photos are always safe to share publicly.", false, "They show where you are."),
        mcq("The safest audience for a family photo is:", ["friends and family only", "everyone (public)", "strangers", "any group chat"], 0, "Limit the audience."),
        mcq("Permission given by someone is called:", ["consent", "content", "context", "contact"], 0, "Consent."),
      ],
    },
  ],
  test: [
    mcq("Which is a strong password?", ["Kite#Moon47River", "abcd", "111111", "myname"], 0, "Long and mixed."),
    mcq("Two-step verification adds:", ["a second check after the password", "a second keyboard", "a new email", "more pop-ups"], 0, "A second check."),
    mcq("Which password idea is weak?", ["Your birthday", "A random passphrase", "A mix of symbols and numbers", "A 14-character mix"], 0, "Birthdays are guessable."),
    mcq("https and a padlock show a site is:", ["secure", "free", "fast", "for kids"], 0, "Secure connection."),
    mcq("A window that appears on its own is a:", ["pop-up", "tab", "folder", "drive"], 0, "Pop-up."),
    mcq("Software that harms a computer is:", ["malware", "an app store", "a browser", "an operating system"], 0, "Malware."),
    mcq("Before sharing a group photo you should:", ["get everyone's permission", "make it public", "add the school address", "add location"], 0, "Consent."),
    tf("You should switch off location for the camera app.", true, "Protects your location."),
    tf("Using the same password everywhere is safe if it is long.", false, "Use different passwords."),
    mcq("Who can see your post when it is set to Public?", ["Anyone", "Only you", "Only your parents", "No one"], 0, "Everyone."),
  ],
};

export const D2B: Part = {
  lessons: [
    {
      title: "Viruses and malware",
      goal: "Name types of malware and how they spread.",
      ideas: [
        { h: "Types of malware", body: [
          "**Malware** (malicious software) is made to harm computers or steal data.",
          "A **virus** attaches to files and spreads when they are shared. A **worm** spreads by itself over networks. A **Trojan horse** pretends to be useful software but does harm. **Spyware** secretly watches what you do. **Adware** shows unwanted adverts. **Ransomware** locks your files and asks for money.",
        ] },
        { h: "How it spreads and the signs", body: [
          "Malware spreads through infected **pen drives**, **email attachments**, **downloads** from unsafe sites, and fake links.",
          "Signs: the computer becomes **slow**, files disappear or change, strange pop-ups appear, programs crash, or settings change on their own.",
        ] },
      ],
      words: [["Virus", "Malware that attaches to files and spreads when they are shared."], ["Worm", "Malware that copies itself over networks."], ["Trojan horse", "Harmful software disguised as useful software."], ["Spyware", "Secretly watches and collects information."], ["Ransomware", "Locks files and demands payment."]],
      activity: { h: "Malware match", items: ["Match 6 malware names to their descriptions on cards.", "Act out how a worm spreads across the class network.", "List three signs a computer may be infected."] },
      practice: [
        mcq("Malware that pretends to be a useful program is a:", ["Trojan horse", "worm", "firewall", "browser"], 0, "Named after the Greek story."),
        mcq("Malware that locks your files and asks for money is:", ["ransomware", "adware", "freeware", "firmware"], 0, "Ransomware."),
        mcq("Software that secretly watches what you do is:", ["spyware", "antivirus", "a browser", "a driver"], 0, "Spyware."),
        mcq("Malware that copies itself across networks without help is a:", ["worm", "Trojan", "adware", "cookie"], 0, "A worm spreads by itself; a virus needs files to be shared."),
        mcq("Which is a sign of malware?", ["The computer becomes very slow and shows strange pop-ups", "The screen is clean", "Files open normally", "The battery is full"], 0, "Slowness and pop-ups."),
        tf("Malware can spread through infected pen drives.", true, "Scan pen drives before opening them."),
        tf("A virus can only spread through printers.", false, "Through files, drives, email and downloads."),
        mcq("Unwanted adverts popping up all the time can be caused by:", ["adware", "a strong password", "a backup", "a theme"], 0, "Adware."),
      ],
    },
    {
      title: "Protecting your computer",
      goal: "Use antivirus, updates, firewalls and backups to stay protected.",
      ideas: [
        { h: "Protection tools", body: [
          "**Antivirus** software finds and removes malware. Windows 11 includes **Windows Security** (Microsoft Defender). Run a **scan** and keep it on.",
          "**Updates** fix security holes, so install them. A **firewall** checks network traffic and blocks unsafe connections.",
        ] },
        { h: "Good habits", body: [
          "**Scan** pen drives before opening them. Do not open unknown attachments. Download only from trusted sites. Keep **backups** of important files (another drive or the cloud) so you do not lose them if malware strikes.",
        ] },
      ],
      steps: [
        { h: "Run a quick scan", items: ["Open **Start**, type **Windows Security**, press Enter.", "Click **Virus & threat protection**.", "Click **Quick scan** and wait.", "Read the result: *No current threats* is good news."] },
      ],
      words: [["Antivirus", "Software that finds and removes malware."], ["Firewall", "Blocks unsafe network connections."], ["Update", "A fix or improvement for software."], ["Scan", "Checking files for malware."], ["Quarantine", "Locking a harmful file away so it cannot do harm."]],
      activity: { h: "Defence plan", items: ["Write a 5-step plan to protect your home computer.", "Find Windows Security on a lab computer (with permission) and look at its sections.", "Explain why backups matter to a partner."] },
      practice: [
        mcq("Software that finds and removes malware is:", ["antivirus", "a word processor", "a spreadsheet", "a browser"], 0, "Antivirus."),
        mcq("The built-in protection in Windows 11 is:", ["Windows Security", "Paint", "Notepad", "File Explorer"], 0, "Windows Security (Microsoft Defender)."),
        mcq("Which blocks unsafe network connections?", ["Firewall", "Fill tool", "Font", "Folder"], 0, "Firewall."),
        mcq("Before opening a friend's pen drive, you should:", ["scan it", "format your computer", "delete your files", "turn off antivirus"], 0, "Scan first."),
        mcq("Locking a harmful file away so it cannot run is:", ["quarantine", "compressing", "renaming", "sorting"], 0, "Quarantine."),
        tf("Software updates often fix security problems.", true, "Install updates."),
        tf("Backups are useless once you have antivirus.", false, "Backups protect against loss."),
        mcq("Where is a good place for a backup?", ["Another drive or the cloud", "The same folder only", "The Recycle Bin", "Nowhere"], 0, "Somewhere separate."),
      ],
    },
    {
      title: "Cyberbullying",
      goal: "Recognise cyberbullying and know how to respond and get help.",
      ideas: [
        { h: "What cyberbullying is", body: [
          "**Cyberbullying** is using phones, games or the internet to hurt, scare or embarrass someone again and again: mean messages, spreading rumours, posting embarrassing photos, leaving someone out of groups on purpose, or pretending to be them.",
          "It can happen any time and reach many people, so it can feel very upsetting.",
        ] },
        { h: "What to do", body: [
          "If it happens to you: **do not reply** or take revenge; **save the evidence** (screenshots); **block** and **report** the bully; **tell a trusted adult**. It is never your fault.",
          "If you see it: do not like or share it; support the person; tell an adult. In India, children can also call **Childline 1098**.",
        ] },
      ],
      words: [["Cyberbullying", "Bullying using technology."], ["Evidence", "Proof, like screenshots of messages."], ["Report", "Tell the app or a trusted adult about bullying."], ["Childline 1098", "India's free helpline for children."]],
      mistakes: [["“I'll send something meaner back so they stop.”", "Replying usually makes it worse. Save evidence, block, report and tell an adult."]],
      activity: { h: "Help card", items: ["Make a pocket card with the steps: don't reply, save, block, report, tell.", "Write three trusted adults and the number 1098 on it.", "Role-play supporting a friend who is being bullied."] },
      practice: [
        mcq("Bullying someone with messages, posts or games is:", ["cyberbullying", "cyber safety", "netiquette", "e-learning"], 0, "Cyberbullying."),
        mcq("If someone sends you mean messages, you should first:", ["not reply", "reply meanly", "share them with everyone", "delete your account"], 0, "Do not reply."),
        mcq("Screenshots of bullying messages are:", ["evidence", "malware", "spam", "a password"], 0, "Keep them as proof."),
        mcq("India's free helpline for children is:", ["1098", "100", "101", "1930"], 0, "Childline 1098."),
        mcq("Spreading a false rumour about a classmate online is:", ["cyberbullying", "kind", "a joke that is fine", "netiquette"], 0, "It hurts people."),
        tf("If you are cyberbullied, it is your fault.", false, "It is never your fault."),
        tf("Liking a bullying post makes it spread further.", true, "Do not like or share it."),
        mcq("Which helps a person being bullied?", ["Supporting them and telling an adult", "Laughing", "Forwarding the post", "Staying silent forever"], 0, "Be an upstander."),
      ],
    },
  ],
  test: [
    mcq("Malware that attaches to files and spreads when shared is a:", ["virus", "firewall", "router", "update"], 0, "Virus."),
    mcq("Which pretends to be a useful program?", ["Trojan horse", "Worm", "Firewall", "Antivirus"], 0, "Trojan."),
    mcq("Which demands money to unlock files?", ["Ransomware", "Spyware", "Adware", "Worm"], 0, "Ransomware."),
    mcq("Windows 11's built-in antivirus is part of:", ["Windows Security", "Microsoft Paint", "Snipping Tool", "Calculator"], 0, "Windows Security."),
    mcq("A firewall:", ["blocks unsafe network connections", "draws walls", "makes backups", "types letters"], 0, "Network protection."),
    mcq("If you are cyberbullied, you should:", ["save evidence, block, report and tell an adult", "reply angrily", "keep it secret", "bully back"], 0, "Those steps."),
    mcq("Childline's number in India is:", ["1098", "112", "1930", "108"], 0, "Childline 1098 is free and open day and night."),
    tf("Scanning a pen drive before opening it is a good habit.", true, "The scan finds malware before it can spread."),
    tf("A slow computer with strange pop-ups may have malware.", true, "Common signs."),
    mcq("Leaving someone out of a group chat on purpose again and again is:", ["a form of cyberbullying", "netiquette", "a backup", "an update"], 0, "Exclusion is bullying."),
  ],
};

export const D3A: Part = {
  lessons: [
    {
      title: "Types of cybercrime",
      goal: "Describe common cybercrimes and who commits them.",
      ideas: [
        { h: "What cybercrime is", body: [
          "A **cybercrime** is a crime that uses a computer, phone or the internet. A **cybercriminal** commits it.",
          "Common types: **hacking** (breaking into computers or accounts without permission), **identity theft** (using someone's details to pretend to be them), **online fraud** (cheating people of money), **cyberstalking** (repeatedly following or threatening someone online), **software piracy** (copying or selling software illegally), and spreading **malware**.",
        ] },
        { h: "Hackers", body: [
          "**Black-hat** hackers break in to cause harm or steal. **White-hat** (ethical) hackers are hired to test systems and fix weaknesses legally. **Grey-hat** hackers break rules but without bad intent; it is still illegal.",
        ] },
      ],
      words: [["Cybercrime", "A crime using computers or the internet."], ["Hacking", "Breaking into a computer or account without permission."], ["Identity theft", "Pretending to be someone using their stolen details."], ["Cyberstalking", "Repeatedly following or threatening someone online."], ["Software piracy", "Copying or selling software illegally."], ["Ethical hacker", "A hacker allowed to test and fix security."]],
      activity: { h: "Case files", items: ["Read 5 short news-style cases your teacher gives.", "Name the type of cybercrime in each.", "Suggest one way the victim could have stayed safe."] },
      practice: [
        mcq("Breaking into someone's account without permission is:", ["hacking", "browsing", "streaming", "blogging"], 0, "Hacking."),
        mcq("Using someone's stolen details to pretend to be them is:", ["identity theft", "plagiarism", "piracy", "spam"], 0, "Identity theft."),
        mcq("Selling illegal copies of software is:", ["software piracy", "e-commerce", "cloud computing", "updating"], 0, "Piracy."),
        mcq("A hacker hired to find and fix weaknesses legally is:", ["a white-hat hacker", "a black-hat hacker", "a cyberstalker", "a Trojan"], 0, "Ethical hacker."),
        mcq("Repeatedly following and threatening someone online is:", ["cyberstalking", "netiquette", "uploading", "sharing"], 0, "Cyberstalking."),
        tf("A cybercrime uses computers, phones or the internet.", true, "Hacking, online fraud and identity theft are examples."),
        tf("Grey-hat hacking is legal because there is no bad intent.", false, "Breaking in without permission is still illegal."),
        mcq("Who breaks into systems to steal or cause harm?", ["Black-hat hackers", "White-hat hackers", "Teachers", "Antivirus"], 0, "Black-hat."),
      ],
    },
    {
      title: "Phishing and online scams",
      goal: "Recognise phishing and common scams and avoid them.",
      ideas: [
        { h: "Phishing", body: [
          "**Phishing** is a trick to make you give away passwords, OTPs or bank details through fake emails, messages or websites that look real. **Smishing** uses SMS; **vishing** uses voice calls.",
          "Warning signs: **urgency** (*Your account will close today!*), **too good to be true** (*You won ₹10 lakh!*), **spelling mistakes**, a **strange sender address**, and **links** to look-alike sites (*sbi-secure-login.xyz*).",
        ] },
        { h: "Common scams", body: [
          "Fake prize or lottery messages, fake job offers, fake **KYC update** calls, **UPI collect requests** (you never need to enter your PIN to *receive* money), fake shopping sites, and fake customer-care numbers.",
          "Rule: **never share an OTP, PIN or password**. Hover over a link to see where it really goes. Type the official address yourself.",
        ] },
      ],
      words: [["Phishing", "Tricking people into giving away private details."], ["Smishing", "Phishing by SMS."], ["Vishing", "Phishing by voice call."], ["Scam", "A dishonest trick to take money or information."], ["Look-alike site", "A fake site made to look like a real one."]],
      mistakes: [["“I must enter my UPI PIN to receive money.”", "A PIN is needed only to pay. A request asking for your PIN to receive money is a scam."]],
      activity: { h: "Spot the phish", items: ["Your teacher shows 6 messages, some real and some phishing.", "Underline every warning sign.", "Write a safe reply plan for each phishing message (usually: don't reply, report, delete)."] },
      practice: [
        mcq("A fake email that tries to get your password is:", ["phishing", "streaming", "backing up", "blogging"], 0, "Phishing."),
        mcq("Phishing by SMS is called:", ["smishing", "vishing", "hacking", "spamming"], 0, "SMS + phishing."),
        mcq("Which is a warning sign of phishing?", ["'Act now or your account will be closed!'", "A message from your teacher about homework", "A correct official address", "No links at all"], 0, "Urgency is a warning sign."),
        mcq("To receive money on UPI, you need to enter your PIN:", ["never", "always", "twice", "only on Sundays"], 0, "The PIN is only for paying."),
        mcq("Which link is most likely fake?", ["sbi-secure-login.xyz", "onlinesbi.sbi", "www.sbi.co.in"], 0, "Look-alike domains are fake."),
        tf("You should share an OTP with someone who says they are from the bank.", false, "Never share an OTP."),
        tf("Hovering over a link shows where it really goes.", true, "Check before clicking."),
        mcq("Phishing by a phone call is:", ["vishing", "smishing", "streaming", "chatting"], 0, "Voice phishing."),
      ],
    },
    {
      title: "Cyber laws and reporting",
      goal: "Know India's cyber law and how to report cybercrime.",
      ideas: [
        { h: "The IT Act", body: [
          "India's main cyber law is the **Information Technology Act, 2000** (the **IT Act**), updated in **2008**. It makes hacking, identity theft, cheating by impersonation, publishing obscene material and data theft punishable. It also gives legal value to **digital signatures** and electronic records.",
          "The **Digital Personal Data Protection Act, 2023** protects people's personal data.",
        ] },
        { h: "Reporting cybercrime", body: [
          "Report online at **cybercrime.gov.in** (the National Cyber Crime Reporting Portal) or call the **cyber fraud helpline 1930** quickly, especially when money is lost. Police stations have **cyber cells**. **CERT-In** is the national team that handles cyber security incidents.",
          "Keep **evidence**: screenshots, links, transaction IDs, phone numbers. Students should always involve a parent or teacher.",
        ] },
      ],
      words: [["IT Act 2000", "India's main law about computers and cybercrime."], ["Cyber cell", "A police unit for cybercrime."], ["cybercrime.gov.in", "India's portal to report cybercrime."], ["1930", "India's cyber fraud helpline number."], ["Digital signature", "An electronic signature with legal value."]],
      activity: { h: "Report it right", items: ["For a pretend case (a fake shopping site took money), list the evidence to collect.", "Write the steps to report it with a parent: call 1930, then file on cybercrime.gov.in.", "Make a class poster of helpline numbers."] },
      practice: [
        mcq("India's main cyber law is the:", ["IT Act, 2000", "Motor Vehicles Act", "Copyright Act only", "Census Act"], 0, "Information Technology Act, 2000."),
        num("In which year was India's IT Act passed?", 2000, "The IT Act, 2000."),
        mcq("Which website is used to report cybercrime in India?", ["cybercrime.gov.in", "a social media comment", "a random forum", "a game chat"], 0, "The national portal."),
        mcq("India's cyber fraud helpline number is:", ["1930", "1098", "108", "101"], 0, "Call 1930 quickly if money is lost to online fraud."),
        mcq("A police unit that deals with cybercrime is a:", ["cyber cell", "fire brigade", "traffic booth", "post office"], 0, "Cyber cell."),
        tf("The IT Act gives legal value to digital signatures.", true, "Electronic records and digital signatures count in law."),
        tf("You should delete all evidence before reporting a cybercrime.", false, "Keep evidence."),
        mcq("Which team handles cyber security incidents for India?", ["CERT-In", "ISRO", "NCERT", "BCCI"], 0, "CERT-In."),
      ],
    },
  ],
  test: [
    mcq("Using a computer to break into a bank system is:", ["hacking", "e-learning", "cloud storage", "blogging"], 0, "Hacking."),
    mcq("Copying paid software and selling it is:", ["software piracy", "netiquette", "upgrading", "streaming"], 0, "Piracy."),
    mcq("An ethical hacker is also called a:", ["white-hat hacker", "black-hat hacker", "cyberstalker", "spammer"], 0, "White-hat."),
    mcq("A message says 'You won a lottery, pay a small fee to claim'. It is most likely:", ["a scam", "a real prize", "from your school", "safe"], 0, "A scam."),
    mcq("Vishing uses:", ["phone calls", "pen drives", "printers", "Wi-Fi only"], 0, "Voice calls."),
    mcq("Which should you NEVER share?", ["OTP", "Your favourite subject", "Your favourite colour", "Your favourite song"], 0, "Never share an OTP."),
    num("What is India's cyber fraud helpline number?", 1930, "Call 1930."),
    mcq("Cybercrime can be reported online at:", ["cybercrime.gov.in", "any pop-up", "a chain message", "a search ad"], 0, "The national portal."),
    tf("The IT Act was updated in 2008.", true, "IT (Amendment) Act 2008."),
    tf("Spelling mistakes and urgent threats can be signs of phishing.", true, "Warning signs."),
  ],
};

export const D3B: Part = {
  lessons: [
    {
      title: "Digital footprint and privacy",
      goal: "Understand your digital footprint and protect your privacy online.",
      ideas: [
        { h: "Digital footprint", body: [
          "Your **digital footprint** is the trail of information you leave online. **Active** footprints are things you share on purpose: posts, comments, photos. **Passive** footprints are collected without you noticing: websites visited, location, searches, **cookies** (small files websites store in your browser to remember you).",
          "It can last a long time and be seen by schools, colleges and employers later. Make it a positive one.",
        ] },
        { h: "Protecting privacy", body: [
          "Check **privacy settings** on apps. Review **app permissions** (camera, microphone, location) and turn off what an app does not need. Be careful on **public Wi-Fi**: do not log in to banking there. Read before you click *Accept all*. Search your own name (with a parent) to see what is public.",
        ] },
      ],
      words: [["Digital footprint", "The trail of information you leave online."], ["Active footprint", "Information you share on purpose."], ["Passive footprint", "Information collected without you noticing."], ["Cookie", "A small file a website stores to remember you."], ["App permission", "Access an app has to your camera, location and more."]],
      activity: { h: "Footprint audit", items: ["List everything you did online yesterday.", "Mark each as an active or passive footprint.", "Check the permissions of one app on a family phone (with a parent) and turn off one that is not needed."] },
      practice: [
        mcq("The trail of information you leave online is your:", ["digital footprint", "desktop", "download folder", "domain"], 0, "Digital footprint."),
        mcq("A comment you post on purpose is part of your:", ["active footprint", "passive footprint", "firewall", "cookie"], 0, "Active."),
        mcq("Websites recording which pages you visit is part of your:", ["passive footprint", "active footprint", "password", "profile picture"], 0, "Passive."),
        mcq("A small file a website stores to remember you is a:", ["cookie", "virus", "folder", "router"], 0, "Cookie."),
        mcq("A torch app asks for your contacts and location. You should:", ["deny permissions it does not need", "allow everything", "share your password", "post about it"], 0, "Give only needed permissions."),
        tf("Your digital footprint can be seen by colleges in the future.", true, "It can last a long time."),
        tf("Public Wi-Fi is the best place to do online banking.", false, "Avoid sensitive logins on public Wi-Fi."),
        mcq("Which builds a positive digital footprint?", ["Sharing your science project", "Posting rude comments", "Sharing others' secrets", "Spreading rumours"], 0, "Share good work."),
      ],
    },
    {
      title: "Copyright and plagiarism",
      goal: "Respect copyright, avoid plagiarism and give proper credit.",
      ideas: [
        { h: "Intellectual property", body: [
          "**Intellectual property (IP)** is a creation of the mind: stories, music, art, software, inventions. **Copyright** (©) gives the creator the right to decide how their work is copied and used. In India, it is protected by the **Copyright Act, 1957**. **Patents** protect inventions; **trademarks** (™, ®) protect brand names and logos.",
        ] },
        { h: "Using others' work fairly", body: [
          "**Plagiarism** is copying someone's words or ideas and presenting them as your own. Avoid it by writing in **your own words** (paraphrasing), using **quotation marks** for exact words, and **citing** sources.",
          "Look for **Creative Commons**, **public domain** or **royalty-free** content, and follow the licence rules. **Fair use** allows small parts for teaching or review, with credit.",
        ] },
      ],
      words: [["Intellectual property", "Creations of the mind, like stories and software."], ["Copyright", "The creator's right to control copying of their work."], ["Patent", "Protects an invention."], ["Trademark", "Protects a brand name or logo."], ["Public domain", "Work free for anyone to use."], ["Paraphrase", "Say something in your own words."]],
      activity: { h: "Credit it right", items: ["Find a fact and a picture for a project from a trusted site.", "Paraphrase the fact and write a citation (site, URL, date).", "Find one Creative Commons image and note its licence."] },
      practice: [
        mcq("The symbol © stands for:", ["copyright", "trademark", "patent", "Creative Commons"], 0, "Copyright."),
        mcq("Which protects a new invention?", ["Patent", "Trademark", "Cookie", "Firewall"], 0, "Patent."),
        mcq("Copying a classmate's essay and submitting it as yours is:", ["plagiarism", "paraphrasing", "citing", "fair use"], 0, "Plagiarism."),
        mcq("Writing an idea in your own words is:", ["paraphrasing", "pirating", "phishing", "posting"], 0, "Paraphrasing."),
        mcq("Work that anyone may use freely is in the:", ["public domain", "Recycle Bin", "private domain", "spam folder"], 0, "Public domain."),
        num("India's Copyright Act was passed in which year?", 1957, "Copyright Act, 1957."),
        tf("Using exact words from a website without quotation marks or credit is plagiarism.", true, "Use quotes and cite."),
        tf("Everything on the internet is free to copy because it is online.", false, "Most work is copyrighted."),
      ],
    },
    {
      title: "Computer ethics and AI",
      goal: "Follow computer ethics and use artificial intelligence responsibly.",
      ideas: [
        { h: "Computer ethics", body: [
          "**Ethics** are rules about right and wrong. Computer ethics include: do not use a computer to harm others; do not snoop in others' files; do not use software you have not paid for; do not use others' computers or accounts without permission; give credit for others' work; think about how what you build affects people.",
          "The **digital divide** is the gap between people who have access to computers and the internet and those who do not. Good citizens help close it.",
        ] },
        { h: "Using AI responsibly", body: [
          "**Artificial intelligence (AI)** lets computers do tasks like recognising pictures, translating and writing. AI tools can be helpful but can be **wrong**, **biased**, or make things up. **Deepfakes** are fake videos or audio made with AI.",
          "Use AI as a helper, not to copy homework; **check its answers**; say when you used it; never put personal information into AI tools; follow your school's rules.",
        ] },
      ],
      words: [["Ethics", "Rules about what is right and wrong."], ["Digital divide", "The gap between those with and without technology access."], ["Artificial intelligence", "Computers doing tasks that seem to need human thinking."], ["Bias", "Unfairly favouring some people or ideas."], ["Deepfake", "A fake video or audio made with AI."]],
      activity: { h: "Ethics debate", items: ["Discuss: Is it fair to submit an essay written by an AI tool?", "List three good and three bad uses of AI at school.", "Make a class pledge for responsible technology use."] },
      practice: [
        mcq("Rules about what is right and wrong are:", ["ethics", "hardware", "fonts", "files"], 0, "Ethics."),
        mcq("Reading a classmate's private files without permission is:", ["unethical", "ethical", "netiquette", "backup"], 0, "It is wrong."),
        mcq("The gap between people with and without internet access is the:", ["digital divide", "digital footprint", "firewall", "bandwidth"], 0, "Digital divide."),
        mcq("A fake video made with AI to look real is a:", ["deepfake", "podcast", "vlog", "screenshot"], 0, "Deepfake."),
        mcq("When an AI tool gives you a fact, you should:", ["check it with trusted sources", "always trust it", "share it at once", "copy it as your own"], 0, "AI can be wrong."),
        tf("AI tools can sometimes be biased or make things up.", true, "Always check."),
        tf("It is fine to type your home address and phone number into an AI chatbot.", false, "Keep personal information out."),
        mcq("Which is a responsible use of AI for homework?", ["Asking it to explain a topic, then writing your own answer", "Copying its whole essay", "Hiding that you used it", "Using it to cheat in tests"], 0, "Use it as a helper."),
      ],
    },
  ],
  test: [
    mcq("Information you share on purpose online forms your:", ["active digital footprint", "passive digital footprint", "cookies", "firewall"], 0, "Active."),
    mcq("Cookies are:", ["small files websites store to remember you", "viruses", "passwords", "pictures"], 0, "Small files."),
    mcq("Which protects a brand logo?", ["Trademark", "Patent", "Copyright only", "Cookie"], 0, "Trademark."),
    mcq("Avoid plagiarism by:", ["using your own words and citing sources", "copying quickly", "changing one word", "hiding the source"], 0, "Paraphrase and cite."),
    mcq("A computer ethics rule is:", ["do not use others' accounts without permission", "share pirated games", "read others' emails", "copy others' code as yours"], 0, "Respect others."),
    mcq("AI-made fake videos are called:", ["deepfakes", "podcasts", "blogs", "wikis"], 0, "Deepfakes."),
    num("In which year was India's Copyright Act passed?", 1957, "The Copyright Act was passed in 1957."),
    tf("App permissions you do not need should be turned off.", true, "Protect privacy."),
    tf("AI tools are always correct.", false, "They can be wrong."),
    mcq("The digital divide means:", ["some people have technology access and others do not", "a broken screen", "a split folder", "two monitors"], 0, "Unequal access."),
  ],
};
