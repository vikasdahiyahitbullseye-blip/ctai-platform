// A presentation app: slides with layouts, title and bullet text, themes, backgrounds, pictures, video and audio,
// transitions, animations, speaker notes, reordering and a slide show.
export type Layout = "title" | "content" | "two" | "blank" | "section";
export type Anim = { target: "title" | "body" | "media"; effect: "Appear" | "Fade" | "Fly In" | "Zoom" | "Bounce" };
export type Media = { kind: "picture" | "video" | "audio" | "chart"; name: string };
export type Slide = { id: string; layout: Layout; title: string; body: string[]; body2?: string[]; bg: string | null; transition: string | null; anims: Anim[]; media: Media[]; notes: string };
export type SlidesConfig = { prompt?: string; slides?: Slide[] };
export type SlidesState = { slides: Slide[]; theme: string; events: string[]; saved: { name: string; type: string }[]; shown: number; showEnded: boolean };

export const THEMES = ["Office", "Ocean", "Sunrise", "Forest", "Night"] as const;
export const TRANSITIONS = ["Fade", "Push", "Wipe", "Split", "Cube"] as const;
export const EFFECTS: Anim["effect"][] = ["Appear", "Fade", "Fly In", "Zoom", "Bounce"];

const low = (s: string) => s.toLowerCase().trim();
export const did = (s: SlidesState, e: string) => s.events.includes(e);
export const slideWith = (s: SlidesState, title: string) => s.slides.find((x) => low(x.title).includes(low(title)));
export const indexOf = (s: SlidesState, title: string) => s.slides.findIndex((x) => low(x.title).includes(low(title)));
export const bullets = (x: Slide | undefined) => (x ? [...x.body, ...(x.body2 ?? [])].filter((b) => b.trim()) : []);
export const savedAs = (s: SlidesState, name: string, type?: string) => s.saved.some((f) => low(f.name) === low(name) && (!type || f.type === type));
