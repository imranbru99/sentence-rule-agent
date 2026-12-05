import Link from "next/link";
import { Logo } from "@/components/bits";

export default function NotFound() {
  return (
    <main id="main" className="wrap narrow" style={{ padding: "3rem 0" }}>
      <Logo />
      <p className="kicker">Missing</p>
      <h1>This page is not on the desk</h1>
      <hr className="red-rule" />
      <p>That address is not part of Sentence Rule. No sentence was filed from this screen.</p>
      <p className="cluster">
        <Link className="btn btn-ink" href="/">
          Back to the room
        </Link>
        <Link className="btn btn-line" href="/login">
          Sign in
        </Link>
      </p>
    </main>
  );
}
