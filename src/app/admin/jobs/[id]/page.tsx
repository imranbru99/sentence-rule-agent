import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article className="stack">
      <div>
        <p className="kicker">{job.status}</p>
        <h1>{job.type}</h1>
        <hr className="red-rule" />
      </div>
      <dl className="paper">
        <div>
          <dt>Created</dt>
          <dd>{formatStamp(job.createdAt)}</dd>
        </div>
        <div>
          <dt>By</dt>
          <dd>{job.createdBy?.name || "System"}</dd>
        </div>
        <div>
          <dt>Attempts</dt>
          <dd>{job.attempts}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{job.result || "—"}</dd>
        </div>
        <div>
          <dt>Last error</dt>
          <dd>{job.lastError || "—"}</dd>
        </div>
        <div>
          <dt>Payload</dt>
          <dd>
            <code>{job.payload}</code>
          </dd>
        </div>
      </dl>
    </article>
  );
}
