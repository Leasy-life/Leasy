import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { List, Map as MapIcon } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { ListingDetail } from "@/components/ListingDetail";
import { BrowseCard } from "@/components/browse/BrowseCard";
import { ListingsMap } from "@/components/browse/ListingsMap";
import {
  DEFAULT_BROWSE_FILTERS,
  FilterBoard,
  PRICE_MAX,
  PRICE_MIN,
  type BrowseFilters,
} from "@/components/browse/FilterBoard";
import { LISTINGS, type Listing } from "@/lib/listings";
import { matchesDealbreakers, optionalMatchCount } from "@/lib/browse-preferences";
import type { InquiryState } from "@/lib/inquiry";
import { actions, useAppState } from "@/lib/store";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type IndexSearch = { open?: string };

export const Route = createFileRoute("/browse")({
  validateSearch: (search: Record<string, unknown>): IndexSearch =>
    typeof search["open"] === "string" ? { open: search["open"] } : {},
  head: () => ({
    meta: [
      { title: "Browse Student Housing Near Campus — Leasy" },
      {
        name: "description",
        content:
          "Filter verified student subleases and leases by school, type, rent, group size and amenities, with real commute times and a live campus map.",
      },
      { property: "og:title", content: "Browse Student Housing Near Campus — Leasy" },
      {
        property: "og:description",
        content:
          "Verified listings, real commute times, and live filtering across California campuses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Browse,
});

type SortKey = "distance" | "timeline" | "size";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "distance", label: "Distance from campus" },
  { value: "timeline", label: "Timeline status (newest)" },
  { value: "size", label: "Room size (largest)" },
];

function countActive(f: BrowseFilters) {
  let n = 0;
  if (f.school !== "All Schools") n++;
  n += f.types.length;
  if (f.priceRange[0] !== PRICE_MIN || f.priceRange[1] !== PRICE_MAX) n++;
  if (f.groupSize !== "any") n++;
  n += f.dealbreakers.length + f.optional.length;
  return n;
}

function Browse() {
  const { open } = Route.useSearch();
  const group = useAppState((s) => s.group);
  const threads = useAppState((s) => s.threads);

  const [filters, setFilters] = useState<BrowseFilters>(DEFAULT_BROWSE_FILTERS);
  const [sort, setSort] = useState<SortKey>("distance");
  const [view, setView] = useState<"list" | "map">("list");
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) setOpenId(open);
  }, [open]);

  // Brief loading state so filter changes feel responsive rather than jumpy.
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 220);
    return () => clearTimeout(t);
  }, [filters, sort]);

  const savedGroups = useMemo(
    () => [
      {
        id: "mine",
        name: group.name,
        size: group.members.filter((m) => m.status === "joined").length,
      },
    ],
    [group],
  );

  const results = useMemo(() => {
    const groupSize =
      filters.groupSize === "any"
        ? 0
        : filters.groupSize.startsWith("group:")
          ? (savedGroups.find((g) => `group:${g.id}` === filters.groupSize)?.size ?? 0)
          : Number(filters.groupSize);

    const list = LISTINGS.filter((l) => {
      if (filters.school !== "All Schools" && l.school !== filters.school) return false;
      if (filters.types.length > 0 && !filters.types.includes(l.propertyType)) return false;
      if (l.price < filters.priceRange[0] || l.price > filters.priceRange[1]) return false;
      if (groupSize > 0 && l.capacity < groupSize) return false;
      if (!matchesDealbreakers(l, filters.dealbreakers)) return false;
      return true;
    });

    return list.sort((a, b) => {
      const preferenceDifference = optionalMatchCount(b, filters.optional) - optionalMatchCount(a, filters.optional);
      if (preferenceDifference !== 0) return preferenceDifference;
      if (sort === "distance") return a.distanceMiles - b.distanceMiles;
      if (sort === "timeline") return a.postedDaysAgo - b.postedDaysAgo;
      return b.sqft - a.sqft;
    });
  }, [filters, sort, savedGroups]);

  const mapSchool = filters.school === "All Schools" ? (results[0]?.school ?? "UC Riverside") : filters.school;

  const openListing: Listing | null = LISTINGS.find((l) => l.id === openId) ?? null;
  const openState: InquiryState = openId
    ? (threads[openId] ?? { stage: "idle", deadlineHours: 0 })
    : { stage: "idle", deadlineHours: 0 };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <section className="pt-8">
          <h1 className="text-2xl sm:text-3xl">Browse rooms near campus</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Verified student posters, real commute times, and live listing status.
          </p>
        </section>

        <section className="mt-5">
          <FilterBoard
            value={filters}
            onChange={setFilters}
            savedGroups={savedGroups}
            activeCount={countActive(filters)}
          />
        </section>

        <section className="mt-8">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
            <h2 className="min-w-0 truncate text-lg">
              Showing {results.length} {results.length === 1 ? "listing" : "listings"}
            </h2>
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex rounded-full border bg-card p-1">
                <button
                  type="button"
                  aria-pressed={view === "list"}
                  onClick={() => setView("list")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm",
                    view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                  )}
                >
                  <List className="h-4 w-4" /> List
                </button>
                <button
                  type="button"
                  aria-pressed={view === "map"}
                  onClick={() => setView("map")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm",
                    view === "map" ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                  )}
                >
                  <MapIcon className="h-4 w-4" /> Map
                </button>
              </div>
              <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                <SelectTrigger className="h-10 w-[220px] rounded-full bg-card" aria-label="Sort by">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORTS.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed bg-surface px-6 py-16 text-center">
              <p className="text-base font-medium">No listings match your filters.</p>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search.</p>
            </div>
          ) : loading ? (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[430px] rounded-3xl" />
              ))}
            </div>
          ) : view === "list" ? (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {results.map((listing) => (
                <BrowseCard
                  key={listing.id}
                  listing={listing}
                  onOpen={() => setOpenId(listing.id)}
                  onHover={setHoveredId}
                  highlighted={hoveredId === listing.id}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <div className="h-[420px] overflow-hidden rounded-3xl lg:h-[680px]">
                <ListingsMap
                  listings={results}
                  school={mapSchool}
                  activeId={hoveredId}
                  onSelect={(id) => setHoveredId(id)}
                />
              </div>
              <div className="max-h-[680px] space-y-3 overflow-y-auto pr-1">
                {results.map((listing) => (
                  <button
                    key={listing.id}
                    onClick={() => setOpenId(listing.id)}
                    onMouseEnter={() => setHoveredId(listing.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={cn(
                      "flex w-full gap-3 rounded-2xl border bg-card p-3 text-left transition-colors hover:border-primary/50",
                      hoveredId === listing.id && "border-primary ring-2 ring-primary/30",
                    )}
                  >
                    <img
                      src={listing.photos[0]}
                      alt={listing.title}
                      loading="lazy"
                      className="h-20 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {listing.propertyType} · {listing.roomType}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ${listing.price.toLocaleString()}/mo · {listing.beds} bd ·{" "}
                        {listing.baths} ba
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {listing.distanceMiles} mi · {listing.status}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <ListingDetail
        listing={openListing}
        state={openState}
        onStateChange={(next) => openId && actions.setThread(openId, next)}
        onClose={() => setOpenId(null)}
      />
    </div>
  );
}
