import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { SentenceText, Verdict } from "@/components/bits";
import { formatDay, formatStamp } from "@/lib/format";
import { deleteSentence } from "@/server/sentence-actions";

export function SlipView({
  sentence,
  returnTo,
  canWrite,
}: {
  sentence: {
    id: string;
    body: string;
    sourceName: string;
    deskNote: string;
    writtenOn: Date;
    verdict: string;
    filedAt: Date | null;
    user: { name: string; email: string };
  };
  returnTo: "/sentences" | "/admin/sentences";
  canWrite: boolean;
}) {
  const base = returnTo;
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">{sentence.sourceName}</p>
          <h1>Slip</h1>
          <hr className="red-rule" />
        </div>
        <div className="cluster no-print">
          <PrintButton />
          {canWrite ? (
            <Link className="btn btn-line" href={`${base}/${sentence.id}/edit`}>
              Edit
            </Link>
          ) : null}
        </div>
      </div>
      <div className="sheet stack">
        <SentenceText body={sentence.body} />
        <p>
          <Verdict verdict={sentence.verdict} />
        </p>
        <p className="muted small">Spaces are shown as stored. This slip is not a grammar check.</p>
      </div>
      <dl className="paper">
        <div>
          <dt>Person</dt>
          <dd>
            {sentence.user.name} · {sentence.user.email}
          </dd>
        </div>
        <div>
          <dt>Written</dt>
          <dd>{formatDay(sentence.writtenOn)}</dd>
        </div>
        <div>
          <dt>Filed</dt>
          <dd>{sentence.filedAt ? formatStamp(sentence.filedAt) : "Waiting for SENTENCE_RULE"}</dd>
        </div>
        {sentence.deskNote ? (
          <div>
            <dt>Desk note</dt>
            <dd>{sentence.deskNote}</dd>
          </div>
        ) : null}
      </dl>
      {canWrite ? (
        <form action={deleteSentence} className="paper no-print">
          <input type="hidden" name="id" value={sentence.id} />
          <input type="hidden" name="returnTo" value={returnTo} />
          <label className="check">
            <input name="confirm" type="checkbox" />
            <span>I want this slip removed.</span>
          </label>
          <button className="btn btn-danger" type="submit">
            Delete slip
          </button>
        </form>
      ) : null}
    </div>
  );
}
