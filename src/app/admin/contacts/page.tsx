import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Messages</p>
        <h1>Contact form</h1>
        <hr className="red-rule" />
        <p>These rows were saved on this install. They were not emailed.</p>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>From</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>
                  <Link href={`/admin/contacts/${message.id}`}>{formatStamp(message.createdAt)}</Link>
                </td>
                <td>{message.name}</td>
                <td>{message.subject}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
