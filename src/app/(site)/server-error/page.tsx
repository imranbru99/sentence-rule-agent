import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Server error" };

export default function ServerErrorPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro
        kicker="Server error"
        title="A job can fail without filing"
        lede="This page explains a failed run. It is not itself an error from the app, and it does not file a sentence."
      />
      <p>
        If SENTENCE_RULE fails, the slip keeps its previous verdict. The job row stores the reason in lastError. The usual reason is that ruleEnabled is off. An admin turns the flag on and runs the queue again from the jobs page, or with npm run jobs.
      </p>
      <p>
        Unexpected page failures use the error screen, which offers a retry and leaves saved slips alone. There is no separate /500 route.
      </p>
      <p>
        <Link href="/the-filing">Read how a filing is written</Link>
      </p>
    </article>
  );
}
