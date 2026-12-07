// Internet · Level 1-A … 3-B (what the internet is, browsing, searching, email, connecting, cloud).
import { mcq, tf, num } from "../scratch/practice/types";
import type { CompLesson, PracticeQ } from "./types";

type Part = { lessons: CompLesson[]; test: PracticeQ[] };

export const I1A: Part = {
  lessons: [
    {
      title: "What is the internet?",
      goal: "Explain what the internet is and how computers share information over it.",
      ideas: [
        { h: "A network of networks", body: [
          "When two or more computers are joined so they can share information, they form a **network**. The **internet** is a huge network that joins millions of networks all over the world.",
          "Computers on the internet send information to each other through cables, phone towers and satellites. A message is broken into small pieces called **packets**; they travel separately and are joined again at the other end.",
        ] },
        { h: "Getting online", body: [
          "To use the internet you need a **device** (computer, tablet or phone), a **connection** (Wi-Fi or mobile data) and an **Internet Service Provider (ISP)**: a company that gives you internet access for a fee.",
          "Being connected to the internet is called being **online**; not connected is **offline**.",
        ] },
      ],
      words: [["Network", "Computers joined together to share information."], ["Internet", "A worldwide network of networks."], ["ISP", "Internet Service Provider: a company that gives internet access."], ["Online", "Connected to the internet."], ["Packet", "A small piece of a message sent over the internet."]],
      activity: { h: "Human network", items: ["Stand in a circle. Pass a message written on cards, one word per card (packets), by different paths.", "The last person puts the words back in order.", "Talk about what happens if one card is lost."] },
      practice: [
        mcq("Two or more computers joined to share information form a:", ["network", "folder", "program", "printer"], 0, "That is a network."),
        mcq("The internet is best described as:", ["a worldwide network of networks", "one big computer", "a single website", "a type of keyboard"], 0, "It joins networks all over the world."),
        mcq("A company that gives you internet access is an:", ["ISP", "OS", "CPU", "URL"], 0, "Internet Service Provider."),
        mcq("Being connected to the internet is called being:", ["online", "offline", "logged off", "shut down"], 0, "Online."),
        mcq("Messages travel over the internet in small pieces called:", ["packets", "pixels", "folders", "bytes only"], 0, "Packets."),
        tf("You can be online through Wi-Fi.", true, "Wi-Fi is a common connection."),
        tf("The internet belongs to one company.", false, "No one company owns it."),
        mcq("Which is NOT needed to go online?", ["A printer", "A device", "A connection", "An ISP"], 0, "A printer is not needed."),
      ],
    },
    {
      title: "What we do on the internet",
      goal: "List the main uses of the internet for learning, talking and fun.",
      ideas: [
        { h: "Uses of the internet", body: [
          "**Learning**: look up facts, watch lessons, read e-books, take online classes.",
          "**Communicating**: send **email**, chat, make **video calls**.",
          "**Fun**: watch videos, listen to music, play games.",
          "**Everyday tasks**: shop, book tickets, pay bills, check the weather, find a route on a map.",
        ] },
        { h: "Using it wisely", body: [
          "The internet is useful, but not everything on it is true or safe. Use it with a grown-up's permission, for a fixed time, and tell a trusted adult if something makes you uncomfortable.",
        ] },
      ],
      words: [["Email", "A message sent electronically over the internet."], ["Video call", "Talking to someone while seeing them on screen."], ["E-book", "A book you read on a screen."], ["Online shopping", "Buying things over the internet."]],
      activity: { h: "Internet diary", items: ["For one week, note each time your family uses the internet and why.", "Sort the uses into learning, talking, fun and everyday tasks.", "Share the most surprising use with the class."] },
      practice: [
        mcq("Talking to a grandparent while seeing them on screen is a:", ["video call", "printout", "spreadsheet", "folder"], 0, "Video call."),
        mcq("Which is a learning use of the internet?", ["Watching a science lesson", "Paying a bill", "Ordering food", "Booking a cab"], 0, "Lessons are for learning."),
        mcq("A book read on a screen is an:", ["e-book", "e-mail", "e-shop", "e-ticket"], 0, "E-book."),
        mcq("Checking tomorrow's weather online is an:", ["everyday task", "illness", "offline task", "error"], 0, "An everyday use."),
        tf("Everything on the internet is true.", false, "Check facts on trusted sites."),
        tf("You should tell a trusted adult if something online upsets you.", true, "Always."),
        mcq("Which is a way to communicate on the internet?", ["Email", "Paint", "Calculator", "Notepad"], 0, "Email."),
        mcq("Buying a book from a website is:", ["online shopping", "online learning", "video calling", "offline reading"], 0, "Shopping online."),
      ],
    },
    {
      title: "The World Wide Web and browsers",
      goal: "Tell the difference between the internet and the web, and use a browser to open a website.",
      ideas: [
        { h: "Internet and web", body: [
          "The **World Wide Web (WWW)** is a huge collection of **web pages** stored on computers called **web servers**. The **internet** is the network that carries them. The web is one of the services that runs on the internet (email is another).",
          "The web was invented by **Tim Berners-Lee** in 1989.",
        ] },
        { h: "Web browsers", body: [
          "A **web browser** is an app that opens and shows web pages. Examples: **Microsoft Edge** (comes with Windows 11), **Google Chrome**, **Mozilla Firefox**, **Safari** (Apple).",
          "Type a website address into the **address bar** at the top and press Enter. The page opens in the browser window.",
        ] },
      ],
      steps: [
        { h: "Open a website", items: ["Open **Microsoft Edge** from the taskbar.", "Click the **address bar** at the top.", "Type the address your teacher gives (for example *www.isro.gov.in*) and press **Enter**.", "Scroll down the page and look for pictures and links."] },
      ],
      words: [["World Wide Web", "A collection of web pages linked together on the internet."], ["Web page", "One page of information on the web."], ["Web browser", "An app that shows web pages."], ["Address bar", "Where you type a website address."], ["Web server", "A computer that stores websites."]],
      mistakes: [["“The internet and the web are the same thing.”", "The internet is the network; the web is the pages that travel on it."]],
      activity: { h: "Browser hunt", items: ["Find which browsers are installed on your lab computer.", "Open the same website in two browsers.", "Note one difference in how they look."] },
      practice: [
        mcq("Which is a web browser?", ["Microsoft Edge", "Microsoft Word", "Paint", "Excel"], 0, "Edge is a browser."),
        mcq("Who invented the World Wide Web?", ["Tim Berners-Lee", "Charles Babbage", "Bill Gates", "Steve Jobs"], 0, "Tim Berners-Lee in 1989."),
        mcq("Where do you type a website address?", ["Address bar", "Taskbar", "Recycle Bin", "Status bar"], 0, "The address bar."),
        mcq("A computer that stores websites is a:", ["web server", "web browser", "web page", "keyboard"], 0, "Web server."),
        mcq("The web is:", ["a collection of web pages on the internet", "a type of cable", "the same as email", "a computer virus"], 0, "Web pages that travel on the internet."),
        tf("Email is a service on the internet but not part of the web.", true, "Email and the web are separate services."),
        tf("Google Chrome is a web browser.", true, "Chrome, Edge, Firefox and Safari are all browsers."),
        mcq("Which browser comes with Windows 11?", ["Microsoft Edge", "Safari", "Firefox", "Opera"], 0, "Microsoft Edge is built into Windows 11."),
      ],
    },
  ],
  test: [
    mcq("The internet is:", ["a worldwide network of networks", "a web browser", "a single computer", "a search engine"], 0, "A network of networks."),
    mcq("ISP stands for:", ["Internet Service Provider", "Internal System Program", "Internet Safety Plan", "Input Storage Processor"], 0, "Internet Service Provider."),
    mcq("Not connected to the internet is:", ["offline", "online", "upload", "browse"], 0, "Offline."),
    mcq("An app that shows web pages is a:", ["web browser", "word processor", "spreadsheet", "printer"], 0, "Browser."),
    mcq("Which is NOT a web browser?", ["PowerPoint", "Chrome", "Firefox", "Edge"], 0, "PowerPoint makes slides."),
    mcq("Web pages are stored on:", ["web servers", "keyboards", "mice", "speakers"], 0, "Web servers."),
    mcq("Booking a train ticket online is an example of:", ["an everyday task", "drawing", "typing practice", "offline work"], 0, "Everyday task."),
    tf("The World Wide Web and the internet are exactly the same.", false, "The web runs on the internet."),
    tf("The web was invented in 1989.", true, "By Tim Berners-Lee."),
    mcq("Small pieces of a message sent over the internet are:", ["packets", "parcels", "pages", "pictures"], 0, "Packets."),
  ],
};

