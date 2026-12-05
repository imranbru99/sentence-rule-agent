import { notFound, redirect } from "next/navigation";
import { SentenceForm } from "@/components/forms";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit slip" };

export default async function EditSentencePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const sentence = await prisma.sentence.findUnique({ where: { id } });
  if (!sentence) notFound();
  if (sentence.userId !== user.id && !can(user, "sentences.write.all")) redirect("/forbidden");
  const people = can(user, "sentences.write.all")
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } })
    : null;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Edit</p>
        <h1>Change the slip</h1>
        <hr className="red-rule" />
        <p>If the sentence text changes, the old filing is cleared and SENTENCE_RULE is queued again.</p>
      </div>
      <SentenceForm
        people={people}
        returnTo="/sentences"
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
