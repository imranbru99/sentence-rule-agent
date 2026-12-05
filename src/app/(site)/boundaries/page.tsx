import { PageIntro } from "@/components/bits";

export const metadata = { title: "Boundaries" };

export default function BoundariesPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro kicker="Boundaries" title="What the room will not do" />
      <ul className="rule-list">
        <li>It will not check grammar, spelling, agreement, commas, or tone.</li>
        <li>It will not call a language model or invent a rewrite.</li>
        <li>It will not send email, take a payment, or accept an uploaded file.</li>
        <li>It will not use Redis. Jobs are rows in SQLite.</li>
        <li>Staff cannot edit roles. Staff cannot delete users. The server actions refuse those requests.</li>
        <li>When ruleEnabled is off, SENTENCE_RULE does not file a verdict.</li>
      </ul>
      <p>
        The red underline is a mark on the page. It is not a third rule. The rules remain the closing mark and the double space.
      </p>
    </article>
  );
}
