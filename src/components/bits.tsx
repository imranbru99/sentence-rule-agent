import Link from "next/link";
import { BOUNDARY } from "@/lib/copy";
import { BOTH_PASSED } from "@/lib/rules";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link className="logo" href={href}>
      Sentence Rule
      <span className="logo-rule" />
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <div>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <hr className="red-rule" />
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  );
}

export function BoundaryNote() {
  return <p className="boundary">{BOUNDARY}</p>;
}

export function Verdict({ verdict }: { verdict: string }) {
  if (!verdict) return <span className="pill">Not filed</span>;
  const ok = verdict === BOTH_PASSED;
  return <span className={ok ? "pill pill-ok" : "pill pill-held"}>{verdict}</span>;
}

export function SentenceText({ body }: { body: string }) {
  return <span className="sentence-body">{body}</span>;
}
