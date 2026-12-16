import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, Clock, ShieldCheck, Trash2, Users } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { APPLIANCE_CATALOG } from "@/lib/appliances";
import { actions, useAppState, type Applicant } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/post")({
  head: () => ({
    meta: [
      { title: "Post a room — Leasy" },
      {
        name: "description",
        content:
          "List your sublease once, pick appliances from a catalog, publish tour slots, and manage every seeker in a single pipeline.",
      },
      { property: "og:title", content: "Post a room — Leasy" },
      {
        property: "og:description",
        content: "Post once, set your tour availability, and screen seekers by verified status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PostPage,
});

const STAGES: Applicant["stage"][] = [
  "New inquiry",
  "Tour booked",
  "Toured",
  "Landlord review",
  "Passed",
];

function PostPage() {
  const slots = useAppState((s) => s.posterSlots);
  const applicants = useAppState((s) => s.applicants);
  const [newSlot, setNewSlot] = useState("");
  const [selected, setSelected] = useState<string[]>([
    "Fridge",
    "Dishwasher",
    "Washer/dryer in unit",
    "Desk",
  ]);

  const toggle = (item: string) =>
    setSelected((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));

  const addSlot = () => {
    const label = newSlot.trim();
    if (!label) return;
    actions.addSlot(label);
    setNewSlot("");
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-7xl px-6 pb-20">
        <section className="pt-10">
          <h1 className="text-3xl leading-tight sm:text-4xl">You are the agent for your room.</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Post once, publish the hours you can show the place, and watch every seeker move through
            the same pipeline.
          </p>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border bg-card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                What’s included
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pick from the catalog instead of typing it out — seekers can filter on these.
              </p>
              <div className="mt-4 space-y-5">
                {APPLIANCE_CATALOG.map((group) => (
                  <div key={group.area}>
                    <div className="text-sm font-semibold">{group.area}</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const active = selected.includes(item);
                        return (
                          <label
                            key={item}
                            className={cn(
                              "flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition",
                              active
                                ? "border-primary bg-primary/10 text-foreground"
                                : "text-muted-foreground hover:border-primary/40",
                            )}
                          >
                            <Checkbox
                              checked={active}
                              onCheckedChange={() => toggle(item)}
                              className="h-3.5 w-3.5"
                            />
                            {item}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-5" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  {selected.length} features selected
                </span>
                <Button className="rounded-full">Publish listing</Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border bg-card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Tour availability
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Seekers book these slots directly and get an automatic confirmation, so no one no-shows.
              </p>
              <ul className="mt-4 space-y-2">
                {slots.map((slot) => (
                  <li
                    key={slot.id}
                    className="flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm"
                  >
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="flex-1">{slot.label}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full"
                      aria-label={`Remove ${slot.label}`}
                      onClick={() => actions.removeSlot(slot.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex gap-2">
                <Input
                  value={newSlot}
                  onChange={(e) => setNewSlot(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSlot()}
                  placeholder="Sat 3:00 PM"
                  className="rounded-full"
                />
                <Button variant="outline" className="shrink-0 rounded-full" onClick={addSlot}>
                  <CalendarPlus className="h-4 w-4" />
                  Add slot
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border bg-card p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Seeker pipeline
                </h2>
                <span className="text-xs text-muted-foreground">{applicants.length} people</span>
              </div>
              <ul className="mt-4 space-y-3">
                {applicants.map((a) => (
                  <li key={a.id} className="rounded-2xl border p-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium">{a.name}</span>
                          {a.verified ? (
                            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                          ) : (
                            <Badge variant="secondary" className="rounded-full text-[10px] font-normal">
                              Unverified
                            </Badge>
                          )}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          {a.program} · group of {a.groupSize}
                          {a.slot && ` · ${a.slot}`}
                        </div>
                      </div>
                      <Badge variant="secondary" className="rounded-full font-normal">
                        <Users className="mr-1 h-3 w-3" />
                        {a.activeThreads} other leases
                      </Badge>
                      <Badge className="rounded-full bg-warning/20 font-normal text-foreground hover:bg-warning/20">
                        <Clock className="mr-1 h-3 w-3" />
                        {a.hoursLeft}h left
                      </Badge>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {STAGES.map((stage) => (
                        <button
                          key={stage}
                          onClick={() => actions.advanceApplicant(a.id, stage)}
                          className={cn(
                            "rounded-full border px-2.5 py-1 text-xs transition",
                            a.stage === stage
                              ? "border-primary bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:border-primary/40",
                          )}
                        >
                          {stage}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Seekers juggling many leases show a higher “other leases” count — a quick signal of how
                serious a candidate is.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
