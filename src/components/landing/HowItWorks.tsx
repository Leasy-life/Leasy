import { useState } from "react";
import { Bike, Check, CheckCircle2, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, RevealItem } from "@/components/landing/Reveal";
import leasyWordmark from "@/assets/leasy-wordmark.png";
import roomPhoto from "@/assets/room-1.jpg";

const STEPS = [
  {
    title: "Tell us what you need",
    body: "Answer a short questionnaire about your lifestyle, habits, and ideal place. Listing cards will show photos, size, amenities, distance to your school, and how many people are already inquiring, touring, and in final review.",
  },
  {
    title: "Inquire and tour",
    body: "Send an inquiry. Once the lister accepts, pick from their tour times and tour in person or through a private virtual tour that unlocks at the time you choose.",
  },
  {
    title: "Get matched",
    body: "Every step has a deadline, so nobody leaves you hanging. When the lister accepts, you both get each other's contact info and finish the lease directly.",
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
            One place from first inquiry to an accepted match. No dozen group
            chats, no guessing where things stand.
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
          className="h-36 w-full object-cover"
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
              <Video className="h-3.5 w-3.5" /> Virtual tour
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          ["5", "Inquired"],
          ["2", "Touring"],
          ["1", "Final review"],
        ].map(([n, label]) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-2.5">
            <p className="font-display text-lg font-bold text-primary">{n}</p>
            <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-2xl border border-border bg-card p-3 text-sm">
        <span>
          <span className="block font-semibold">Landlord · Verified owner</span>
          <span className="block text-xs text-muted-foreground">
            Replies on time 96% of the time
          </span>
        </span>
        <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-bold text-success">
          4.8
        </span>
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
  const [virtual, setVirtual] = useState(false);
  return (
    <>
      <p className="font-display text-lg font-semibold">Book your tour</p>
      <p className="text-sm text-muted-foreground">Inquiry accepted · pick a time</p>
      <div className="mt-3 grid grid-cols-2 gap-1 rounded-full border border-border bg-card p-1 text-xs font-semibold">
        {[
          [false, "In person"],
          [true, "Virtual tour"],
        ].map(([v, label]) => (
          <button
            key={String(label)}
            type="button"
            onClick={() => setVirtual(v as boolean)}
            aria-pressed={virtual === v}
            className={cn(
              "rounded-full py-1.5 transition-colors",
              virtual === v ? "bg-primary text-primary-foreground" : "text-muted-foreground",
            )}
          >
            {label as string}
          </button>
        ))}
      </div>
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
      {!picked && (
        <p className="mt-auto text-xs text-muted-foreground">
          {virtual
            ? "The lister's walkthrough stays inside Leasy and only unlocks for both of you at the time you pick."
            : "The lister has 24 hours to confirm your time."}
        </p>
      )}
      {picked && (
        <div className="mt-auto flex items-center gap-2 rounded-2xl bg-success/15 p-3 text-sm font-semibold text-success animate-in fade-in zoom-in-95">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          {virtual ? "Virtual tour unlocks" : "Tour requested"}: {picked}
        </div>
      )}
    </>
  );
}

const TRACK = [
  { label: "Inquiry accepted", note: "Lister replied within 48 hours", done: true },
  { label: "Tour time picked", note: "You had 72 hours", done: true },
  { label: "Tour confirmed", note: "Lister had 24 hours", done: true },
  { label: "Final review", note: "Decisions due within 72 hours", done: false, current: true },
  { label: "Matched", note: "Contact info shared with both of you", done: false },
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
                    "h-6 w-0.5",
                    s.done ? "bg-primary" : "bg-border",
                  )}
                />
              )}
            </div>
            <div className="pt-0.5">
              <p className="text-sm font-semibold">{s.label}</p>
              <p className="text-xs text-muted-foreground">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-auto rounded-2xl border border-border bg-card p-3 text-xs text-muted-foreground">
        Miss a deadline and the spot moves on, for students and listers alike.
      </div>
    </>
  );
}
