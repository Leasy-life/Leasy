import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import { LEGAL_DRAFT, LEGAL_LAST_UPDATED } from "@/lib/legal";

// Shared layout for the privacy, terms, and accessibility pages.
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-3xl px-5 py-16 focus:outline-none"
      >
        {LEGAL_DRAFT ? (
          <p
            role="note"
            className="mb-8 rounded-2xl border border-warning/60 bg-warning/15 p-4 text-sm text-foreground"
          >
            This page is a draft and is being reviewed. It will be updated
            before Leasy launches.
          </p>
        ) : null}
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: {LEGAL_LAST_UPDATED}
        </p>
        {intro ? (
          <div className="mt-6 text-lg text-muted-foreground">{intro}</div>
        ) : null}
        <div className="legal-prose mt-10">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
