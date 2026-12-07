// Screen pictures for the Internet module: browser, search, email, Wi-Fi, video calls, shopping and the cloud
// (simplified and labelled; made-up sites and people).
import React from "react";
import { Badge, C, Note, Svg, T } from "./screenKit";

/** A browser window: tab strip, Back/Forward/Refresh/Home, the address bar with a padlock, and the page below (y + 66). */
function Browser({ x, y, w, h, tabs, url, lock = true, children }: { x: number; y: number; w: number; h: number; tabs: string[]; url: string; lock?: boolean; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x + 8} ${y} H${x + w - 8} Q${x + w} ${y} ${x + w} ${y + 8} V${y + 30} H${x} V${y + 8} Q${x} ${y} ${x + 8} ${y} Z`} fill={C.surface2} />
      {tabs.map((t, i) => <g key={t}>
        <rect x={x + 8 + i * 158} y={y + 5} width={152} height={25} rx={6} fill={i === 0 ? C.surface : "none"} stroke={i === 0 ? C.line : "none"} />
        <T x={x + 18 + i * 158} y={y + 22} s={t} size={10.5} bold={i === 0} />
        <T x={x + 150 + i * 158} y={y + 22} s="✕" size={9} fill={C.muted} anchor="end" />
      </g>)}
      <T x={x + 14 + tabs.length * 158} y={y + 22} s="+" size={14} />
      <T x={x + w - 14} y={y + 20} s="—   ☐   ✕" size={11} anchor="end" />
      {["←", "→", "⟳", "⌂"].map((s, i) => <T key={s} x={x + 18 + i * 24} y={y + 52} s={s} size={14} anchor="middle" />)}
      <rect x={x + 108} y={y + 36} width={w - 190} height={24} rx={12} fill={C.surface2} stroke={C.line} />
      <T x={x + 122} y={y + 53} s={`${lock ? "🔒" : "⚠"}  ${url}`} size={11} />
      <T x={x + w - 96} y={y + 53} s="☆" size={14} anchor="middle" />
      <T x={x + w - 58} y={y + 53} s="⭳" size={14} anchor="middle" />
      <T x={x + w - 24} y={y + 53} s="⋯" size={14} anchor="middle" />
      <line x1={x + 1} y1={y + 66} x2={x + w - 1} y2={y + 66} stroke={C.line} />
      {children}
    </g>
  );
}

/** A simple app window with a coloured title bar. */
function AppWin({ x, y, w, h, title, tone = C.brand, children }: { x: number; y: number; w: number; h: number; title: string; tone?: string; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x + 8} ${y} H${x + w - 8} Q${x + w} ${y} ${x + w} ${y + 8} V${y + 26} H${x} V${y + 8} Q${x} ${y} ${x + 8} ${y} Z`} fill={tone} />
      <text x={x + 12} y={y + 18} fontSize={12} fill="#ffffff" fontWeight={700}>{title}</text>
      <text x={x + w - 14} y={y + 18} textAnchor="end" fontSize={12} fill="#ffffff">—   ☐   ✕</text>
      {children}
    </g>
  );
}

const Box = ({ x, y, w, h, s, sub, tone = C.surface2, stroke = C.line }: { x: number; y: number; w: number; h: number; s: string; sub?: string; tone?: string; stroke?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill={tone} stroke={stroke} strokeWidth={1.5} />
    <T x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} s={s} size={11.5} bold anchor="middle" />
    {sub && <T x={x + w / 2} y={y + h / 2 + 14} s={sub} size={10} fill={C.muted} anchor="middle" />}
  </g>
);

const Field = ({ x, y, w, label, s, on }: { x: number; y: number; w: number; label: string; s: string; on?: boolean }) => (
  <g>
    <T x={x} y={y + 15} s={label} size={11} bold fill={C.muted} />
    <rect x={x + 58} y={y} width={w - 58} height={22} rx={4} fill={on ? C.brandSoft : C.surface} stroke={on ? C.brand : C.line} />
    <T x={x + 66} y={y + 15} s={s} size={11} />
  </g>
);

const Btn = ({ x, y, w, s, on, tone, size = 11 }: { x: number; y: number; w: number; s: string; on?: boolean; tone?: string; size?: number }) => (
  <g><rect x={x} y={y} width={w} height={24} rx={5} fill={tone ?? (on ? C.brand : C.surface2)} stroke={on || tone ? "none" : C.line} /><text x={x + w / 2} y={y + 16} textAnchor="middle" fontSize={size} fontWeight={on || tone ? 700 : 400} fill={on || tone ? "#ffffff" : C.ink}>{s}</text></g>
);

const Arrow = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={1.6} markerEnd="url(#cs-arrow)" />;

const Packet = ({ x, y, n }: { x: number; y: number; n: number }) => <g><rect x={x - 8} y={y - 8} width={16} height={16} rx={3} fill={C.accentSoft} stroke={C.accent} /><T x={x} y={y + 4} s={String(n)} size={10} bold anchor="middle" /></g>;

