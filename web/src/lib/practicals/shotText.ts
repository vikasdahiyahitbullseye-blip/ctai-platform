// Captions and file paths for practical screenshots, shared by the lesson page, the printable worksheet and the class slides.
import type { Practical } from "./types";
import { SHOTS, type ShotKind } from "./shots";

const APP_NAME: Record<string, string> = {
  desktop: "Windows desktop", files: "File Explorer", mouse: "mouse practice screen", typing: "typing practice screen",
  paint: "Paint app", writer: "Writer (word processor)", slides: "Slides app", sheet: "spreadsheet",
  browser: "web browser", mail: "SchoolMail app", html: "web page editor", db: "database",
};

const ONE: Record<string, string> = {
  sorter: "Sorting in progress: tap an item, then tap the box it belongs in. Press Check my sorting at the end.",
  order: "The steps start jumbled. Use ▲ and ▼ to move each step into place, then press Check my order.",
  spot: "Click any part that looks wrong. A flag appears and the box below explains why it is a warning sign.",
  password: "The meter shows how strong a password is. This one uses a pet's name and a birth year, so it is weak and easy to guess.",
  binary: "Each card is a place value. The 8, 4 and 1 cards are face up, so the number is 8 + 4 + 1 = 13.",
  robot: "Add blocks to the program, then press Run. The dotted line shows the path the robot took.",
};

export type Shot = { kind: ShotKind; src: string; file: string; w: number; h: number; label: string | null; caption: string };

/** The screenshots of a practical, in order (start, then finished), with captions. */
export function shotsOf(p: Practical): Shot[] {
  const s = SHOTS[`${p.unit}/${p.id}`];
  if (!s) return [];
  const kinds = (["start", "done"] as const).filter((k) => s[k]);
  const both = kinds.length > 1;
  return kinds.map((kind) => {
    const [w, h] = s[kind]!;
    const caption = !both ? ONE[p.app] ?? "The practice app."
      : kind === "start" ? `The ${APP_NAME[p.app] ?? "practice app"} as it looks when you open this practical.`
      : `The same screen after every task is done. ${p.goal}`;
    const file = `practicals/${p.unit}/${p.id}-${kind}.webp`;
    return { kind, src: `/${file}`, file, w, h, label: both ? (kind === "start" ? "Start" : "Finished") : null, caption };
  });
}
