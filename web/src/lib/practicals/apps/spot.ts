// Spot the clues in a message, chat, pop-up or web page. Clickable parts with a `clue` are the warning signs.
export type SpotPart = { id: string; text: string; clue?: string; style?: "from" | "subject" | "to" | "body" | "link" | "button" | "attach" | "title" | "me" | "them" | "url" | "small" };
export type SpotConfig = { frame: "email" | "chat" | "web" | "popup"; title: string; prompt: string; parts: SpotPart[] };
export type SpotState = { found: string[]; total: number; misses: number; reported: boolean };
export const foundAll = (s: SpotState) => s.found.length >= s.total;
export const found = (s: SpotState, id: string) => s.found.includes(id);
