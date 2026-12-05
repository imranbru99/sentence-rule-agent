import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { saveQuote } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Desk notes" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await readQuery(searchParams);
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Notes</p>
        <h1>Desk notes on the home page</h1>
        <hr className="red-rule" />
      </div>
      <Flash saved={query.saved} error={query.error} />
      {quotes.map((quote) => (
        <form key={quote.id} action={saveQuote} className="paper">
          <input type="hidden" name="id" value={quote.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={quote.name} />
          </label>
          <label className="field">
            <span>Role</span>
            <input name="role" defaultValue={quote.role} />
          </label>
          <label className="field">
            <span>Note</span>
            <textarea name="quote" defaultValue={quote.quote} />
          </label>
          <label className="field">
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={quote.sortOrder} />
          </label>
          <label className="check">
            <input name="published" type="checkbox" defaultChecked={quote.published} />
            <span>Show on the home page</span>
          </label>
          <button className="btn btn-ink" type="submit">
            Save note
          </button>
        </form>
      ))}
    </div>
  );
}
