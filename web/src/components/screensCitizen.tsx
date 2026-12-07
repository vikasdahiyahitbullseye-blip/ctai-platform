// Screen pictures and diagrams for the Digital citizenship module: health, privacy, kindness, passwords, malware,
// scams, reporting, footprints, licences and AI (simplified and labelled; made-up people, sites and messages).
import React from "react";
import { Badge, C, Note, Svg, T } from "./screenKit";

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

/** A phone outline; content is drawn from (x + 10, y + 30). */
function Phone({ x, y, w = 220, h = 300, title, children }: { x: number; y: number; w?: number; h?: number; title: string; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={22} fill={C.surface} stroke={C.ink} strokeWidth={2} />
      <rect x={x + w / 2 - 24} y={y + 8} width={48} height={6} rx={3} fill={C.line} />
      <rect x={x + 8} y={y + 20} width={w - 16} height={28} rx={6} fill={C.surface2} />
      <T x={x + 18} y={y + 39} s={title} size={11.5} bold />
      {children}
    </g>
  );
}

const Btn = ({ x, y, w, s, on, tone, size = 11 }: { x: number; y: number; w: number; s: string; on?: boolean; tone?: string; size?: number }) => (
  <g><rect x={x} y={y} width={w} height={24} rx={5} fill={tone ?? (on ? C.brand : C.surface2)} stroke={on || tone ? "none" : C.line} /><text x={x + w / 2} y={y + 16} textAnchor="middle" fontSize={size} fontWeight={on || tone ? 700 : 400} fill={on || tone ? "#ffffff" : C.ink}>{s}</text></g>
);

