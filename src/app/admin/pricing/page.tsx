import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Pricing admin" };

export default async function PricingAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await readQuery(searchParams);
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Pricing</p>
        <h1>Seats</h1>
        <hr className="red-rule" />
        <p>Editing the copy does not turn on a checkout. This site still does not take payment.</p>
      </div>
      <Flash saved={query.saved} error={query.error} />
      {plans.map((plan) => (
        <form key={plan.id} action={savePlan} className="paper">
          <input type="hidden" name="id" value={plan.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={plan.name} />
          </label>
          <div className="grid-2">
            <label className="field">
              <span>Price</span>
              <input name="price" defaultValue={plan.price} />
            </label>
            <label className="field">
              <span>Period</span>
              <input name="period" defaultValue={plan.period} />
            </label>
          </div>
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label className="field">
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label className="field">
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input name="highlighted" type="checkbox" defaultChecked={plan.highlighted} />
            <span>Highlight on the public page</span>
          </label>
          <button className="btn btn-ink" type="submit">
            Save {plan.name}
          </button>
        </form>
      ))}
    </div>
  );
}
