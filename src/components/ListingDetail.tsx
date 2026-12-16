import { useState } from "react";
import {
  Bath,
  BedDouble,
  CalendarClock,
  CheckCircle2,
  Clock,
  Ruler,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { RouteMap } from "@/components/RouteMap";
import { StatusBars } from "@/components/StatusBars";
import type { Listing } from "@/lib/listings";
import { STAGE_COPY, type InquiryState } from "@/lib/inquiry";
import { cn } from "@/lib/utils";

type Props = {
  listing: Listing | null;
  state: InquiryState;
  onStateChange: (next: InquiryState) => void;
  onClose: () => void;
};

export function ListingDetail({ listing, state, onStateChange, onClose }: Props) {
  const [active, setActive] = useState(0);
  if (!listing) return null;

  const copy = STAGE_COPY[state.stage];

  return (
    <Dialog open={!!listing} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto rounded-3xl p-0">
        <DialogTitle className="sr-only">{listing.title}</DialogTitle>

        <div className="grid gap-0 lg:grid-cols-[1.35fr_1fr]">
          {/* Left: gallery + details */}
          <div className="p-6">
            <div className="overflow-hidden rounded-2xl bg-muted">
              <img
                src={listing.photos[active]}
                alt={`${listing.title} photo ${active + 1}`}
                width={1280}
                height={896}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {listing.photos.map((photo, i) => (
                <button
                  key={photo}
                  onClick={() => setActive(i)}
                  className={cn(
                    "overflow-hidden rounded-xl border-2 transition",
                    i === active ? "border-primary" : "border-transparent opacity-75",
                  )}
                >
                  <img
                    src={photo}
                    alt=""
                    loading="lazy"
                    width={1280}
                    height={896}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl">{listing.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {listing.approxArea} · {listing.term}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Exact address is shared once a tour is confirmed.
                </p>
              </div>
              <div className="text-right">
                <div className="text-xl font-semibold">${listing.price.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">per month</div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-4 w-4" /> {listing.beds} bd
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Bath className="h-4 w-4" /> {listing.baths} ba
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Ruler className="h-4 w-4" /> {listing.sqft} sq ft
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4" /> fits {listing.capacity}
              </span>
              <span className="inline-flex items-center gap-1.5">{listing.propertyType}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border bg-surface p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-medium">
                {listing.poster.name.slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-sm font-medium">
                  {listing.poster.name}
                  {listing.poster.verifiedEmail && (
                    <span className="inline-flex items-center gap-1 text-xs text-primary">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      verified @{listing.poster.emailDomain}
                    </span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {listing.poster.program} · speaks {listing.poster.languages.join(", ")}
                </div>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                <div className="font-medium text-foreground">
                  {listing.poster.responseRatePct}% on-time replies
                </div>
                <div>~{listing.poster.avgResponseHours}h average response</div>
              </div>
            </div>


            <Separator className="my-6" />

            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              What's included
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {listing.appliances.map((group) => (
                <div key={group.group} className="rounded-2xl border bg-surface p-4">
                  <div className="text-sm font-semibold">{group.group}</div>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <Separator className="my-6" />

            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Commute to {listing.school}
            </h3>
            <div className="mt-3">
              <RouteMap listing={listing} />
            </div>
          </div>

          {/* Right: activity + inquiry flow */}
          <div className="border-t bg-surface p-6 lg:border-l lg:border-t-0">
            <div className="sticky top-0 space-y-5">
              <div className="rounded-2xl border bg-card p-4">
                <h3 className="text-sm font-semibold">Listing activity</h3>
                <div className="mt-4">
                  <StatusBars stats={listing.stats} compact />
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">{copy.label}</h3>
                  {state.deadlineHours > 0 && state.stage !== "idle" && (
                    <Badge variant="secondary" className="rounded-full font-normal">
                      <Clock className="mr-1 h-3 w-3" />
                      {state.deadlineHours}h left
                    </Badge>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{copy.detail}</p>

                <div className="mt-4 space-y-3">
                  {state.stage === "idle" && (
                    <Button
                      className="w-full rounded-full"
                      size="lg"
                      onClick={() =>
                        onStateChange({ stage: "awaiting_poster", deadlineHours: 48 })
                      }
                    >
                      Inquire
                    </Button>
                  )}

                  {state.stage === "awaiting_poster" && (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 rounded-full"
                        onClick={() => onStateChange({ stage: "pick_time", deadlineHours: 48 })}
                      >
                        Simulate reply
                      </Button>
                      <Button
                        variant="ghost"
                        className="flex-1 rounded-full"
                        onClick={() => onStateChange({ stage: "expired", deadlineHours: 0 })}
                      >
                        Let it lapse
                      </Button>
                    </div>
                  )}

                  {state.stage === "pick_time" && (
                    <div className="space-y-2">
                      {listing.tourSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() =>
                            onStateChange({ stage: "awaiting_confirm", slot, deadlineHours: 24 })
                          }
                          className="flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-sm hover:border-primary hover:bg-primary/5"
                        >
                          <CalendarClock className="h-4 w-4 text-muted-foreground" />
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}

                  {state.stage === "awaiting_confirm" && (
                    <div className="space-y-2">
                      <div className="rounded-xl border bg-surface px-3 py-2 text-sm">
                        Requested: <span className="font-medium">{state.slot}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1 rounded-full"
                          onClick={() =>
                            onStateChange({
                              stage: "tour_confirmed",
                              slot: state.slot,
                              deadlineHours: 0,
                            })
                          }
                        >
                          Simulate confirm
                        </Button>
                        <Button
                          variant="ghost"
                          className="flex-1 rounded-full"
                          onClick={() => onStateChange({ stage: "expired", deadlineHours: 0 })}
                        >
                          Let it lapse
                        </Button>
                      </div>
                    </div>
                  )}

                  {state.stage === "tour_confirmed" && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-2.5 text-sm text-primary">
                        <CheckCircle2 className="h-4 w-4" />
                        Tour booked for {state.slot}
                      </div>
                      <Button
                        className="w-full rounded-full"
                        variant="outline"
                        onClick={() =>
                          onStateChange({ stage: "post_tour", slot: state.slot, deadlineHours: 48 })
                        }
                      >
                        Mark tour complete
                      </Button>
                    </div>
                  )}

                  {state.stage === "post_tour" && (
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 rounded-full"
                        onClick={() => onStateChange({ stage: "in_review", deadlineHours: 0 })}
                      >
                        Move to landlord review
                      </Button>
                      <Button
                        variant="ghost"
                        className="flex-1 rounded-full"
                        onClick={() => onStateChange({ stage: "passed", deadlineHours: 0 })}
                      >
                        Move on
                      </Button>
                    </div>
                  )}

                  {(state.stage === "in_review" ||
                    state.stage === "passed" ||
                    state.stage === "expired") && (
                    <Button
                      variant="outline"
                      className="w-full rounded-full"
                      onClick={() => onStateChange({ stage: "idle", deadlineHours: 0 })}
                    >
                      Reset this thread
                    </Button>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