export const I1B: Part = {
  lessons: [
    {
      title: "Websites and web addresses",
      goal: "Read the parts of a URL and know common domain endings.",
      ideas: [
        { h: "Websites", body: [
          "A **website** is a group of related web pages. Its first page is the **home page**. Every web page has its own address called a **URL** (Uniform Resource Locator).",
        ] },
        { h: "Parts of a URL", body: [
          "In **https://www.ncert.nic.in/textbook.php**: **https://** is the **protocol** (the *s* means secure); **www.ncert.nic.in** is the **domain name**; **/textbook.php** is the **path** to one page.",
          "Domain endings tell you about the site: **.com** (companies), **.org** (organisations), **.edu** (education), **.gov.in** (Indian government), **.in** (India), **.ac.in** (Indian colleges).",
        ], pic: "url" },
      ],
      words: [["Website", "A group of related web pages."], ["Home page", "The first page of a website."], ["URL", "The address of a web page."], ["Domain name", "The name part of a URL, like ncert.nic.in."], ["https", "A secure way of sending web pages."]],
      activity: { h: "URL detective", items: ["Your teacher writes 5 URLs on the board.", "Circle the protocol, underline the domain name and box the path.", "Guess what kind of organisation runs each site from its ending."] },
      practice: [
        mcq("The address of a web page is its:", ["URL", "ISP", "CPU", "USB"], 0, "URL stands for Uniform Resource Locator, the page's address."),
        mcq("The first page of a website is the:", ["home page", "last page", "back page", "end page"], 0, "Home page."),
        mcq("In https://www.isro.gov.in, the domain name is:", ["www.isro.gov.in", "https://", "isro", ".in only"], 0, "The domain name is www.isro.gov.in."),
        mcq("The 's' in https means the connection is:", ["secure", "slow", "simple", "shared"], 0, "Secure."),
        mcq("A site ending in .gov.in is run by:", ["the Indian government", "a toy shop", "a football club", "a school student"], 0, ".gov.in is government."),
        tf("A website is a group of related web pages.", true, "The pages are linked together and start from a home page."),
        tf("Every web page has its own URL.", true, "Each page has an address."),
        mcq("Which ending is used by many companies?", [".com", ".gov", ".edu", ".ac.in"], 0, ".com was made for commercial (business) websites."),
      ],
    },
    {
      title: "Moving around the web",
      goal: "Use links, Back and Forward, Refresh, Home and tabs in a browser.",
      ideas: [
        { h: "Hyperlinks", body: [
          "A **hyperlink** (link) is text or a picture that takes you to another page when clicked. When you point at a link, the pointer changes to a **hand** 👆. Text links are often blue and underlined.",
          "Moving from page to page using links is called **browsing** or **surfing**.",
        ] },
        { h: "Browser buttons", body: [
          "**Back** (←) goes to the previous page; **Forward** (→) goes ahead again. **Refresh** (⟳, F5) reloads the page. **Home** (⌂) opens your start page.",
          "**Tabs** let you open many pages in one window. **Ctrl + T** opens a new tab; **Ctrl + W** closes the tab; click the tabs to switch. Right-click a link → **Open link in new tab**.",
        ] },
      ],
      words: [["Hyperlink", "Text or a picture that opens another page when clicked."], ["Browsing", "Moving from page to page on the web."], ["Back", "Goes to the previous page."], ["Refresh", "Reloads the page."], ["Tab", "A separate page inside one browser window."]],
      activity: { h: "Link trail", items: ["Start at a children's encyclopaedia site your teacher chooses.", "Follow 5 links and write down the topic of each page.", "Use the Back button to return to the start, counting the clicks."] },
      practice: [
        mcq("When you point at a link, the pointer usually turns into a:", ["hand", "hourglass", "arrow", "I-beam"], 0, "A hand."),
        mcq("Which button takes you to the previous page?", ["Back", "Forward", "Refresh", "Home"], 0, "Back (←) goes to the page you were on before."),
        mcq("Which shortcut opens a new tab?", ["Ctrl + T", "Ctrl + N", "Ctrl + W", "Ctrl + B"], 0, "T for tab."),
        mcq("Which key reloads a web page?", ["F5", "F1", "F7", "F12"], 0, "F5 refreshes."),
        mcq("Moving from page to page on the web is:", ["browsing", "typing", "printing", "saving"], 0, "Browsing or surfing."),
        tf("A picture can be a hyperlink.", true, "Pictures can be links."),
        tf("Ctrl + W closes the current tab.", true, "W closes the tab; Ctrl + T opens a new one."),
        mcq("To open a link without leaving the current page, choose:", ["Open link in new tab", "Refresh", "Back", "Print"], 0, "A new tab keeps the old page."),
      ],
    },
    {
      title: "Favourites, history and downloads",
      goal: "Save favourite pages, use history, and download safely.",
      ideas: [
        { h: "Favourites and history", body: [
          "A **favourite** (called a **bookmark** in Chrome and Firefox) saves a page's address so you can open it again quickly. In Edge, click the ☆ in the address bar or press **Ctrl + D**.",
          "**History** (Ctrl + H) is a list of pages you visited, with dates. You can open a page from it or delete it. **InPrivate** (Edge) or **Incognito** (Chrome) windows do not keep history.",
        ] },
        { h: "Downloads", body: [
          "**Downloading** copies a file from the internet to your computer; **uploading** sends a file from your computer to the internet.",
          "Downloaded files go to the **Downloads** folder; **Ctrl + J** shows them. Download only from trusted websites and with permission.",
        ] },
      ],
      words: [["Favourite / bookmark", "A saved link to a web page."], ["History", "A list of pages you visited."], ["Download", "Copy a file from the internet to your device."], ["Upload", "Send a file from your device to the internet."]],
      activity: { h: "My study shelf", items: ["Bookmark three useful learning sites in a folder named *Study*.", "Open History and find a page you visited earlier today.", "With your teacher, download a worksheet and find it in Downloads."] },
      practice: [
        mcq("A saved link to a web page you like is a:", ["bookmark", "download", "virus", "cookie"], 0, "Bookmark or favourite."),
        mcq("Which shortcut adds a favourite in Edge?", ["Ctrl + D", "Ctrl + H", "Ctrl + J", "Ctrl + F"], 0, "Ctrl + D."),
        mcq("Which shortcut opens browsing history?", ["Ctrl + H", "Ctrl + D", "Ctrl + T", "Ctrl + J"], 0, "H for history."),
        mcq("Copying a file from the internet to your computer is:", ["downloading", "uploading", "browsing", "deleting"], 0, "Downloading."),
        mcq("Sending your photo from your computer to a website is:", ["uploading", "downloading", "bookmarking", "refreshing"], 0, "Uploading."),
        tf("Downloaded files usually go to the Downloads folder.", true, "Press Ctrl + J in the browser to see them."),
        tf("An InPrivate window keeps a full history of the pages you visit.", false, "InPrivate does not save history."),
        mcq("Ctrl + J in a browser shows the:", ["downloads list", "history", "bookmarks bar", "home page"], 0, "Downloads."),
      ],
    },
  ],
  test: [
    mcq("URL stands for:", ["Uniform Resource Locator", "Universal Read Link", "Useful Resource Line", "User Record List"], 0, "Uniform Resource Locator."),
    mcq("In https://www.ncert.nic.in/textbook.php, the path is:", ["/textbook.php", "https://", "www.ncert.nic.in", "nic"], 0, "The path comes after the domain."),
    mcq("A site ending in .edu usually belongs to:", ["an educational institution", "the army", "a shop", "a bank"], 0, "Education."),
    mcq("Which button goes forward to a page you went back from?", ["Forward", "Back", "Home", "Refresh"], 0, "Forward."),
    mcq("Text or a picture that opens another page is a:", ["hyperlink", "home page", "tab", "favourite bar"], 0, "Hyperlink."),
    mcq("Which list shows the pages you visited?", ["History", "Downloads", "Favourites", "Tabs"], 0, "History."),
    mcq("Saving a page's address to visit again is called:", ["bookmarking", "uploading", "refreshing", "printing"], 0, "Bookmarking."),
    tf("Ctrl + T opens a new tab.", true, "T for tab: a new page in the same window."),
    tf("Uploading copies a file from the internet to your computer.", false, "That is downloading."),
    mcq("Files you download should come from:", ["trusted websites", "any pop-up", "unknown emails", "random links"], 0, "Trusted sites only."),
  ],
};

