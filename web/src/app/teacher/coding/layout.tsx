// The Scratch Lab is an add-on: its pages open only for schools the super-admin has given it to.
import { requireUser } from "@/lib/auth";
import { schoolHasLab } from "@/lib/labs";
import { Empty } from "@/components/ui";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("TEACHER", "ADMIN");
  if (!(await schoolHasLab(user.schoolId, "scratch"))) return <Empty>The Scratch Lab is not switched on for your school. Ask Hitbullseye to switch it on.</Empty>;
  return children;
}
