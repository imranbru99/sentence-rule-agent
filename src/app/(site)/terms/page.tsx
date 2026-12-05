import { PageIntro } from "@/components/bits";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro kicker="Terms" title="How to use this desk" />
      <p>
        Sentence Rule is a local proof tool for two mechanical rules. You may keep sentences you are willing to store on this install. You may not use the desk to break into another account or to alter a role you do not hold. Members edit their own slips. Staff may edit slips and run SENTENCE_RULE. Staff may not edit roles or delete users.
      </p>
      <p>
        Pricing pages describe seats. They are not an offer that charges a card. There is no checkout. Journal posts are explanations, not legal advice and not a style manual for any newsroom but this one.
      </p>
      <p>
        The filing is the output of the two rules. It is not a warranty that a sentence is fit to print. If ruleEnabled is off, the job will not file, and that is the intended behavior.
      </p>
    </article>
  );
}
