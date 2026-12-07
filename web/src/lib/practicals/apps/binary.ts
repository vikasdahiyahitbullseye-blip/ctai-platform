// Binary place-value cards (bits) with decimal, octal and hex read-outs, and optional questions to answer.
export type BinaryConfig = { bits: number; show?: ("octal" | "hex")[]; ask?: { id: string; q: string; answer: string }[] };
export type BinaryState = { bits: number[]; value: number; answers: Record<string, boolean> };
export const binaryOf = (s: BinaryState) => s.bits.join("").replace(/^0+(?=.)/, "");
