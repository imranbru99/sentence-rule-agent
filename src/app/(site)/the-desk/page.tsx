import Link from "next/link";
import { BoundaryNote, PageIntro } from "@/components/bits";

export const metadata = { title: "The desk" };

export default function TheDeskPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro
        kicker="The desk"
        title="Where a slip waits"
        lede="The signed-in desk holds sentences, filings, a calendar, a CSV, and notices. It is not a public page of someone else's lines."
      />
      <p>
        A member writes a sentence, names the source, and picks the day. Saving queues SENTENCE_RULE. Until the job runs, the slip says Not filed. Afterward it shows Ending mark, Double space, both names, or Both rules passed.
      </p>
      <p>
        Held means at least one rule failed. Passed means the exact filing Both rules passed. The calendar groups slips by the day they were written. The CSV keeps the sentence text, including double spaces, inside a quoted cell when needed.
      </p>
      <p>
        Staff open the same desk and can also open admin. They can run the queue. They cannot edit roles or delete users.
      </p>
      <p>
        <Link className="btn btn-ink" href="/login">
          Sign in
        </Link>
      </p>
      <BoundaryNote />
    </article>
  );
}
