import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const member = roles.find((role) => role.name === "USER");
  return (
    <div className="stack">
      <div>
        <p className="kicker">Accounts</p>
        <h1>New account</h1>
        <hr className="red-rule" />
        {isAdmin(actor) ? null : <p>Staff can create a member. Staff cannot assign another role.</p>}
      </div>
      <UserForm roles={roles} allowRole={isAdmin(actor)} lockedRoleId={member?.id} />
    </div>
  );
}
