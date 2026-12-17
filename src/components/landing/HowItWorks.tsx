import { useState } from "react";
import { Bike, Check, CheckCircle2, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, RevealItem } from "@/components/landing/Reveal";
import leasyWordmark from "@/assets/leasy-wordmark.png";
import roomPhoto from "@/assets/room-1.jpg";

const STEPS = [
  {
    title: "Find verified listings",
    body: "Browse sublets, rooms, and roommates from posters who confirmed their university email. Every listing will show how far it is from campus.",
  },
  {
    title: "Book a tour in taps",
    body: "Pick from available tour times, confirm, and show up. No back-and-forth to find a time that works.",
  },
  {
    title: "Track every step",
    body: "Follow your application from touring to landlord review to a decision. If a poster goes quiet, the listing is released so you can move on.",
  },
];

// "How it works": three steps on the left; tapping one changes the sample
// phone screen on the right.
export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            How Leasy works
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl">
            A clearer way to find student housing
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            Three steps, one place. No dozen group chats, no guessing where
            things stand.
          </p>

          <Reveal as="ol" className="mt-10 space-y-3">
            {STEPS.map((step, i) => (
              <RevealItem as="li" key={step.title} index={i}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-pressed={active === i}
                  className={cn(
                    "flex w-full gap-5 rounded-3xl border p-6 text-left transition-all",
                    active === i
                      ? "border-primary/30 bg-card shadow-lift"
                      : "border-transparent hover:bg-card/60",
                  )}
                >
                  <span
                    className={cn(
                      "font-display text-3xl font-bold leading-none transition-colors",
                      active === i ? "text-primary" : "text-primary/40",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xl font-semibold">
                      {step.title}
                    </span>
                    <span className="mt-1.5 block text-muted-foreground">
                      {step.body}
                    </span>
                  </span>
                </button>
              </RevealItem>
            ))}
          </Reveal>
        </div>

        <PhonePreview active={active} />
      </div>
    </section>
  );
}

function PhonePreview({ active }: { active: number }) {
  return (
    <div
      className="mx-auto w-full max-w-[22rem] rounded-[2.75rem] border border-border bg-card p-3 shadow-lift"
      aria-label="Sample app screen"
    >
      <div className="flex min-h-[34rem] flex-col rounded-[2.25rem] bg-background p-5">
        <div className="flex items-center justify-between">
          <img src={leasyWordmark} alt="Leasy" className="h-6 w-auto" />
          <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
            Sample screen
          </span>
        </div>

        <div
          key={active}
          className="mt-5 flex flex-1 flex-col animate-in fade-in slide-in-from-bottom-3 duration-500"
        >
          {active === 0 && <ListingScreen />}
          {active === 1 && <TourScreen />}
          {active === 2 && <TrackScreen />}
        </div>
      </div>
    </div>
  );
}

function ListingScreen() {
  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <img
          src={roomPhoto}
          alt=""
          className="h-40 w-full object-cover"
          loading="lazy"
        />
        <div className="p-4">
          <p className="font-display text-lg font-semibold">
            Sunny 2-bed near campus
          </p>
          <p className="text-sm text-muted-foreground">
            Sublet · Furnished · Available next term
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-success">
              <Check className="h-3.5 w-3.5" /> Verified poster
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
              <Bike className="h-3.5 w-3.5" /> 8 min to campus
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
              <Users className="h-3.5 w-3.5" /> Fits a group of 2
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>Poster response window</span>
          <span className="text-muted-foreground">Ends soon</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-2/3 rounded-full bg-primary" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          If the poster doesn't reply in time, the listing is released, so
          what you see stays active.
        </p>
      </div>
    </>
  );
}

const TOUR_DAYS = [
  { day: "Saturday", times: ["10:00 AM", "11:00 AM", "1:30 PM"] },
  { day: "Sunday", times: ["10:30 AM", "12:00 PM", "3:00 PM"] },
];

function TourScreen() {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <>
      <p className="font-display text-lg font-semibold">Book your tour</p>
      <p className="text-sm text-muted-foreground">Sunny 2-bed near campus</p>
      {TOUR_DAYS.map(({ day, times }) => (
        <div key={day} className="mt-4">
          <p className="text-sm font-semibold">{day}</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {times.map((t) => {
              const id = `${day} ${t}`;
              const on = picked === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPicked(id)}
                  aria-pressed={on}
                  className={cn(
                    "rounded-xl border px-1 py-2.5 text-sm font-semibold transition-colors",
                    on
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {picked && (
        <div className="mt-auto flex items-center gap-2 rounded-2xl bg-success/15 p-3 text-sm font-semibold text-success animate-in fade-in zoom-in-95">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          Tour confirmed: {picked}
        </div>
      )}
    </>
  );
}

const TRACK = [
  { label: "Tour booked", done: true },
  { label: "Toured", done: true },
  { label: "Landlord review", done: false, current: true },
  { label: "Decision", done: false },
];

function TrackScreen() {
  return (
    <>
      <p className="font-display text-lg font-semibold">Your application</p>
      <p className="text-sm text-muted-foreground">Sunny 2-bed near campus</p>
      <ol className="mt-5 space-y-0">
        {TRACK.map((s, i) => (
          <li key={s.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-bold",
                  s.done && "border-primary bg-primary text-primary-foreground",
                  s.current && "border-primary bg-card text-primary",
                  !s.done && !s.current && "border-border bg-card text-muted-foreground",
                )}
              >
                {s.done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              {i < TRACK.length - 1 && (
                <span
                  className={cn(
                    "h-8 w-0.5",
                    s.done ? "bg-primary" : "bg-border",
                  )}
                />
              )}
            </div>
            <div className="pt-0.5">
              <p className="text-sm font-semibold">{s.label}</p>
              {s.current && (
                <p className="text-xs text-muted-foreground">In progress</p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-auto rounded-2xl border border-border bg-card p-3 text-xs text-muted-foreground">
        If a poster goes quiet, the listing is released so you can move on.
      </div>
    </>
  );
}
