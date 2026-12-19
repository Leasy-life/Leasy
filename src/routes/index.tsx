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
          "Leasy is building a two-sided marketplace for off-campus student housing: verified students and listers, deadlines at every step, and virtual tours. Join the waitlist to preview the app.",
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
  { icon: ShieldCheck, title: "Verified on both sides", body: "Students, landlords, and student listers" },
  { icon: Clock, title: "Deadlines at every step", body: "From inquiry to acceptance" },
  { icon: Video, title: "Virtual tours", body: "Private walkthroughs that stay on Leasy" },
  { icon: BadgeDollarSign, title: "No cut of your rent", body: "Leasy never takes a percentage" },
];

const PROBLEMS = [
  {
    problem: "Cluttered Facebook pages and Discord servers",
    fix: "One home for off-campus housing. Full houses, rooms, apartments, co-living, sublets, and lease takeovers will all live in one searchable place.",
  },
  {
    problem: "Inconsistent responses",
    fix: "Every step will have a fixed deadline, like 48 hours for a lister to answer an inquiry. Miss one and it shows on your response rate, for students and listers alike.",
  },
  {
    problem: "Delayed Results",
    fix: "Pick a tour time from the lister's calendar, or take a virtual tour. Need a place fast? Instant match will move you to the front of the line.",
  },
  {
    problem: "Vague Information and Possible Scams",
    fix: "Students will verify a school email, landlords will verify their identity and ownership, and student listers will verify their lease. Listing details will be checked against public data.",
  },
  {
    problem: "Hidden competition",
    fix: "Every listing card will show how many people have inquired, are touring, and are in final review, so you know where you stand.",
  },
];

const JOURNEY = [
  { step: "Inquiry", who: "Student sends an inquiry. The lister accepts or declines.", deadline: "48 hours" },
  { step: "Pick a tour time", who: "Student picks from the lister's available times.", deadline: "72 hours" },
  { step: "Confirm the tour", who: "Lister confirms the chosen time.", deadline: "24 hours" },
  { step: "Tour", who: "In person, or a private virtual tour.", deadline: "Your schedule" },
  { step: "Final review", who: "Student decides whether to move forward.", deadline: "72 hours" },
  { step: "Match", who: "Lister accepts. You both get each other's contact info.", deadline: "72 hours" },
];

const PROMISES = [
  "Leasy will never take a percentage of your rent.",
  "Leasy doesn't own any of the listed properties.",
  "Leasy can't guarantee approval or a perfect fit, but every step will be clear.",
];

const AUDIENCES = {
  students: {
    label: "Students",
    body: "Find a full house, a room, an apartment, or a sublet near your school. Verify your school email, tell us what you're looking for, and follow each place from inquiry to match.",
    points: [
      "Listings matched to your lifestyle and needs",
      "See how many others are inquiring and touring",
      "Tour in person or virtually",
      "Instant match when you need a place fast",
    ],
  },
  listers: {
    label: "Landlords & managers",
    body: "Post your property and hear from verified students who are ready to tour. Set your tour times, review applicants, and accept the right fit.",
    points: [
      "Verified owner badge after an identity and ownership check",
      "Only enrolled, school-email verified students",
      "Hide your exact address and show the general area",
      "Build a profile score by replying on time",
    ],
  },
  studentListers: {
    label: "Subleasing students",
    body: "Moving out early, studying abroad, or graduating? List your room for a sublease or lease transfer and find someone to take over.",
    points: [
      "Verify your residency by uploading your lease",
      "Your lease file is deleted right after verification",
      "No subscription to post your room",
      "Instant match if you need someone fast",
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
    a: "Students enrolled at any university, at any level, who are looking for housing. Listers include landlords, property managers, and students who want to sublease or transfer their lease.",
  },
  {
    q: "How does verification work?",
    a: "Students will confirm enrollment with a school email. Landlords and property managers will verify their identity and ownership of the property. Student listers will upload their lease, which is deleted right after it's verified.",
  },
  {
    q: "What happens if someone doesn't reply?",
    a: "Every step will have a deadline. If a student or lister misses one, it counts against their response rate and they lose that spot, so the process keeps moving.",
  },
  {
    q: "How do virtual tours work?",
    a: "Listers will film a walkthrough of the whole space plus each amenity. The tour stays inside Leasy and unlocks for both sides at the time the student picks. You can still book an in-person tour.",
  },
  {
    q: "What is instant match?",
    a: "For students who need housing fast, or listers who need someone to take over a lease fast. For a one-time fee, you'll skip the line at each stage and the lister responds to you first. It doesn't guarantee acceptance.",
  },
  {
    q: "How much does Leasy cost?",
    a: "Joining the waitlist is free. Pricing isn't set yet. Leasy will earn from matching fees and subscriptions, never from a percentage of your rent.",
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
            <span className="relative inline-block">
              <img
                src={leasyWordmark}
                alt="Leasy"
                className="relative z-10 inline-block h-[0.95em] w-auto align-[-0.12em]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[-0.08em] h-[0.3em] rounded-sm bg-primary/20"
              />
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0">
            Spend less time chasing replies. Leasy is being built to connect
            students with verified landlords, property managers, and
            subleasing students, with clear deadlines from first inquiry to
            accepted match.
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
            Verified students. Verified listers. No cut of your rent.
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
          From inquiry to match
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl">
          Every step is on the clock
        </h2>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          Students and listers will both have deadlines. Miss one and it shows
          on your response rate, and the spot moves on.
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
      <Reveal className="mt-10 grid gap-3 rounded-3xl border border-border bg-surface p-6 sm:grid-cols-3">
        {PROMISES.map((p, i) => (
          <RevealItem key={p} index={i} className="flex items-start gap-3 text-sm font-medium">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="h-3.5 w-3.5" />
            </span>
            {p}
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
              <h3 className="mt-4 text-2xl">Verified on Both Sides</h3>
              <p className="mt-2 text-sm text-white/85">
                Students will verify a school email. Landlords and property
                managers will verify identity and ownership. Student listers
                will verify their lease.
              </p>
            </div>
          </article>
        </RevealItem>

        <RevealItem index={1}>
          <FeatureCard
            photo={fastPhoto}
            alt="Student checking a reply on her phone"
            icon={Clock}
            title="Response Deadlines"
            body="Every step will have a fixed deadline, and lister profiles will show their response rate."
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
            body="Lister profiles will carry a Leasy score for responsiveness and up-to-date tours, plus reviews from students."
          />
        </RevealItem>

        <RevealItem index={4}>
          <FeatureCard
            photo={schedulingPhoto}
            alt="Friends unpacking moving boxes outside"
            icon={Rocket}
            title="Instant Match"
            body="Need a place, or someone to take over your lease, fast? Skip the line at each stage."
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
                the neighborhood tailored to you. Listers can hide their exact
                address and show the general area.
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
  const [audience, setAudience] = useState<Audience>("students");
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
              aria-label="Who Leasy is for"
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
          Students, landlords, and anyone renting near campus are welcome.
          Join the waitlist and you'll get instant access to the app preview.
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
