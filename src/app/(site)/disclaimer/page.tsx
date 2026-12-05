import { BoundaryNote, PageIntro } from "@/components/bits";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro kicker="Disclaimer" title="Two rules, and nothing else" />
      <p>
        Sentence Rule is not a grammar checker, a legal reviewer, a medical tool, or a substitute for an editor. A sentence can pass both rules and still be false, unclear, or unfair. A sentence can fail a rule and still be the line you meant to print after you fix the mark or the spaces.
      </p>
      <p>
        The check is fixed code. It is not a live model. It does not browse, and it does not learn from the slips. Filings name Ending mark, Double space, both, or Both rules passed.
      </p>
      <BoundaryNote />
    </article>
  );
}
