import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const notes = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 40,
    include: { user: true },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Notices</p>
        <h1>Across the room</h1>
        <hr className="red-rule" />
        <p>In-app notices only. Nothing here was sent as email.</p>
      </div>
      {notes.map((note) => (
        <article key={note.id} className="paper">
          <p className="kicker">
            {formatStamp(note.createdAt)} · {note.user.name} · {note.read ? "Read" : "New"}
          </p>
          <h2>{note.title}</h2>
          <p className="sentence-cell">{note.body}</p>
        </article>
      ))}
    </div>
  );
}
