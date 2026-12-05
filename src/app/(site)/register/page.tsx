import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <article className="wrap narrow">
      <PageIntro
        kicker="Register"
        title="Open a member desk"
        lede="Registration creates a member account. It does not create staff or admin. Members file their own sentences."
      />
      <RegisterForm />
      <p>
        Already have a desk? <Link href="/login">Sign in</Link>
      </p>
    </article>
  );
}