export const I2A: Part = {
  lessons: [
    {
      title: "Search engines",
      goal: "Use a search engine to find information with good keywords.",
      ideas: [
        { h: "What a search engine does", body: [
          "A **search engine** is a website that finds web pages for you. Examples: **Google**, **Bing** (Microsoft), **DuckDuckGo**, and **Kiddle** (made for children).",
          "Type **keywords** in the search box and press Enter. The search engine shows a list of **results**; each has a blue title (link), the URL and a short description. Some results at the top marked **Sponsored** or **Ad** are advertisements.",
        ] },
        { h: "Good keywords", body: [
          "Use a few important words, not a full sentence: *tallest waterfall India* rather than *what is the name of the tallest waterfall in India*.",
          "Check spelling, be specific, and try different words if you do not find what you need.",
        ] },
      ],
      words: [["Search engine", "A website that finds web pages for your keywords."], ["Keyword", "An important word typed in a search."], ["Search results", "The list of pages a search engine shows."], ["Sponsored result", "An advertisement shown among results."]],
      activity: { h: "Keyword race", items: ["Your teacher reads a question, for example *Which is the largest planet?*", "Write the fewest keywords that find the answer.", "Search and check: did your keywords work in the first three results?"] },
      practice: [
        mcq("A website that finds web pages for you is a:", ["search engine", "web server", "browser", "ISP"], 0, "Search engine."),
        mcq("Which is a search engine?", ["Bing", "Edge", "Word", "Windows"], 0, "Bing is Microsoft's search engine."),
        mcq("Important words typed in a search are:", ["keywords", "passwords", "usernames", "domains"], 0, "Keywords."),
        mcq("Which is the better search?", ["capital Australia", "please can you tell me what the capital of Australia is", "the", "aaaa"], 0, "Few, important words."),
        mcq("A result marked 'Ad' or 'Sponsored' is:", ["an advertisement", "always the best answer", "a virus", "a government page"], 0, "It is an advert."),
        tf("Kiddle is a search engine made for children.", true, "Kiddle filters results to be safe for children."),
        tf("If a search does not work, try different keywords.", true, "Change the words."),
        mcq("Google is a:", ["search engine", "web browser only", "operating system", "word processor"], 0, "A search engine."),
      ],
    },
    {
      title: "Smart search tricks",
      goal: "Use quotes, minus, site: and filters to make searches more exact.",
      ideas: [
        { h: "Search operators", body: [
          "**\"Quotes\"** search for the exact phrase: *\"save water tips\"*.",
          "**Minus -** leaves out a word: *jaguar -car* (the animal, not the car).",
          "**site:** searches inside one website: *solar system site:nasa.gov*.",
          "**OR** finds either word: *tiger OR lion habitat*.",
        ] },
        { h: "Filters and tools", body: [
          "Below the search box are tabs: **All**, **Images**, **Videos**, **News**, **Maps**. Choose one to see only that kind of result.",
          "**Tools** can limit results by date (past week, past year). Many search engines also do quick sums and unit conversions: type *25 km in miles*.",
        ] },
      ],
      words: [["Exact phrase", "Words in quotes searched together in that order."], ["Search operator", "A symbol or word that changes how a search works."], ["site:", "Searches inside one website only."], ["Filter", "Shows only one kind of result, like images."]],
      activity: { h: "Operator challenge", items: ["Find pictures of the Taj Mahal at night using the Images tab.", "Find pages about the planet Mercury but not the metal (use minus).", "Find a page about tigers only on a .gov.in site."] },
      practice: [
        mcq("To search for an exact phrase, put it in:", ["quotes", "brackets", "capital letters", "bold"], 0, "Quotes."),
        mcq("Which search leaves out pages about cars?", ["jaguar -car", "jaguar +car", "jaguar car", "\"jaguar car\""], 0, "Minus excludes a word."),
        mcq("Which search looks only inside nasa.gov?", ["moon site:nasa.gov", "moon nasa.gov -site", "\"moon nasa\"", "moon OR nasa"], 0, "site: limits the search."),
        mcq("To see only pictures, click the tab:", ["Images", "News", "Maps", "All"], 0, "Images."),
        mcq("tiger OR lion finds pages with:", ["either word", "neither word", "only tiger", "only lion"], 0, "OR means either."),
        tf("Search engines can convert units like km to miles.", true, "Try it."),
        tf("Tools can limit results to the past year.", true, "Date filters."),
        mcq("A symbol or word that changes how a search works is a:", ["search operator", "browser", "bookmark", "server"], 0, "Search operator."),
      ],
    },
    {
      title: "Checking what you find",
      goal: "Judge whether a website is reliable and give credit to sources.",
      ideas: [
        { h: "Is it reliable?", body: [
          "Ask questions about every site: **Who** wrote it (a known organisation or expert)? **When** was it updated? **Why** was it made (to teach, sell or trick)? Can you find the same fact on **two other trusted sites**?",
          "Government (.gov.in), education (.edu, .ac.in) and well-known encyclopaedia or news sites are usually more reliable. Be careful with sites full of ads, spelling mistakes or shocking claims.",
        ] },
        { h: "Fake news and credit", body: [
          "**Fake news** is false information made to look true. Do not share something until you have checked it.",
          "When you use information or a picture in a project, **cite** it: write the website name, URL and date you visited. Copying someone's work as your own is **plagiarism**.",
        ] },
      ],
      words: [["Reliable", "Can be trusted to be correct."], ["Fake news", "False information that looks real."], ["Cite", "Say where your information came from."], ["Plagiarism", "Copying someone's work and calling it your own."]],
      activity: { h: "True or trick?", items: ["Your teacher shows 4 web pages (some real, some made-up).", "Use the Who, When, Why, Check-two test on each.", "Vote on which ones you trust and explain why."] },
      practice: [
        mcq("Which site is most likely to be reliable for a fact about Indian railways?", ["indianrailways.gov.in", "best-free-prizes.xyz", "a random comment", "an unknown pop-up"], 0, "The official government site."),
        mcq("Checking a fact on two other trusted sites is called:", ["cross-checking", "plagiarism", "downloading", "uploading"], 0, "Cross-checking confirms facts."),
        mcq("False information that looks like real news is:", ["fake news", "a citation", "a URL", "a bookmark"], 0, "Fake news."),
        mcq("Writing the website name and URL you used is:", ["citing a source", "plagiarism", "hacking", "spamming"], 0, "Citing."),
        mcq("A sign that a site may NOT be reliable:", ["lots of spelling mistakes and shocking claims", "a clear author", "a recent update date", "a .gov.in ending"], 0, "Be careful of such sites."),
        tf("Copying a paragraph from a website into your project as your own is plagiarism.", true, "Give credit and use your own words."),
        tf("If a message is shocking, share it quickly before checking.", false, "Check first, share later."),
        mcq("Which question helps check a website?", ["Who wrote it?", "What colour is it?", "How many pictures?", "Is the font big?"], 0, "Who made it matters."),
      ],
    },
  ],
  test: [
    mcq("Which is a search engine made for children?", ["Kiddle", "Excel", "Edge", "Paint"], 0, "Kiddle."),
    mcq("Which search gives the exact phrase 'save the tiger'?", ["\"save the tiger\"", "save -the tiger", "save OR tiger", "site:tiger"], 0, "Quotes."),
    mcq("rocket -toy finds:", ["pages about rockets but not toys", "only toy rockets", "nothing", "toys only"], 0, "Minus removes toy."),
    mcq("To find only videos, use the:", ["Videos tab", "Maps tab", "address bar", "Back button"], 0, "Videos."),
    mcq("Which is the best set of keywords to find the longest river in India?", ["longest river India", "river", "please tell me the river", "India"], 0, "Short and specific."),
    mcq("Plagiarism is:", ["copying work and calling it your own", "citing a source", "searching online", "bookmarking a page"], 0, "Copying without credit."),
    mcq("Before sharing a surprising news message, you should:", ["check it on trusted sites", "forward it to everyone", "add more drama", "delete your history"], 0, "Check it first."),
    tf("site:isro.gov.in searches only on the ISRO website.", true, "site: limits results to one website."),
    tf("Results marked 'Sponsored' are always the most reliable.", false, "They are adverts."),
    mcq("Which kind of website is usually reliable?", ["an official government site", "a site full of pop-up ads", "an unknown site with spelling errors", "a chain message"], 0, "Official sites."),
  ],
};

