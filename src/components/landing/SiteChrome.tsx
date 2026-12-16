import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import leasyWordmark from "@/assets/leasy-wordmark.png";

export const CONTACT_EMAIL = "sameer.e@leasy.life";

// Header and footer shared by the public pages (home, about, contact).
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <img src={leasyWordmark} alt="Leasy" className="h-8 w-auto" />
        </Link>
        <div className="flex shrink-0 items-center gap-4">
          <Link
            to="/about"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Contact
          </Link>
          <Button asChild size="sm">
            <Link to="/" hash="waitlist">
              Join Waitlist
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex sm:justify-between">
        <p className="min-w-0">
          © {new Date().getFullYear()} Leasy. Built by students.
        </p>
        <nav className="flex shrink-0 items-center gap-4">
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
