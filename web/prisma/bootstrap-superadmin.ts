// One-time set-up for a new server: creates the HQ school and the first super-admin, after the content sync.
//   SUPERADMIN_USERNAME=... SUPERADMIN_PASSWORD=... npm run bootstrap:superadmin
// Optional: SUPERADMIN_NAME. The password must be at least 12 characters; the super-admin is asked to change it at the
// first sign-in. Does nothing if a super-admin already exists.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

(async () => {
  const username = (process.env.SUPERADMIN_USERNAME ?? "").trim().toLowerCase();
  const password = process.env.SUPERADMIN_PASSWORD ?? "";
  const name = (process.env.SUPERADMIN_NAME ?? "Super Admin").trim();
  if (await db.user.count({ where: { role: "SUPERADMIN" } })) { console.log("A super-admin already exists: nothing to do."); return; }
  if (!/^[a-z0-9._-]{3,40}$/.test(username)) throw new Error("Set SUPERADMIN_USERNAME (3–40 letters, digits, dots, dashes or underscores).");
  if (password.length < 12) throw new Error("Set SUPERADMIN_PASSWORD (at least 12 characters).");
  if (await db.user.findUnique({ where: { username } })) throw new Error(`The username "${username}" is taken.`);
  const hq = (await db.school.findFirst({ where: { isHq: true } })) ?? (await db.school.create({ data: { name: "Hitbullseye (HQ)", isHq: true, code: "HQ" } }));
  await db.user.create({ data: { schoolId: hq.id, role: "SUPERADMIN", name, username, passwordHash: await bcrypt.hash(password, 12), mustChangePassword: true } });
  console.log(`Super-admin "${username}" created. Sign in and choose a new password.`);
})()
  .catch((e) => { console.error(e instanceof Error ? e.message : e); process.exitCode = 1; })
  .finally(() => db.$disconnect());
