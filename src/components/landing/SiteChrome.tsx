import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import leasyWordmark from "@/assets/leasy-wordmark.png";
import leasySymbol from "@/assets/leasy-symbol.png";
import { BUSINESS_LOCATION, BUSINESS_NAME } from "@/lib/legal";

// Home page sections linked from the header on wide screens.
const HOME_SECTIONS = [
  { hash: "why-leasy", label: "Why Leasy" },
  { hash: "how-it-works", label: "How it works" },
  { hash: "features", label: "Features" },
  { hash: "faq", label: "FAQ" },
];

// Header and footer shared by the public pages (home, about, contact, legal).
// Each page's <main> has id="main" so the skip link can jump to it.
export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <img src={leasySymbol} alt="" className="h-10 w-10 sm:h-11 sm:w-11" />
            {/* The wordmark PNG sits high (the "y" tail fills the bottom), so nudge it
                down to line the letters up with the symbol's center. */}
            <img
              src={leasyWordmark}
              alt="Leasy"
              className="h-9 w-auto translate-y-[12.5%] sm:h-10"
            />
          </Link>
          <div className="flex shrink-0 items-center gap-5">
            {HOME_SECTIONS.map(({ hash, label }) => (
              <Link
                key={hash}
                to="/"
                hash={hash}
                className="hidden text-base text-muted-foreground transition-colors hover:text-foreground lg:block"
              >
                {label}
              </Link>
            ))}
            <Link
              to="/about"
              className="hidden text-base text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="hidden text-base text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              Contact
            </Link>
            <Button asChild className="h-10 px-5 text-base">
              <Link to="/" hash="waitlist">
                Join Waitlist
              </Link>
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0">
          © {new Date().getFullYear()} {BUSINESS_NAME}, {BUSINESS_LOCATION}.
          Built by students.
        </p>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-4 gap-y-2"
        >
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>
          <Link to="/privacy" className="hover:text-foreground">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-foreground">
            Terms
          </Link>
          <Link to="/accessibility" className="hover:text-foreground">
            Accessibility
          </Link>
        </nav>
      </div>
    </footer>
  );
}
