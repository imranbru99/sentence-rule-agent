import { headers } from "next/headers";
import { DeskShell } from "@/components/shells";
import { requireDesk } from "@/server/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireDesk();
  const path = (await headers()).get("x-pathname") || "/admin";
  return (
    <DeskShell user={user} path={path} mode="admin">
      {children}
    </DeskShell>
  );
}
