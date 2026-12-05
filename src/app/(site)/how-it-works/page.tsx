import Link from "next/link";
import { BoundaryNote, PageIntro } from "@/components/bits";
import { STEPS } from "@/lib/copy";

export const metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro
        kicker="How it works"
        title="From slip to filing"
        lede="A person writes one sentence. SENTENCE_RULE files the names of the rules that failed, or Both rules passed."
      />
      <ol className="rule-list">
        {STEPS.map((step) => (
          <li key={step.title}>
            <strong>{step.title}.</strong> {step.body}
          </li>
        ))}
      </ol>
      <p>
        The flag <code>ruleEnabled</code> has to be on. When it is off, the job stops and leaves the previous verdict alone. An admin changes the flag on the settings page.
      </p>
      <p>
        Members see their own slips. Staff and admins can read the room. Staff still cannot edit roles or delete users. That refusal lives in the server actions.
      </p>
      <p>
        <Link href="/the-filing">How a filing is written</Link>
      </p>
      <BoundaryNote />
    </article>
  );
}
