import { SentenceForm } from "@/components/forms";
import { isoDate, todayStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New sentence" };

export default async function AdminNewSentencePage() {
  await requirePermission("sentences.write.all");
  const people = await prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">New slip</p>
        <h1>Add a sentence</h1>
        <hr className="red-rule" />
      </div>
      <SentenceForm people={people} returnTo="/admin/sentences" defaultDay={isoDate(todayStamp())} />
    </div>
  );
}
