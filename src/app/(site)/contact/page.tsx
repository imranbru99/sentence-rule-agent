import { PageIntro } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { readQuery } from "@/lib/format";
import { publicBrand } from "@/lib/settings";

export const metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await readQuery(searchParams);
  const brand = await publicBrand();
  return (
    <article className="wrap narrow">
      <PageIntro
        kicker="Contact"
        title="Write to the room"
        lede="Messages are stored for the desk to read. This form does not send email."
      />
      <Flash saved={query.saved} savedText="Message saved on this install." />
      <ContactForm />
      <div className="paper" style={{ marginTop: "1rem" }}>
        <h2>People</h2>
        <p>
          {brand.roomName}
          <br />
          14 Pearl Street, Portland
          <br />
          {brand.supportEmail}
        </p>
        <p>
          Software: Imran Ahmed
          <br />
          <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>
          <br />
          <a href="https://github.com/imranbru99">github.com/imranbru99</a>
        </p>
      </div>
    </article>
  );
}
