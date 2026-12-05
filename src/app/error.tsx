"use client";

import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap narrow" style={{ padding: "2rem 0" }}>
      <p className="kicker">Sentence Rule</p>
      <h1>This page did not open</h1>
      <hr className="red-rule" />
      <p>The desk hit a problem while drawing this view. Slips already saved are unchanged. This screen is not a filing and it is not a grammar check.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <div className="cluster">
        <button className="btn btn-ink" type="button" onClick={() => reset()}>
          Try again
        </button>
        <Link className="btn btn-line" href="/">
          Home
        </Link>
      </div>
    </main>
  );
}
