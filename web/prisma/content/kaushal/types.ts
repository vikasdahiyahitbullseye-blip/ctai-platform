// Kaushal Bodh (vocational education, Classes 6–8): six projects per grade in three kinds of work.
// The project titles and activity sequence follow NCERT's Kaushal Bodh activity books; all explanations,
// steps, logbook prompts and questions here are our own words. The NCERT book is linked, not copied.
import type { PracticeQ } from "../scratch/practice/types";

export type { PracticeQ };
export const GRADES = [6, 7, 8] as const;
export type Grade = (typeof GRADES)[number];
export const PARTS = ["life", "machines", "human"] as const;
export type PartKey = (typeof PARTS)[number];
export const PART_INFO: Record<PartKey, { title: string; icon: string; blurb: string }> = {
  life: { title: "Work with Life Forms", icon: "🌱", blurb: "Grow, raise and care for plants and animals." },
  machines: { title: "Work with Machines and Materials", icon: "🛠️", blurb: "Make, build, code and repair things." },
  human: { title: "Work in Human Services", icon: "🤝", blurb: "Serve people: food, health, stories, community." },
};

/** Skill areas used for the automatic progress report (a simple grouping of the book's learning outcomes). */
export const SKILLS = ["tools", "plan", "safety", "work", "reflect"] as const;
export type Skill = (typeof SKILLS)[number];
export const SKILL_INFO: Record<Skill, string> = {
  tools: "Uses tools and materials correctly",
  plan: "Plans and works step by step",
  safety: "Works safely",
  work: "Understands the world of work",
  reflect: "Reflects and improves",
};

/**
 * One entry in the student's logbook. Every field is checked automatically:
 * - text: at least `min` words (default 6) and not a copy of another answer;
 * - choice: an option picked (the right one when `answer` is set);
 * - number: a number given (within `tol` of `answer` when set; between min and max when set);
 * - table: at least `rows` complete rows (every cell filled; `num` columns must hold numbers);
 * - checklist: every item ticked;
 * - photo: a photo uploaded;
 * - tool: the in-platform tool reports it is done (AI trainer, circuit simulator, advert maker, Coding Lab project).
 */
export type Field =
  | { kind: "text"; id: string; label: string; min?: number; hint?: string }
  | { kind: "choice"; id: string; label: string; options: string[]; answer?: number; why?: string }
  | { kind: "number"; id: string; label: string; unit?: string; answer?: number; tol?: number; min?: number; max?: number; why?: string }
  | { kind: "table"; id: string; label: string; cols: string[]; rows: number; num?: number[] }
  | { kind: "checklist"; id: string; label: string; items: string[] }
  | { kind: "photo"; id: string; label: string }
  | { kind: "tool"; id: string; label: string; tool: ToolKey };

export type ToolKey = "scratch" | "ai-trainer" | "circuit" | "advert";

export type Activity = {
  title: string;
  periods: number;
  skills: Skill[];
  /** Short explanation: why and what. May use **bold**. */
  about: string[];
  /** Numbered steps to do. */
  steps: string[];
  /** A safety or helpful tip. */
  tip?: string;
  fields: Field[];
};

export type Project = {
  grade: Grade;
  part: PartKey;
  /** 1–6, as in the book. */
  no: number;
  title: string;
  icon: string;
  summary: string;
  /** Subjects it connects with. */
  links: string;
  intro: string[];
  goals: string[];
  materials: string[];
  safety: string[];
  before: string[];
  activities: Activity[];
  /** What else can I do? Ideas to take the work further. */
  more: string[];
  words: [string, string][];
  /** Think and answer: reflection prompts (each answered in the logbook). */
  think: string[];
  /** 10 auto-marked questions on the project's ideas and safety. */
  quiz: PracticeQ[];
};

export const projectKey = (p: Pick<Project, "grade" | "no">) => `${p.grade}-${p.no}`;
