import Link from "next/link";
import { BoundaryNote, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = { title: "Pricing" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap prose">
      <PageIntro
        kicker="Pricing"
        title="Seats, not a checkout"
        lede="Prices are listed so a newsroom can see the seats. This site does not take payment."
      />
      <div className="grid-3">
        {plans.map((plan) => (
          <section key={plan.id} className="paper">
            <h2>{plan.name}</h2>
            <p className="stat-num">{plan.price}</p>
            <p className="muted">{plan.period}</p>
            <p>{plan.description}</p>
            <ul className="rule-list">
              {plan.features.split("\n").filter(Boolean).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p>
        <Link href="/contact">Ask the proof room</Link> if you want a staff seat or a room key. There is no card form.
      </p>
      <BoundaryNote />
    </article>
  );
}
