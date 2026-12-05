import { SentenceForm } from "@/components/forms";
import { isoDate, todayStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "New slip" };

export default async function NewSentencePage() {
  const user = await requireUser();
  const people = can(user, "sentences.write.all")
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } })
    : null;
  return (
    <div className="stack">
      <div>
        <p className="kicker">New slip</p>
        <h1>Write one sentence</h1>
        <hr className="red-rule" />
        <p>Saving queues SENTENCE_RULE. The filing appears after the job runs.</p>
      </div>
      <SentenceForm people={people} returnTo="/sentences" defaultDay={isoDate(todayStamp())} />
    </div>
  );
}
