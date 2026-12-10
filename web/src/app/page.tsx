import Link from "next/link";
import { getSessionUser, homeFor } from "@/lib/auth";
import { Mascot } from "@/components/kid";

const FEATURES = [
  { icon: "🗺️", title: "Adventure map", text: "Short lessons laid out as a journey, one stop at a time, for Classes 3 to 8.", tint: "bg-brand-soft" },
  { icon: "🎯", title: "Practice that adapts", text: "Questions get harder as you get better, with a hint and an explanation for every one.", tint: "bg-accent-soft" },
  { icon: "🧩", title: "Puzzle of the day", text: "A fresh brain-teaser every morning to keep your streak going.", tint: "bg-good-soft" },
  { icon: "💻", title: "Coding labs", text: "Build games and stories with blocks, then move on to writing real Python.", tint: "bg-warn-soft" },
  { icon: "🤖", title: "AI, made simple", text: "Learn how machines spot patterns and make choices, through hands-on activities.", tint: "bg-brand-soft" },
  { icon: "🏆", title: "Stars and badges", text: "Earn stars, level up, collect badges and dress up your own avatar.", tint: "bg-accent-soft" },
];

const STEPS = [
  { n: "1", title: "Sign in", text: "Use the username and password your school gave you." },
  { n: "2", title: "Play and learn", text: "Pick up where you left off on your adventure map." },
  { n: "3", title: "Watch yourself grow", text: "See your stars, streak and progress after every round." },
];

export default async function Home() {
  const user = await getSessionUser();
  const cta = user
    ? { href: homeFor(user.role), label: `Continue as ${user.name.split(" ")[0]} →` }
    : { href: "/login", label: "Log in →" };
  return (
    <div className="kid">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;700;800&display=swap" />
      <div className="mx-auto max-w-6xl px-4">
        <header className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-brand">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white" aria-hidden>◎</span> Think Quest
          </Link>
          <Link href={cta.href} className="kbtn px-4 py-2 text-sm">{user ? "My dashboard" : "Log in"}</Link>
        </header>

        <section className="grid items-center gap-8 py-10 md:grid-cols-[1.2fr_1fr] md:py-16">
          <div>
            <span className="inline-block rounded-full border-2 border-line bg-surface px-3 py-1 text-xs font-extrabold text-brand">Computational Thinking &amp; AI · Classes 3–8</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">Think smart. <span className="text-brand">Solve puzzles.</span> Build the future.</h1>
            <p className="mt-4 max-w-xl text-lg font-semibold text-ink-2">
              Think Quest turns problem-solving, coding and AI into an adventure — with daily puzzles, hands-on labs and a friendly robot guide.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={cta.href} className="kbtn text-lg">{cta.label}</Link>
              <a href="#features" className="inline-flex items-center rounded-2xl border-2 border-line bg-surface px-5 py-3 font-extrabold text-ink-2 hover:border-brand hover:text-brand">See what&apos;s inside</a>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-sm flex-col items-center rounded-3xl border-2 border-line bg-surface p-6 shadow-sm">
            <Mascot size={150} mood="cheer" />
            <div className="mt-3 w-full rounded-2xl bg-surface-2 p-4">
              <div className="text-xs font-extrabold uppercase tracking-wide text-muted">Puzzle of the day</div>
              <p className="mt-1 font-bold">2, 4, 8, 16, … what comes next?</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center font-extrabold">
                <span className="rounded-xl border-2 border-line bg-surface py-1.5">24</span>
                <span className="rounded-xl border-2 border-brand bg-brand-soft py-1.5 text-brand">32</span>
                <span className="rounded-xl border-2 border-line bg-surface py-1.5">20</span>
              </div>
            </div>
            <div className="mt-4 flex w-full justify-around text-sm font-extrabold">
              <span>⭐ 120</span><span>🔥 5 days</span><span>🏅 Lv 3</span>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-6 py-10">
          <h2 className="text-center text-3xl font-extrabold">Everything you need to become a super thinker</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-3xl border-2 border-line bg-surface p-5 shadow-sm">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${f.tint}`} aria-hidden>{f.icon}</div>
                <h3 className="mt-3 text-xl font-extrabold">{f.title}</h3>
                <p className="mt-1 font-semibold text-ink-2">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h2 className="text-center text-3xl font-extrabold">How it works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="flex gap-4 rounded-3xl border-2 border-line bg-surface p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-display text-lg font-extrabold text-white">{s.n}</span>
                <div><h3 className="text-lg font-extrabold">{s.title}</h3><p className="font-semibold text-ink-2">{s.text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10">
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-brand px-6 py-10 text-center text-white shadow-[0_6px_0_var(--brand-ink)] md:flex-row md:text-left">
            <div className="flex-1">
              <h2 className="text-3xl font-extrabold">For teachers and schools too</h2>
              <p className="mt-2 font-semibold text-white/90">Ready-made year plans, class slides, a test generator, homework and clear reports for every class — all in one place.</p>
            </div>
            <Link href={cta.href} className="kbtn kbtn-accent text-lg">{user ? "Open my dashboard" : "Staff log in"}</Link>
          </div>
        </section>

        <footer className="flex flex-col items-center justify-between gap-2 border-t-2 border-line py-6 text-sm font-bold text-muted sm:flex-row">
          <span>◎ Think Quest · Computational Thinking &amp; AI</span>
          <Link href="/login" className="hover:text-brand">Log in</Link>
        </footer>
      </div>
    </div>
  );
}
