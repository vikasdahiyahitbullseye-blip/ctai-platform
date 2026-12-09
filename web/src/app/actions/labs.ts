"use server";
// Super-admin: switches an add-on lab (Scratch Lab, Python Lab, Kaushal Bodh) on or off for one school.
// Switching off only hides the lab; students' programs, results and logbooks are kept.
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { audit, requireUser } from "@/lib/auth";
import type { LabKey } from "@/lib/labs";

export async function setSchoolLab(schoolId: string, lab: LabKey, on: boolean) {
  const hq = await requireUser("SUPERADMIN");
  const school = await prisma.school.findUnique({ where: { id: schoolId } });
  if (!school || school.isHq) throw new Error("School not found");
  if (lab === "scratch") await prisma.school.update({ where: { id: schoolId }, data: { scratchLab: on } });
  else if (lab === "python") await prisma.school.update({ where: { id: schoolId }, data: { pythonLab: on } });
  else if (lab === "kaushal") {
    if (on) await prisma.schoolKaushal.upsert({ where: { schoolId }, create: { schoolId }, update: {} });
    else await prisma.schoolKaushal.deleteMany({ where: { schoolId } });
  } else throw new Error("Unknown lab");
  await audit(hq, `${lab}.${on ? "on" : "off"}`, school.name);
  revalidatePath(`/hq/schools/${schoolId}`);
  revalidatePath("/hq");
}
