import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery, roleLabel } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "People" };

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("users.read");
  const query = await readQuery(searchParams);
  const people = await prisma.user.findMany({ include: { role: true }, orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Accounts</p>
          <h1>People</h1>
          <hr className="red-rule" />
        </div>
        <Link className="btn btn-ink" href="/admin/users/new">
          New account
        </Link>
      </div>
      <Flash saved={query.saved} error={query.error} />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id}>
                <td>
                  <Link href={`/admin/users/${person.id}`}>{person.name}</Link>
                </td>
                <td>{person.email}</td>
                <td>{roleLabel(person.role.name)}</td>
                <td>{person.active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
