// Downloads the Scratch 3 editor (scratch-gui 4.1.7, BSD-3-Clause, by the Scratch Foundation) into
// public/scratch-editor/, next to our loader page (index.html + bridge.js). It is the last BSD-licensed release;
// later releases are AGPL-3.0. The files (~85 MB, mostly tutorial pictures) are not committed: this runs after
// `npm install` and before `npm run build`, and does nothing when the editor is already there.
// Works on Windows, macOS and Linux: npm is run through the shell (npm.cmd on Windows) and the archive is unpacked
// with Node itself (no `tar` needed). If `npm pack` fails, the archive is downloaded straight from the npm registry.
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { getTarball, untar } from "./lib/npm-package.mjs";

const VERSION = "4.1.7";
const dest = path.join(process.cwd(), "public", "scratch-editor");
const marker = path.join(dest, `.scratch-gui-${VERSION}`);
if (existsSync(marker)) process.exit(0);

try {
  const tgz = await getTarball("scratch-gui", VERSION);
  mkdirSync(dest, { recursive: true });
  const n = untar(tgz, [["package/dist/", dest]]);
  untar(tgz, [["package/LICENSE", path.join(dest, "LICENSE-scratch-gui.txt")], ["package/TRADEMARK", path.join(dest, "TRADEMARK-scratch.txt")]]);
  rmSync(path.join(dest, "scratch-gui.js.map"), { force: true });
  if (!existsSync(path.join(dest, "scratch-gui.js"))) throw new Error("the archive had no scratch-gui.js");
  writeFileSync(marker, new Date().toISOString());
  console.log(`Scratch editor ${VERSION} installed in public/scratch-editor/ (${n} files).`);
} catch (e) {
  console.warn(`Could not download the Scratch editor (${e.message}). The Scratch Lab will not work until "node scripts/fetch-scratch-editor.mjs" succeeds.`);
}