export const I2B: Part = {
  lessons: [
    {
      title: "Email addresses and accounts",
      goal: "Read an email address and name the parts of an email program.",
      ideas: [
        { h: "What email is", body: [
          "**Email** (electronic mail) sends messages over the internet. It is fast, cheap and can carry files. It was first used in **1971** by **Ray Tomlinson**, who chose the **@** sign.",
          "An **email address** has a **username**, the **@** sign (said *at*), and a **domain name**: **asha.verma@school.edu.in**. Two people cannot have the same email address.",
        ], pic: "email" },
        { h: "Mailbox folders", body: [
          "Email apps (Outlook, Gmail) have folders: **Inbox** (received mail), **Sent** (mail you sent), **Drafts** (unfinished mail), **Spam/Junk** (unwanted mail) and **Deleted/Trash**.",
          "To use email you **sign in** with your address and **password**, and **sign out** when you finish, especially on a shared computer.",
        ] },
      ],
      words: [["Email", "A message sent electronically over the internet."], ["Email address", "username@domain, like ravi@mail.com."], ["Inbox", "The folder for received mail."], ["Drafts", "Mail you have started but not sent."], ["Spam", "Unwanted junk mail."]],
      activity: { h: "Build an address", items: ["Make up a safe pretend email address for a book character.", "Label the username, @ and domain.", "Explain why ravi@mail.com and ravi@mail.in are different addresses."] },
      practice: [
        mcq("Which is a correct email address?", ["meera@school.in", "meera.school.in", "meera@", "@school.in meera"], 0, "username@domain."),
        mcq("The @ sign in an email address is read as:", ["at", "and", "about", "all"], 0, "ravi@mail.com is read as 'ravi at mail dot com'."),
        mcq("Received mail is kept in the:", ["Inbox", "Sent folder", "Drafts", "Trash"], 0, "Inbox."),
        mcq("An unfinished email is saved in:", ["Drafts", "Inbox", "Spam", "Sent"], 0, "Drafts."),
        mcq("Unwanted junk mail goes to:", ["Spam", "Sent", "Drafts", "Favourites"], 0, "Spam/Junk."),
        tf("Two people can have exactly the same email address.", false, "Every address is unique."),
        tf("You should sign out of email on a shared computer.", true, "So others cannot read it."),
        mcq("In ravi@mail.com, the domain name is:", ["mail.com", "ravi", "@", "ravi@mail"], 0, "After the @."),
      ],
    },
    {
      title: "Writing, replying and forwarding",
      goal: "Compose an email, and reply to and forward messages.",
      ideas: [
        { h: "Composing", body: [
          "Click **New mail** (Compose). Fill in **To** (the receiver's address), the **Subject** (a short title), and the **body** (the message). Click **Send**.",
          "A good email has a clear subject, a greeting (*Dear Ma'am*), a short message, and a closing with your name.",
        ] },
        { h: "Reply and forward", body: [
          "**Reply** answers only the sender. **Reply all** answers the sender and everyone else who received it. **Forward** sends the email on to someone new.",
          "Replies start the subject with **RE:**; forwards start with **FW:** (or Fwd:).",
        ] },
      ],
      steps: [
        { h: "Send a class email", items: ["Sign in to the class email account your teacher gives.", "Click **New mail**. In **To**, type your teacher's address.", "Subject: *My weekend*. Write three sentences, then *Regards* and your name.", "Click **Send**, then check the **Sent** folder."] },
      ],
      words: [["Compose", "Write a new email."], ["Subject", "A short title for an email."], ["Reply", "Answer the sender."], ["Reply all", "Answer the sender and all receivers."], ["Forward", "Send a received email on to someone else."]],
      activity: { h: "Email relay", items: ["Write an email to a partner about your favourite book.", "Your partner replies and forwards it to a third classmate.", "Check the RE: and FW: in the subjects."] },
      practice: [
        mcq("Writing a new email is called:", ["composing", "forwarding", "replying", "deleting"], 0, "Compose."),
        mcq("The short title of an email goes in the:", ["Subject", "To", "Body", "Inbox"], 0, "Subject."),
        mcq("To answer only the person who sent an email, click:", ["Reply", "Reply all", "Forward", "Delete"], 0, "Reply."),
        mcq("Sending an email you received on to a new person is:", ["forwarding", "replying", "composing", "drafting"], 0, "Forward."),
        mcq("A subject starting with RE: means the email is a:", ["reply", "forward", "draft", "spam"], 0, "RE: means reply."),
        tf("Reply all sends your answer to everyone who got the email.", true, "Use it only when everyone needs your answer."),
        tf("A subject line is not needed in a good email.", false, "A clear subject helps."),
        mcq("A subject starting with FW: is a:", ["forwarded email", "reply", "new draft", "spam message"], 0, "FW: means forward."),
      ],
    },
    {
      title: "Attachments, CC, BCC and netiquette",
      goal: "Attach files, use CC and BCC, and follow good email manners.",
      ideas: [
        { h: "Attachments", body: [
          "An **attachment** is a file sent with an email: a document, picture or presentation. Click the **paper clip** 📎 **Attach** button and choose the file. The receiver can **download** it.",
          "Do not open attachments from people you do not know: they can carry **viruses**.",
        ] },
        { h: "CC and BCC", body: [
          "**CC** (carbon copy) sends a copy to others; everyone can see who got it. **BCC** (blind carbon copy) sends a copy secretly: other receivers cannot see BCC addresses. BCC protects privacy when emailing many people.",
        ] },
        { h: "Netiquette", body: [
          "**Netiquette** means good manners online. Be polite; do not write in ALL CAPITALS (it looks like shouting); keep it short; check spelling; do not forward chain mails; reply in time.",
        ] },
      ],
      words: [["Attachment", "A file sent with an email."], ["CC", "Carbon copy: others receive a visible copy."], ["BCC", "Blind carbon copy: a hidden copy."], ["Netiquette", "Good manners on the internet."], ["Chain mail", "A message asking you to forward it to many people."]],
      activity: { h: "Polite or not?", items: ["Read five sample emails from your teacher.", "Mark each netiquette mistake (capitals, rudeness, no subject).", "Rewrite one email politely and attach a picture of your work."] },
      practice: [
        mcq("A file sent with an email is an:", ["attachment", "address", "inbox", "subject"], 0, "Attachment."),
        mcq("Which icon is usually used to attach a file?", ["Paper clip", "Bin", "Star", "Envelope"], 0, "Paper clip."),
        mcq("Which hides receivers' addresses from each other?", ["BCC", "CC", "To", "Subject"], 0, "Blind carbon copy."),
        mcq("Good manners on the internet are called:", ["netiquette", "network", "net banking", "newsletter"], 0, "Netiquette."),
        mcq("Writing an email in ALL CAPITALS seems like:", ["shouting", "whispering", "smiling", "thanking"], 0, "It looks like shouting."),
        tf("You should open attachments from strangers to see what they are.", false, "They may contain viruses."),
        tf("Everyone can see who was CC'd on an email.", true, "CC is visible."),
        mcq("A message asking you to forward it to ten friends is a:", ["chain mail", "draft", "reply", "subject"], 0, "Chain mail: do not forward."),
      ],
    },
  ],
  test: [
    mcq("In priya@abc.in, the username is:", ["priya", "abc.in", "@", "in"], 0, "Before the @."),
    mcq("Mail you have sent is stored in:", ["Sent", "Inbox", "Drafts", "Spam"], 0, "The Sent folder keeps a copy of every email you send."),
    mcq("The sign used in every email address is:", ["@", "#", "&", "%"], 0, "Every address is username@domain."),
    mcq("Reply all sends your reply to:", ["the sender and all receivers", "only the sender", "a new person", "nobody"], 0, "Everyone on the email."),
    mcq("To send a copy secretly, put the address in:", ["BCC", "CC", "Subject", "Body"], 0, "BCC (blind carbon copy) addresses are hidden from other receivers."),
    mcq("A file such as a photo sent with an email is called an:", ["attachment", "inbox", "upload bar", "address"], 0, "Attachment."),
    mcq("Which follows netiquette?", ["Writing politely with a clear subject", "Writing in all capitals", "Forwarding chain mails", "Sending rude jokes"], 0, "Be polite and clear."),
    tf("Email was first used in 1971.", true, "By Ray Tomlinson."),
    tf("Forwarding sends an email only back to its sender.", false, "Forwarding sends it to someone new."),
    mcq("The folder for unfinished emails is:", ["Drafts", "Sent", "Spam", "Inbox"], 0, "Drafts."),
  ],
};

