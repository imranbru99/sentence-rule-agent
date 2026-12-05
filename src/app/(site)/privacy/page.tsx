import { PageIntro } from "@/components/bits";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro kicker="Privacy" title="What this install stores" />
      <p>
        Sentence Rule keeps accounts, sentences, filings, notices, audit rows, journal posts, and contact messages in a SQLite file on the machine that runs the app. Passwords are stored as bcrypt hashes. The session is an HS256 JWT in an httpOnly cookie. The cookie is not readable by page scripts.
      </p>
      <p>
        The contact form saves the name, email, subject, and message you type. It does not hand that message to an email provider. There is no advertising profile and no sale of the slips. A CSV download contains the sentences you are allowed to see, including the filing text.
      </p>
      <p>
        Theme choice (light or dark) stays in local storage in your browser. It is not a sentence and it is not filed. To close an account, an admin deletes the user. Staff cannot delete users. Deleting an account removes the slips that belonged to it.
      </p>
    </article>
  );
}
