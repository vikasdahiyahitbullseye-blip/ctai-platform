// A File Explorer simulator: folders and files you can create, rename, copy, cut, paste, delete, restore, sort,
// search and (in cloud mode) share. Paths are written with "/" from a top folder, e.g. "Documents/Science/notes.txt".
export type FileItem = { id: string; name: string; folder: boolean; parent: string | null; size: number; date: string; text?: string; sharedWith?: { email: string; role: "view" | "edit" }[] };
export type FilesConfig = { items: FileItem[]; start?: string; cloud?: boolean; prompt?: string };
export type FilesState = {
  items: FileItem[]; bin: FileItem[]; cwd: string; view: "icons" | "details"; sort: "name" | "date" | "size" | "type"; desc: boolean;
  showExt: boolean; search: string; searchHits: string[]; events: string[]; opened: string[];
};
const byId = (items: FileItem[]) => new Map(items.map((i) => [i.id, i]));
export function pathOf(items: FileItem[], id: string): string {
  const m = byId(items); const parts: string[] = [];
  let cur = m.get(id);
  while (cur) { parts.unshift(cur.name); cur = cur.parent ? m.get(cur.parent) : undefined; }
  return parts.join("/");
}
const low = (s: string) => s.toLowerCase();
/** The item at a path (case-insensitive), if it exists and is not in the Recycle Bin. */
export const at = (s: FilesState, path: string) => s.items.find((i) => low(pathOf(s.items, i.id)) === low(path));
export const exists = (s: FilesState, path: string) => !!at(s, path);
/** A deleted item with this name is in the Recycle Bin. */
export const inBin = (s: FilesState, name: string) => s.bin.some((i) => low(i.name) === low(name));
export const did = (s: FilesState, e: string) => s.events.includes(e);
export const extOf = (name: string) => (name.includes(".") ? name.slice(name.lastIndexOf(".") + 1).toLowerCase() : "");
