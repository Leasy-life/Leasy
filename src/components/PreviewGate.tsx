import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isPreviewUnlocked } from "@/lib/waitlist";

const PUBLIC_PATHS = new Set([
  "/",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
]);

// The app preview (browse, chat, and so on) opens only after someone signs up
// for the waitlist in this browser. Public pages are always shown.
export function PreviewGate({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isPublic = PUBLIC_PATHS.has(pathname.replace(/\/+$/, "") || "/");
  // null until we've checked in the browser, so the server render shows nothing locked.
  const [unlocked, setUnlocked] = useState<boolean | null>(null);

  useEffect(() => {
    setUnlocked(isPreviewUnlocked());
  }, [pathname]);

  if (isPublic) return <>{children}</>;
  if (unlocked)
    return (
      <>
        <p
          role="note"
          className="border-b border-warning/60 bg-warning/15 px-5 py-2 text-center text-xs text-foreground"
        >
          Preview only: listings, people, photos, and badges here are samples,
          not real rentals.{" "}
          <Link to="/terms" className="underline underline-offset-2">
            Learn more
          </Link>
        </p>
        {children}
      </>
    );
  if (unlocked === null) return <div className="min-h-screen bg-background" />;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5 text-foreground">
      <div className="max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Lock className="h-7 w-7" />
        </span>
        <h1 className="mt-5 text-2xl">Join the waitlist to preview the app</h1>
        <p className="mt-2 text-muted-foreground">
          Join the waitlist to preview the app and see the future of student
          housing.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link to="/" hash="waitlist">
            Sign up
          </Link>
        </Button>
      </div>
    </div>
  );
}
