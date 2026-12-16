import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility | Leasy" },
      {
        name: "description",
        content:
          "How Leasy works to be usable by everyone, and how to report a barrier.",
      },
    ],
  }),
  component: Accessibility,
});

function Accessibility() {
  return (
    <LegalPage
      title="Accessibility"
      intro={
        <p>
          We want everyone to be able to find housing on Leasy, including people
          who use screen readers, keyboards, magnification, or other assistive
          technology.
        </p>
      }
    >
      <h2>Our goal</h2>
      <p>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at
        level AA. Leasy is still being built, so some parts, especially the app
        preview and its maps, may not fully meet that goal yet.
      </p>

      <h2>What we do</h2>
      <ul>
        <li>Text colors are checked for enough contrast against backgrounds</li>
        <li>Images that carry meaning have text descriptions</li>
        <li>
          Forms have visible labels, and errors are announced to screen readers
        </li>
        <li>Everything on our main pages can be reached with a keyboard</li>
        <li>A "Skip to main content" link appears at the top of each page</li>
      </ul>

      <h2>Report a barrier</h2>
      <p>
        If something on Leasy is hard to use, please tell us through our{" "}
        <Link to="/contact">contact form</Link>. Let us know the page and what
        went wrong. We will reply and work on a fix, and we can help you with
        what you need in another way in the meantime.
      </p>
    </LegalPage>
  );
}
