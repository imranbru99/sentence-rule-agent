import Link from "next/link";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  await requirePermission("users.read");
  const roles = await prisma.role.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { users: true, permissions: true } } },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Roles</p>
        <h1>ADMIN, STAFF, USER</h1>
        <hr className="red-rule" />
        <p>Staff cannot edit roles. The save action refuses a staff session even if the form is changed.</p>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Permissions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                  <div className="muted small">{role.description}</div>
                </td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
