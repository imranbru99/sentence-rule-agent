import { BoundaryNote, PageIntro, Verdict } from "@/components/bits";
import { WALL_CARDS } from "@/lib/copy";
import { fileRules } from "@/lib/rules";

export const metadata = {
  title: "The rules",
  description: "Ending mark and Double space are the only checks Sentence Rule files.",
};

export default function RulesPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro
        kicker="The rules"
        title="Ending mark and Double space"
        lede="These are the only two rules. Sentence Rule does not check grammar, spelling, or tone."
      />
      <h2>Ending mark</h2>
      <p>
        After spaces at the ends are removed, the last character must be a period (.), a question mark (?), or an exclamation mark (!). The lamp is on fails because it ends on n. The lamp is on. passes this rule. Is the deck still wet? passes. Hold the press! passes.
      </p>
      <p>
        A comma, a closing quote, and the single ellipsis character do not count. The rule does not search backward for a mark that is hiding before another character.
      </p>
      <h2>Double space</h2>
      <p>
        The stored sentence must not contain two ordinary space characters in a row. The lamp followed by two spaces and then is on. fails this rule. A single space between words passes. Three spaces in a row still contain two in a row, so they fail. Spaces at the very start or end are trimmed before the check. Spaces in the middle stay.
      </p>
      <h2>Wall cards</h2>
      {WALL_CARDS.map((card) => (
        <p key={card.body}>
          <span className="sentence-body">{card.body}</span> <Verdict verdict={fileRules(card.body)} /> {card.why}
        </p>
      ))}
      <BoundaryNote />
    </article>
  );
}