const Card = ({ x, y, w, h, icon, title, lines, tone = C.surface2, stroke = C.line }: { x: number; y: number; w: number; h: number; icon: string; title: string; lines: string[]; tone?: string; stroke?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={tone} stroke={stroke} strokeWidth={1.5} />
    <text x={x + 12} y={y + 30} fontSize={20}>{icon}</text>
    <T x={x + 42} y={y + 26} s={title} size={12} bold />
    {lines.map((l, i) => <T key={i} x={x + 12} y={y + 50 + i * 16} s={l} size={10.5} />)}
  </g>
);

const Arrow = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={1.6} markerEnd="url(#cs-arrow)" />;

export const CIT_SCREENS = {
  posture: () => (
    <Svg w={640} h={320} label="Good posture at the computer: the top of the screen at or slightly below eye level; the screen an arm's length away (about 50 to 70 cm); back straight and supported by the chair; elbows at about 90 degrees with relaxed shoulders; wrists straight; feet flat on the floor or on a footrest. Beside it, the 20-20-20 rule: every 20 minutes look at something 20 feet (6 m) away for 20 seconds.">
      <rect x={20} y={250} width={340} height={8} fill={C.line} />
      <rect x={196} y={150} width={150} height={8} rx={2} fill="#a47148" /><rect x={330} y={158} width={8} height={92} fill="#a47148" />
      <rect x={286} y={70} width={10} height={80} rx={3} fill={C.ink} /><rect x={282} y={146} width={30} height={6} rx={2} fill={C.ink} />
      <rect x={250} y={140} width={40} height={8} rx={2} fill={C.muted} />
      <rect x={70} y={170} width={90} height={10} rx={3} fill="#495057" /><rect x={70} y={90} width={10} height={90} rx={3} fill="#495057" /><rect x={110} y={180} width={8} height={70} fill="#495057" />
      <circle cx={112} cy={64} r={20} fill="#f1c27d" stroke={C.ink} />
      <line x1={100} y1={86} x2={96} y2={170} stroke="#4dabf7" strokeWidth={16} strokeLinecap="round" />
      <path d="M100 104 L150 140 L250 142" fill="none" stroke="#4dabf7" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 170 L170 172 L176 248" fill="none" stroke="#364fc7" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={168} y={244} width={34} height={8} rx={3} fill={C.ink} />
      <line x1={130} y1={62} x2={282} y2={74} stroke={C.brand} strokeDasharray="5 4" strokeWidth={1.5} />
      <line x1={136} y1={20} x2={286} y2={20} stroke={C.accent} strokeWidth={1.5} markerEnd="url(#cs-arrow)" markerStart="url(#cs-arrow)" />
      <T x={210} y={14} s="50–70 cm (an arm's length)" size={10.5} bold anchor="middle" fill={C.accent} />
      <T x={300} y={68} s="1" size={11} bold fill={C.brand} />
      <T x={140} y={138} s="2" size={11} bold fill={C.brand} />
      <T x={80} y={140} s="3" size={11} bold fill={C.brand} />
      <T x={188} y={240} s="4" size={11} bold fill={C.brand} />
      {[["1", "Top of screen at or just below eye level"], ["2", "Elbows about 90°, wrists straight"], ["3", "Back straight and supported"], ["4", "Feet flat on the floor"]].map(([n, s], i) => <g key={n}><circle cx={398} cy={40 + i * 30} r={10} fill={C.brand} /><T x={398} y={44 + i * 30} s={n} size={11} bold fill="#ffffff" anchor="middle" /><T x={414} y={44 + i * 30} s={s} size={11} /></g>)}
      <rect x={384} y={168} width={246} height={92} rx={10} fill={C.brandSoft} stroke={C.brand} />
      <T x={396} y={190} s="👀 The 20-20-20 rule" size={12} bold />
      <T x={396} y={210} s="Every 20 minutes, look at" size={11} />
      <T x={396} y={228} s="something 20 feet (6 m) away" size={11} />
      <T x={396} y={246} s="for 20 seconds. Blink often!" size={11} />
      <Note x={320} y={304} s="Good posture prevents back, neck and wrist pain; breaks rest your eyes." />
    </Svg>
  ),
  screenTime: () => (
    <Svg w={640} h={336} label="A screen time report on a phone: a bar chart of hours per day for a week with a daily average of 2 hours 30 minutes; the most-used apps; and settings for a daily app limit, a downtime schedule from 9 p.m. to 7 a.m., and a focus mode.">
      <Phone x={20} y={10} h={300} title="Screen time">
        <T x={38} y={78} s="Daily average" size={10} fill={C.muted} />
        <T x={38} y={100} s="2 h 30 min" size={18} bold />
        {[2, 3, 1.5, 2.5, 2, 4.5, 2].map((v, i) => <g key={i}>
          <rect x={44 + i * 24} y={186 - v * 16} width={14} height={v * 16} rx={3} fill={v > 4 ? C.accent : C.brand} />
          <T x={51 + i * 24} y={202} s={"MTWTFSS"[i]} size={9.5} anchor="middle" fill={C.muted} />
        </g>)}
        <line x1={40} y1={146} x2={214} y2={146} stroke={C.muted} strokeDasharray="3 3" /><T x={214} y={142} s="avg" size={8.5} anchor="end" fill={C.muted} />
        <T x={38} y={226} s="Most used" size={10} bold fill={C.muted} />
        {[["🎮 Games", "1 h 10 m"], ["📺 Videos", "50 m"], ["📚 Reading", "30 m"]].map(([a, b], i) => <g key={a}><T x={38} y={246 + i * 18} s={a} size={10.5} /><T x={222} y={246 + i * 18} s={b} size={10.5} anchor="end" /></g>)}
      </Phone>
      <rect x={270} y={20} width={360} height={200} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={284} y={46} s="Limits and downtime" size={13} bold />
      {[["⏳ App limit: Games", "1 h a day"], ["🌙 Downtime", "9:00 p.m. – 7:00 a.m."], ["🎯 Focus mode (homework)", "On"], ["🔔 Reminder to take a break", "every 30 min"]].map(([a, b], i) => <g key={a}>
        <rect x={284} y={60 + i * 38} width={332} height={32} rx={6} fill={C.surface2} />
        <T x={294} y={81 + i * 38} s={a} size={11} /><T x={606} y={81 + i * 38} s={b} size={11} bold anchor="end" />
      </g>)}
      <T x={274} y={250} s="Saturday's bar is highest (4 h 30 m): plan more" size={11} />
      <T x={274} y={268} s="outdoor play, reading and family time at weekends." size={11} />
      <Note x={320} y={330} s="Screen time reports show where your time goes; limits and downtime help you balance it." />
    </Svg>
  ),
  privacyForm: () => (
    <Svg w={640} h={330} label="Signing up for a game: the form asks for a username, full name, home address, school, phone number, date of birth and a password. Safe choices are marked with a tick: a made-up nickname username that does not reveal your name, a strong secret password, and asking a parent. Unsafe fields are marked with a cross: full name, home address, school name and phone number should not be given.">
      <AppWin x={10} y={10} w={360} h={290} title="Join Planet Quest (game)" tone="#7048e8">
        {[["Username", "StarFox_27", true], ["Full name", "Asha Kumari Sharma", false], ["Home address", "14, Lake Road, Pune", false], ["School", "Green School, 6A", false], ["Phone", "98xxxxxx10", false], ["Password", "••••••••••••", true]].map(([a, b, ok], i) => <g key={a as string}>
          <T x={24} y={58 + i * 38} s={a as string} size={10.5} fill={C.muted} bold />
          <rect x={120} y={42 + i * 38} width={190} height={24} rx={4} fill={ok ? C.goodSoft : C.badSoft} stroke={ok ? C.good : C.bad} />
          <T x={128} y={59 + i * 38} s={b as string} size={11} />
          <T x={334} y={60 + i * 38} s={ok ? "✓" : "✗"} size={16} bold anchor="middle" fill={ok ? C.good : C.bad} />
        </g>)}
        <Btn x={120} y={268} w={110} s="Ask a parent" on size={10.5} />
      </AppWin>
      <T x={390} y={40} s="✓ Safe to share" size={12.5} bold fill={C.good} />
      {["A nickname that hides your real name", "Your favourite colour, sport or book", "(Passwords: only with a parent)"].map((l, i) => <T key={i} x={390} y={62 + i * 18} s={l} size={10.5} />)}
      <T x={390} y={136} s="✗ Keep private" size={12.5} bold fill={C.bad} />
      {["Full name and date of birth", "Home address and school", "Phone number and email", "Passwords and OTPs", "Photos in school uniform", "Where you are right now"].map((l, i) => <T key={i} x={390} y={158 + i * 18} s={l} size={10.5} />)}
      <Note x={320} y={324} s="Many games and apps are only for ages 13+. Always ask a parent before signing up." />
    </Svg>
  ),
  chatWarn: () => (
    <Svg w={640} h={350} label="A game chat where a stranger called CoolGamer_14 says he is 12, asks which school you go to, offers free coins for your password and asks you to keep it a secret. A menu on his name shows Mute, Block and Report. Next to it: the Stop, Block, Tell steps.">
      <Phone x={20} y={10} w={260} h={316} title="Game chat">
        {[["CoolGamer_14", "hi! im 12 too 😊", false], ["CoolGamer_14", "which school do u go to?", false], ["You", "I don't share that.", true], ["CoolGamer_14", "send ur password, I'll give", false], ["", "u 1000 free coins!", false], ["CoolGamer_14", "dont tell ur parents ok?", false]].map(([, b, me], i) => <g key={i}>
          <rect x={me ? 120 : 32} y={60 + i * 36} width={me ? 146 : 200} height={28} rx={10} fill={me ? C.brand : C.surface2} />
          <T x={me ? 130 : 42} y={78 + i * 36} s={b as string} size={10.5} fill={me ? "#ffffff" : C.ink} />
        </g>)}
        <T x={32} y={290} s="Tap the name:" size={9.5} fill={C.muted} />
        {["🔇 Mute", "🚫 Block", "⚑ Report"].map((s, i) => <g key={s}><rect x={32 + i * 78} y={294} width={72} height={24} rx={5} fill={i === 2 ? C.badSoft : C.surface2} stroke={i === 2 ? C.bad : C.line} /><T x={68 + i * 78} y={311} s={s} size={10.5} bold={i > 0} anchor="middle" fill={i === 2 ? C.bad : C.ink} /></g>)}
      </Phone>
      <T x={306} y={40} s="Warning signs" size={13} bold fill={C.bad} />
      {["Asks where you live or study", "Offers gifts, coins or prizes", "Asks for passwords or photos", "Says “keep it a secret”"].map((l, i) => <T key={i} x={306} y={64 + i * 20} s={`⚠ ${l}`} size={11} />)}
      {[["STOP", "Do not reply.", C.bad], ["BLOCK", "Block and report them.", C.accent], ["TELL", "Tell a trusted adult now.", C.good]].map(([a, b, f], i) => <g key={a}>
        <rect x={306} y={160 + i * 44} width={320} height={36} rx={8} fill={C.surface2} stroke={f} strokeWidth={2} />
        <T x={318} y={183 + i * 44} s={a} size={13} bold fill={f} /><T x={384} y={183 + i * 44} s={b} size={11.5} />
      </g>)}
      <Note x={320} y={344} s="Real friends never ask you to keep secrets from parents." />
    </Svg>
  ),
  kindPost: () => (
    <Svg w={640} h={330} label="Comments under a student's drawing posted on the class page: one unkind comment says the drawing is ugly; an upstander replies kindly and supports the artist; another comment gives helpful feedback. The comment menu shows Report and Hide. A THINK checklist asks: is it True, Helpful, Inspiring, Necessary and Kind?">
      <rect x={10} y={10} width={380} height={290} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={24} y={36} s="Class 5B page · Meera's drawing" size={12} bold />
      <rect x={24} y={46} width={120} height={70} rx={6} fill="#d3f9d8" /><text x={84} y={92} textAnchor="middle" fontSize={28}>🌻</text>
      <T x={156} y={70} s="❤ 14   💬 3" size={11} fill={C.muted} />
      {[["Rohit", "lol this is so ugly 😂", C.badSoft, C.bad], ["Asha", "I love the colours, Meera! Rohit, that's", C.goodSoft, C.good], ["", "not kind. Everyone is learning.", C.goodSoft, C.good], ["Kabir", "Nice! Maybe add a sky next time? 🙂", C.surface2, C.line]].map(([a, b, f, s], i) => <g key={i}>
        <rect x={24} y={128 + i * 38} width={300} height={34} rx={8} fill={f} stroke={s} />
        {a && <T x={34} y={142 + i * 38} s={a} size={9.5} bold fill={C.muted} />}<T x={34} y={(a ? 156 : 148) + i * 38} s={b} size={10.5} />
      </g>)}
      <rect x={296} y={110} width={84} height={56} rx={6} fill={C.surface} stroke={C.ink} />
      <T x={306} y={130} s="⚑ Report" size={11} bold fill={C.bad} /><T x={306} y={154} s="🙈 Hide" size={11} />
      <Badge x={22} y={146} n={1} /><Badge x={22} y={184} n={2} /><Badge x={22} y={260} n={3} />
      <T x={410} y={36} s="Before you post, THINK:" size={12.5} bold />
      {[["T", "Is it True?"], ["H", "Is it Helpful?"], ["I", "Is it Inspiring?"], ["N", "Is it Necessary?"], ["K", "Is it Kind?"]].map(([a, b], i) => <g key={a}>
        <rect x={410} y={50 + i * 36} width={30} height={30} rx={6} fill={C.brand} /><T x={425} y={70 + i * 36} s={a} size={14} bold fill="#ffffff" anchor="middle" />
        <T x={450} y={70 + i * 36} s={b} size={12} />
      </g>)}
      <T x={410} y={250} s="If not, don't post it." size={11.5} bold fill={C.brand} />
      <Note x={320} y={324} s="1 Unkind comment  ·  2 An upstander speaks up  ·  3 Helpful feedback" />
    </Svg>
  ),
  passwordMeter: () => (
    <Svg w={640} h={330} label="Creating a password: a strength meter shows 'asha123' as weak, 'Asha@2014' as medium because it uses a name and birth year, and a passphrase 'Blue!Mango-Kite7Rain' as strong. A second screen shows two-step verification: after the password, a 6-digit code is sent to a parent's phone.">
      <AppWin x={10} y={10} w={370} h={290} title="Create a password">
        {[["asha123", 1, "Weak: a name and simple numbers", C.bad], ["Asha@2014", 2, "Medium: a name and birth year are easy to guess", C.warn], ["Blue!Mango-Kite7Rain", 4, "Strong: long, random words, symbols, numbers", C.good]].map(([p, n, s, f], i) => <g key={p as string}>
          <rect x={24} y={44 + i * 80} width={342} height={26} rx={4} fill={C.surface} stroke={C.line} />
          <text x={34} y={62 + i * 80} fontSize={12} fontFamily="Consolas, monospace" fill={C.ink}>{p}</text>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={24 + k * 86} y={76 + i * 80} width={80} height={6} rx={3} fill={k < (n as number) ? (f as string) : C.line} />)}
          <T x={24} y={100 + i * 80} s={s as string} size={10.5} bold fill={f as string} />
        </g>)}
      </AppWin>
      <rect x={400} y={10} width={230} height={200} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={414} y={36} s="🔐 Two-step verification" size={12} bold />
      <T x={414} y={60} s="We sent a code to" size={10.5} /><T x={414} y={76} s="Mum's phone (••••••4321)" size={10.5} bold />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={414 + k * 34} y={90} width={28} height={34} rx={5} fill={C.surface2} stroke={k < 3 ? C.brand : C.line} />)}
      {["4", "8", "1"].map((d, k) => <T key={k} x={428 + k * 34} y={113} s={d} size={15} bold anchor="middle" />)}
      <Btn x={414} y={140} w={100} s="Verify" on size={10.5} />
      <T x={414} y={190} s="Even a stolen password is not enough." size={10} fill={C.muted} />
      <T x={400} y={236} s="Use a different password for every" size={11} />
      <T x={400} y={254} s="account; never share it with friends." size={11} />
      <Note x={320} y={324} s="Strong = long (12+ characters), mixed and hard to guess, like a passphrase." />
    </Svg>
  ),
  popup: () => (
    <Svg w={640} h={330} label="Two warnings in a browser. A fake pop-up flashes 'WARNING! Your computer has 5 viruses! Download Cleaner now' with a countdown; it is a trick to install malware. The browser's own safety screen says 'This site has been reported as unsafe' with a Go back button. Advice: close the tab, do not click inside the pop-up, and tell an adult.">
      <rect x={10} y={10} width={300} height={290} rx={8} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <rect x={11} y={11} width={298} height={28} rx={8} fill={C.surface2} /><T x={22} y={30} s="⚠ http://free-games-4u.xyz" size={10.5} />
      <rect x={30} y={60} width={260} height={200} rx={6} fill="#e03131" />
      <text x={160} y={96} textAnchor="middle" fontSize={17} fontWeight={800} fill="#ffffff">⚠ WARNING!!!</text>
      <text x={160} y={124} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#ffffff">Your computer has 5 VIRUSES!</text>
      <text x={160} y={146} textAnchor="middle" fontSize={11} fill="#ffffff">Download Cleaner in 00:59</text>
      <text x={160} y={164} textAnchor="middle" fontSize={11} fill="#ffffff">or ALL files will be lost!</text>
      <rect x={90} y={182} width={140} height={30} rx={6} fill="#ffd43b" /><text x={160} y={202} textAnchor="middle" fontSize={12} fontWeight={800} fill="#141a2b">DOWNLOAD NOW</text>
      <T x={160} y={242} s="✕ (even this may be a fake button)" size={9.5} anchor="middle" fill="#ffe3e3" />
      <T x={160} y={290} s="✗ FAKE: a trick to install malware" size={11} bold anchor="middle" fill={C.bad} />
      <rect x={330} y={10} width={300} height={200} rx={8} fill={C.badSoft} stroke={C.bad} strokeWidth={1.5} />
      <text x={350} y={52} fontSize={26}>🛡</text>
      <T x={386} y={44} s="This site has been reported" size={12.5} bold /><T x={386} y={62} s="as unsafe" size={12.5} bold />
      {["It may try to steal your information", "or install harmful programs."].map((l, i) => <T key={i} x={346} y={92 + i * 18} s={l} size={11} />)}
      <Btn x={346} y={140} w={110} s="Go back" on size={11} />
      <T x={470} y={156} s="More information" size={10} fill={C.muted} />
      <T x={480} y={196} s="✓ REAL: the browser protecting you" size={10.5} bold anchor="middle" fill={C.good} />
      {["Close the whole tab (Ctrl + W).", "Never click inside a scary pop-up.", "Download only from trusted sites."].map((l, i) => <T key={i} x={334} y={236 + i * 20} s={`• ${l}`} size={11} />)}
      <Note x={320} y={322} s="Real security warnings never ask you to pay or download in a hurry." />
    </Svg>
  ),
  photoShare: () => (
    <Svg w={640} h={330} label="Checking a photo before sharing: the photo shows a child in school uniform with the school badge and the house number visible, and the location is switched on. The share settings offer Public, Friends only and Only me, and a switch to remove the location. A checklist asks: would I be happy if a teacher, a parent or a stranger saw this?">
      <rect x={10} y={10} width={300} height={290} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={24} y={36} s="New post" size={13} bold />
      <rect x={24} y={46} width={272} height={150} rx={6} fill="#e7f5ff" />
      <rect x={210} y={70} width={70} height={110} fill="#ffc9c9" /><rect x={226} y={86} width={36} height={26} fill="#ffffff" stroke="#868e96" /><T x={244} y={104} s="14" size={13} bold anchor="middle" />
      <circle cx={110} cy={96} r={22} fill="#f1c27d" /><rect x={82} y={118} width={56} height={74} rx={10} fill="#364fc7" />
      <circle cx={124} cy={138} r={7} fill="#ffd43b" stroke="#ffffff" />
      <circle cx={124} cy={138} r={14} fill="none" stroke={C.bad} strokeWidth={2.5} /><circle cx={244} cy={99} r={24} fill="none" stroke={C.bad} strokeWidth={2.5} />
      <T x={150} y={146} s="school badge" size={9.5} bold fill={C.bad} /><T x={194} y={70} s="house no." size={9.5} bold fill={C.bad} anchor="end" />
      <T x={24} y={218} s="📍 Location: Lake Road, Pune" size={11} fill={C.bad} />
      <rect x={244} y={206} width={40} height={20} rx={10} fill={C.line} /><circle cx={256} cy={216} r={7} fill="#ffffff" />
      <T x={24} y={246} s="Who can see this?" size={11} bold />
      {["🌍 Public", "👥 Friends only", "🔒 Only me"].map((s, i) => <g key={s}><rect x={24 + i * 92} y={254} width={86} height={24} rx={5} fill={i === 1 ? C.brandSoft : C.surface2} stroke={i === 1 ? C.brand : C.line} /><T x={30 + i * 92} y={271} s={s} size={10} bold={i === 1} /></g>)}
      <T x={330} y={40} s="Before you share, check:" size={12.5} bold />
      {["Does it show my school, uniform or", "house number?", "Is my location switched on?", "Did everyone in it say yes?", "Would I be happy if a teacher, a", "parent or a stranger saw it?", "Is it set to Friends only, not Public?"].map((l, i) => <T key={i} x={330} y={66 + i * 20} s={(l.startsWith("house") || l.startsWith("parent") ? "   " : "☐ ") + l} size={11} />)}
      <rect x={330} y={214} width={300} height={56} rx={8} fill={C.accentSoft} />
      <T x={342} y={236} s="A screenshot can be taken in a second:" size={11} bold />
      <T x={342} y={256} s="anything you post may never fully go away." size={11} />
      <Note x={320} y={322} s="Turn off location, crop out clues, ask permission, and share with friends only." />
    </Svg>
  ),
  malwareTypes: () => (
    <Svg w={640} h={330} label="Six kinds of malware: a virus attaches to files and spreads when they are opened; a worm spreads by itself across networks; a Trojan horse pretends to be a useful program; spyware secretly watches what you do; adware floods you with adverts; and ransomware locks your files and demands money.">
      {[["🦠", "Virus", ["Attaches to files; spreads when", "an infected file is opened."]], ["🪱", "Worm", ["Copies itself across networks", "with no help from you."]], ["🐴", "Trojan horse", ["Looks like a useful game or app", "but hides harmful code."]], ["🕵", "Spyware", ["Secretly watches what you type", "and visit; steals passwords."]], ["📢", "Adware", ["Floods the screen with adverts", "and pop-ups."]], ["🔒", "Ransomware", ["Locks your files and demands", "money to unlock them."]]].map(([ic, t, ls], i) => (
        <Card key={t as string} x={10 + (i % 3) * 210} y={10 + Math.floor(i / 3) * 112} w={200} h={100} icon={ic as string} title={t as string} lines={ls as string[]} tone={i === 5 ? C.badSoft : C.surface2} stroke={i === 5 ? C.bad : C.line} />
      ))}
      <rect x={10} y={240} width={620} height={58} rx={10} fill={C.accentSoft} />
      <T x={22} y={262} s="Signs of infection:" size={11.5} bold />
      <T x={22} y={282} s="very slow computer · strange pop-ups · files missing or locked · programs opening by themselves · new toolbars" size={10.5} />
      <Note x={320} y={322} s="Malware = malicious software: any program made to harm a computer or its user." />
    </Svg>
  ),
  reportBlock: () => (
    <Svg w={640} h={346} label="Dealing with cyberbullying in a messaging app: the bully's messages are hurtful; a long-press on the chat shows Mute, Block, Report and Delete; a saved screenshot is kept as evidence; and the steps are: don't reply, save evidence, block and report, and tell a trusted adult.">
      <Phone x={20} y={10} w={260} h={310} title="Group: 6A Friends">
        {[["Unknown_99", "nobody likes u", false], ["Unknown_99", "everyone is laughing at you", false], ["Unknown_99", "leave the group loser", false]].map(([, b], i) => <g key={i}>
          <rect x={32} y={60 + i * 40} width={210} height={30} rx={10} fill={C.badSoft} />
          <T x={42} y={79 + i * 40} s={b as string} size={10.5} />
        </g>)}
        <rect x={60} y={186} width={196} height={118} rx={10} fill={C.surface} stroke={C.ink} />
        {["🔇 Mute chat", "🚫 Block Unknown_99", "⚑ Report to the app", "📸 Screenshot saved"].map((s, i) => <g key={s}>{(i === 1 || i === 2) && <rect x={64} y={192 + i * 27} width={188} height={24} rx={4} fill={i === 2 ? C.badSoft : C.surface2} />}<T x={74} y={209 + i * 27} s={s} size={11} bold={i === 1 || i === 2} fill={i === 3 ? C.good : C.ink} /></g>)}
      </Phone>
      <T x={306} y={40} s="If you are cyberbullied:" size={13} bold />
      {[["1", "Don't reply or hit back.", "Bullies want a reaction."], ["2", "Save the evidence.", "Take screenshots with dates."], ["3", "Block and report.", "Use the app's tools."], ["4", "Tell a trusted adult.", "A parent, teacher or counsellor."]].map(([n, a, b], i) => <g key={n}>
        <circle cx={318} cy={70 + i * 52} r={12} fill={C.brand} /><T x={318} y={75 + i * 52} s={n} size={12} bold anchor="middle" fill="#ffffff" />
        <T x={338} y={70 + i * 52} s={a} size={12} bold /><T x={338} y={88 + i * 52} s={b} size={11} fill={C.muted} />
      </g>)}
      <T x={306} y={292} s="Seen someone bullied? Be an upstander:" size={11} bold />
      <T x={306} y={310} s="support them and report it." size={11} />
      <Note x={320} y={340} s="Cyberbullying is never your fault, and you never have to face it alone." />
    </Svg>
  ),
  crimeTypes: () => (
    <Svg w={640} h={300} label="Common cybercrimes: hacking means breaking into a computer or account without permission; identity theft means using someone else's details to pretend to be them; online fraud tricks people out of money; cyberstalking means following and harassing someone online; piracy means copying software, films or music illegally; and spreading malware.">
      {[["💻", "Hacking", ["Breaking into a computer or", "account without permission."]], ["🪪", "Identity theft", ["Using someone's details to", "pretend to be them."]], ["💸", "Online fraud", ["Tricking people out of money,", "e.g. fake shops and lotteries."]], ["👁", "Cyberstalking", ["Following and harassing", "someone again and again online."]], ["🏴", "Piracy", ["Copying films, music, games or", "software illegally."]], ["🦠", "Spreading malware", ["Making or sending programs", "that damage computers."]]].map(([ic, t, ls], i) => (
        <Card key={t as string} x={10 + (i % 3) * 210} y={10 + Math.floor(i / 3) * 112} w={200} h={100} icon={ic as string} title={t as string} lines={ls as string[]} />
      ))}
      <rect x={10} y={240} width={620} height={36} rx={8} fill={C.brandSoft} />
      <T x={320} y={263} s="White-hat (ethical) hackers test systems WITH permission to make them safer." size={11.5} bold anchor="middle" />
      <Note x={320} y={294} s="Cybercrime = any crime that uses a computer, a phone or the internet." />
    </Svg>
  ),
  phishMail: () => (
    <Svg w={640} h={340} label="A phishing email with its warning signs numbered: 1 the sender's address is a misspelt look-alike, support@bookn3st-security.co instead of the real shop; 2 a generic greeting, Dear Customer; 3 urgent threats that the account will be closed in 24 hours; 4 the link text says one address but pointing at it shows a different one; 5 an attachment ending in .exe.">
      <AppWin x={10} y={10} w={620} h={300} title="Mail – Inbox">
        <T x={26} y={58} s="⚠ Your account will be CLOSED!!" size={14} bold />
        <T x={26} y={82} s="From: BookNest Support <support@bookn3st-security.co>" size={11} />
        <T x={26} y={100} s="To: you" size={11} fill={C.muted} />
        <T x={26} y={130} s="Dear Customer," size={11.5} />
        <T x={26} y={152} s="We noticed unusual activity. Verify your password and card" size={11.5} />
        <T x={26} y={172} s="within 24 HOURS or your account will be closed forever." size={11.5} bold />
        <text x={26} y={202} fontSize={11.5} fill="#1c64f2" textDecoration="underline">https://www.booknest.in/verify</text>
        <rect x={26} y={214} width={290} height={22} fill={C.surface2} stroke={C.line} /><T x={32} y={229} s="Goes to: http://login-check.xyz/steal" size={10} bold fill={C.bad} />
        <rect x={26} y={248} width={170} height={28} rx={5} fill={C.surface2} stroke={C.line} /><T x={34} y={267} s="📎 Invoice_2024.exe" size={10.5} />
        <T x={26} y={298} s="Thank you, Security Team" size={11} fill={C.muted} />
        <rect x={400} y={44} width={220} height={250} rx={8} fill={C.badSoft} />
        <T x={412} y={66} s="Warning signs" size={12} bold fill={C.bad} />
        {["Look-alike sender (3 for e)", "No name: Dear Customer", "Hurry! Threats, CAPITALS", "Link goes somewhere else", "Strange attachment (.exe)", "Asks for password or card"].map((s, i) => <g key={s}><circle cx={420} cy={90 + i * 30} r={9} fill={C.bad} /><T x={420} y={94 + i * 30} s={String(i + 1)} size={10} bold fill="#ffffff" anchor="middle" /><T x={436} y={94 + i * 30} s={s} size={10.5} /></g>)}
      </AppWin>
      <Badge x={374} y={78} n={1} /><Badge x={130} y={126} n={2} /><Badge x={374} y={168} n={3} /><Badge x={330} y={224} n={4} /><Badge x={208} y={262} n={5} />
      <Note x={320} y={332} s="Do not click, do not reply; report it as phishing and delete it." />
    </Svg>
  ),
  reportFlow: () => (
    <Svg w={640} h={300} label="Steps to report a cybercrime in India: 1 stop and do not reply or pay; 2 save evidence such as screenshots, messages, links and transaction numbers; 3 tell a parent or teacher; 4 for money fraud call the national cyber helpline 1930 at once; 5 file a complaint on the National Cyber Crime Reporting Portal, cybercrime.gov.in, or at the police station. The Information Technology Act, 2000 is India's main cyber law.">
      {[["✋", "Stop", ["Do not reply,", "click or pay."]], ["📸", "Save evidence", ["Screenshots, links,", "messages, dates."]], ["🙋", "Tell an adult", ["A parent, teacher", "or counsellor."]], ["📞", "Call 1930", ["National cyber", "helpline (fraud)."]], ["🌐", "Report online", ["cybercrime.gov.in", "or the police."]]].map(([ic, t, ls], i) => <g key={t as string}>
        <rect x={10 + i * 126} y={30} width={114} height={140} rx={10} fill={i === 3 ? C.accentSoft : C.surface2} stroke={i === 3 ? C.accent : C.line} strokeWidth={1.5} />
        <circle cx={67 + i * 126} cy={30} r={12} fill={C.brand} /><T x={67 + i * 126} y={35} s={String(i + 1)} size={12} bold fill="#ffffff" anchor="middle" />
        <text x={67 + i * 126} y={86} textAnchor="middle" fontSize={28}>{ic}</text>
        <T x={67 + i * 126} y={116} s={t as string} size={12} bold anchor="middle" />
        {(ls as string[]).map((l, k) => <T key={k} x={67 + i * 126} y={136 + k * 16} s={l} size={10} anchor="middle" />)}
        {i < 4 && <Arrow x1={124 + i * 126} y1={100} x2={136 + i * 126} y2={100} />}
      </g>)}
      <rect x={10} y={194} width={620} height={66} rx={10} fill={C.brandSoft} />
      <T x={24} y={218} s="⚖ Information Technology Act, 2000 (IT Act): India's main cyber law." size={11.5} bold />
      <T x={24} y={240} s="It covers hacking, identity theft, cheating online and sharing harmful content, and gives" size={11} />
      <T x={24} y={256} s="legal value to e-documents and digital signatures." size={11} />
      <Note x={320} y={288} s="Report quickly: the sooner fraud is reported, the better the chance of stopping it." />
    </Svg>
  ),
  footprint: () => (
    <Svg w={640} h={320} label="A digital footprint: the trail of data you leave online. Active footprint items are things you choose to share, such as posts, comments, photos and form entries. Passive footprint items are collected without you typing them, such as search history, location, cookies and the device you use. A cookie banner offers Accept all, Reject all and Settings.">
      <text x={320} y={150} textAnchor="middle" fontSize={44}>👣</text>
      <T x={320} y={186} s="Your digital footprint" size={13} bold anchor="middle" />
      <T x={320} y={204} s="the trail of data you leave online" size={10.5} anchor="middle" fill={C.muted} />
      <rect x={10} y={10} width={220} height={196} rx={10} fill={C.brandSoft} stroke={C.brand} />
      <T x={22} y={34} s="Active: you share it" size={12} bold fill={C.brand} />
      {["📝 Posts and comments", "📷 Photos and videos", "📋 Forms you fill in", "👍 Likes and shares", "✉ Emails and messages"].map((s, i) => <T key={s} x={22} y={60 + i * 26} s={s} size={11} />)}
      <rect x={410} y={10} width={220} height={196} rx={10} fill={C.accentSoft} stroke={C.accent} />
      <T x={422} y={34} s="Passive: collected for you" size={12} bold fill={C.accent} />
      {["🔍 Search history", "📍 Location", "🍪 Cookies", "📱 Device and IP address", "⏱ Time spent on pages"].map((s, i) => <T key={s} x={422} y={60 + i * 26} s={s} size={11} />)}
      <rect x={10} y={222} width={620} height={66} rx={10} fill={C.surface} stroke={C.ink} strokeWidth={1.5} />
      <T x={22} y={244} s="🍪 This site uses cookies to remember you and show adverts." size={11.5} />
      <Btn x={22} y={256} w={100} s="Reject all" size={10.5} /><Btn x={130} y={256} w={100} s="Settings" size={10.5} /><Btn x={238} y={256} w={100} s="Accept all" on size={10.5} />
      <T x={360} y={273} s="← choose with care; ask an adult" size={10.5} fill={C.muted} />
      <Note x={320} y={312} s="Your footprint can be seen by schools and employers later: keep it positive." />
    </Svg>
  ),
  licences: () => (
    <Svg w={640} h={320} label="Copyright and Creative Commons: the copyright sign © means all rights reserved and you need permission. Creative Commons licences are built from parts: BY means give credit; SA means share alike under the same licence; NC means non-commercial, not for selling; ND means no derivatives, do not change it. CC0 or public domain means free for anyone to use. A credit line example: Photo: 'Tiger' by R. Singh, CC BY 4.0.">
      <rect x={10} y={10} width={200} height={110} rx={10} fill={C.badSoft} stroke={C.bad} />
      <T x={24} y={52} s="©" size={34} bold fill={C.bad} />
      <T x={66} y={40} s="Copyright" size={12.5} bold /><T x={66} y={58} s="All rights reserved." size={10.5} />
      <T x={24} y={84} s="You need the owner's permission" size={10.5} /><T x={24} y={100} s="to copy, share or change it." size={10.5} />
      <rect x={220} y={10} width={200} height={110} rx={10} fill={C.goodSoft} stroke={C.good} />
      <T x={234} y={44} s="CC0" size={22} bold fill={C.good} />
      <T x={296} y={40} s="Public domain" size={12.5} bold /><T x={296} y={58} s="No rights reserved." size={10.5} />
      <T x={234} y={84} s="Free for anyone to use, even" size={10.5} /><T x={234} y={100} s="without credit (credit is kind!)." size={10.5} />
      <rect x={430} y={10} width={200} height={110} rx={10} fill={C.surface2} stroke={C.line} />
      <T x={444} y={40} s="Fair use for learning" size={12} bold />
      {["Small parts may be used for", "study or review, with credit,", "but never pass it off as yours."].map((l, i) => <T key={i} x={444} y={62 + i * 17} s={l} size={10.5} />)}
      <T x={10} y={150} s="Creative Commons (CC) licence parts" size={12.5} bold />
      {[["BY", "Give credit to the creator"], ["SA", "Share alike: use the same licence"], ["NC", "Non-commercial: not for selling"], ["ND", "No derivatives: do not change it"]].map(([a, b], i) => <g key={a}>
        <rect x={10 + i * 156} y={162} width={148} height={70} rx={10} fill={C.brandSoft} stroke={C.brand} />
        <T x={84 + i * 156} y={190} s={a} size={18} bold anchor="middle" fill={C.brand} />
        <T x={84 + i * 156} y={214} s={b.split(":")[0]} size={10.5} bold anchor="middle" />
        {b.includes(":") && <T x={84 + i * 156} y={226} s={b.split(":")[1].trim()} size={9} anchor="middle" fill={C.muted} />}
      </g>)}
      <rect x={10} y={246} width={620} height={34} rx={8} fill={C.surface2} />
      <T x={22} y={268} s="Credit line:  Photo: “Tiger” by R. Singh, CC BY 4.0, from a free photo library." size={11} />
      <Note x={320} y={308} s="Copying work and calling it your own is plagiarism, even if the work is free to use." />
    </Svg>
  ),
  aiCheck: () => (
    <Svg w={640} h={330} label="Using an AI chatbot responsibly: a student asks for help understanding photosynthesis and the assistant explains simply; a footer warns that AI can make mistakes and to check important information. A checklist: use AI to learn, not to copy homework; check facts in a textbook or trusted site; never share personal details; say when you used AI; and remember AI can be biased.">
      <AppWin x={10} y={10} w={360} h={300} title="AI study helper" tone="#0b7285">
        <rect x={150} y={44} width={208} height={46} rx={10} fill={C.brand} />
        <text x={160} y={63} fontSize={10.5} fill="#ffffff">Can you explain photosynthesis</text>
        <text x={160} y={80} fontSize={10.5} fill="#ffffff">simply? I want to understand it.</text>
        <rect x={22} y={102} width={300} height={124} rx={10} fill={C.surface2} />
        {["Sure! Plants make their own food using", "sunlight, water and carbon dioxide.", "Leaves hold chlorophyll, which traps", "sunlight. The plant makes sugar and", "gives out oxygen. Try drawing a leaf", "and labelling what goes in and out!"].map((l, i) => <T key={i} x={32} y={122 + i * 17} s={l} size={10.5} />)}
        <rect x={22} y={240} width={336} height={26} rx={13} fill={C.surface} stroke={C.line} /><T x={36} y={257} s="Ask a question…" size={10.5} fill={C.muted} />
        <T x={190} y={290} s="ⓘ AI can make mistakes. Check important information." size={9.5} anchor="middle" fill={C.muted} />
      </AppWin>
      <T x={390} y={36} s="Using AI responsibly" size={13} bold />
      {[["✓", "Use it to understand, not to copy", C.good], ["✓", "Check facts in a book or trusted site", C.good], ["✓", "Say when you used AI in your work", C.good], ["✗", "Never type personal details", C.bad], ["✗", "Don't hand in AI work as your own", C.bad], ["!", "AI can be wrong or biased", C.accent]].map(([a, b, f], i) => <g key={b as string}>
        <T x={392} y={66 + i * 32} s={a as string} size={14} bold fill={f as string} /><T x={412} y={66 + i * 32} s={b as string} size={11} />
      </g>)}
      <Note x={320} y={326} s="AI is a helper, not a replacement for your own thinking." />
    </Svg>
  ),
};
