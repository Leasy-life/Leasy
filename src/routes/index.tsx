import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarCheck,
  Car,
  Check,
  ChevronDown,
  Clock,
  Eye,
  MapPin,
  ShieldCheck,
  Bike,
  Users,
  Zap,
  Video,
  BadgeDollarSign,
  Star,
  Rocket,
  Hourglass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { WaitlistForm } from "@/components/landing/WaitlistForm";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import { Reveal, RevealItem } from "@/components/landing/Reveal";
import { HowItWorks } from "@/components/landing/HowItWorks";
import leasyWordmark from "@/assets/leasy-wordmark.png";
import heroPhoto from "@/assets/landing/hero.jpg";
import groupsPhoto from "@/assets/landing/groups.jpg";
import fastPhoto from "@/assets/landing/fast.jpg";
import realPhoto from "@/assets/landing/real.jpg";
import happeningPhoto from "@/assets/landing/happening.jpg";
import schedulingPhoto from "@/assets/landing/scheduling.jpg";
import closePhoto from "@/assets/landing/close.jpg";
import communityPhoto from "@/assets/landing/community.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Leasy — Student Housing Made Easier" },
      {
        name: "description",
        content:
          "Leasy is building a faster, safer way for students to find off-campus housing: verified listings, quick replies, virtual tours, and a clear path from inquiry to move-in. Join the waitlist to preview the app.",
      },
      { property: "og:title", content: "Leasy — Student Housing Made Easier" },
      {
        property: "og:description",
        content:
          "Student housing with verified posters, clear tour times, and less ghosting. Join the Leasy waitlist for early access.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Verified listings", body: "Know who you're renting from" },
  { icon: Clock, title: "Quick replies", body: "Listers will have to respond on time" },
  { icon: Video, title: "Virtual tours", body: "Tour from anywhere, on your schedule" },
  { icon: Eye, title: "No guessing", body: "See exactly where you stand" },
];

const PROBLEMS = [
  {
    problem: "Cluttered Facebook pages and Discord servers",
    fix: "One place for off-campus housing. Full houses, rooms, apartments, co-living, and sublets will all be searchable in one spot.",
  },
  {
    problem: "Inconsistent responses",
    fix: "Listers will have a set time to reply at every step, like 48 hours to answer your inquiry, so you're never left on read.",
  },
  {
    problem: "Delayed Results",
    fix: "Pick a tour time in a few taps, or take a virtual tour. Need a place fast? Instant match will move you to the front of the line.",
  },
  {
    problem: "Vague Information and Possible Scams",
    fix: "Landlords will verify who they are and that they own the place, and listing details will be checked against public records.",
  },
  {
    problem: "Hidden competition",
    fix: "Every listing will show how many students have inquired, are touring, and are in final review, so you know where you stand.",
  },
];

const JOURNEY = [
  { step: "Send an inquiry", who: "Found a place you like? Ask about it in one tap.", deadline: "Reply within 48h" },
  { step: "Pick a tour time", who: "Choose from the lister's open times, in person or virtual.", deadline: "Your pick" },
  { step: "Tour confirmed", who: "The lister locks in your time, so you can plan around it.", deadline: "Within 24h" },
  { step: "Take the tour", who: "Walk through in person, or take a private virtual tour.", deadline: "On your schedule" },
  { step: "Decide", who: "Take a few days to decide whether you want the place.", deadline: "72 hours" },
  { step: "Get matched", who: "Once you're accepted, you get the lister's contact info to sign the lease.", deadline: "Within 72h" },
];


const AUDIENCES = {
  room: {
    label: "Finding a room",
    body: "Looking for a room, an apartment, or a whole house with friends? Tell Leasy what you need and see places near your school that fit.",
    points: [
      "Listings matched to your lifestyle and needs",
      "Photos, amenities, and distance to campus up front",
      "See how many others are inquiring and touring",
      "Tour in person or virtually",
    ],
  },
  sublet: {
    label: "Need a sublet",
    body: "Summer internship, a semester away, or just need a place for a few months? Find sublets and lease takeovers from verified students.",
    points: [
      "Sublets and lease takeovers in one place",
      "Students verify their lease before they post",
      "Clear move-in dates and terms",
      "Quick replies at every step",
    ],
  },
  fast: {
    label: "Need it fast",
    body: "Running out of time before the semester starts? Instant match moves you to the front of the line so you hear back sooner.",
    points: [
      "Skip the line at each step",
      "Listers respond to you first",
      "Virtual tours you can take right away",
      "Get a decision sooner",
    ],
  },
} as const;

