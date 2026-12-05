import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const [account, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true, _count: { select: { sentences: true } } } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!account) notFound();
  return (
    <div className="stack">
      <div>
        <p className="kicker">{account.role.name}</p>
        <h1>{account.name}</h1>
        <hr className="red-rule" />
        <p className="muted">{account._count.sentences} sentences on this desk.</p>
      </div>
      <Flash saved={query.saved} error={query.error} />
      <UserForm
        roles={roles}
        allowRole={isAdmin(actor)}
        lockedRoleId={account.roleId}
        account={{
          id: account.id,
          name: account.name,
          email: account.email,
          phone: account.phone,
          address: account.address,
          roleId: account.roleId,
          active: account.active,
          notifyOnRule: account.notifyOnRule,
        }}
      />
      {isAdmin(actor) ? (
        <form action={deleteUser} className="paper">
          <h2>Delete account</h2>
          <p>Staff cannot delete users. This button is only shown to an admin, and the action checks again.</p>
          <input type="hidden" name="id" value={account.id} />
          <label className="check">
            <input name="confirm" type="checkbox" />
            <span>Delete {account.email} and the slips on that account.</span>
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="banner">Staff cannot edit roles or delete users.</p>
      )}
    </div>
  );
}
