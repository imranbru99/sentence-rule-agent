import Link from "next/link";
import { Flash } from "@/components/flash";
import { SlipTable } from "@/components/slip-table";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { slipInclude } from "@/lib/slips";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All sentences" };

export default async function AdminSentencesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("sentences.read.all");
  const query = await readQuery(searchParams);
  const rows = await prisma.sentence.findMany({
    include: slipInclude,
    orderBy: { writtenOn: "desc" },
    take: 80,
  });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Room</p>
          <h1>Every sentence</h1>
          <hr className="red-rule" />
        </div>
        <Link className="btn btn-ink" href="/admin/sentences/new">
          New slip
        </Link>
      </div>
      <Flash saved={query.saved} error={query.error} />
      <SlipTable rows={rows} hrefBase="/admin/sentences" showPerson />
    </div>
  );
}
