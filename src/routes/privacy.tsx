import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";
import { BUSINESS_LOCATION, BUSINESS_NAME } from "@/lib/legal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Leasy" },
      {
        name: "description",
        content:
          "What information Leasy collects, why, who we share it with, and the privacy rights you have.",
      },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          {BUSINESS_NAME} ("we", "us") runs leasy.life. This policy explains
          what we collect, why we collect it, and the choices you have. The
          short version: we collect only what we need to run the waitlist and
          answer your messages, and we never sell your information.
        </p>
      }
    >
      <h2>Information we collect</h2>
      <h3>When you join the waitlist</h3>
      <ul>
        <li>Whether you are a student, landlord, or something else</li>
        <li>Your first name</li>
        <li>Your email address</li>
        <li>The school or schools you pick</li>
        <li>What you are looking for (for example, a single room)</li>
        <li>
          A one-time verification code, which we store only in scrambled
          (hashed) form, plus when it was sent and how many wrong tries were
          made
        </li>
      </ul>
      <h3>When you use the contact form</h3>
      <ul>
        <li>Your email address, the subject, and your message</li>
      </ul>
      <h3>Collected automatically</h3>
      <ul>
        <li>
          Our hosting and security providers process technical data such as your
          IP address, browser type, and the pages you request, so the site can
          load and so we can block bots and abuse.
        </li>
      </ul>
      <p>
        We do not collect payment details, government ID numbers, or precise
        location. We do not use advertising or analytics trackers.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To confirm your email and add you to the waitlist</li>
        <li>
          To tell you when Leasy launches at your school, and to send related
          product updates (you can unsubscribe at any time)
        </li>
        <li>
          To understand which schools and kinds of housing to launch first
        </li>
        <li>To reply to your messages</li>
        <li>To keep the site secure and prevent spam and fraud</li>
        <li>To meet legal obligations</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>
        We do not sell your personal information, and we do not share it for
        cross-context behavioral advertising. We share it only with service
        providers who process it for us under contract:
      </p>
      <ul>
        <li>
          <strong>Supabase</strong> stores the waitlist database.
        </li>
        <li>
          <strong>Resend</strong> sends our emails, including your verification
          code and contact-form messages.
        </li>
        <li>
          <strong>Cloudflare</strong> hosts the site and runs Turnstile, a bot
          check on our forms.
        </li>
        <li>
          <strong>Google Workspace</strong> hosts our team inbox, where
          contact-form messages arrive.
        </li>
      </ul>
      <p>
        The app preview shows maps with tiles loaded from OpenStreetMap, which
        receives your IP address when the map loads. We may also disclose
        information if the law requires it, to protect people's safety, or as
        part of a merger or sale of the business.
      </p>

      <h2 id="cookies">Cookies and local storage</h2>
      <p>
        We do not use advertising or analytics cookies. The site stores a small
        note in your browser's local storage to remember that you joined the
        waitlist, so the app preview stays unlocked, along with your preview
        settings. Cloudflare Turnstile may store data needed to tell people from
        bots. All of these are needed for the site to work, so we do not ask for
        cookie consent. You can clear them at any time in your browser settings.
      </p>
      <p>
        <strong>Do Not Track and Global Privacy Control.</strong> Because we do
        not track you across other sites or sell or share your information, we
        have nothing to switch off when your browser sends these signals. We
        will treat a Global Privacy Control signal as a request to opt out of
        any selling or sharing if we ever start doing either.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>
          Waitlist details: until you ask us to delete them, or until we close
          the waitlist, whichever comes first.
        </li>
        <li>Verification codes: they expire after 10 minutes.</li>
        <li>
          Contact messages: as long as needed to answer you and keep a record of
          the conversation.
        </li>
      </ul>

      <h2>Your choices and rights</h2>
      <p>You can ask us at any time to:</p>
      <ul>
        <li>Tell you what personal information we hold about you</li>
        <li>Correct it</li>
        <li>Delete it, including removing you from the waitlist</li>
        <li>Stop sending you emails</li>
      </ul>
      <p>
        If you live in California, the California Consumer Privacy Act (as
        amended by the CPRA) gives you these rights, plus the right to opt out
        of the sale or sharing of personal information (we do neither) and the
        right not to be treated differently for using your rights. Residents of
        other places may have similar rights, and we honor these requests for
        everyone.
      </p>
      <p>
        To make a request, use our <Link to="/contact">contact form</Link> with
        the email you signed up with. We may email you to confirm the request
        came from you. You can also have an authorized agent make a request for
        you. We will respond within 45 days.
      </p>

      <h2>Security</h2>
      <p>
        Your waitlist details are stored in a database that only our server can
        read, and verification codes are hashed. No system is perfectly secure,
        so we cannot promise absolute security, but we will tell you if a breach
        affects your information as the law requires.
      </p>

      <h2>Children</h2>
      <p>
        Leasy is for college students, landlords, and other adults. It is not
        meant for anyone under 18, and we do not knowingly collect information
        from children under 13. If you think a child has given us information,
        contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy, we will update the date at the top of this
        page. If the change is significant, we will also email people on the
        waitlist.
      </p>

      <h2>Contact</h2>
      <p>
        {BUSINESS_NAME}, {BUSINESS_LOCATION}. Reach us through our{" "}
        <Link to="/contact">contact form</Link>.
      </p>
    </LegalPage>
  );
}
