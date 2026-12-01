// Downloads the Scratch 3 editor (scratch-gui 4.1.7, BSD-3-Clause, by the Scratch Foundation) into
// public/scratch-editor/, next to our loader page (index.html + bridge.js). It is the last BSD-licensed release;
// later releases are AGPL-3.0. The files (~85 MB, mostly tutorial pictures) are not committed: this runs after
// `npm install` and before `npm run build`, and does nothing when the editor is already there.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, cpSync, rmSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const VERSION = "4.1.7";
const dest = path.join(process.cwd(), "public", "scratch-editor");
const marker = path.join(dest, `.scratch-gui-${VERSION}`);
if (existsSync(marker)) process.exit(0);
try {
  const tmp = mkdtempSync(path.join(tmpdir(), "scratch-gui-"));
  execFileSync("npm", ["pack", `scratch-gui@${VERSION}`, "--silent"], { cwd: tmp, stdio: ["ignore", "ignore", "inherit"] });
  const tgz = readdirSync(tmp).find((f) => f.endsWith(".tgz"));
  execFileSync("tar", ["xzf", tgz], { cwd: tmp });
  mkdirSync(dest, { recursive: true });
  cpSync(path.join(tmp, "package", "dist"), dest, { recursive: true });
  cpSync(path.join(tmp, "package", "LICENSE"), path.join(dest, "LICENSE-scratch-gui.txt"));
  cpSync(path.join(tmp, "package", "TRADEMARK"), path.join(dest, "TRADEMARK-scratch.txt"));
  rmSync(path.join(dest, "scratch-gui.js.map"), { force: true });
  rmSync(tmp, { recursive: true, force: true });
  writeFileSync(marker, new Date().toISOString());
  console.log(`Scratch editor ${VERSION} installed in public/scratch-editor/`);
} catch (e) {
  console.warn(`Could not download the Scratch editor (${e.message}). The Coding Lab will not work until "node scripts/fetch-scratch-editor.mjs" succeeds.`);
}
