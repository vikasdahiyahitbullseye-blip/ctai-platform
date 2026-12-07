// Mouse playground: click, double-click, right-click, drag and drop, scroll and point (hover).
export type MouseConfig = { balloons?: number };
export type MouseState = {
  popped: number; balloons: number; opened: boolean; menu: string | null; dropped: string[]; toDrop: number;
  scrolledEnd: boolean; hovered: boolean; tripleOk: boolean;
};
