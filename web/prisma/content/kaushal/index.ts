// Kaushal Bodh content: 18 projects (Classes 6–8). See types.ts for the structure.
import { G6 } from "./g6";
import { G7 } from "./g7";
import { G8 } from "./g8";
import { GRADES, PARTS, projectKey, type Grade, type PartKey, type Project } from "./types";

export * from "./types";
export const PROJECTS: Project[] = [...G6, ...G7, ...G8];
export const projectByKey = (key: string) => PROJECTS.find((p) => projectKey(p) === key) ?? null;
export const projectsFor = (grade: number, part?: PartKey) => PROJECTS.filter((p) => p.grade === grade && (!part || p.part === part));
export const isGrade = (n: number): n is Grade => (GRADES as readonly number[]).includes(n);
export const isPart = (s: string): s is PartKey => (PARTS as readonly string[]).includes(s);
export const totalPeriods = (p: Project) => p.activities.reduce((a, x) => a + x.periods, 0) + 5;
/** NCERT's free textbook site, where teachers and students can read the original Kaushal Bodh book. */
export const NCERT_BOOKS = "https://ncert.nic.in/textbook.php";
