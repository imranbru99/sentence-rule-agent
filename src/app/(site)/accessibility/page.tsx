import { PageIntro } from "@/components/bits";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <article className="wrap narrow prose">
      <PageIntro kicker="Access" title="The page stays readable" />
      <p>
        The light theme is a white page with near-black text and one red underline. The dark theme keeps the same underline on a dark page. Text does not rely on the red line to carry meaning: every filing is written out as Ending mark, Double space, both names, Both rules passed, or Not filed.
      </p>
      <p>
        A skip link moves to the main content. Forms have visible labels. Focus is an outline, not color alone. Sentences use pre-wrap so a double space remains visible and is not collapsed by the layout. The theme toggle is a button with a pressed state.
      </p>
      <p>
        If a page is hard to use, write through the contact form. The message is stored for the room. It is not emailed.
      </p>
    </article>
  );
}
