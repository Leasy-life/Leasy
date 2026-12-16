import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import { Turnstile } from "@/components/landing/Turnstile";
import { contactSchema } from "@/lib/contact";
import { sendContactMessageFn } from "@/lib/contact.functions";
import { getTurnstileSiteKeyFn } from "@/lib/waitlist.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Leasy" },
      {
        name: "description",
        content:
          "Questions, feedback, or want to list with Leasy? Send us a message.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-2xl px-5 py-20 focus:outline-none"
      >
        <p className="text-sm font-medium text-primary">Contact</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">
          We'd love to hear from you.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Have a question, feedback, or a place you'd like to list? Send us a
          message and we'll get back to you.
        </p>
        <div className="mt-10">
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState({ email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [siteKey, setSiteKey] = useState<string | null | undefined>(undefined);
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);

  useEffect(() => {
    getTurnstileSiteKeyFn()
      .then((r) => setSiteKey(r.siteKey))
      .catch(() => setSiteKey(null));
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues)
        next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    if (siteKey === undefined || (siteKey && !token)) {
      setFormError(
        "One moment while we check you're not a bot, then try again.",
      );
      return;
    }
    setFormError("");
    setSending(true);
    const used = token;
    setToken("");
    setRound((n) => n + 1);
    try {
      const result = await sendContactMessageFn({
        data: { ...parsed.data, turnstileToken: used || undefined },
      });
      if (result.ok) setSent(true);
      else setFormError(result.error);
    } catch {
      setFormError(
        "We couldn't send your message right now. Please try again in a few minutes.",
      );
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/15 text-success">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-2xl" role="status">
          Message sent!
        </h2>
        <p className="mt-2 text-muted-foreground">
          Thanks for reaching out. We'll reply to {values.email} soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
        <Mail className="h-6 w-6" />
      </span>
      <div className="space-y-2">
        <Label htmlFor="contact-email">Your email (so we can reply)</Label>
        <Input
          id="contact-email"
          aria-invalid={!!errors["email"]}
          aria-describedby={errors["email"] ? "contact-email-error" : undefined}
          type="email"
          autoComplete="email"
          maxLength={255}
          placeholder="you@example.com"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
        />
        {errors["email"] ? (
          <p
            id="contact-email-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {errors["email"]}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          aria-invalid={!!errors["subject"]}
          aria-describedby={
            errors["subject"] ? "contact-subject-error" : undefined
          }
          maxLength={150}
          placeholder="What's this about?"
          value={values.subject}
          onChange={(e) =>
            setValues((v) => ({ ...v, subject: e.target.value }))
          }
        />
        {errors["subject"] ? (
          <p
            id="contact-subject-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {errors["subject"]}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          aria-invalid={!!errors["message"]}
          aria-describedby={
            errors["message"] ? "contact-message-error" : undefined
          }
          rows={6}
          maxLength={5000}
          placeholder="Write your message here"
          value={values.message}
          onChange={(e) =>
            setValues((v) => ({ ...v, message: e.target.value }))
          }
        />
        {errors["message"] ? (
          <p
            id="contact-message-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {errors["message"]}
          </p>
        ) : null}
      </div>
      {siteKey ? (
        <Turnstile key={round} siteKey={siteKey} onToken={setToken} />
      ) : null}
      {formError ? (
        <p role="alert" className="text-sm text-destructive">
          {formError}
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={sending}>
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Send message
      </Button>
      <p className="text-xs text-muted-foreground">
        We use your email only to reply to you. See our{" "}
        <Link to="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
