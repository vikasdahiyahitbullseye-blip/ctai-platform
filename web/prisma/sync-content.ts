// Brings the curriculum and question bank on a server up to date with the content files, without touching schools,
// people or their work. Safe to run on every deploy (after `prisma migrate deploy`).
//   npm run content:sync              apply
//   npm run content:sync -- --dry-run show what would change, write nothing
import { PrismaClient } from "@prisma/client";
import { syncContent } from "./content/sync";

const db = new PrismaClient();
const dryRun = process.argv.includes("--dry-run");

(async () => {
  console.log(dryRun ? "Content sync (dry run: nothing is written)" : "Content sync");
  const r = await syncContent(db, { dryRun, log: (line) => console.log(`  ${line}`) });
  if (r.questions.kept.length) console.log(`  Kept as edited here: ${r.questions.kept.slice(0, 20).join(", ")}${r.questions.kept.length > 20 ? " …" : ""}`);
  if (r.kits.kept.length) console.log(`  Project kits kept as edited here: ${r.kits.kept.join(", ")}`);
})()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => db.$disconnect());
