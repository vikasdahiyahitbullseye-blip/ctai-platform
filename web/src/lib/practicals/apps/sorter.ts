// Sort items into boxes (input/output, safe/unsafe …). The state carries each item's right box.
export type SorterConfig = { prompt: string; bins: { id: string; label: string; icon?: string }[]; items: { id: string; label: string; icon?: string; bin: string }[] };
export type SorterState = { items: { id: string; bin: string; placed: string | null }[]; checked: boolean };
/** Every item with right box `bin` has been placed there. */
export const binRight = (s: SorterState, bin: string) => s.items.filter((i) => i.bin === bin).every((i) => i.placed === bin);
/** Every item is in its right box. */
export const allRight = (s: SorterState) => s.items.every((i) => i.placed === i.bin);
