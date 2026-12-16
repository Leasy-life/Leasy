import { Bath, BedDouble, Footprints, Heart, MapPin, Ruler, ShieldCheck } from "lucide-react";
import type { Listing } from "@/lib/listings";
import { StatusBars } from "@/components/StatusBars";
import { Badge } from "@/components/ui/badge";
import { actions, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ListingCard({ listing, onOpen }: { listing: Listing; onOpen: () => void }) {
  const saved = useAppState((s) => s.shortlist.includes(listing.id));

  const applianceSummary = listing.appliances
    .map((g) => `${g.group}: ${g.items.slice(0, 2).join(", ")}`)
    .slice(0, 2);

  return (
    <div className="group relative transition-transform duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          actions.toggleShortlist(listing.id);
        }}
        aria-label={saved ? "Remove from group shortlist" : "Save to group shortlist"}
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 shadow-soft backdrop-blur"
      >
        <Heart className={cn("h-4 w-4", saved ? "fill-accent text-accent" : "text-muted-foreground")} />
      </button>

      <button onClick={onOpen} className="block w-full text-left">
        <div className="overflow-hidden rounded-2xl bg-muted">
          <img
            src={listing.photos[0]}
            alt={`${listing.title} — ${listing.roomType}`}
            loading="lazy"
            width={1280}
            height={896}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <div className="space-y-3 px-1 pt-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold">{listing.title}</h3>
              <p className="flex items-center gap-1 truncate text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {listing.distanceMiles} mi from {listing.school}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-base font-semibold">${listing.price.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">/month</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-4 w-4" />
              {listing.beds} bd
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-4 w-4" />
              {listing.baths} ba
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Ruler className="h-4 w-4" />
              {listing.sqft} sq ft
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Footprints className="h-4 w-4" />
              {listing.commute.walk} min
            </span>
          </div>

          <div className="space-y-0.5 text-sm text-muted-foreground">
            {applianceSummary.map((line) => (
              <p key={line} className="truncate">
                {line}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="rounded-full font-normal">
              {listing.propertyType}
            </Badge>
            <Badge variant="secondary" className="rounded-full font-normal">
              {listing.roomType}
            </Badge>
            {listing.poster.verifiedEmail && (
              <Badge className="rounded-full bg-primary/10 font-normal text-primary hover:bg-primary/10">
                <ShieldCheck className="mr-1 h-3 w-3" />
                Verified student
              </Badge>
            )}
            {listing.stats.landlordReview && (
              <Badge className="rounded-full bg-warning/20 font-normal text-foreground hover:bg-warning/20">
                Final landlord review
              </Badge>
            )}
          </div>

          <div className="rounded-2xl border bg-surface p-3">
            <StatusBars stats={listing.stats} />
          </div>
        </div>
      </button>
    </div>
  );
}