export const NET_SCREENS = {
  netMap: () => (
    <Svg w={640} h={316} label="How a home reaches the internet: a laptop, a phone and a desktop connect by Wi-Fi or cable to the router; the router connects to the Internet Service Provider (ISP); the ISP joins the internet, a huge network of networks that also links schools, offices and the web servers where websites are stored. Data travels as numbered packets that can take different paths.">
      <rect x={10} y={20} width={120} height={220} rx={10} fill={C.surface2} stroke={C.line} strokeDasharray="5 4" />
      <T x={70} y={38} s="Home network" size={11} bold anchor="middle" />
      {[["💻", "Laptop", 80], ["📱", "Phone", 140], ["🖥", "Desktop", 200]].map(([e, n, y]) => <g key={n as string}><text x={34} y={(y as number) + 6} fontSize={22}>{e}</text><T x={64} y={(y as number) + 2} s={n as string} size={11} /></g>)}
      <Box x={160} y={110} w={90} h={52} s="📶 Router" sub="Wi-Fi / cable" />
      {[80, 140, 200].map((y) => <line key={y} x1={118} y1={y} x2={160} y2={136} stroke={C.muted} strokeDasharray={y === 200 ? "" : "3 3"} />)}
      <Arrow x1={250} y1={136} x2={284} y2={136} />
      <Box x={286} y={110} w={96} h={52} s="ISP" sub="service provider" tone={C.brandSoft} stroke={C.brand} />
      <T x={334} y={180} s="e.g. a phone or cable company" size={9.5} fill={C.muted} anchor="middle" />
      <Arrow x1={382} y1={136} x2={414} y2={136} />
      <ellipse cx={510} cy={136} rx={96} ry={70} fill={C.accentSoft} stroke={C.accent} strokeWidth={1.5} />
      {[[460, 100], [520, 84], [570, 120], [470, 160], [540, 176], [510, 132]].map(([a, b], i, arr) => <g key={i}>
        {arr.slice(i + 1).filter((_, k) => (i + k) % 2 === 0).map(([c, d], k) => <line key={k} x1={a} y1={b} x2={c} y2={d} stroke={C.accent} strokeWidth={1} />)}
        <circle cx={a} cy={b} r={6} fill={C.surface} stroke={C.accent} strokeWidth={1.5} />
      </g>)}
      <T x={510} y={60} s="The internet" size={12} bold anchor="middle" />
      <T x={510} y={222} s="a network of networks" size={10.5} fill={C.muted} anchor="middle" />
      <text x={432} y={34} fontSize={18}>🏫</text><T x={456} y={30} s="Schools, offices" size={10.5} />
      <line x1={460} y1={40} x2={470} y2={90} stroke={C.muted} />
      <text x={530} y={266} fontSize={18}>🗄</text><T x={556} y={262} s="Web servers" size={10.5} />
      <line x1={530} y1={206} x2={538} y2={246} stroke={C.muted} />
      <Packet x={266} y={120} n={1} /><Packet x={398} y={120} n={2} /><Packet x={470} y={196} n={3} />
      <Note x={320} y={306} s="Data travels in numbered packets; they may take different paths and are put back in order." />
    </Svg>
  ),
  browser: () => (
    <Svg w={640} h={340} label="A web browser window: tabs at the top with a plus to open a new tab; the Back, Forward, Refresh and Home buttons; the address bar with a padlock and the web address; the star to add a favourite; downloads; and the Settings and more menu. A science web page with a menu, a picture and underlined links is shown below.">
      <Browser x={10} y={10} w={620} h={300} tabs={["Space Lab – Home", "New tab"]} url="https://www.spacelab.edu.in">
        <rect x={11} y={77} width={618} height={36} fill="#0b1d3a" />
        <text x={30} y={101} fontSize={15} fontWeight={700} fill="#ffffff">🚀 Space Lab</text>
        {["Home", "Planets", "Missions", "Quiz"].map((s, i) => <text key={s} x={330 + i * 72} y={100} fontSize={11.5} fill="#dee2e6">{s}</text>)}
        <rect x={30} y={126} width={220} height={150} rx={6} fill="#14284b" />
        <circle cx={140} cy={200} r={44} fill="#f08c00" /><ellipse cx={140} cy={200} rx={70} ry={12} fill="none" stroke="#ffd43b" strokeWidth={3} />
        <text x={270} y={146} fontSize={16} fontWeight={700} fill="#141a2b">Saturn, the ringed planet</text>
        {["Saturn is the sixth planet from the Sun. Its rings", "are made of ice and rock. Read more about"].map((l, i) => <text key={i} x={270} y={172 + i * 20} fontSize={11.5} fill="#141a2b">{l}</text>)}
        <text x={270} y={212} fontSize={11.5} fill="#1c64f2" textDecoration="underline">its moons</text><text x={330} y={212} fontSize={11.5} fill="#141a2b">or take the</text>
        <text x={396} y={212} fontSize={11.5} fill="#1c64f2" textDecoration="underline">planet quiz</text><text x={462} y={212} fontSize={11.5} fill="#141a2b">.</text>
      </Browser>
      <Badge x={92} y={6} n={1} /><Badge x={56} y={74} n={2} /><Badge x={300} y={74} n={3} /><Badge x={534} y={74} n={4} /><Badge x={606} y={74} n={5} />
      <Note x={320} y={332} s="1 Tabs  ·  2 Back, Forward, Refresh, Home  ·  3 Address bar  ·  4 Add to favourites  ·  5 Settings" />
    </Svg>
  ),
  siteMap: () => (
    <Svg w={640} h={290} label="A website is a set of linked web pages. The home page www.greenschool.in links to About us (/about), Gallery (/gallery) and Contact (/contact); Gallery links on to Sports Day (/gallery/sports-day). Each page has its own web address.">
      <Box x={230} y={14} w={180} h={56} s="🏠 Home page" sub="www.greenschool.in" tone={C.brandSoft} stroke={C.brand} />
      {[["About us", "/about", 40], ["Gallery", "/gallery", 240], ["Contact", "/contact", 440]].map(([s, p, x]) => <g key={s as string}>
        <Arrow x1={320} y1={70} x2={(x as number) + 80} y2={112} />
        <Box x={x as number} y={118} w={160} h={52} s={s as string} sub={`greenschool.in${p}`} />
      </g>)}
      <Arrow x1={320} y1={170} x2={320} y2={200} />
      <Box x={220} y={206} w={200} h={52} s="Sports Day photos" sub="…/gallery/sports-day" />
      <T x={480} y={222} s="Links join the pages," size={11} />
      <T x={480} y={238} s="so you can move around" size={11} />
      <T x={480} y={254} s="the whole website." size={11} />
      <Note x={320} y={282} s="Website = many linked web pages. The home page is the first one; every page has its own address." />
    </Svg>
  ),
  hyperlink: () => (
    <Svg w={640} h={330} label="Moving around the web: the pointer turns into a hand over the underlined link 'Sports Day photos', and the link's address appears at the bottom-left of the window. Holding or right-clicking the Back button shows the list of pages visited in this tab.">
      <Browser x={10} y={10} w={620} h={292} tabs={["Green School"]} url="https://www.greenschool.in">
        <text x={190} y={104} fontSize={16} fontWeight={700} fill="#141a2b">Welcome to Green School</text>
        {["Our school has 40 classrooms, a science lab and a big", "playground. See the"].map((l, i) => <text key={i} x={190} y={130 + i * 20} fontSize={11.5} fill="#141a2b">{l}</text>)}
        <text x={306} y={150} fontSize={11.5} fill="#1c64f2" textDecoration="underline" fontWeight={700}>Sports Day photos</text>
        <text x={418} y={150} fontSize={11.5} fill="#141a2b">or the</text>
        <text x={456} y={150} fontSize={11.5} fill="#1c64f2" textDecoration="underline">school map</text>
        <text x={350} y={176} fontSize={22}>👆</text>
        <rect x={190} y={196} width={80} height={60} rx={4} fill="#d3f9d8" /><text x={230} y={234} textAnchor="middle" fontSize={22}>🖼</text>
        <T x={282} y={232} s="Pictures can be links too." size={11} fill={C.muted} />
        <rect x={11} y={278} width={250} height={22} fill={C.surface2} stroke={C.line} />
        <T x={18} y={293} s="https://www.greenschool.in/gallery/sports-day" size={9.5} />
        <rect x={18} y={70} width={160} height={92} rx={6} fill={C.surface} stroke={C.ink} />
        {["Green School", "Gallery", "Sports Day photos", "Show full history"].map((s, i) => <g key={s}>{i === 0 && <rect x={22} y={74} width={152} height={20} rx={3} fill={C.brandSoft} />}<T x={30} y={88 + i * 21} s={s} size={10.5} bold={i === 0} fill={i === 3 ? C.muted : C.ink} /></g>)}
      </Browser>
      <Badge x={30} y={56} n={1} /><Badge x={300} y={178} n={2} /><Badge x={262} y={290} n={3} />
      <Note x={320} y={322} s="1 Back list (right-click Back)  ·  2 Pointer becomes a hand on a link  ·  3 The link's address" />
    </Svg>
  ),
  history: () => (
    <Svg w={640} h={340} label="Favourites, history and downloads in the browser: clicking the star shows 'Favourite added' with a name and the folder Study; the History panel (Ctrl + H) lists pages visited today with times; the Downloads panel (Ctrl + J) shows worksheet.pdf with Open file and Show in folder.">
      <Browser x={10} y={10} w={620} h={300} tabs={["Planet facts"]} url="https://www.spacelab.edu.in/planets">
        <rect x={30} y={90} width={210} height={124} rx={8} fill={C.surface} stroke={C.ink} />
        <T x={42} y={110} s="⭳ Downloads (Ctrl + J)" size={11.5} bold />
        <text x={44} y={142} fontSize={20}>📄</text><T x={74} y={136} s="worksheet.pdf" size={11} bold /><T x={74} y={152} s="1.2 MB · Done" size={10} fill={C.muted} />
        <T x={44} y={180} s="Open file" size={10.5} fill={C.brand} /><T x={120} y={180} s="Show in folder" size={10.5} fill={C.brand} />
        <T x={44} y={202} s="Saved in: This PC › Downloads" size={10} fill={C.muted} />
        <rect x={262} y={70} width={200} height={130} rx={8} fill={C.surface} stroke={C.ink} />
        <T x={274} y={90} s="★ Favourite added" size={11.5} bold />
        <T x={274} y={114} s="Name" size={10} fill={C.muted} /><rect x={274} y={118} width={176} height={20} rx={3} fill={C.surface2} stroke={C.line} /><T x={280} y={132} s="Planet facts" size={10.5} />
        <T x={274} y={154} s="Folder" size={10} fill={C.muted} /><rect x={274} y={158} width={176} height={20} rx={3} fill={C.surface2} stroke={C.line} /><T x={280} y={172} s="📁 Study ▾" size={10.5} />
        <Btn x={384} y={182} w={66} s="Done" on size={10} />
        <rect x={478} y={70} width={146} height={234} fill={C.surface} stroke={C.line} />
        <T x={488} y={90} s="🕘 History (Ctrl + H)" size={11} bold />
        <T x={488} y={110} s="Today" size={10} bold fill={C.muted} />
        {[["Planet facts", "10:42"], ["Saturn – Space Lab", "10:31"], ["Search: saturn rings", "10:29"], ["Green School", "09:15"]].map(([a, b], i) => <g key={a}><T x={488} y={132 + i * 34} s={a} size={10.5} /><T x={488} y={146 + i * 34} s={b} size={9.5} fill={C.muted} /></g>)}
        <T x={488} y={292} s="🗑 Clear browsing data" size={10} fill={C.muted} />
      </Browser>
      <Note x={320} y={332} s="Favourites keep pages you choose; History lists every page you visited; Downloads holds saved files." />
    </Svg>
  ),
  search: () => (
    <Svg w={640} h={350} label="A search results page: keywords 'largest planet solar system' in the search box; tabs All, Images, Videos, News and Maps; the number of results; a result marked Sponsored, which is an advert; and ordinary results, each with a blue title link, the site address and a short snippet.">
      <Browser x={10} y={10} w={620} h={312} tabs={["largest planet – Search"]} url="https://www.bing.com/search?q=largest+planet+solar+system">
        <rect x={30} y={78} width={380} height={28} rx={14} fill={C.surface} stroke={C.ink} />
        <T x={46} y={97} s="largest planet solar system" size={12} /><T x={394} y={97} s="🔍" size={12} anchor="end" />
        {["All", "Images", "Videos", "News", "Maps", "Tools ▾"].map((s, i) => <g key={s}><T x={34 + i * 62} y={128} s={s} size={11} bold={i === 0} />{i === 0 && <rect x={32} y={133} width={22} height={3} rx={1.5} fill={C.brand} />}</g>)}
        <T x={34} y={154} s="About 3,10,00,000 results" size={10} fill={C.muted} />
        <rect x={28} y={162} width={420} height={50} rx={6} fill={C.warnSoft} />
        <T x={36} y={178} s="Sponsored · www.telescope-shop.example" size={10} bold />
        <text x={36} y={196} fontSize={12.5} fill="#1c64f2">Buy a Telescope – 40% Off Today</text>
        <T x={36} y={208} s="Free delivery on all orders…" size={10} fill={C.muted} />
        {[["Jupiter: the largest planet – Space Lab", "www.spacelab.edu.in › planets › jupiter", "Jupiter is more than 11 times as wide as Earth…"], ["Planets in order of size – Science Kids", "www.sciencekids.example › planets", "From Jupiter, the biggest, down to Mercury…"]].map(([a, b, c], i) => <g key={a}>
          <T x={36} y={234 + i * 46} s={b} size={10} fill={C.good} />
          <text x={36} y={250 + i * 46} fontSize={12.5} fill="#1c64f2">{a}</text>
          <T x={36} y={264 + i * 46} s={c} size={10} fill={C.muted} />
        </g>)}
        <rect x={470} y={78} width={150} height={150} rx={8} fill={C.surface2} />
        <circle cx={545} cy={130} r={34} fill="#d9a066" /><rect x={512} y={118} width={66} height={6} fill="#b5774a" /><rect x={512} y={134} width={66} height={5} fill="#b5774a" />
        <T x={545} y={186} s="Jupiter" size={12} bold anchor="middle" /><T x={545} y={204} s="5th planet from the Sun" size={9.5} fill={C.muted} anchor="middle" />
      </Browser>
      <Badge x={420} y={92} n={1} /><Badge x={420} y={130} n={2} /><Badge x={454} y={176} n={3} /><Badge x={454} y={246} n={4} />
      <Note x={320} y={342} s="1 Keywords  ·  2 Kinds of results  ·  3 Sponsored = an advert  ·  4 Title link, address and snippet" />
    </Svg>
  ),
  searchOps: () => (
    <Svg w={640} h={300} label="Search operators with examples: quotation marks find an exact phrase; a minus sign leaves out a word; site: searches only one site or kind of site; filetype: finds a kind of file such as PDF; OR finds either word. The Tools menu filters results by time, such as Past week.">
      {[["\" \"", "\"save water tips\"", "the exact phrase, in this order"], ["−", "mercury −metal", "leave out pages with the word metal"], ["site:", "tiger census site:gov.in", "only government of India sites"], ["filetype:", "solar system filetype:pdf", "only PDF files"], ["OR", "cheetah OR leopard", "pages with either word"]].map(([op, ex, means], i) => <g key={op}>
        <rect x={10} y={10 + i * 48} width={620} height={42} rx={8} fill={i % 2 ? C.surface : C.surface2} stroke={C.line} />
        <T x={52} y={36 + i * 48} s={op} size={14} bold anchor="middle" fill={C.brand} />
        <rect x={100} y={19 + i * 48} width={260} height={24} rx={12} fill={C.surface} stroke={C.ink} />
        <text x={114} y={36 + i * 48} fontSize={12} fontFamily="Consolas, monospace" fill={C.ink}>{ex}</text>
        <T x={376} y={36 + i * 48} s={`→ ${means}`} size={11.5} />
      </g>)}
      <rect x={10} y={254} width={300} height={28} rx={6} fill={C.surface2} stroke={C.line} />
      <T x={20} y={273} s="Tools ▾   Any time ▾   Past week   Past month" size={11} />
      <Note x={470} y={273} s="Fewer, better keywords = better results." />
    </Svg>
  ),
  checkSite: () => (
    <Svg w={640} h={330} label="Two made-up web pages compared. The careful page is from a .gov.in weather office, names its writer, shows the date and lists its sources. The doubtful page has a strange address without a padlock, a shouting headline in capitals with exclamation marks, no writer or date, and asks you to share before it is deleted.">
      <rect x={10} y={10} width={300} height={260} rx={8} fill={C.surface} stroke={C.good} strokeWidth={2} />
      <rect x={11} y={11} width={298} height={26} rx={8} fill={C.goodSoft} /><T x={20} y={29} s="🔒 https://www.cityweather.gov.in" size={10.5} />
      <T x={22} y={62} s="Heavy rain likely on Friday" size={13} bold />
      <T x={22} y={82} s="By the Weather Office, Pune · 6 Dec" size={10} fill={C.muted} />
      {["Rain of 60–80 mm is expected in the city.", "Schools will follow the district notice.", "Sources: radar data, satellite images."].map((l, i) => <T key={i} x={22} y={108 + i * 20} s={l} size={11} />)}
      {["✓ Who: a government office", "✓ When: dated today", "✓ Why: to inform, with sources"].map((l, i) => <T key={i} x={22} y={194 + i * 22} s={l} size={11.5} bold fill={C.good} />)}
      <rect x={330} y={10} width={300} height={260} rx={8} fill={C.surface} stroke={C.bad} strokeWidth={2} />
      <rect x={331} y={11} width={298} height={26} rx={8} fill={C.badSoft} /><T x={340} y={29} s="⚠ http://free-news-today.xyz.biz" size={10.5} />
      <T x={342} y={62} s="SHOCKING!!! SCHOOLS SHUT" size={13} bold fill={C.bad} />
      <T x={342} y={80} s="FOR 3 MONTHS!!!" size={13} bold fill={C.bad} />
      {["Everyone is saying it. Share before", "this is DELETED!!!", "[ Click here to win a phone ]"].map((l, i) => <T key={i} x={342} y={108 + i * 20} s={l} size={11} />)}
      {["✗ Who: no writer named", "✗ When: no date", "✗ Why: to scare and get clicks"].map((l, i) => <T key={i} x={342} y={194 + i * 22} s={l} size={11.5} bold fill={C.bad} />)}
      <Note x={320} y={298} s="Ask: Who wrote it? When? Why? Then check two other trusted sites." />
      <T x={320} y={320} s="(Both pages are made up for practice.)" size={10.5} fill={C.muted} anchor="middle" />
    </Svg>
  ),
  inbox: () => (
    <Svg w={640} h={344} label="An email mailbox: folders Inbox with 3 unread, Drafts, Sent, Junk, Deleted items and Archive on the left; the message list in the middle, with unread messages in bold and a paperclip for an attachment; and the reading pane on the right showing From, To, Subject and the message.">
      <AppWin x={10} y={10} w={620} h={300} title="Mail – asha.k@greenschool.in">
        <Btn x={20} y={40} w={110} s="✉ New mail" on />
        {[["📥 Inbox", "3"], ["📝 Drafts", "1"], ["📤 Sent", ""], ["⚠ Junk", ""], ["🗑 Deleted items", ""], ["🗄 Archive", ""]].map(([f, n], i) => <g key={f}>
          {i === 0 && <rect x={16} y={74} width={122} height={24} rx={4} fill={C.brandSoft} />}
          <T x={24} y={90 + i * 30} s={f} size={11} bold={i === 0} /><T x={130} y={90 + i * 30} s={n} size={10.5} bold anchor="end" fill={C.brand} />
        </g>)}
        <line x1={146} y1={36} x2={146} y2={308} stroke={C.line} />
        {[["Ms Rao", "Science project groups", "10:05", true, true], ["Kabir", "Cricket practice moved", "09:40", true, false], ["Library", "Book due on Friday", "Mon", true, false], ["Meera", "RE: Notes for test", "Sun", false, false], ["Ms Rao", "Holiday homework", "Sat", false, true]].map(([a, b, t, u, clip], i) => <g key={b as string}>
          <rect x={150} y={40 + i * 50} width={226} height={46} fill={i === 0 ? C.brandSoft : C.surface} />
          {u && <rect x={150} y={40 + i * 50} width={4} height={46} fill={C.brand} />}
          <T x={162} y={58 + i * 50} s={a as string} size={11} bold={u as boolean} /><T x={366} y={58 + i * 50} s={t as string} size={9.5} anchor="end" fill={C.muted} />
          <T x={162} y={76 + i * 50} s={`${clip ? "📎 " : ""}${b}`} size={10.5} bold={u as boolean} fill={u ? C.ink : C.muted} />
        </g>)}
        <line x1={380} y1={36} x2={380} y2={308} stroke={C.line} />
        <T x={392} y={60} s="Science project groups" size={12.5} bold />
        <T x={392} y={82} s="From: Ms Rao" size={10.5} /><T x={392} y={98} s="To: Class 6A" size={10.5} fill={C.muted} />
        <rect x={392} y={108} width={120} height={24} rx={4} fill={C.surface2} stroke={C.line} /><T x={400} y={124} s="📎 groups.xlsx 18 KB" size={10} />
        {["Dear students,", "Your groups for the solar", "system project are attached.", "Regards,", "Ms Rao"].map((l, i) => <T key={i} x={392} y={156 + i * 20} s={l} size={11} />)}
      </AppWin>
      <Badge x={140} y={80} n={1} /><Badge x={146} y={112} n={2} /><Badge x={520} y={112} n={3} />
      <Note x={320} y={336} s="1 Folders  ·  2 Unread mail is bold with a bar  ·  3 Attachment (📎)" />
    </Svg>
  ),
  compose: () => (
    <Svg w={640} h={330} label="Replying to an email: the open message has Reply, Reply all and Forward buttons. The reply window fills in To automatically, adds RE: to the subject, and keeps the original message below a line. Forwarding adds FW: and needs you to type the new address.">
      <rect x={10} y={10} width={240} height={290} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={22} y={36} s="Science fair" size={13} bold />
      <T x={22} y={56} s="From: Kabir   To: Asha" size={10.5} fill={C.muted} />
      {["Hi Asha,", "Can you bring the model of", "the solar system on Monday?", "Thanks, Kabir"].map((l, i) => <T key={i} x={22} y={84 + i * 20} s={l} size={11} />)}
      <Btn x={22} y={176} w={64} s="↩ Reply" on size={10.5} /><Btn x={92} y={176} w={74} s="↩↩ Reply all" size={10.5} /><Btn x={172} y={176} w={68} s="↪ Forward" size={10.5} />
      <T x={22} y={226} s="Reply: only to the sender" size={10.5} />
      <T x={22} y={244} s="Reply all: sender + everyone" size={10.5} />
      <T x={22} y={262} s="in To and Cc" size={10.5} />
      <T x={22} y={284} s="Forward: to someone new" size={10.5} />
      <Arrow x1={252} y1={150} x2={270} y2={150} />
      <AppWin x={272} y={10} w={358} h={290} title="RE: Science fair">
        <Btn x={284} y={38} w={70} s="➤ Send" on size={10.5} /><Btn x={360} y={38} w={66} s="📎 Attach" size={10.5} /><Btn x={432} y={38} w={66} s="🗑 Discard" size={10.5} />
        <Field x={284} y={72} w={334} label="To" s="Kabir" on />
        <Field x={284} y={100} w={334} label="Cc" s="" />
        <Field x={284} y={128} w={334} label="Subject" s="RE: Science fair" on />
        {["Hi Kabir,", "Yes, I will bring it on Monday.", "Regards, Asha"].map((l, i) => <T key={i} x={284} y={176 + i * 20} s={l} size={11} />)}
        <line x1={284} y1={232} x2={618} y2={232} stroke={C.line} />
        <T x={284} y={250} s="From: Kabir · Sent: Thursday" size={10} fill={C.muted} />
        <T x={284} y={268} s="Hi Asha, Can you bring the model…" size={10} fill={C.muted} />
      </AppWin>
      <Note x={320} y={322} s="A reply adds RE: and keeps the old message below; a forward adds FW:." />
    </Svg>
  ),
  attach: () => (
    <Svg w={640} h={320} label="An email with To, Cc and Bcc filled in and a PDF attachment of 2.4 MB. A table shows who can see each address: everyone sees To and Cc; Bcc addresses are hidden from all other receivers. Most email services limit attachments to about 20 to 25 MB.">
      <AppWin x={10} y={10} w={360} h={290} title="New message">
        <Btn x={22} y={38} w={70} s="➤ Send" on size={10.5} /><Btn x={98} y={38} w={66} s="📎 Attach" size={10.5} />
        <Field x={22} y={72} w={336} label="To" s="Ms Rao" />
        <Field x={22} y={100} w={336} label="Cc" s="Kabir; Meera" />
        <Field x={22} y={128} w={336} label="Bcc" s="Dad" on />
        <Field x={22} y={156} w={336} label="Subject" s="Our poster on water saving" />
        <rect x={22} y={188} width={180} height={34} rx={6} fill={C.surface2} stroke={C.line} />
        <text x={32} y={211} fontSize={16}>📄</text><T x={56} y={203} s="Poster.pdf" size={11} bold /><T x={56} y={217} s="2.4 MB   ✕" size={9.5} fill={C.muted} />
        {["Dear Ms Rao, please find our poster", "attached. Regards, Asha"].map((l, i) => <T key={i} x={22} y={246 + i * 20} s={l} size={11} />)}
      </AppWin>
      {[["Field", "Who can see this address?"], ["To", "Everyone who gets the email"], ["Cc", "Everyone (a copy, for information)"], ["Bcc", "Nobody else: it is hidden"]].map(([a, b], i) => <g key={a}>
        <rect x={390} y={20 + i * 40} width={240} height={40} fill={i === 0 ? C.brandSoft : i === 3 ? C.accentSoft : C.surface} stroke={C.line} />
        <T x={400} y={45 + i * 40} s={a} size={11.5} bold /><T x={440} y={45 + i * 40} s={b} size={10.5} bold={i === 0} />
      </g>)}
      <T x={390} y={210} s="📎 Attachment = a file sent with" size={11} />
      <T x={390} y={228} s="the email. Most services allow" size={11} />
      <T x={390} y={246} s="only about 20–25 MB; share a" size={11} />
      <T x={390} y={264} s="cloud link for bigger files." size={11} />
      <Note x={320} y={316} s="Use Bcc when mailing many people who do not know each other." />
    </Svg>
  ),
  wifi: () => (
    <Svg w={640} h={320} label="Connecting to Wi-Fi in Windows 11 quick settings: a list of networks with signal bars; SchoolLab is connected and secured with a lock; Home_5G is secured; CafeFree is open with no lock and a warning; Asha's phone is a mobile hotspot. Next to it a speed test shows 50 Mbps download, 20 Mbps upload and 12 ms ping.">
      <rect x={10} y={10} width={330} height={290} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={24} y={36} s="‹  Wi-Fi" size={13} bold /><rect x={286} y={22} width={40} height={20} rx={10} fill={C.brand} /><circle cx={316} cy={32} r={7} fill="#ffffff" />
      {[["SchoolLab", "Connected, secured", "🔒", 4, true], ["Home_5G", "Secured", "🔒", 3, false], ["CafeFree", "Open – others may see what you send", "⚠", 3, false], ["Asha's phone", "Mobile hotspot · secured", "🔒", 2, false]].map(([n, s, l, bars, on], i) => <g key={n as string}>
        <rect x={20} y={54 + i * 54} width={310} height={48} rx={6} fill={on ? C.brandSoft : C.surface2} />
        {[0, 1, 2, 3].map((b) => <rect key={b} x={32 + b * 6} y={86 + i * 54 - b * 5} width={4} height={6 + b * 5} fill={b < (bars as number) ? C.ink : C.line} />)}
        <T x={66} y={74 + i * 54} s={`${n}  ${l}`} size={11.5} bold />
        <T x={66} y={92 + i * 54} s={s as string} size={10} fill={i === 2 ? C.bad : C.muted} />
      </g>)}
      <T x={24} y={290} s="More Wi-Fi settings" size={10.5} fill={C.brand} />
      <rect x={360} y={10} width={270} height={190} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={374} y={36} s="Speed test" size={13} bold />
      {[["⭳ Download", "50", "Mbps"], ["⭱ Upload", "20", "Mbps"], ["⏱ Ping", "12", "ms"]].map(([a, b, c], i) => <g key={a}>
        <T x={374} y={70 + i * 42} s={a} size={11} fill={C.muted} />
        <T x={540} y={74 + i * 42} s={b} size={20} bold anchor="end" /><T x={546} y={74 + i * 42} s={c} size={11} fill={C.muted} />
      </g>)}
      <T x={374} y={226} s="Mbps = megabits per second." size={11} />
      <T x={374} y={244} s="Download: data coming to you." size={11} />
      <T x={374} y={262} s="Upload: data you send." size={11} />
      <T x={374} y={280} s="Ping: delay; lower is better." size={11} />
      <Note x={320} y={316} s="A lock 🔒 means the Wi-Fi needs a password and is safer to use." />
    </Svg>
  ),
  videoCall: () => (
    <Svg w={640} h={336} label="An online class on a video call: four video tiles, the teacher speaking with a highlighted border; one student is muted; the bottom bar has Mic, Camera, Share screen, Raise hand, Chat and a red Leave button; the chat panel on the right shows messages.">
      <AppWin x={10} y={10} w={620} h={300} title="Science class – video call" tone="#464eb8">
        <rect x={11} y={36} width={618} height={226} fill="#1f2333" />
        {[["Ms Rao", "R", "#5c7cfa", true, false], ["Asha", "A", "#f08c00", false, false], ["Kabir", "K", "#2f9e44", false, true], ["Meera", "M", "#e64980", false, false]].map(([n, i0, f, sp, mute], i) => {
          const x = 22 + (i % 2) * 210, y = 46 + Math.floor(i / 2) * 106;
          return <g key={n as string}>
            <rect x={x} y={y} width={200} height={98} rx={6} fill="#2b3044" stroke={sp ? "#ffd43b" : "none"} strokeWidth={3} />
            <circle cx={x + 100} cy={y + 44} r={24} fill={f as string} /><text x={x + 100} y={y + 51} textAnchor="middle" fontSize={18} fontWeight={700} fill="#ffffff">{i0}</text>
            <text x={x + 8} y={y + 90} fontSize={10.5} fill="#ffffff">{`${n}${mute ? "  🔇" : ""}`}</text>
          </g>;
        })}
        <rect x={444} y={36} width={185} height={226} fill={C.surface} />
        <T x={454} y={56} s="💬 Chat" size={11.5} bold />
        {[["Ms Rao", "Open page 42"], ["Asha", "Done!"], ["Kabir", "Can you hear me?"]].map(([a, b], i) => <g key={i}><T x={454} y={80 + i * 34} s={a} size={9.5} bold fill={C.muted} /><T x={454} y={94 + i * 34} s={b} size={10.5} /></g>)}
        <rect x={11} y={262} width={618} height={46} fill={C.surface2} />
        {["🎤 Mic", "📷 Camera", "🖥 Share", "✋ Raise", "💬 Chat"].map((s, i) => <Btn key={s} x={40 + i * 92} y={273} w={84} s={s} size={10.5} />)}
        <Btn x={510} y={273} w={100} s="Leave" tone="#e03131" />
      </AppWin>
      <Note x={320} y={330} s="Mute your mic when you are not speaking; use Raise hand to ask a question." />
    </Svg>
  ),
  shop: () => (
    <Svg w={640} h={350} label="A made-up online bookshop checkout: the address starts with https and a padlock; the cart lists two books with quantity and price, delivery and the total; payment choices are UPI, card, net banking and cash on delivery; an OTP box warns never to share the code; and a Place order button.">
      <Browser x={10} y={10} w={620} h={316} tabs={["Checkout – BookNest"]} url="https://www.booknest.example.in/checkout">
        <T x={30} y={96} s="🛒 Your cart" size={13} bold />
        {[["The Moon Book", "1", "₹ 250"], ["Coding for Kids", "2", "₹ 400"]].map(([a, b, c], i) => <g key={a}>
          <rect x={30} y={106 + i * 34} width={280} height={30} rx={4} fill={C.surface2} />
          <T x={40} y={125 + i * 34} s={a} size={11} /><T x={210} y={125 + i * 34} s={`× ${b}`} size={11} /><T x={300} y={125 + i * 34} s={c} size={11} anchor="end" bold />
        </g>)}
        <T x={40} y={198} s="Delivery" size={11} /><T x={300} y={198} s="₹ 50" size={11} anchor="end" />
        <line x1={30} y1={208} x2={310} y2={208} stroke={C.line} />
        <T x={40} y={228} s="Total" size={12} bold /><T x={300} y={228} s="₹ 700" size={12} bold anchor="end" />
        <T x={30} y={262} s="Price for Coding for Kids is ₹ 200 each." size={10} fill={C.muted} />
        <T x={340} y={96} s="Pay with" size={13} bold />
        {["UPI", "Debit / credit card", "Net banking", "Cash on delivery"].map((s, i) => <g key={s}><circle cx={350} cy={116 + i * 24} r={6} fill={i === 0 ? C.brand : C.surface} stroke={C.ink} /><T x={364} y={120 + i * 24} s={s} size={11} /></g>)}
        <rect x={340} y={212} width={270} height={56} rx={6} fill={C.warnSoft} />
        <T x={350} y={230} s="Enter the OTP sent to your phone" size={10.5} bold />
        <rect x={350} y={238} width={90} height={22} rx={3} fill={C.surface} stroke={C.line} /><T x={358} y={253} s="• • • • • •" size={11} />
        <T x={448} y={254} s="Never share an OTP!" size={10} bold fill={C.bad} />
        <Btn x={460} y={280} w={150} s="Place order" on />
      </Browser>
      <Note x={320} y={344} s="Check for https and 🔒, pay only with a parent, and never tell anyone an OTP or PIN." />
    </Svg>
  ),
  cloudSync: () => (
    <Svg w={640} h={300} label="A OneDrive folder in File Explorer with a Status column: a cloud icon means the file is online-only; an outlined green tick means it is available on this device; a solid green tick means always keep on this device; circling arrows mean it is syncing. The storage bar shows 3.1 GB of 5 GB used.">
      <AppWin x={10} y={10} w={620} h={250} title="OneDrive – Green School" tone="#0f6cbd">
        <T x={24} y={52} s="This PC › OneDrive › School" size={11} fill={C.muted} />
        {["Name", "Status", "Size"].map((s, i) => <T key={s} x={[34, 300, 420][i]} y={78} s={s} size={11} bold />)}
        <line x1={24} y1={86} x2={616} y2={86} stroke={C.line} />
        {[["📄 Science project.docx", "☁", "Online only", "48 KB", C.brand], ["📊 Marks.xlsx", "✓", "On this device", "22 KB", C.good], ["🖼 Trip photo.jpg", "✔", "Always keep here", "3.2 MB", C.good], ["🎬 Class video.mp4", "⟳", "Syncing…", "210 MB", C.accent]].map(([n, ic, st, sz, tone], i) => <g key={n}>
          <T x={34} y={110 + i * 30} s={n} size={11.5} />
          <T x={300} y={110 + i * 30} s={ic} size={14} bold fill={tone} /><T x={322} y={110 + i * 30} s={st} size={10.5} fill={C.muted} />
          <T x={420} y={110 + i * 30} s={sz} size={11} />
        </g>)}
        <T x={34} y={240} s="3.1 GB of 5 GB used" size={10.5} />
        <rect x={160} y={230} width={200} height={12} rx={6} fill={C.surface2} stroke={C.line} /><rect x={160} y={230} width={124} height={12} rx={6} fill="#0f6cbd" />
      </AppWin>
      <Note x={320} y={284} s="Cloud = your files kept on internet servers, synced to every device you sign in on." />
    </Svg>
  ),
  shareBox: () => (
    <Svg w={640} h={320} label="Sharing a document from the cloud: the Share box for Group Project lists Kabir and Meera, with a menu to choose Can edit or Can view, a Copy link button and a link setting limited to people in Green School. Beside it, the document shows who is editing and a comment on a paragraph.">
      <rect x={10} y={10} width={300} height={270} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={24} y={38} s="Share 'Group Project'" size={13} bold />
      <rect x={24} y={50} width={272} height={26} rx={4} fill={C.surface2} stroke={C.line} /><T x={32} y={67} s="Add a name or email" size={10.5} fill={C.muted} />
      {[["K", "Kabir", "Can edit ▾", "#2f9e44"], ["M", "Meera", "Can view ▾", "#e64980"]].map(([a, n, p, f], i) => <g key={n}>
        <circle cx={38} cy={100 + i * 36} r={12} fill={f} /><text x={38} y={105 + i * 36} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">{a}</text>
        <T x={58} y={105 + i * 36} s={n} size={11.5} /><rect x={196} y={90 + i * 36} width={100} height={22} rx={4} fill={C.surface2} /><T x={204} y={105 + i * 36} s={p} size={10.5} />
      </g>)}
      <rect x={196} y={160} width={100} height={46} rx={4} fill={C.surface} stroke={C.ink} />
      <rect x={198} y={162} width={96} height={20} rx={3} fill={C.brandSoft} /><T x={204} y={176} s="✎ Can edit" size={10.5} bold /><T x={204} y={198} s="👁 Can view" size={10.5} />
      <T x={24} y={236} s="🔗 People in Green School with the link" size={10} fill={C.muted} />
      <Btn x={24} y={246} w={100} s="Copy link" size={10.5} /><Btn x={206} y={246} w={90} s="Send" on size={10.5} />
      <rect x={330} y={10} width={300} height={270} rx={10} fill="#ffffff" stroke={C.line} />
      <text x={346} y={38} fontSize={13} fontWeight={700} fill="#141a2b">Group Project</text>
      {[["A", "#f08c00"], ["K", "#2f9e44"]].map(([a, f], i) => <g key={a}><circle cx={570 + i * 22} cy={32} r={10} fill={f} stroke="#ffffff" strokeWidth={2} /><text x={570 + i * 22} y={36} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">{a}</text></g>)}
      {["1. Why water matters (Asha)", "Water covers most of the Earth, but", "very little of it is fresh water.", "", "2. Saving water at school (Kabir)", "Turn taps off while washing hands|"].map((l, i) => <text key={i} x={346} y={66 + i * 20} fontSize={11} fontWeight={l.startsWith("1") || l.startsWith("2") ? 700 : 400} fill="#141a2b">{l}</text>)}
      <rect x={346} y={190} width={270} height={62} rx={6} fill="#fff3bf" stroke="#f08c00" />
      <text x={356} y={208} fontSize={10.5} fontWeight={700} fill="#141a2b">💬 Meera</text>
      <text x={356} y={226} fontSize={10.5} fill="#141a2b">Add how many litres a dripping</text>
      <text x={356} y={242} fontSize={10.5} fill="#141a2b">tap wastes in a day?</text>
      <Note x={320} y={306} s="Can edit lets people change the file; Can view only lets them read it. Comments suggest without changing." />
    </Svg>
  ),
  blogPost: () => (
    <Svg w={640} h={330} label="Writing a class blog post: the title, the text, a photo with a credit line saying it was taken with permission, tags, a setting that holds comments for approval, and the buttons Save draft, Preview and Publish.">
      <AppWin x={10} y={10} w={620} h={290} title="Class 7B blog – New post" tone="#2f9e44">
        <rect x={24} y={40} width={400} height={30} rx={4} fill={C.surface} stroke={C.line} />
        <T x={34} y={60} s="Our visit to the bird sanctuary" size={13} bold />
        {["Last Friday our class visited the sanctuary. We", "counted 23 kinds of birds, including painted storks.", "Here is what we learnt…"].map((l, i) => <T key={i} x={28} y={94 + i * 20} s={l} size={11} />)}
        <rect x={28} y={152} width={160} height={90} rx={4} fill="#d3f9d8" /><text x={108} y={206} textAnchor="middle" fontSize={30}>🦩</text>
        <T x={28} y={258} s="Photo: Kabir (used with permission)" size={10} fill={C.muted} />
        <T x={200} y={176} s="Tags: trip, birds, science" size={10.5} />
        <T x={200} y={198} s="No full names or school address" size={10.5} />
        <T x={200} y={216} s="in posts about students." size={10.5} />
        <rect x={440} y={40} width={176} height={150} rx={6} fill={C.surface2} />
        <T x={450} y={60} s="Post settings" size={11.5} bold />
        <T x={450} y={84} s="☑ Comments: approve first" size={10.5} />
        <T x={450} y={106} s="Visible to: School only ▾" size={10.5} />
        <T x={450} y={128} s="Written by: Class 7B" size={10.5} />
        <T x={450} y={150} s="Checked by: Ms Rao" size={10.5} />
        <Btn x={300} y={266} w={96} s="Save draft" size={10.5} /><Btn x={404} y={266} w={90} s="Preview" size={10.5} /><Btn x={502} y={266} w={110} s="Publish" on />
      </AppWin>
      <Note x={320} y={322} s="Before you publish: is it true, kind and safe? Give credit for every photo, song and quote." />
    </Svg>
  ),
};
