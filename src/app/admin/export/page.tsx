import Link from "next/link";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Export" };

export default async function AdminExportPage() {
  await requirePermission("export.sentences");
  return (
    <div className="stack">
      <div>
        <p className="kicker">CSV</p>
        <h1>Every slip</h1>
        <hr className="red-rule" />
        <p>The file includes the person, the sentence as stored, and the filing. A double space remains inside the cell.</p>
      </div>
      <Link className="btn btn-ink" href="/api/sentences/export?scope=all">
        Download CSV
      </Link>
    </div>
  );
}
