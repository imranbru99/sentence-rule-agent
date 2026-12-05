import { SlipTable } from "@/components/slip-table";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { BOTH_PASSED } from "@/lib/rules";
import { ownerWhere, slipInclude } from "@/lib/slips";
import { requireUser } from "@/server/session";

export const metadata = { title: "Held" };

export default async function HeldPage() {
  const user = await requireUser();
  const rows = await prisma.sentence.findMany({
    where: { ...ownerWhere(user), AND: [{ verdict: { not: "" } }, { verdict: { not: BOTH_PASSED } }] },
    include: slipInclude,
    orderBy: { filedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Held</p>
        <h1>A rule failed</h1>
        <hr className="red-rule" />
        <p>The filing names Ending mark, Double space, or both. Fix that thing and save the sentence again.</p>
      </div>
      <SlipTable rows={rows} hrefBase="/sentences" showPerson={can(user, "sentences.read.all")} />
    </div>
  );
}
