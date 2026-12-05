import { getSettings } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Guide" };

export default async function GuidePage() {
  const user = await requireUser();
  const brand = await getSettings();
  return (
    <article className="narrow prose">
      <p className="kicker">Guide</p>
      <h1>How to file a sentence</h1>
      <hr className="red-rule" />
      <p>Hello {user.name}. Write one sentence in the box. Name the source. Pick the day. Save. That queues SENTENCE_RULE.</p>
      <p>
        ruleEnabled is {brand.ruleEnabled ? "on" : "off"} in {brand.roomName}. When it is off, the job will not write a verdict.
      </p>
      <ol className="rule-list">
        <li>Ending mark: the last character must be . or ? or !.</li>
        <li>Double space: two spaces in a row fail, wherever they sit in the middle of the line.</li>
        <li>The filing names the rules that failed, or it says Both rules passed.</li>
      </ol>
      <p>Do not expect a spelling note. Do not expect a comma to move. If you change the sentence, the old filing is cleared until the job runs again.</p>
    </article>
  );
}
