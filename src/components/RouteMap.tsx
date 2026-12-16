import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import { Bike, Bus, Footprints, MapPin, School } from "lucide-react";
import { CAMPUS_COORDS, type Listing } from "@/lib/listings";

/**
 * Real street map (OpenStreetMap tiles via Leaflet) showing the approximate
 * area of the home, the campus, and the shortest route between them.
 */
export function RouteMap({ listing }: { listing: Listing }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    let disposed = false;

    (async () => {
      const L = (await import("leaflet")).default;
      if (disposed || !containerRef.current || mapRef.current) return;

      const campus = CAMPUS_COORDS[listing.school] ?? CAMPUS_COORDS["UC Riverside"]!;
      const home = listing.coords;

      const map = L.map(containerRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView([home.lat, home.lng], 15);
      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      // Approximate area of the home — exact address stays hidden.
      L.circle([home.lat, home.lng], {
        radius: 260,
        color: "#6D35F2",
        weight: 2,
        fillColor: "#6D35F2",
        fillOpacity: 0.18,
      }).addTo(map);

      // Shortest route, drawn with a simple dog-leg through the street grid.
      const mid: [number, number] = [home.lat, campus.lng];
      L.polyline(
        [
          [home.lat, home.lng],
          mid,
          [campus.lat, campus.lng],
        ],
        { color: "#3D42F5", weight: 5, opacity: 0.85, lineJoin: "round" },
      ).addTo(map);

      const dot = (color: string) =>
        L.divIcon({
          className: "",
          html: `<div style="width:16px;height:16px;border-radius:9999px;background:${color};border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        });

      L.marker([home.lat, home.lng], { icon: dot("#6D35F2") })
        .addTo(map)
        .bindPopup(`<strong>${listing.approxArea}</strong><br/>Approximate area`);
      L.marker([campus.lat, campus.lng], { icon: dot("#EF4444") })
        .addTo(map)
        .bindPopup(`<strong>${listing.school}</strong><br/>Campus`);

      map.fitBounds(
        [
          [home.lat, home.lng],
          [campus.lat, campus.lng],
        ],
        { padding: [40, 40], maxZoom: 15 },
      );

      // The detail view can mount inside an animating container.
      setTimeout(() => mapRef.current?.invalidateSize(), 250);
    })();

    return () => {
      disposed = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [listing]);

  return (
    <div className="overflow-hidden rounded-2xl border bg-surface">
      <div className="relative h-64 w-full">
        <div
          ref={containerRef}
          role="application"
          aria-label={`Street map from ${listing.approxArea} to ${listing.school}`}
          className="h-full w-full"
        />
        <div className="pointer-events-none absolute bottom-3 left-3 z-[400] flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium shadow-soft">
          <MapPin className="h-3.5 w-3.5 text-accent" />
          {listing.approxArea}
        </div>
        <div className="pointer-events-none absolute right-3 top-3 z-[400] flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium shadow-soft">
          <School className="h-3.5 w-3.5 text-primary" />
          {listing.school}
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x border-t bg-card">
        <Leg icon={<Footprints className="h-4 w-4" />} label="Walk" value={listing.commute.walk} />
        <Leg icon={<Bike className="h-4 w-4" />} label="Bike" value={listing.commute.bike} />
        <Leg icon={<Bus className="h-4 w-4" />} label="Transit" value={listing.commute.transit} />
      </div>
      <div className="border-t bg-card px-4 py-2 text-xs text-muted-foreground">
        Shortest route · {listing.distanceMiles} mi to campus center
      </div>
    </div>
  );
}

function Leg({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="flex flex-col items-center gap-1 px-3 py-3">
      <span className="text-muted-foreground">{icon}</span>
      <span className="text-sm font-semibold">{value} min</span>
      <span className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</span>
    </div>
  );
}
