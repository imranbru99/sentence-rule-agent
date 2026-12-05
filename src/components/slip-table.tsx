import Link from "next/link";
import { Verdict } from "@/components/bits";
import { formatDay } from "@/lib/format";
import type { SlipListRow } from "@/lib/types";

export function SlipTable({
  rows,
  hrefBase,
  showPerson,
}: {
  rows: SlipListRow[];
  hrefBase: string;
  showPerson?: boolean;
}) {
  if (!rows.length) {
    return <p>No slips in this list.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            <th>Day</th>
            <th>Sentence</th>
            <th>Source</th>
            <th>Filing</th>
            {showPerson ? <th>Person</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link href={`${hrefBase}/${row.id}`}>{formatDay(row.writtenOn)}</Link>
              </td>
              <td className="sentence-cell">{row.body}</td>
              <td>{row.sourceName}</td>
              <td>
                <Verdict verdict={row.verdict} />
              </td>
              {showPerson ? <td>{row.user?.name}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
