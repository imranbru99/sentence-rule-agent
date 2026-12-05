import { BoundaryNote, PageIntro } from "@/components/bits";
import { publicBrand } from "@/lib/settings";

export const metadata = { title: "About" };

export default async function AboutPage() {
  const brand = await publicBrand();
  return (
    <article className="wrap narrow prose">
      <PageIntro
        kicker="About"
        title="A proof room with two rules"
        lede={`${brand.roomName} reads captions, cutlines, and short letters. Before a line leaves, someone files it on Sentence Rule.`}
      />
      <p>
        Lena Voss keeps the room key at 14 Pearl Street, Portland. Owen Park runs the queue after the captions land. Mira Chen writes the lines and keeps the three lamp cards where a new reader can see them. The software stores those slips, signs people in, and files the two rules. It does not pretend to be an editor.
      </p>
      <p>
        Imran Ahmed built Sentence Rule as a local install: Next.js, a SQLite file, and a job named SENTENCE_RULE. Passwords are hashed. The session cookie is httpOnly. There is no checkout, no upload, no mail sender, and no language model behind the filing.
      </p>
      <p>
        The room agreed on the limit in writing. A sentence must end with a period, question mark, or exclamation mark. It must not contain two spaces in a row. If you need spelling or agreement, ask a person. The slip will not grow a third rule quietly.
      </p>
      <BoundaryNote />
    </article>
  );
}
