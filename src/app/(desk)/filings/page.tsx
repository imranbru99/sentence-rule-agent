import { SlipTable } from "@/components/slip-table";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { ownerWhere, slipInclude } from "@/lib/slips";
import { requireUser } from "@/server/session";

export const metadata = { title: "Filings" };

export default async function FilingsPage() {
  const user = await requireUser();
  const rows = await prisma.sentence.findMany({
    where: { ...ownerWhere(user), verdict: { not: "" } },
    include: slipInclude,
    orderBy: { filedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Filed</p>
        <h1>Filings</h1>
        <hr className="red-rule" />
        <p>Each row is a verdict SENTENCE_RULE already wrote. Waiting slips stay off this list.</p>
      </div>
      <SlipTable rows={rows} hrefBase="/sentences" showPerson={can(user, "sentences.read.all")} />
    </div>
  );
}
