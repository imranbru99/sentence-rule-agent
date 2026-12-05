import { notFound } from "next/navigation";
import { SentenceForm } from "@/components/forms";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit sentence" };

export default async function AdminEditSentencePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("sentences.write.all");
  const { id } = await params;
  const sentence = await prisma.sentence.findUnique({ where: { id } });
  if (!sentence) notFound();
  const people = await prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Edit</p>
        <h1>Change a sentence</h1>
        <hr className="red-rule" />
      </div>
      <SentenceForm
        people={people}
        returnTo="/admin/sentences"
        defaultDay={isoDate(sentence.writtenOn)}
        sentence={{
          id: sentence.id,
          body: sentence.body,
          sourceName: sentence.sourceName,
          deskNote: sentence.deskNote,
          writtenOn: isoDate(sentence.writtenOn),
          userId: sentence.userId,
        }}
      />
    </div>
  );
}
