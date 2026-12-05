import { BoundaryNote, PageIntro } from "@/components/bits";
import { FEATURES } from "@/lib/copy";

export const metadata = { title: "Features" };

export default function FeaturesPage() {
  return (
    <article className="wrap prose">
      <PageIntro kicker="Features" title="What this install actually does" lede="Every feature below is on this site. Nothing here calls a model or takes a payment." />
      <div className="grid-2">
        {FEATURES.map((feature) => (
          <section key={feature.title} className="paper">
            <h2>{feature.title}</h2>
            <p>{feature.body}</p>
          </section>
        ))}
      </div>
      <BoundaryNote />
    </article>
  );
}
