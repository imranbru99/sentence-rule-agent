import Link from "next/link";
import { prisma } from "@/lib/db";
import { BOTH_PASSED } from "@/lib/rules";
import { getSettings } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  await requireDesk();
  const [brand, people, sentences, passed, held, waiting, pending, messages] = await Promise.all([
    getSettings(),
    prisma.user.count(),
    prisma.sentence.count(),
    prisma.sentence.count({ where: { verdict: BOTH_PASSED } }),
    prisma.sentence.count({ where: { AND: [{ verdict: { not: "" } }, { verdict: { not: BOTH_PASSED } }] } }),
    prisma.sentence.count({ where: { verdict: "" } }),
    prisma.job.count({ where: { status: "pending", type: "SENTENCE_RULE" } }),
    prisma.contactMessage.count(),
  ]);
  const stats = [
    ["People", people],
    ["Sentences", sentences],
    ["Passed", passed],
    ["Held", held],
    ["Waiting", waiting],
    ["Pending jobs", pending],
    ["Messages", messages],
  ];
  return (
    <div className="stack">
      <div>
        <p className="kicker">{brand.roomName}</p>
        <h1>Admin</h1>
        <hr className="red-rule" />
        <p>ruleEnabled is {brand.ruleEnabled ? "on" : "off"}. Staff cannot edit roles or delete users.</p>
      </div>
      <div className="grid-3">
        {stats.map(([label, value]) => (
          <div key={label} className="stat">
            <p className="kicker">{label}</p>
            <p className="stat-num">{value}</p>
          </div>
        ))}
      </div>
      <div className="cluster">
        <Link className="btn btn-ink" href="/admin/jobs">
          SENTENCE_RULE jobs
        </Link>
        <Link className="btn btn-line" href="/admin/settings">
          ruleEnabled
        </Link>
      </div>
    </div>
  );
}