export const I3A: Part = {
  lessons: [
    {
      title: "Ways to connect",
      goal: "Compare types of internet connection and understand bandwidth.",
      ideas: [
        { h: "What you need", body: [
          "A **device**, an **ISP**, a **modem** or **router** (which connects your home network to the ISP), and software like a browser. A **modem** turns computer signals into signals that travel on phone or cable lines and back (MOdulator-DEModulator).",
        ] },
        { h: "Types of connection", body: [
          "**Dial-up**: old and very slow, used a phone line. **Broadband / DSL**: fast, always-on, over phone lines. **Fibre (FTTH)**: very fast, uses light in glass fibres. **Mobile data** (4G, 5G): through phone towers. **Wi-Fi**: wireless connection to a nearby router. **Satellite**: for remote places.",
        ] },
        { h: "Speed", body: [
          "**Bandwidth** is how much data a connection can carry each second, measured in **Mbps** (megabits per second) or **Gbps**. A **hotspot** shares a phone's mobile data with other devices over Wi-Fi.",
        ] },
      ],
      words: [["Modem", "A device that converts signals so computers can use phone or cable lines."], ["Router", "Shares one internet connection among many devices."], ["Broadband", "A fast, always-on internet connection."], ["Bandwidth", "How much data a connection carries per second."], ["Hotspot", "Sharing a phone's internet over Wi-Fi."]],
      activity: { h: "Speed test", items: ["With your teacher, run a speed test on the lab network.", "Note the download and upload speed in Mbps.", "Work out how many seconds a 100-megabit file would take."] },
      practice: [
        mcq("Which connection uses light in glass threads?", ["Fibre", "Dial-up", "Satellite", "Bluetooth"], 0, "Fibre optics."),
        mcq("Which was the slowest, oldest type of connection?", ["Dial-up", "Fibre", "5G", "Broadband"], 0, "Dial-up."),
        mcq("Bandwidth is measured in:", ["Mbps", "kg", "°C", "km/h"], 0, "Megabits per second."),
        mcq("Sharing a phone's mobile data with a laptop is a:", ["hotspot", "modem", "server", "URL"], 0, "Hotspot."),
        mcq("Modem is short for:", ["modulator-demodulator", "mode monitor", "modern memory", "mobile device modem"], 0, "MOdulator-DEModulator."),
        num("At 10 megabits per second, how many seconds does an 80-megabit file take?", 8, "80 ÷ 10 = 8."),
        tf("4G and 5G are mobile data connections.", true, "Through phone towers."),
        tf("A router lets many devices share one internet connection.", true, "Phones, laptops and TVs at home all connect through one router."),
      ],
    },
    {
      title: "Internet services",
      goal: "Describe chat, video conferencing, social media, e-learning and other online services.",
      ideas: [
        { h: "Communication services", body: [
          "**Instant messaging/chat** (real-time text), **video conferencing** (Microsoft Teams, Google Meet, Zoom: meetings and online classes), **VoIP** (voice calls over the internet), and **social networking** (sharing posts with friends; most sites need users to be at least **13**).",
        ] },
        { h: "Other services", body: [
          "**E-learning** (online courses, DIKSHA, SWAYAM), **online news**, **streaming** (watching or listening without fully downloading), **online maps** and navigation, **file transfer** (FTP), and **forums** (discussion boards).",
        ] },
      ],
      words: [["Instant messaging", "Sending text messages that arrive at once."], ["Video conferencing", "A meeting with video and sound over the internet."], ["Streaming", "Playing audio or video while it downloads."], ["E-learning", "Learning through online courses."], ["Forum", "An online discussion board."]],
      activity: { h: "Which service?", items: ["Your teacher reads 8 situations (a class from home, a cricket match live…).", "Name the internet service that fits each.", "Discuss one safety rule for each service."] },
      practice: [
        mcq("A live online class with video and sound uses:", ["video conferencing", "a printer", "a spreadsheet", "dial-up only"], 0, "Video conferencing."),
        mcq("Watching a film online without downloading it fully is:", ["streaming", "uploading", "printing", "bookmarking"], 0, "Streaming."),
        mcq("Voice calls over the internet use:", ["VoIP", "USB", "PDF", "RAM"], 0, "Voice over Internet Protocol."),
        mcq("An online discussion board is a:", ["forum", "modem", "router", "bookmark"], 0, "Forum."),
        mcq("Which is a government e-learning platform in India?", ["DIKSHA", "Paint", "Excel", "Notepad"], 0, "DIKSHA."),
        tf("Most social networking sites need users to be at least 13 years old.", true, "Check age rules."),
        tf("Instant messages arrive only after a day.", false, "They arrive at once."),
        mcq("Microsoft Teams is mainly used for:", ["online meetings and classes", "drawing pictures", "making spreadsheets", "editing photos"], 0, "Meetings and classes."),
      ],
    },
    {
      title: "E-commerce and e-governance",
      goal: "Explain online shopping, online banking and government services online.",
      ideas: [
        { h: "E-commerce", body: [
          "**E-commerce** is buying and selling over the internet: shopping sites, food delivery, ticket booking. Types: **B2C** (business to customer), **B2B** (business to business), **C2C** (customer to customer, like selling used items).",
          "Payments use **net banking**, **cards**, **UPI** (Unified Payments Interface, using apps like BHIM) or **cash on delivery**. Shop only on secure (https) sites, and never share an **OTP** or PIN.",
        ] },
        { h: "E-governance", body: [
          "**E-governance** means government services online: **DigiLocker** (digital documents), **IRCTC** (rail tickets), **passport** and **Aadhaar** services, **e-hospital** appointments, and paying bills. **Digital India** is the programme that brings these services online.",
        ] },
      ],
      words: [["E-commerce", "Buying and selling online."], ["UPI", "Unified Payments Interface: instant payments from a phone."], ["OTP", "One-Time Password sent to confirm a payment or login."], ["E-governance", "Government services provided online."], ["DigiLocker", "A government app to keep official documents digitally."]],
      mistakes: [["“The bank called asking for my OTP, so I gave it.”", "Banks never ask for an OTP or PIN. Never share them."]],
      activity: { h: "Plan a trip", items: ["Plan a pretend family trip: list the online services you would use (tickets, hotel, maps, payments).", "Mark each as e-commerce or e-governance.", "Write two safety rules for paying online."] },
      practice: [
        mcq("Buying and selling over the internet is:", ["e-commerce", "e-governance", "e-learning", "e-mail"], 0, "E-commerce."),
        mcq("Selling your old bicycle to another person online is:", ["C2C", "B2B", "B2C", "G2C"], 0, "Customer to customer."),
        mcq("UPI stands for:", ["Unified Payments Interface", "Universal Phone Internet", "User Payment ID", "Unique Private Info"], 0, "Unified Payments Interface."),
        mcq("A government app that stores your official documents is:", ["DigiLocker", "Paint", "YouTube", "Excel"], 0, "DigiLocker."),
        mcq("Booking a railway ticket on IRCTC is an example of:", ["e-governance", "plagiarism", "cyberbullying", "streaming"], 0, "A government service online."),
        tf("You should share your OTP if a caller says they are from the bank.", false, "Never share an OTP."),
        tf("Shop only on websites whose address starts with https.", true, "https is secure."),
        mcq("Digital India is a programme to:", ["bring government services online", "sell computers only", "ban the internet", "make paper forms"], 0, "Services online."),
      ],
    },
  ],
  test: [
    mcq("Which device shares one internet connection among many devices?", ["Router", "Monitor", "Scanner", "Speaker"], 0, "Router."),
    mcq("The fastest of these connections is usually:", ["fibre", "dial-up", "a phone line modem", "floppy disk"], 0, "Fibre."),
    num("At 20 megabits per second, how many seconds does a 100-megabit file take?", 5, "100 ÷ 20 = 5."),
    mcq("Playing music online while it downloads is:", ["streaming", "attaching", "bookmarking", "scanning"], 0, "Streaming."),
    mcq("Google Meet and Zoom are used for:", ["video conferencing", "spreadsheets", "drawing", "typing practice"], 0, "Video meetings."),
    mcq("A one-time code sent to confirm a payment is an:", ["OTP", "URL", "ISP", "LAN"], 0, "One-Time Password."),
    mcq("Getting a certificate from a government website is:", ["e-governance", "e-commerce", "streaming", "spam"], 0, "E-governance."),
    tf("A company buying from another company online is B2B.", true, "Business to business."),
    tf("A hotspot shares a phone's mobile data with other devices.", true, "The phone acts like a small Wi-Fi router."),
    mcq("BHIM is an app used for:", ["UPI payments", "drawing", "video editing", "email"], 0, "UPI payments."),
  ],
};

