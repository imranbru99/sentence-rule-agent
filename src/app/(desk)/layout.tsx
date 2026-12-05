import { headers } from "next/headers";
import { DeskShell } from "@/components/shells";
import { requireUser } from "@/server/session";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const path = (await headers()).get("x-pathname") || "/desk";
  return (
    <DeskShell user={user} path={path} mode="desk">
      {children}
    </DeskShell>
  );
}
