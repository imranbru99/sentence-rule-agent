import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const [role, permissions] = await Promise.all([
    prisma.role.findUnique({ where: { id }, include: { permissions: true } }),
    prisma.permission.findMany({ orderBy: { key: "asc" } }),
  ]);
  if (!role) notFound();
  const held = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <div className="stack">
      <div>
        <p className="kicker">Role</p>
        <h1>{role.name}</h1>
        <hr className="red-rule" />
      </div>
      <Flash saved={query.saved} error={query.error} />
      {isAdmin(actor) ? (
        <form action={saveRole} className="paper">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={role.description} required />
          </label>
          {permissions.map((permission) => (
            <label key={permission.id} className="check">
              <input name="permissionId" type="checkbox" value={permission.id} defaultChecked={held.has(permission.id)} />
              <span>
                {permission.name}
                <span className="muted"> — {permission.description}</span>
              </span>
            </label>
          ))}
          <button className="btn btn-ink" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="paper">
          <p>Staff cannot edit roles. The permissions below are read-only.</p>
          <ul className="rule-list">
            {permissions.filter((permission) => held.has(permission.id)).map((permission) => (
              <li key={permission.id}>
                {permission.name}. {permission.description}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