export const I3B: Part = {
  lessons: [
    {
      title: "Cloud computing",
      goal: "Explain cloud computing, its types and its advantages.",
      ideas: [
        { h: "What the cloud is", body: [
          "**Cloud computing** means using storage, software and computing power on **servers over the internet** instead of only on your own computer. *The cloud* is just other people's computers in big **data centres**.",
          "You meet the cloud every day: **OneDrive**, **Google Drive**, **Microsoft 365 online**, online games and streaming.",
        ] },
        { h: "Types and benefits", body: [
          "Service types: **SaaS** (Software as a Service: use apps in a browser, e.g. Word online), **PaaS** (Platform: tools to build apps), **IaaS** (Infrastructure: rent servers and storage).",
          "**Advantages**: use from any device and place, automatic backup, easy sharing, no need for a powerful computer, pay for what you use. **Disadvantages**: needs internet, privacy and security worries, monthly costs.",
        ] },
      ],
      words: [["Cloud computing", "Using storage and software on internet servers."], ["Data centre", "A building full of servers."], ["SaaS", "Software used over the internet in a browser."], ["IaaS", "Renting servers and storage over the internet."], ["Backup", "A spare copy kept safe in case of loss."]],
      activity: { h: "Cloud or not?", items: ["List 8 apps you or your family use.", "Mark which ones keep your data in the cloud.", "Write one advantage and one risk for your favourite one."] },
      practice: [
        mcq("Using storage and software on internet servers is:", ["cloud computing", "dial-up", "word wrap", "defragmenting"], 0, "Cloud computing."),
        mcq("Which is a cloud storage service?", ["OneDrive", "Paint", "Notepad", "Calculator"], 0, "OneDrive."),
        mcq("Using Word in a browser without installing it is an example of:", ["SaaS", "IaaS", "PaaS", "LAN"], 0, "Software as a Service."),
        mcq("A building full of servers is a:", ["data centre", "cyber café", "computer lab", "post office"], 0, "Data centre."),
        mcq("Which is a disadvantage of the cloud?", ["It needs an internet connection", "You can use it anywhere", "Files are backed up", "Sharing is easy"], 0, "No internet, no cloud."),
        tf("Files in the cloud can be opened from different devices.", true, "From anywhere with internet."),
        tf("The cloud is a real cloud in the sky.", false, "It is servers in data centres."),
        mcq("Renting servers and storage over the internet is:", ["IaaS", "SaaS", "UPI", "URL"], 0, "Infrastructure as a Service."),
      ],
    },
    {
      title: "Storing, sharing and working together",
      goal: "Upload, share and co-edit files in OneDrive with the right permissions.",
      ideas: [
        { h: "Storing and sharing", body: [
          "Sign in to **OneDrive** (or Google Drive). **Upload** files or folders; they **sync** so the same version is on every device.",
          "Click **Share**, type a person's email, and choose **Can edit** or **Can view**. You can also copy a **link**. Share only with people who need it, and stop sharing when finished.",
        ] },
        { h: "Working together", body: [
          "**Co-authoring**: several people edit the same Word, Excel or PowerPoint file online at the same time; you see their cursors and names. **Comments** (@mention a classmate) and **Version history** (restore an earlier copy) help teamwork.",
          "Other tools: **Microsoft Teams** and **Google Classroom** for class work, **Forms** for surveys and quizzes, shared calendars.",
        ] },
      ],
      steps: [
        { h: "Share a group project", items: ["Open **OneDrive** in the browser and sign in with your school account.", "Click **New → Word document** and name it *Group Project*.", "Click **Share**, type your partners' school emails, choose **Can edit**, and send.", "Each partner types one section; add a **comment** on a partner's paragraph."] },
      ],
      words: [["Sync", "Keeping the same files up to date on all devices."], ["Share", "Give others access to a file."], ["Co-authoring", "Editing a file together at the same time."], ["Version history", "Earlier saved copies you can restore."], ["Permission", "Whether someone can view or edit."]],
      activity: { h: "Class survey", items: ["Make a 5-question Microsoft Form about favourite sports.", "Share the link with your class.", "Look at the automatic summary chart of results."] },
      practice: [
        mcq("Several students editing one file online at the same time is:", ["co-authoring", "downloading", "plagiarism", "formatting"], 0, "Co-authoring."),
        mcq("To let a friend read a file but not change it, choose:", ["Can view", "Can edit", "Delete", "Sync"], 0, "View only."),
        mcq("Keeping the same files updated on all your devices is:", ["syncing", "zipping", "printing", "renaming"], 0, "Syncing copies changes to every device signed in to the account."),
        mcq("To go back to an earlier copy of a shared file, use:", ["Version history", "Undo only", "Recycle Bin", "Zoom"], 0, "Version history."),
        mcq("Which is used to make online surveys and quizzes?", ["Microsoft Forms", "Paint", "Notepad", "File Explorer"], 0, "Forms."),
        tf("You should share files only with people who need them.", true, "Protect your work."),
        tf("Comments let you leave a note on part of a shared document.", true, "Comments help a team discuss changes without editing the text."),
        mcq("Typing @ and a classmate's name in a comment will:", ["notify that classmate", "delete the file", "print the page", "close the file"], 0, "@mentions notify people."),
      ],
    },
    {
      title: "Blogs, podcasts and creating online",
      goal: "Describe blogs, vlogs, podcasts and wikis, and how to publish responsibly.",
      ideas: [
        { h: "Ways to publish", body: [
          "A **blog** (web log) is a website with posts shown newest first; a **blogger** writes it. A **vlog** is a video blog. A **podcast** is a series of audio (or video) episodes people can listen to or download. A **wiki** is a website anyone allowed can edit together (like Wikipedia).",
          "Other online creations: e-portfolios, digital stories, school newsletters.",
        ] },
        { h: "Publishing responsibly", body: [
          "Before you post, think: Is it true? Is it kind? Would I be happy for my teacher, family or a future college to see it? Do not share personal details. Use your **own** pictures and music, or ones with a licence that allows it (like **Creative Commons**), and give credit.",
        ] },
      ],
      words: [["Blog", "A website with posts shown newest first."], ["Vlog", "A video blog."], ["Podcast", "A series of audio episodes online."], ["Wiki", "A website many people edit together."], ["Creative Commons", "Licences that let creators share work with simple rules."]],
      activity: { h: "Class podcast", items: ["In groups, plan a 2-minute podcast episode about a school event.", "Write a script and record it with the Sound Recorder app.", "Write a short blog post to go with it, with credit for any music used."] },
      practice: [
        mcq("A website with posts shown newest first is a:", ["blog", "spreadsheet", "browser", "router"], 0, "A blog (web log) shows the latest post at the top."),
        mcq("A blog made of videos is a:", ["vlog", "podcast", "wiki", "forum"], 0, "Vlog means video blog."),
        mcq("A series of audio episodes you can listen to online is a:", ["podcast", "wiki", "spreadsheet", "slide"], 0, "Podcast."),
        mcq("A website that many people edit together is a:", ["wiki", "blog only", "email", "modem"], 0, "A wiki, like Wikipedia, is written by many people together."),
        mcq("Which question should you ask before posting?", ["Is it true and kind?", "Is the font fancy?", "How many emojis?", "Is it long?"], 0, "True and kind."),
        tf("You may use any song from the internet in your video without credit.", false, "Use licensed music and give credit."),
        tf("Creative Commons licences let creators share work with rules.", true, "For example: use it freely, but give credit."),
        mcq("The person who writes a blog is a:", ["blogger", "browser", "server", "hacker"], 0, "Blogger."),
      ],
    },
  ],
  test: [
    mcq("Cloud computing means:", ["using storage and software on internet servers", "a weather forecast", "using a USB drive only", "drawing clouds in Paint"], 0, "Internet servers."),
    mcq("Google Drive is an example of:", ["cloud storage", "a web browser", "an ISP", "a modem"], 0, "Cloud storage."),
    mcq("Which is an advantage of the cloud?", ["Files can be reached from any device", "It works without internet", "It is never hacked", "It never costs money"], 0, "Access anywhere."),
    mcq("SaaS stands for:", ["Software as a Service", "Storage and a Server", "System as a Software", "Safe and Secure"], 0, "Software as a Service."),
    mcq("Permission that lets a partner change a shared file is:", ["Can edit", "Can view", "Blocked", "Offline"], 0, "Can edit."),
    mcq("Restoring an older copy of a shared document uses:", ["Version history", "Format Painter", "Spell check", "Hotspot"], 0, "Version history."),
    mcq("A video blog is called a:", ["vlog", "wiki", "podcast", "forum"], 0, "Vlog = video + blog."),
    tf("Wikipedia is an example of a wiki.", true, "Many people edit it."),
    tf("Co-authoring means only one person can edit at a time.", false, "Many people edit together."),
    mcq("Before posting a photo of a friend online, you should:", ["ask their permission", "post it quickly", "add their address", "tag strangers"], 0, "Ask first."),
  ],
};
