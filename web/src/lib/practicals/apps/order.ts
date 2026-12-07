// Put steps in order. `target` is the right order; `order` is the student's current order.
export type OrderConfig = { prompt: string; items: string[]; start: number[] };
export type OrderState = { order: string[]; target: string[]; checked: boolean };
export const inOrder = (s: OrderState) => s.order.every((x, i) => x === s.target[i]);
/** `a` comes somewhere before `b`. */
export const before = (s: OrderState, a: string, b: string) => s.order.indexOf(a) >= 0 && s.order.indexOf(a) < s.order.indexOf(b);
