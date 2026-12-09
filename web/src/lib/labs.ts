// Add-on labs a school can be given by the super-admin: the Scratch Lab, the Python Lab and Kaushal Bodh.
// Each is off for a new school; the super-admin switches it on from the school's page in HQ.
import "server-only";
import { prisma } from "./db";
import { schoolHasKaushal } from "./kaushal";

export type LabKey = "scratch" | "python" | "kaushal";
export const LAB_NAMES: Record<LabKey, string> = { scratch: "Scratch Lab", python: "Python Lab", kaushal: "Kaushal Bodh" };

/** Which add-on labs a school has. */
export async function schoolLabs(schoolId: string): Promise<Record<LabKey, boolean>> {
  const [s, kaushal] = await Promise.all([
    prisma.school.findUnique({ where: { id: schoolId }, select: { scratchLab: true, pythonLab: true } }),
    schoolHasKaushal(schoolId),
  ]);
  return { scratch: !!s?.scratchLab, python: !!s?.pythonLab, kaushal };
}

export async function schoolHasLab(schoolId: string, lab: "scratch" | "python") {
  const s = await prisma.school.findUnique({ where: { id: schoolId }, select: { scratchLab: true, pythonLab: true } });
  return lab === "scratch" ? !!s?.scratchLab : !!s?.pythonLab;
}

/** For server actions and API routes: stops a school user whose school does not have the lab. */
export async function requireLab(user: { schoolId: string }, lab: "scratch" | "python") {
  if (!(await schoolHasLab(user.schoolId, lab))) throw new Error(`The ${LAB_NAMES[lab]} is not switched on for your school.`);
}
