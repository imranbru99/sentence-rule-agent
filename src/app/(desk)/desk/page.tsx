import Link from "next/link";
import { Verdict } from "@/components/bits";
import { SlipTable } from "@/components/slip-table";
import { prisma } from "@/lib/db";
import { BOTH_PASSED } from "@/lib/rules";
import { getSettings } from "@/lib/settings";
import { ownerWhere, slipInclude } from "@/lib/slips";
import { requireUser } from "@/server/session";
import { can } from "@/lib/permissions";

export const metadata = { title: "Desk" };

export default async function DeskPage() {
  const user = await requireUser();
  const where = ownerWhere(user);
  const [brand, latest, passed, held, waiting] = await Promise.all([
    getSettings(),
    prisma.sentence.findMany({ where, include: slipInclude, orderBy: { writtenOn: "desc" }, take: 6 }),
    prisma.sentence.count({ where: { ...where, verdict: BOTH_PASSED } }),
    prisma.sentence.count({ where: { ...where, AND: [{ verdict: { not: "" } }, { verdict: { not: BOTH_PASSED } }] } }),
    prisma.sentence.count({ where: { ...where, verdict: "" } }),
  ]);
  return (
    <div className="stack">
      <div>
        <p className="kicker">{brand.roomName}</p>
        <h1>Desk</h1>
        <hr className="red-rule" />
        <p className="lede">File one sentence against Ending mark and Double space. This desk is not a grammar checker.</p>
      </div>
      {!brand.ruleEnabled ? (
        <p className="banner banner-bad" role="status">
          ruleEnabled is off. SENTENCE_RULE will not file a verdict until an admin turns it on.
        </p>
      ) : (
        <p className="banner" role="status">
          ruleEnabled is on. <Verdict verdict="Both rules passed." /> is the filing when neither rule fails.
        </p>
      )}
      <div className="grid-3">
        <div className="stat">
          <p className="kicker">Passed</p>
          <p className="stat-num">{passed}</p>
        </div>
        <div className="stat">
          <p className="kicker">Held</p>
          <p className="stat-num">{held}</p>
        </div>
        <div className="stat">
          <p className="kicker">Waiting</p>
          <p className="stat-num">{waiting}</p>
        </div>
      </div>
      <div className="cluster">
        <Link className="btn btn-ink" href="/sentences/new">
          New slip
        </Link>
        {can(user, "jobs.process") ? (
          <Link className="btn btn-line" href="/admin/jobs">
            Run the queue
          </Link>
        ) : null}
      </div>
      <SlipTable rows={latest} hrefBase="/sentences" showPerson={can(user, "sentences.read.all")} />
    </div>
  );
}