type Audience = keyof typeof AUDIENCES;

const FAQS = [
  {
    q: "When does Leasy launch?",
    a: "We're launching soon, with early access for our first 100 students. Join the waitlist and we'll email you when Leasy opens near you.",
  },
  {
    q: "Who can use Leasy?",
    a: "Any student enrolled at a university, at any level, who's looking for off-campus housing.",
  },
  {
    q: "How do I know a listing is real?",
    a: "Listers will verify who they are before they post. Landlords will confirm they own the property, students subleasing will confirm their lease, and listing details will be checked against public records.",
  },
  {
    q: "What if a lister doesn't reply?",
    a: "Listers will have a set time to reply at every step, like 48 hours to answer your inquiry. If they miss it, it shows on their profile and you can move on.",
  },
  {
    q: "How do virtual tours work?",
    a: "Listers will film a walkthrough of the whole place plus each amenity. The tour stays private on Leasy and unlocks at the time you pick. You can still book an in-person tour.",
  },
  {
    q: "What is instant match?",
    a: "If you need a place fast, instant match moves you to the front of the line at each step, so the lister responds to you first. It doesn't guarantee you'll be accepted.",
  },
  {
    q: "Can I search with my roommates?",
    a: "Roommate matching and group search are planned for a later version. For now, you can each join the waitlist.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen scroll-smooth bg-background text-foreground">
      <SiteHeader />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <HighlightStrip />
        <WhyLeasy />
        <HowItWorks />
        <Journey />
        <Features />
        <Community />
        <WaitlistSection />
        <Faq />
      </main>

      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--background),color-mix(in_oklab,var(--secondary)_80%,var(--background)))]" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:min-h-[calc(100svh-3.75rem)] lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-secondary-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Early access for the first 100 students
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            Housing is hard.
            <br />
            We make it{" "}
            {/* The letters' baseline sits at 168/258 of the PNG's height, so drop
                the image by the rest (0.35 x 1.3em) to line it up with the text. */}
            <img
              src={leasyWordmark}
              alt="Leasy"
              className="inline-block h-[1.3em] w-auto align-[-0.454em]"
            />
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0">
            Spend less time chasing replies. Leasy is being built to help you
            find verified rooms, apartments, and sublets near campus, tour on
            your schedule, and always know where you stand.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button asChild size="lg" className="w-full rounded-full sm:w-auto">
              <a href="#waitlist">Join the waitlist to preview the app</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full rounded-full sm:w-auto"
            >
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start">
            <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
            Verified listings. Quick replies. Built for students.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-t-[12rem] rounded-b-[2rem] border border-border bg-card shadow-lift animate-in fade-in zoom-in-95 duration-1000">
            <img
              src={heroPhoto}
              alt="Three friends holding moving boxes outside their new place"
              className="aspect-[4/5] w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <div className="absolute -right-2 top-12 sm:-right-8">
            <div className="animate-in fade-in slide-in-from-right-6 fill-mode-both delay-500 duration-700">
              <div className="animate-float flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lift backdrop-blur">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success/15 text-success">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-semibold">Tour confirmed</span>
                  <span className="block text-xs text-muted-foreground">
                    Saturday, 11:00 AM
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div className="absolute -left-2 bottom-16 sm:-left-10">
            <div className="animate-in fade-in slide-in-from-left-6 fill-mode-both delay-1000 duration-700">
              <div className="animate-float-delayed flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lift backdrop-blur">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  <Clock className="h-4 w-4" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-semibold">Inquiry accepted</span>
                  <span className="block text-xs text-muted-foreground">
                    Verified landlord · replied in 6 hours
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HighlightStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <Reveal className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border">
        {HIGHLIGHTS.map(({ icon: Icon, title, body }, i) => (
          <RevealItem key={title} index={i} className="flex items-start gap-3 lg:px-6">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span>
              <span className="block text-sm font-semibold">{title}</span>
              <span className="block text-sm text-muted-foreground">{body}</span>
            </span>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}

function WhyLeasy() {
  const [open, setOpen] = useState(0);
  return (
    <section id="why-leasy" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Why Leasy
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl">
            The student housing search is{" "}
            <span className="text-destructive">broken.</span>
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            You spend weeks refreshing group chats and hoping someone replies.
            Tap each headache to see how Leasy fixes it.
          </p>
        </div>
        <Reveal as="ol" className="space-y-3">
          {PROBLEMS.map(({ problem, fix }, i) => {
            const isOpen = open === i;
            return (
              <RevealItem as="li" key={problem} index={i}>
                <div
                  className={cn(
                    "rounded-2xl border bg-card transition-all",
                    isOpen ? "border-primary/40 shadow-lift" : "border-border shadow-soft hover:border-primary/30",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`problem-${i}`}
                    className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 font-semibold">{problem}</span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <div
                    id={`problem-${i}`}
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-5 pl-16 text-sm text-muted-foreground sm:px-5 sm:pl-[4.25rem]">
                        {fix}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          From inquiry to move-in
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl">
          You'll always know what's next
        </h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          Every step will have a clear timeframe, so you're never stuck
          waiting on a reply.
        </p>
      </div>
      <Reveal as="ol" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {JOURNEY.map(({ step, who, deadline }, i) => (
          <RevealItem as="li" key={step} index={i}>
            <div className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/12 font-display text-lg font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {i + 1}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  <Hourglass className="h-3.5 w-3.5" />
                  {deadline}
                </span>
              </div>
              <h3 className="mt-4 text-xl">{step}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{who}</p>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}

const MODES = {
  bike: { icon: Bike, label: "Bike", note: "About 8 minutes by bike" },
  car: { icon: Car, label: "Car", note: "About 4 minutes by car" },
  scooter: { icon: Zap, label: "Scooter", note: "About 6 minutes by scooter" },
} as const;

function Features() {
  const [mode, setMode] = useState<keyof typeof MODES>("bike");
  const ModeIcon = MODES[mode].icon;

  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
        Features
      </p>
      <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl md:text-5xl">
        Everything the group chat can't do
      </h2>

      <Reveal className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Verified on both sides: wide photo card */}
        <RevealItem index={0} className="md:col-span-2">
          <article className="group relative flex h-full min-h-[22rem] overflow-hidden rounded-3xl border border-border shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
            <div className="reveal-img absolute inset-0">
              <img
                src={groupsPhoto}
                alt="Students hanging out on a staircase with their phones"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="relative mt-auto p-6 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-2xl">Real, Verified Listings</h3>
              <p className="mt-2 text-sm text-white/85">
                Every lister will be verified before they can post, and listing
                details will be checked against public records, so you know the
                place is real.
              </p>
            </div>
          </article>
        </RevealItem>

        <RevealItem index={1}>
          <FeatureCard
            photo={fastPhoto}
            alt="Student checking a reply on her phone"
            icon={Clock}
            title="Quick Replies"
            body="Listers will have a set time to reply at every step, and their profiles will show how reliably they respond."
            highlight
          />
        </RevealItem>

        <RevealItem index={2}>
          <FeatureCard
            photo={happeningPhoto}
            alt="Three people with moving boxes checking a tablet"
            icon={Video}
            title="Virtual Tours"
            body="A full walkthrough plus each amenity, kept private on Leasy and unlocked at the time you pick."
            focus="center 25%"
          />
        </RevealItem>

        <RevealItem index={3}>
          <FeatureCard
            photo={realPhoto}
            alt="Student with a laptop reading a message on her phone"
            icon={Star}
            title="Scores and Reviews"
            body="See a lister's score for responsiveness and up-to-date tours, plus reviews from other students."
          />
        </RevealItem>

        <RevealItem index={4}>
          <FeatureCard
            photo={schedulingPhoto}
            alt="Friends unpacking moving boxes outside"
            icon={Rocket}
            title="Instant Match"
            body="Need a place fast? Skip the line at each step and get a decision sooner."
            focus="center 40%"
          />
        </RevealItem>

        {/* Know the area: wide card with travel-mode toggle */}
        <RevealItem index={5} className="md:col-span-2">
          <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift sm:flex-row">
            <div className="reveal-img relative h-48 shrink-0 overflow-hidden sm:h-auto sm:w-2/5">
              <img
                src={closePhoto}
                alt="Student on her phone outside a campus building"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/12 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <MapPin className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl">Know the Area</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                See distance to school, transit, and shops, plus a summary of
                the neighborhood tailored to what you care about.
              </p>
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Travel mode">
                {(Object.keys(MODES) as (keyof typeof MODES)[]).map((m) => {
                  const Icon = MODES[m].icon;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      aria-pressed={mode === m}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                        mode === m
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background hover:border-primary/50",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {MODES[m].label}
                    </button>
                  );
                })}
              </div>
              <p
                key={mode}
                className="mt-3 flex items-center gap-2 text-sm font-medium text-muted-foreground animate-in fade-in slide-in-from-left-2"
                aria-live="polite"
              >
                <ModeIcon className="h-4 w-4 text-primary" />
                {MODES[mode].note} (sample listing)
              </p>
            </div>
          </article>
        </RevealItem>
      </Reveal>
      <p className="mt-6 text-sm text-muted-foreground">
        <Users className="mr-1.5 inline h-4 w-4 align-[-0.2em] text-primary" />
        Coming in later versions: roommate matching and group search.
      </p>
    </section>
  );
}

function FeatureCard({
  photo,
  alt,
  icon: Icon,
  title,
  body,
  highlight = false,
  focus = "center",
}: {
  focus?: string;
  photo: string;
  alt: string;
  icon: typeof Clock;
  title: string;
  body: string;
  highlight?: boolean;
}) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift",
        highlight
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card hover:border-primary/40",
      )}
    >
      <div className="reveal-img relative h-40 overflow-hidden">
        <img
          src={photo}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ objectPosition: focus }}
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-2xl transition-colors",
            highlight
              ? "bg-white/20 text-primary-foreground"
              : "bg-primary/12 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="mt-4 text-xl">{title}</h3>
        <p
          className={cn(
            "mt-2 text-sm",
            highlight ? "text-primary-foreground/85" : "text-muted-foreground",
          )}
        >
          {body}
        </p>
      </div>
    </article>
  );
}

function Community() {
  const [audience, setAudience] = useState<Audience>("room");
  const current = AUDIENCES[audience];

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-[linear-gradient(120deg,color-mix(in_oklab,var(--primary)_12%,var(--background)),color-mix(in_oklab,var(--accent)_10%,var(--background)))] shadow-soft">
        <div className="grid lg:grid-cols-[1fr_18rem]">
          <div className="p-8 sm:p-12">
            <h2 className="max-w-2xl text-3xl sm:text-4xl">
              Join the community now and find your ideal college room.
            </h2>

            <div
              role="tablist"
              aria-label="What you're looking for"
              className="mt-8 inline-flex flex-wrap gap-1 rounded-full border border-border bg-card p-1"
            >
              {(Object.keys(AUDIENCES) as Audience[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={audience === key}
                  aria-controls="audience-panel"
                  onClick={() => setAudience(key)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                    audience === key
                      ? "bg-primary text-primary-foreground shadow"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {AUDIENCES[key].label}
                </button>
              ))}
            </div>

            <div
              id="audience-panel"
              role="tabpanel"
              key={audience}
              className="mt-8 grid gap-8 md:grid-cols-2 animate-in fade-in slide-in-from-bottom-2 duration-500"
            >
              <p className="text-muted-foreground sm:text-lg">{current.body}</p>
              <ul className="space-y-3">
                {current.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm font-medium">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <img
              src={communityPhoto}
              alt="Two students carrying moving boxes into a new place"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function WaitlistSection() {
  return (
    <section
      id="waitlist"
      className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-5 pb-20 lg:grid-cols-[1fr_1.1fr]"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Early access
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl">
          Join the waitlist to preview the app and see the future of student
          housing.
        </h2>
        <p className="mt-4 text-muted-foreground">
          Be one of the first students to try Leasy. Join the waitlist and
          you'll get instant access to the app preview.
        </p>
        <div className="mt-8 rounded-3xl border border-primary/25 bg-primary/5 p-6">
          <p className="font-display text-lg font-semibold">First 100 students</p>
          <p className="mt-1 text-sm text-muted-foreground">
            We're launching soon with early access for our first 100 students.
          </p>
        </div>
      </div>
      <div>
        <WaitlistForm />
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-3xl px-5 py-20">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          FAQ
        </p>
        <h2 className="mt-3 text-center text-3xl sm:text-4xl md:text-5xl">
          Questions, answered
        </h2>
        <Reveal as="dl" className="mt-10 divide-y divide-border">
          {FAQS.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <RevealItem key={q} index={i}>
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold transition-colors hover:text-primary"
                  >
                    {q}
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-primary transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                </dt>
                <dd
                  id={`faq-${i}`}
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-muted-foreground">{a}</p>
                  </div>
                </dd>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
