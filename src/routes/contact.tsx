import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CONTACT_EMAIL,
  SiteFooter,
  SiteHeader,
} from "@/components/landing/SiteChrome";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Leasy" },
      {
        name: "description",
        content: "Questions, feedback, or want to list with Leasy? Email us.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-5 py-20">
        <p className="text-sm font-medium text-primary">Contact</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">
          We'd love to hear from you.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Have a question, feedback, or a place you'd like to list? Send us an
          email and we'll get back to you.
        </p>
        <div className="mt-10 rounded-3xl border border-border bg-card p-8 shadow-soft">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
            <Mail className="h-6 w-6" />
          </span>
          <p className="mt-5 text-sm text-muted-foreground">Email</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-1 block break-all text-xl font-medium hover:text-primary"
          >
            {CONTACT_EMAIL}
          </a>
          <Button asChild size="lg" className="mt-6">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Hello%20Leasy`}>
              Send us an email
            </a>
          </Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
