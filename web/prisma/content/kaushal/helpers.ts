// Short builders for Kaushal Bodh logbook fields and quiz questions.
import type { Field, ToolKey } from "./types";
export { mcq, tf, num } from "../scratch/practice/types";

export const T = (id: string, label: string, min = 6, hint?: string): Field => ({ kind: "text", id, label, min, ...(hint ? { hint } : {}) });
export const C = (id: string, label: string, options: string[], answer?: number, why?: string): Field => ({ kind: "choice", id, label, options, ...(answer != null ? { answer } : {}), ...(why ? { why } : {}) });
export const N = (id: string, label: string, o: { unit?: string; answer?: number; tol?: number; min?: number; max?: number; why?: string } = {}): Field => ({ kind: "number", id, label, ...o });
export const TB = (id: string, label: string, cols: string[], rows: number, num?: number[]): Field => ({ kind: "table", id, label, cols, rows, ...(num ? { num } : {}) });
export const CL = (id: string, label: string, items: string[]): Field => ({ kind: "checklist", id, label, items });
export const PH = (id: string, label: string): Field => ({ kind: "photo", id, label });
export const TOOL = (id: string, label: string, tool: ToolKey): Field => ({ kind: "tool", id, label, tool });
