// A Windows 11-style desktop: Start menu, search, taskbar pinning, windows (move, minimise, maximise, snap,
// close), Task view, Settings (background, light/dark mode, accent colour, brightness) and power options.
export type WinApp = "notepad" | "calculator" | "paint" | "settings" | "explorer" | "clock";
export type WinMode = "normal" | "min" | "max" | "left" | "right";
export type DesktopConfig = { prompt?: string; pinned?: WinApp[] };
export type DesktopState = {
  open: { app: WinApp; mode: WinMode }[]; opened: WinApp[]; closed: WinApp[]; minimised: WinApp[]; maximised: WinApp[];
  restoredFromTaskbar: boolean; moved: WinApp[]; snapped: { left?: WinApp; right?: WinApp }; switches: number; taskView: boolean;
  startOpened: boolean; searchedOpen: WinApp[]; pinned: WinApp[]; background: string; theme: "light" | "dark"; accent: string;
  brightness: number; nightLight: boolean; power: "on" | "sleep" | "off" | "restart"; poweredOffProperly: boolean; desktopShown: boolean;
  notepadSaved: string; calc: string; aboutSeen: boolean;
};
export const isOpen = (s: DesktopState, a: WinApp) => s.open.some((w) => w.app === a);
export const modeOf = (s: DesktopState, a: WinApp) => s.open.find((w) => w.app === a)?.mode;
