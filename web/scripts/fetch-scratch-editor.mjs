// Downloads the Scratch 3 editor (scratch-gui 4.1.7, BSD-3-Clause, by the Scratch Foundation) into
// public/scratch-editor/, next to our loader page (index.html + bridge.js). It is the last BSD-licensed release;
// later releases are AGPL-3.0. The files (~85 MB, mostly tutorial pictures) are not committed: this runs after
// `npm install` and before `npm run build`, and does nothing when the editor is already there.
// Works on Windows, macOS and Linux: npm is run through the shell (npm.cmd on Windows) and the archive is unpacked
// with Node itself (no `tar` needed). If `npm pack` fails, the archive is downloaded straight from the npm registry.
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { gunzipSync } from "node:zlib";

const VERSION = "4.1.7";
const dest = path.join(process.cwd(), "public", "scratch-editor");
const marker = path.join(dest, `.scratch-gui-${VERSION}`);
if (existsSync(marker)) process.exit(0);

/** The package archive (.tgz) as a Buffer: `npm pack` first, then a direct download. */
async function getTarball() {
  const tmp = mkdtempSync(path.join(tmpdir(), "scratch-gui-"));
  try {
    execSync(`npm pack scratch-gui@${VERSION} --silent`, { cwd: tmp, stdio: ["ignore", "ignore", "inherit"], shell: true });
    const tgz = readdirSync(tmp).find((f) => f.endsWith(".tgz"));
    if (tgz) return readFileSync(path.join(tmp, tgz));
  } catch (e) {
    console.warn(`npm pack did not work (${e.message.split("\n")[0]}); downloading from the registry instead.`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  const registry = (process.env.npm_config_registry || "https://registry.npmjs.org/").replace(/\/?$/, "/");
  const res = await fetch(`${registry}scratch-gui/-/scratch-gui-${VERSION}.tgz`);
  if (!res.ok) throw new Error(`download failed: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Unpacks a gzipped tar archive: each [from, to] pair copies a folder ("…/" → a folder) or a single file (→ a file path). */
function untar(tgz, wanted) {
  const tar = gunzipSync(tgz);
  const str = (b, a, n) => b.subarray(a, a + n).toString("utf8").replace(/\0.*$/s, "");
  let off = 0, longName = null, paxPath = null, count = 0;
  while (off + 512 <= tar.length) {
    const h = tar.subarray(off, off + 512);
    if (h.every((x) => x === 0)) break;
    const size = parseInt(str(h, 124, 12).trim() || "0", 8);
    const type = String.fromCharCode(h[156] || 48);
    const body = tar.subarray(off + 512, off + 512 + size);
    off += 512 + Math.ceil(size / 512) * 512;
    if (type === "L") { longName = body.toString("utf8").replace(/\0.*$/s, ""); continue; }
    if (type === "x") { const m = body.toString("utf8").match(/\d+ path=([^\n]*)\n/); paxPath = m ? m[1] : null; continue; }
    const prefix = str(h, 345, 155);
    const name = paxPath ?? longName ?? (prefix ? `${prefix}/${str(h, 0, 100)}` : str(h, 0, 100));
    longName = paxPath = null;
    if (type !== "0" && type !== "\0") continue;
    for (const [from, to] of wanted) {
      let out;
      if (from.endsWith("/")) {
        if (!name.startsWith(from)) continue;
        const rel = name.slice(from.length);
        if (!rel || rel.split("/").includes("..")) continue;
        out = path.join(to, ...rel.split("/"));
      } else if (name === from) out = to;
      else continue;
      mkdirSync(path.dirname(out), { recursive: true });
      writeFileSync(out, body);
      count++;
    }
  }
  return count;
}

try {
  const tgz = await getTarball();
  mkdirSync(dest, { recursive: true });
  const n = untar(tgz, [["package/dist/", dest]]);
  untar(tgz, [["package/LICENSE", path.join(dest, "LICENSE-scratch-gui.txt")], ["package/TRADEMARK", path.join(dest, "TRADEMARK-scratch.txt")]]);
  rmSync(path.join(dest, "scratch-gui.js.map"), { force: true });
  if (!existsSync(path.join(dest, "scratch-gui.js"))) throw new Error("the archive had no scratch-gui.js");
  writeFileSync(marker, new Date().toISOString());
  console.log(`Scratch editor ${VERSION} installed in public/scratch-editor/ (${n} files).`);
} catch (e) {
  console.warn(`Could not download the Scratch editor (${e.message}). The Coding Lab will not work until "node scripts/fetch-scratch-editor.mjs" succeeds.`);
}
