import { useState } from "react";
import {
  Bath,
  BedDouble,
  Bike,
  Car,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  MapPin,
  Ruler,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBars } from "@/components/StatusBars";
import { standardTitle, type Listing, type ListingStatus } from "@/lib/listings";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<ListingStatus, { dot: string; text: string }> = {
  Open: { dot: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-400" },
  Touring: { dot: "bg-amber-400", text: "text-amber-700 dark:text-amber-400" },
  "In Final Review": { dot: "bg-red-500", text: "text-red-700 dark:text-red-400" },
};

function distanceTone(miles: number) {
  if (miles <= 0.6) return "text-emerald-700 dark:text-emerald-400";
  if (miles <= 1.2) return "text-amber-700 dark:text-amber-400";
  return "text-orange-700 dark:text-orange-400";
}

export function BrowseCard({
  listing,
  onOpen,
  onHover,
  highlighted,
}: {
  listing: Listing;
  onOpen: () => void;
  onHover?: (id: string | null) => void;
  highlighted?: boolean;
}) {
  const [photo, setPhoto] = useState(0);
  const status = STATUS_STYLE[listing.status];
  const count = listing.photos.length;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      onMouseEnter={() => onHover?.(listing.id)}
      onMouseLeave={() => onHover?.(null)}
      className={cn(
        "flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        highlighted && "ring-2 ring-primary",
      )}
    >
      {/* Photo carousel */}
      <div className="relative aspect-[16/10] bg-muted">
        <img
          src={listing.photos[photo]}
          alt={`${standardTitle(listing)} — photo ${photo + 1} of ${count}`}
          loading="lazy"
          width={1280}
          height={800}
          className="h-full w-full object-cover"
        />
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setPhoto((p) => (p - 1 + count) % count);
              }}
              className="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-soft"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setPhoto((p) => (p + 1) % count);
              }}
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-soft"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {listing.photos.map((p, i) => (
                <span
                  key={p}
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    i === photo ? "bg-card" : "bg-card/50",
                  )}
                />
              ))}
            </div>
          </>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1 text-xs font-medium shadow-soft">
          <span className={cn("h-2 w-2 rounded-full", status.dot)} />
          <span className={status.text}>{listing.status}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-base font-semibold leading-snug">{standardTitle(listing)}</h3>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" /> {listing.beds} bd
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4" /> {listing.baths} ba
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Ruler className="h-4 w-4" /> {listing.sqft} sq ft
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
            <DollarSign className="h-4 w-4" />
            {listing.price.toLocaleString()}/month
          </span>
        </div>

        <p className={cn("flex flex-wrap items-center gap-x-2 text-sm", distanceTone(listing.distanceMiles))}>
          <MapPin className="h-4 w-4" />
          <span className="font-medium">{listing.distanceMiles} mi</span>
          <span className="text-muted-foreground">
            <Bike className="mr-1 inline h-3.5 w-3.5" />
            {listing.commute.bike} min bike
          </span>
          <span className="text-muted-foreground">
            <Car className="mr-1 inline h-3.5 w-3.5" />
            {listing.commute.car} min car
          </span>
          <span className="text-muted-foreground">
            <Zap className="mr-1 inline h-3.5 w-3.5" />
            {listing.commute.scooter} min scooter
          </span>
        </p>

        <ul className="space-y-1 text-sm text-muted-foreground">
          {listing.appliances.map((group) => (
            <li key={group.group}>
              <span className="font-medium text-foreground">{group.group}:</span>{" "}
              {group.items.join(", ")}
            </li>
          ))}
        </ul>

        {listing.preferences.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {listing.preferences.slice(0, 4).map((p) => (
              <Badge key={p} variant="secondary" className="rounded-full font-normal">
                {p}
              </Badge>
            ))}
          </div>
        )}

        <div className="rounded-2xl border bg-surface p-3">
          <StatusBars stats={listing.stats} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="text-xs text-muted-foreground">
            Posted {listing.postedDaysAgo === 0 ? "today" : `${listing.postedDaysAgo}d ago`} ·{" "}
            {listing.school}
          </span>
          <Button className="rounded-full" onClick={onOpen}>
            View details
          </Button>
        </div>
      </div>
    </article>
  );
}
