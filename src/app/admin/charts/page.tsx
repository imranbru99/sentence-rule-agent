import { prisma } from "@/lib/db";
import { BOTH_PASSED } from "@/lib/rules";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Charts" };

export default async function ChartsPage() {
  await requireDesk();
  const groups = await prisma.sentence.groupBy({ by: ["verdict"], _count: { _all: true } });
  const max = Math.max(1, ...groups.map((group) => group._count._all));
  return (
    <div className="stack">
      <div>
        <p className="kicker">Charts</p>
        <h1>Filings by name</h1>
        <hr className="red-rule" />
        <p>Each bar is a count of slips with that filing. Empty means the job has not run. Both rules passed is not a grammar score.</p>
      </div>
      {groups
        .slice()
        .sort((a, b) => b._count._all - a._count._all)
        .map((group) => {
          const label = group.verdict || "Not filed";
          const width = Math.round((group._count._all / max) * 100);
          return (
            <div key={label} className="bar-row">
              <span>{label === BOTH_PASSED ? BOTH_PASSED : label}</span>
              <div className="bar" aria-hidden="true">
                <span style={{ width: `${width}%` }} />
              </div>
              <strong>{group._count._all}</strong>
            </div>
          );
        })}
    </div>
  );
}
