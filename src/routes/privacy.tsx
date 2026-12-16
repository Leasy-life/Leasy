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
          "How Leasy collects, uses, and protects your personal information, and the privacy rights you have.",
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
          This Privacy Policy explains how {BUSINESS_NAME} ("we", "us", or
          "our") collects, uses, shares, and protects personal information when
          you visit our website or use our services (together, the "Services").
          By using the Services, you agree to the practices described in this
          policy.
        </p>
      }
    >
      <h2>1. Information we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li>
          <strong>Contact details</strong>, such as your name and email address.
        </li>
        <li>
          <strong>Profile and preference details</strong>, such as whether you
          are a student or a property owner, the schools you are interested in,
          and the type of housing you are looking for or offering.
        </li>
        <li>
          <strong>Communications</strong>, such as messages you send us and the
          content of your requests.
        </li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>
          <strong>Device and usage information</strong>, such as your IP
          address, browser type, operating system, pages viewed, and the dates
          and times of your visits.
        </li>
        <li>
          <strong>Information from cookies and similar technologies</strong>, as
          described below.
        </li>
      </ul>
      <p>
        We do not knowingly collect sensitive personal information, such as
        government ID numbers, financial account details, or precise
        geolocation.
      </p>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To provide, operate, and maintain the Services</li>
        <li>
          To verify your email address and manage your account or waitlist spot
        </li>
        <li>
          To send you service messages and updates about the Services, which you
          can opt out of at any time
        </li>
        <li>To respond to your questions and requests</li>
        <li>To understand how the Services are used and to improve them</li>
        <li>
          To detect, prevent, and address fraud, spam, abuse, and security
          issues
        </li>
        <li>To comply with legal obligations and enforce our terms</li>
      </ul>

      <h2>3. How we share your information</h2>
      <p>
        We do not sell your personal information, and we do not share it for
        cross-context behavioral advertising. We may share it only:
      </p>
      <ul>
        <li>
          <strong>With service providers</strong> that perform services for us
          under contract, such as website hosting, data storage, email delivery,
          security and anti-bot protection, and mapping. They may use your
          information only to provide those services to us.
        </li>
        <li>
          <strong>For legal reasons</strong>, when we believe in good faith that
          disclosure is required by law, or is needed to protect the rights,
          property, or safety of our users, the public, or us.
        </li>
        <li>
          <strong>In a business transfer</strong>, such as a merger,
          acquisition, or sale of assets, subject to this policy.
        </li>
        <li>
          <strong>With your consent</strong>, or at your direction.
        </li>
      </ul>

      <h2 id="cookies">4. Cookies and similar technologies</h2>
      <p>
        We use cookies, browser storage, and similar technologies only as needed
        to run the Services, for example to remember your settings and to keep
        the Services secure. We do not use advertising cookies. You can control
        or delete cookies and stored data through your browser settings, but
        some parts of the Services may not work without them.
      </p>
      <p>
        <strong>Do Not Track and Global Privacy Control.</strong> We do not
        track you across third-party websites. We treat a Global Privacy Control
        signal as a request to opt out of the sale or sharing of your personal
        information.
      </p>

      <h2>5. How long we keep your information</h2>
      <p>
        We keep personal information only as long as needed for the purposes
        described in this policy, unless a longer period is required or
        permitted by law. When we no longer need it, we delete it or make it
        anonymous.
      </p>

      <h2>6. Your privacy rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>Know what personal information we have collected about you</li>
        <li>Access and receive a copy of your personal information</li>
        <li>Correct inaccurate personal information</li>
        <li>Delete your personal information</li>
        <li>Opt out of the sale or sharing of your personal information</li>
        <li>Opt out of marketing emails</li>
      </ul>
      <p>
        <strong>California residents.</strong> Under the California Consumer
        Privacy Act, as amended by the California Privacy Rights Act, you have
        the rights listed above, plus the right to limit the use of sensitive
        personal information and the right not to be discriminated against for
        exercising your rights. In the past 12 months, we have collected the
        categories of information described in Section 1, for the purposes in
        Section 2, and disclosed them only as described in Section 3. We have
        not sold or shared personal information.
      </p>
      <p>
        To make a request, contact us through our{" "}
        <Link to="/contact">contact form</Link>. We will verify your request
        using information you have given us, and we will respond within the time
        required by law. You may use an authorized agent to make a request for
        you.
      </p>

      <h2>7. Security</h2>
      <p>
        We use reasonable administrative, technical, and physical safeguards to
        protect personal information. However, no method of transmission or
        storage is completely secure, and we cannot guarantee absolute security.
      </p>

      <h2>8. Children's privacy</h2>
      <p>
        The Services are not directed to children under 13, and you must be at
        least 18 to use them. We do not knowingly collect personal information
        from children under 13. If you believe a child has given us personal
        information, please contact us and we will delete it.
      </p>

      <h2>9. Third-party links</h2>
      <p>
        The Services may link to websites or services run by others. We are not
        responsible for their privacy practices, so please review their privacy
        policies.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. When we do, we will
        change the "Last updated" date above, and if the changes are significant
        we will notify you, for example by email.
      </p>

      <h2>11. Contact us</h2>
      <p>
        If you have questions about this Privacy Policy, contact us through our{" "}
        <Link to="/contact">contact form</Link>.
      </p>
      <p>
        {BUSINESS_NAME}
        <br />
        {BUSINESS_LOCATION}
      </p>
    </LegalPage>
  );
}
