import Link from "next/link";
import { BoundaryNote, PageIntro, Verdict } from "@/components/bits";
import { FEATURES, STEPS, WALL_CARDS } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { fileRules } from "@/lib/rules";
import { publicBrand } from "@/lib/settings";

export default async function HomePage() {
  const [brand, quotes] = await Promise.all([
    publicBrand(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }).catch(() => []),
  ]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.companyName,
    applicationCategory: "BusinessApplication",
    description: "Checks one sentence against two rules: a closing mark, and no two spaces in a row. Not a grammar checker.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <div>
          <PageIntro
            kicker={brand.roomName}
            title="One sentence. Two rules."
            lede="Sentence Rule files a verdict for a single sentence. It must end with a period, question mark, or exclamation mark, and it must not contain two spaces in a row."
          />
          <div className="cluster">
            <Link className="btn btn-ink" href="/the-rules">
              Read the two rules
            </Link>
            <Link className="btn btn-line" href="/login">
              Open a desk
            </Link>
          </div>
          <BoundaryNote />
        </div>
        <div className="sheet stack">
          <p className="kicker">Wall cards</p>
          {WALL_CARDS.map((card) => (
            <div key={card.body}>
              <p className="sentence-body">{card.body}</p>
              <p>
                <Verdict verdict={fileRules(card.body)} />
              </p>
              <p className="muted small">{card.why}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid-3">
        {STEPS.map((step, index) => (
          <article key={step.title} className="paper">
            <p className="kicker">0{index + 1}</p>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
          </article>
        ))}
      </section>
      <section style={{ marginTop: "1.4rem" }} className="grid-3">
        {FEATURES.map((feature) => (
          <article key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
          </article>
        ))}
      </section>
      {quotes.length ? (
        <section style={{ marginTop: "1.6rem" }} className="grid-3">
          {quotes.map((quote) => (
            <blockquote key={quote.id} className="paper quote">
              <p>“{quote.quote}”</p>
              <p className="muted small">
                {quote.name}, {quote.role}
              </p>
            </blockquote>
          ))}
        </section>
      ) : null}
    </div>
  );
}
