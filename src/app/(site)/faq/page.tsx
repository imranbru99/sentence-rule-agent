import { BoundaryNote, PageIntro } from "@/components/bits";
import { FAQ } from "@/lib/copy";

export const metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro kicker="FAQ" title="Questions the room actually gets" />
      {FAQ.map((item) => (
        <section key={item.q}>
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </section>
      ))}
      <BoundaryNote />
    </article>
  );
}
