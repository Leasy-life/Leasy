import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";
import { BUSINESS_LOCATION, BUSINESS_NAME } from "@/lib/legal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Leasy" },
      {
        name: "description",
        content:
          "The rules for using the Leasy website, waitlist, and app preview.",
      },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={
        <p>
          These terms are an agreement between you and {BUSINESS_NAME}
          ("we", "us") about using leasy.life, the waitlist, and the app
          preview. By using the site, you agree to these terms and to our{" "}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
      }
    >
      <h2>What Leasy is today</h2>
      <p>
        Leasy has not launched yet. Right now the site offers a waitlist and a
        preview of the app. The listings, people, photos, messages, timers, and
        verification badges in the preview are samples that show how Leasy is
        meant to work. They are not real offers to rent, and you cannot rent a
        place through the preview. Features we describe may change before
        launch.
      </p>

      <h2>Who can use Leasy</h2>
      <p>
        You must be at least 18 years old to join the waitlist or use the app
        preview. You agree to give us accurate information and to sign up only
        with an email address you control.
      </p>

      <h2>Leasy is not a landlord or a broker</h2>
      <p>
        When Leasy launches, it will be a place for students and the people who
        rent to them to find each other. Leasy will not own, manage, or rent out
        any property, and it will not be a party to any lease or sublease. Each
        person is responsible for checking a listing, a renter, or a poster for
        themselves and for following their lease and the law. Any verification
        Leasy offers, such as confirming a school email address, lowers risk but
        does not guarantee who someone is or that a listing is accurate.
      </p>

      <h2>Fair housing</h2>
      <p>
        Housing discrimination is against the law. Anyone who posts or responds
        to a listing on Leasy must follow the federal Fair Housing Act,
        California's Fair Employment and Housing Act, and all other fair housing
        laws. Do not refuse, limit, or describe housing based on race, color,
        religion, sex, gender, gender identity or expression, sexual
        orientation, marital or familial status, national origin, ancestry,
        citizenship or immigration status, disability, age, source of income
        (including housing vouchers), veteran or military status, genetic
        information, or any other protected trait. We will remove content that
        breaks these laws.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Post fake, misleading, or scam listings or messages</li>
        <li>Pretend to be someone else, or sign up for someone else</li>
        <li>Harass, threaten, or spam anyone</li>
        <li>
          Scrape, copy, or collect information about other users, or use bots to
          access the site
        </li>
        <li>Try to break, overload, or get around the site's security</li>
        <li>Use Leasy for anything illegal</li>
      </ul>
      <p>
        We may suspend or remove anyone who breaks these rules, and we may
        remove any content at our discretion.
      </p>

      <h2>Your content</h2>
      <p>
        You own what you send us, such as contact messages. You give us
        permission to use it to run and improve Leasy. If you send us ideas or
        feedback, we may use them without owing you anything.
      </p>

      <h2>Our content</h2>
      <p>
        The Leasy name, logo, design, and text belong to us. You may not copy or
        reuse them without our permission.
      </p>

      <h2>Emails</h2>
      <p>
        By joining the waitlist, you agree that we may email you a verification
        code, launch news, and related updates. Every update email will let you
        unsubscribe.
      </p>

      <h2>No warranty</h2>
      <p>
        The site and preview are provided "as is" and "as available". To the
        fullest extent the law allows, we make no promises that the site will be
        accurate, always available, or free of errors, and we disclaim all
        implied warranties.
      </p>

      <h2>Limits on our liability</h2>
      <p>
        To the fullest extent the law allows, Leasy is not liable for any
        indirect, incidental, or consequential damages, or for anything that
        happens between users, including disputes about housing, deposits, or
        rent. Our total liability for any claim about the site is limited to
        $100. Some places do not allow these limits, so they may not apply to
        you.
      </p>

      <h2>Changes and ending these terms</h2>
      <p>
        We may update these terms. When we do, we will change the date at the
        top of this page, and if the change is significant we will email people
        on the waitlist. If you keep using the site after a change, you accept
        the new terms. You can stop using Leasy at any time and ask us to delete
        your information.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of California, without
        regard to its conflict of law rules.
      </p>

      <h2>Contact</h2>
      <p>
        {BUSINESS_NAME}, {BUSINESS_LOCATION}. Questions about these terms? Use
        our <Link to="/contact">contact form</Link>.
      </p>
    </LegalPage>
  );
}
