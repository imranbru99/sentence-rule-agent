import Link from "next/link";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  return (
    <div className="stack">
      <div>
        <p className="kicker">Export</p>
        <h1>Download slips</h1>
        <hr className="red-rule" />
        <p>The CSV includes the sentence as stored, so a double space stays in the cell, plus the filing or Not filed.</p>
      </div>
      <div className="cluster">
        <Link className="btn btn-ink" href="/api/sentences/export">
          Download my slips
        </Link>
        {can(user, "export.sentences") ? (
          <Link className="btn btn-line" href="/api/sentences/export?scope=all">
            Download every slip
          </Link>
        ) : null}
      </div>
    </div>
  );
}
