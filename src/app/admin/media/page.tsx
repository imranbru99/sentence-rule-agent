import Image from "next/image";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { saveMediaNote } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await readQuery(searchParams);
  const assets = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Media</p>
        <h1>Registered marks</h1>
        <hr className="red-rule" />
        <p>These files already live in the site. There is no upload field. You can edit the note only.</p>
      </div>
      <Flash saved={query.saved} error={query.error} />
      {assets.map((asset) => (
        <form key={asset.id} action={saveMediaNote} className="paper">
          <Image src={asset.path} alt={asset.name} width={160} height={64} />
          <h2>{asset.name}</h2>
          <p className="muted small">
            {asset.path} · {asset.mime}
          </p>
          <input type="hidden" name="id" value={asset.id} />
          <label className="field">
            <span>Note</span>
            <textarea name="note" defaultValue={asset.note} />
          </label>
          <button className="btn btn-ink" type="submit">
            Save note
          </button>
        </form>
      ))}
    </div>
  );
}
