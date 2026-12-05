import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  await requirePermission("users.read");
  const permissions = await prisma.permission.findMany({
    orderBy: { key: "asc" },
    include: { roles: { include: { role: true } } },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Permissions</p>
        <h1>What each role may do</h1>
        <hr className="red-rule" />
        <p>users.delete and roles.write stay off the staff role. Admins still pass those checks by role.</p>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Key</th>
              <th>Meaning</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>{permission.description}</td>
                <td>{permission.roles.map((row) => row.role.name).sort().join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
