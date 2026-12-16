import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarCheck,
  Clock,
  Eye,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistForm } from "@/components/landing/WaitlistForm";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import leasyWordmark from "@/assets/leasy-wordmark.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Leasy — Student Housing Made Easier" },
      {
        name: "description",
        content:
          "Leasy verifies student posters, keeps a 48-hour response clock, and lets you tour and search with friends. Join the waitlist to preview the app.",
      },
      { property: "og:title", content: "Leasy — Student Housing Made Easier" },
      {
        property: "og:description",
        content:
          "Verified subleases, real tour times, and no ghosting. Join the Leasy waitlist for early access.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const PROBLEMS = [
  "Cluttered Facebook pages and Discord servers",
  "Inconsistent responses",
  "Delayed Results",
  "Vague Information and Possible Scams",
  "Hidden competition",
];

const FEATURES = [
  {
    icon: Clock,
    title: "Fast Responses",
    body: "Every step has a countdown. Miss a window and the chat disappears — so listings stay active and responsive.",
  },
  {
    icon: ShieldCheck,
    title: "Real People",
    body: "Every poster is verified with their university email, so you're always talking to a real student.",
  },
  {
    icon: CalendarCheck,
    title: "Simple Scheduling",
    body: "Pick from available tour times. Confirm instantly. Show up. Done.",
  },
  {
    icon: Eye,
    title: "See What's Happening",
    body: "Watch your application move through the process. Touring → Landlord Review → Approved. No mystery.",
  },
  {
    icon: Users,
    title: "Built for Groups",
    body: "Filter by group size, find places that fit your crew, and coordinate without a dozen group chats.",
  },
  {
    icon: MapPin,
    title: "See What's Close",
    body: "View how far each listing is from campus by bike, car, or scooter. Find housing that fits your lifestyle.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen scroll-smooth bg-background text-foreground">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--background),color-mix(in_oklab,var(--secondary)_80%,var(--background)))]" />
          <div className="mx-auto flex min-h-[calc(100svh-3.75rem)] max-w-4xl flex-col justify-center px-5 py-20 text-center">
            <span className="mx-auto rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Early access for the first 100 students
            </span>
            <img
              src={leasyWordmark}
              alt="Leasy"
              className="mx-auto mt-8 h-auto w-48 sm:w-64"
            />
            <h1 className="mt-6 whitespace-nowrap text-3xl leading-tight sm:text-4xl md:text-5xl">
              Housing Is Hard, We Make It Leasy
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Find your next place in days, not months. Leasy connects you with
              verified roommates and sublets that actually respond.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="#waitlist">Sign up to preview the app</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <a href="#how-it-works">See how it works</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-5xl gap-8 px-5 py-20 md:grid-cols-2">
            <div>
              <h2 className="text-3xl sm:text-4xl">
                The student housing search is broken.
              </h2>
              <p className="mt-4 text-muted-foreground">
                You spend weeks refreshing group chats and hoping someone
                replies. Here's what you're actually dealing with.
              </p>
            </div>
            <ol className="space-y-3">
              {PROBLEMS.map((problem, i) => (
                <li
                  key={problem}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
                    {i + 1}
                  </span>
                  <span className="min-w-0">{problem}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Solution */}
        <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-primary">How Leasy works</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              A clearer way to find student housing
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="group rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/12 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border-y border-border bg-[linear-gradient(120deg,color-mix(in_oklab,var(--primary)_12%,var(--background)),color-mix(in_oklab,var(--accent)_10%,var(--background)))]">
          <div className="mx-auto max-w-3xl px-5 py-20 text-center">
            <h2 className="text-3xl sm:text-4xl">
              Join the community now and find your ideal college room.
            </h2>
            <p className="mt-4 text-muted-foreground">
              We're launching soon with early access for our first 100 students.
            </p>
          </div>
        </section>

        {/* Waitlist */}
        <section
          id="waitlist"
          className="mx-auto max-w-3xl scroll-mt-20 px-5 py-20"
        >
          <h2 className="text-3xl sm:text-4xl">
            Sign up to preview the app and see the future of student housing.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Students, landlords, and anyone renting near campus are welcome.
            Join the waitlist and you'll get instant access to the app preview.
          </p>
          <div className="mt-8">
            <WaitlistForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
