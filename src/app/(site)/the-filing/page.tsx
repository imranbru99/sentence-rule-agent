import { BoundaryNote, PageIntro } from "@/components/bits";
import { BOTH_PASSED, ENDING_RULE, SPACE_RULE } from "@/lib/rules";

export const metadata = { title: "The filing" };

export default function FilingPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro
        kicker="SENTENCE_RULE"
        title="What the job writes down"
        lede="The job files the names of the rules that failed. If neither failed, it files one exact sentence."
      />
      <ul className="rule-list">
        <li>Only Ending mark failed: {ENDING_RULE}</li>
        <li>Only Double space failed: {SPACE_RULE}</li>
        <li>
          Both failed: {ENDING_RULE}, {SPACE_RULE}
        </li>
        <li>Neither failed: {BOTH_PASSED}</li>
      </ul>
      <p>
        Ending mark is always named before Double space. The two names are joined with a comma and a space. Both rules passed. includes the period. The job does not add a score, a rewrite, or a comment about style.
      </p>
      <p>
        ruleEnabled must be true. When the flag is off, SENTENCE_RULE records a failure on the job row and does not replace the slip. Run the queue from the admin button or with npm run jobs. Both paths read the same SQLite rows.
      </p>
      <BoundaryNote />
    </article>
  );
}
