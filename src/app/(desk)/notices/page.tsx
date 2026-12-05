import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatStamp, readQuery } from "@/lib/format";
import { markAllRead, markRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Notices</p>
          <h1>On this desk</h1>
          <hr className="red-rule" />
          <p>Notices stay here. They are not email.</p>
        </div>
        <form action={markAllRead}>
          <button className="btn btn-line" type="submit">
            Mark all read
          </button>
        </form>
      </div>
      <Flash saved={query.saved} savedText="Notices marked read." />
      {notes.length === 0 ? <p>No notices yet. A filing can leave one when you ask for it.</p> : null}
      {notes.map((note) => (
        <article key={note.id} className="paper">
          <p className="kicker">{formatStamp(note.createdAt)} {note.read ? "· Read" : "· New"}</p>
          <h2>{note.title}</h2>
          <p className="sentence-cell">{note.body}</p>
          {note.read ? null : (
            <form action={markRead}>
              <input type="hidden" name="id" value={note.id} />
              <button className="btn btn-line" type="submit">
                Mark read
              </button>
            </form>
          )}
        </article>
      ))}
    </div>
  );
}
