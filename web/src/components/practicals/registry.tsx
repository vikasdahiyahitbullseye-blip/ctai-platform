"use client";
// The simulated apps, loaded only when a practical uses them.
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { AppKey, AppProps } from "@/lib/practicals/types";

type Any = ComponentType<AppProps<never, never>>;
const load = (f: () => Promise<{ default: ComponentType<never> }>) =>
  dynamic(f as () => Promise<{ default: Any }>, { ssr: false, loading: () => <p className="p-6 text-sm text-muted">Opening the app…</p> }) as unknown as ComponentType<AppProps<unknown, unknown>>;

export const APPS: Record<AppKey, ComponentType<AppProps<unknown, unknown>>> = {
  sorter: load(() => import("./apps/Sorter")),
  order: load(() => import("./apps/Order")),
  spot: load(() => import("./apps/Spot")),
  binary: load(() => import("./apps/Binary")),
  password: load(() => import("./apps/Password")),
  robot: load(() => import("./apps/Robot")),
  mouse: load(() => import("./apps/Mouse")),
  typing: load(() => import("./apps/Typing")),
  desktop: load(() => import("./apps/Desktop")),
  files: load(() => import("./apps/Files")),
  paint: load(() => import("./apps/Paint")),
  writer: load(() => import("./apps/Writer")),
  slides: load(() => import("./apps/Slides")),
  sheet: load(() => import("./apps/Sheet")),
  browser: load(() => import("./apps/Browser")),
  mail: load(() => import("./apps/Mail")),
  html: load(() => import("./apps/Html")),
  db: load(() => import("./apps/Db")),
};
