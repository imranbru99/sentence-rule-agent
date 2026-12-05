import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { readQuery } from "@/lib/format";
import { safeNext } from "@/lib/validators";

export const metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await readQuery(searchParams);
  const nextPath = safeNext(query.next || "/desk");
  return (
    <article className="wrap narrow">
      <PageIntro kicker="Sign in" title="Open the desk" lede="Use the account issued for this install. A new member desk starts with the member role." />
      <LoginForm nextPath={nextPath} />
      <div className="paper" style={{ marginTop: "1rem" }}>
        <h2>Seeded desks</h2>
        <ul className="rule-list">
          <li>admin@sentencerule.test / Admin12345!</li>
          <li>staff@sentencerule.test / Staff12345!</li>
          <li>user@sentencerule.test / User12345!</li>
        </ul>
        <p>
          <Link href="/register">Create a member desk</Link>
        </p>
      </div>
    </article>
  );
}
