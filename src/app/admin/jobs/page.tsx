import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatStamp, readQuery } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { enqueueRule, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const query = await readQuery(searchParams);
  const [brand, jobs, sentences] = await Promise.all([
    getSettings(),
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.sentence.findMany({ orderBy: { updatedAt: "desc" }, take: 30, include: { user: true } }),
  ]);
  const extra =
    query.processed !== undefined
      ? `Processed ${query.processed}. Completed ${query.completed}. Failed ${query.failed}.`
      : undefined;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Jobs</p>
        <h1>SENTENCE_RULE queue</h1>
        <hr className="red-rule" />
        <p>ruleEnabled is {brand.ruleEnabled ? "on" : "off"}. The same queue runs from npm run jobs.</p>
      </div>
      <Flash saved={query.saved} error={query.error} extra={extra} savedText="Queue updated." />
      <form action={processJobs}>
        <button className="btn btn-ink" type="submit">
          Run SENTENCE_RULE jobs
        </button>
      </form>
      <form action={enqueueRule} className="paper">
        <h2>Queue a sentence</h2>
        <label className="field">
          <span>Sentence</span>
          <select name="sentenceId" required>
            {sentences.map((sentence) => (
              <option key={sentence.id} value={sentence.id}>
                {sentence.user.name}: {sentence.body.slice(0, 60)}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-line" type="submit">
          Queue SENTENCE_RULE
        </button>
      </form>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{formatStamp(job.createdAt)}</Link>
                </td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
