import type { Listing } from "@/lib/listings";
import { cn } from "@/lib/utils";

type Props = {
  stats: Listing["stats"];
  compact?: boolean;
};

function Bar({
  label,
  value,
  max,
  caption,
  tone,
}: {
  label: string;
  value: number;
  max: number;
  caption: string;
  tone: "primary" | "accent" | "warning";
}) {
  const pct = Math.max(4, Math.min(100, Math.round((value / Math.max(1, max)) * 100)));
  const toneClass =
    tone === "primary" ? "bg-primary" : tone === "accent" ? "bg-accent" : "bg-warning";

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <span className="text-xs font-semibold text-foreground">{caption}</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all duration-500", toneClass)}
          style={{ width: `${value === 0 ? 0 : pct}%` }}
        />
      </div>
    </div>
  );
}

export function StatusBars({ stats, compact = false }: Props) {
  // Seekers currently sitting in landlord review for this listing.
  const inReview = stats.landlordReview
    ? Math.max(1, Math.round((stats.reviewProgress / 100) * Math.max(1, stats.toursBooked)))
    : 0;

  return (
    <div className={cn("grid gap-3", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3")}>
      <Bar
        label="Inquiries · past 7 days"
        value={stats.inquiriesThisWeek}
        max={stats.inquiryCap}
        caption={`${stats.inquiriesThisWeek}`}
        tone="primary"
      />
      <Bar
        label="Tours · past 7 days"
        value={stats.toursBooked}
        max={stats.tourCap}
        caption={`${stats.toursBooked}`}
        tone="accent"
      />
      <Bar
        label="In landlord review"
        value={inReview}
        max={Math.max(1, stats.tourCap)}
        caption={`${inReview}`}
        tone="warning"
      />
    </div>
  );
}
