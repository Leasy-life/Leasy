import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Heart, MapPin } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { STAGE_COPY } from "@/lib/inquiry";
import { LISTINGS } from "@/lib/listings";
import { actions, listingById, useAppState } from "@/lib/store";

export const Route = createFileRoute("/inquiries")({
  head: () => ({
    meta: [
      { title: "My inquiries — Leasy" },
      {
        name: "description",
        content:
          "Track every sublease you have contacted: response clocks, booked tours, landlord reviews, and your shared group shortlist.",
      },
      { property: "og:title", content: "My inquiries — Leasy" },
      {
        property: "og:description",
        content: "One board for every lease you are touring, reviewing, or waiting on.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: InquiriesPage,
});

function InquiriesPage() {
  const threads = useAppState((s) => s.threads);
  const shortlist = useAppState((s) => s.shortlist);

  const rows = Object.entries(threads)
    .map(([id, state]) => ({ listing: listingById(id), state }))
    .filter((r) => r.listing);

  const counts = {
    touring: rows.filter((r) => ["awaiting_confirm", "tour_confirmed"].includes(r.state.stage)).length,
    review: rows.filter((r) => r.state.stage === "in_review").length,
    waiting: rows.filter((r) => r.state.stage === "awaiting_poster").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-7xl px-6 pb-20">
        <section className="pt-10">
          <h1 className="text-3xl leading-tight sm:text-4xl">Your search, in one status board.</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Posters see the same clocks you do, so nothing goes quiet without consequences.
          </p>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat label="Waiting on a poster" value={counts.waiting} />
          <Stat label="Tours in motion" value={counts.touring} />
          <Stat label="In landlord review" value={counts.review} />
        </section>

        <section className="mt-10">
          <h2 className="text-lg">Active threads</h2>
          {rows.length === 0 ? (
            <div className="mt-4 rounded-3xl border border-dashed bg-surface px-6 py-14 text-center">
              <p className="text-base font-medium">You haven’t inquired anywhere yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Open a listing and press Inquire to start a 48-hour response clock.
              </p>
              <Button asChild className="mt-5 rounded-full">
                <Link to="/browse">Browse homes</Link>
              </Button>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {rows.map(({ listing, state }) => (
                <li
                  key={listing!.id}
                  className="flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-4"
                >
                  <img
                    src={listing!.photos[0]}
                    alt=""
                    width={160}
                    height={120}
                    className="h-16 w-20 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{listing!.title}</div>
                    <div className="truncate text-sm text-muted-foreground">
                      {listing!.approxArea} · ${listing!.price.toLocaleString()}/mo
                    </div>
                  </div>
                  <div className="min-w-48 flex-1">
                    <div className="text-sm font-medium">{STAGE_COPY[state.stage].label}</div>
                    <div className="text-xs text-muted-foreground">
                      {STAGE_COPY[state.stage].detail}
                    </div>
                  </div>
                  {state.deadlineHours > 0 && (
                    <Badge variant="secondary" className="rounded-full font-normal">
                      <Clock className="mr-1 h-3 w-3" />
                      {state.deadlineHours}h left
                    </Badge>
                  )}
                  <Button asChild variant="outline" size="sm" className="rounded-full">
                    <Link to="/browse" search={{ open: listing!.id }}>
                      Open
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12">
          <h2 className="text-lg">Group shortlist</h2>
          <p className="text-sm text-muted-foreground">Saved homes everyone in your group can see.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LISTINGS.filter((l) => shortlist.includes(l.id)).map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-2xl border bg-card p-3">
                <img
                  src={l.photos[0]}
                  alt=""
                  width={160}
                  height={120}
                  className="h-14 w-16 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{l.title}</div>
                  <div className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {l.approxArea}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label="Remove from shortlist"
                  onClick={() => actions.toggleShortlist(l.id)}
                >
                  <Heart className="h-4 w-4 fill-accent text-accent" />
                </Button>
              </div>
            ))}
            {shortlist.length === 0 && (
              <p className="text-sm text-muted-foreground">Nothing saved yet.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <div className="text-3xl font-semibold">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
