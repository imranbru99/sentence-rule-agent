import { SlipTable } from "@/components/slip-table";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { BOTH_PASSED } from "@/lib/rules";
import { ownerWhere, slipInclude } from "@/lib/slips";
import { requireUser } from "@/server/session";

export const metadata = { title: "Passed" };

export default async function PassedPage() {
  const user = await requireUser();
  const rows = await prisma.sentence.findMany({
    where: { ...ownerWhere(user), verdict: BOTH_PASSED },
    include: slipInclude,
    orderBy: { filedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Passed</p>
        <h1>Both rules passed</h1>
        <hr className="red-rule" />
        <p>These slips filed the exact line Both rules passed. That is not a grammar grade.</p>
      </div>
      <SlipTable rows={rows} hrefBase="/sentences" showPerson={can(user, "sentences.read.all")} />
    </div>
  );
}
