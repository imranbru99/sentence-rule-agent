import Link from "next/link";
import { isoDate, monthGrid, parseMonth, shiftMonth, todayStamp, WEEKDAYS } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatMonth, readQuery } from "@/lib/format";
import { ownerWhere } from "@/lib/slips";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  const key = parseMonth(query.month, todayStamp());
  const [year, month] = key.split("-").map(Number);
  const start = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0));
  const end = new Date(Date.UTC(year, month, 1, 0, 0, 0));
  const rows = await prisma.sentence.findMany({
    where: { ...ownerWhere(user), writtenOn: { gte: start, lt: end } },
    select: { writtenOn: true, verdict: true },
  });
  const counts = new Map<string, number>();
  for (const row of rows) {
    const day = isoDate(row.writtenOn);
    counts.set(day, (counts.get(day) || 0) + 1);
  }
  const cells = monthGrid(key);
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Calendar</p>
          <h1>{formatMonth(key)}</h1>
          <hr className="red-rule" />
        </div>
        <div className="cluster">
          <Link className="btn btn-line" href={`/calendar?month=${shiftMonth(key, -1)}`}>
            Previous
          </Link>
          <Link className="btn btn-line" href={`/calendar?month=${shiftMonth(key, 1)}`}>
            Next
          </Link>
        </div>
      </div>
      <div className="cal">
        {WEEKDAYS.map((label) => (
          <div key={label} className="cal-head">
            {label}
          </div>
        ))}
        {cells.map((day, index) =>
          day ? (
            <Link key={isoDate(day)} className="cal-day" href={`/sentences?day=${isoDate(day)}`}>
              <strong>{day.getUTCDate()}</strong>
              <span className="small">{counts.get(isoDate(day)) || 0} slips</span>
            </Link>
          ) : (
            <div key={`empty-${index}`} className="cal-empty" />
          ),
        )}
      </div>
    </div>
  );
}
