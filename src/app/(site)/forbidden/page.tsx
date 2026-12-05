import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Forbidden" };

export default function ForbiddenPage() {
  return (
    <article className="wrap narrow">
      <PageIntro
        kicker="Forbidden"
        title="That desk is closed"
        lede="Your role cannot open that page. Staff cannot edit roles or delete users. Members stay on their own slips."
      />
      <p className="cluster">
        <Link className="btn btn-ink" href="/desk">
          Back to the desk
        </Link>
        <Link className="btn btn-line" href="/">
          Home
        </Link>
      </p>
    </article>
  );
}
