// Downloads Pyodide (CPython compiled to WebAssembly, MPL-2.0, by the Pyodide project) into public/pyodide/, so the
// Python Lab runs students' programs in their own browser without any outside server. The files (~14 MB) are not
// committed: this runs after `npm install` and before `npm run build`, and does nothing when Pyodide is already there.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { getTarball, untar } from "./lib/npm-package.mjs";

const VERSION = "0.27.7";
const dest = path.join(process.cwd(), "public", "pyodide");
const marker = path.join(dest, `.pyodide-${VERSION}`);
if (existsSync(marker)) process.exit(0);

// Only what the runner needs: the loader, the WebAssembly interpreter and the standard library.
const FILES = ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json", "LICENSE"];

try {
  const tgz = await getTarball("pyodide", VERSION);
  mkdirSync(dest, { recursive: true });
  const n = untar(tgz, FILES.map((f) => [`package/${f}`, path.join(dest, f === "LICENSE" ? "LICENSE-pyodide.txt" : f)]));
  if (!existsSync(path.join(dest, "pyodide.asm.wasm"))) throw new Error("the archive had no pyodide.asm.wasm");
  writeFileSync(marker, new Date().toISOString());
  console.log(`Pyodide ${VERSION} installed in public/pyodide/ (${n} files).`);
} catch (e) {
  console.warn(`Could not download Pyodide (${e.message}). The Python Lab will not run programs until "node scripts/fetch-pyodide.mjs" succeeds.`);
}
