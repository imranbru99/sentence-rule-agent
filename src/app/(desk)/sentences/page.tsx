import Link from "next/link";
import { Flash } from "@/components/flash";
import { SlipTable } from "@/components/slip-table";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { can } from "@/lib/permissions";
import { listWhere, slipInclude } from "@/lib/slips";
import { requireUser } from "@/server/session";

export const metadata = { title: "Sentences" };

export default async function SentencesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  const rows = await prisma.sentence.findMany({
    where: listWhere(user, query),
    include: slipInclude,
    orderBy: [{ writtenOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Slips</p>
          <h1>Sentences</h1>
          <hr className="red-rule" />
        </div>
        <Link className="btn btn-ink" href="/sentences/new">
          New slip
        </Link>
      </div>
      <Flash saved={query.saved} error={query.error} />
      <div className="cluster">
        <Link href="/sentences">All</Link>
        <Link href="/sentences?status=passed">Passed</Link>
        <Link href="/sentences?status=held">Held</Link>
        <Link href="/sentences?status=waiting">Waiting</Link>
      </div>
      {query.day ? <p className="muted">Showing {query.day}.</p> : null}
      <SlipTable rows={rows} hrefBase="/sentences" showPerson={can(user, "sentences.read.all")} />
    </div>
  );
}
