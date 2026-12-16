import { useEffect, useRef } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import { CAMPUS_COORDS, type Listing } from "@/lib/listings";
import { cn } from "@/lib/utils";

type Props = {
  listings: Listing[];
  school: string;
  activeId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
};

/** Real street map (OpenStreetMap tiles via Leaflet). Loaded only in the browser. */
export function ListingsMap({ listings, school, activeId, onSelect, className }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Record<string, Marker>>({});
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;

  useEffect(() => {
    let disposed = false;
    let map: LeafletMap | null = null;

    (async () => {
      const L = (await import("leaflet")).default;
      if (disposed || !containerRef.current || mapRef.current) return;

      const campus = CAMPUS_COORDS[school] ?? CAMPUS_COORDS["UC Riverside"]!;
      map = L.map(containerRef.current, { scrollWheelZoom: true }).setView(
        [campus.lat, campus.lng],
        14,
      );
      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);
    })();

    return () => {
      disposed = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, [school]);

  // Draw campus + listing pins whenever the filtered set changes.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      const map = mapRef.current;
      if (cancelled || !map) return;

      Object.values(markersRef.current).forEach((m) => m.remove());
      markersRef.current = {};

      const campus = CAMPUS_COORDS[school] ?? CAMPUS_COORDS["UC Riverside"]!;
      const campusIcon = L.divIcon({
        className: "",
        html: `<div style="width:18px;height:18px;border-radius:9999px;background:#EF4444;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });
      const campusMarker = L.marker([campus.lat, campus.lng], { icon: campusIcon })
        .addTo(map)
        .bindPopup(`<strong>${school}</strong><br/>Campus`);
      markersRef.current["__campus"] = campusMarker;

      listings.forEach((listing) => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:16px;height:16px;border-radius:9999px;background:${
            listing.id === activeId ? "#3D42F5" : "#6D35F2"
          };border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        });
        const marker = L.marker([listing.coords.lat, listing.coords.lng], { icon })
          .addTo(map)
          .bindPopup(
            `<strong>$${listing.price.toLocaleString()}/mo</strong><br/>${listing.propertyType} · ${listing.beds} bd · ${listing.baths} ba<br/>${listing.distanceMiles} mi from ${listing.school}`,
          );
        marker.on("click", () => selectRef.current?.(listing.id));
        markersRef.current[listing.id] = marker;
      });

      const points: [number, number][] = [
        [campus.lat, campus.lng],
        ...listings.map((l) => [l.coords.lat, l.coords.lng] as [number, number]),
      ];
      if (points.length > 1) map.fitBounds(points, { padding: [48, 48], maxZoom: 15 });
    })();

    return () => {
      cancelled = true;
    };
  }, [listings, school, activeId]);

  return (
    <div
      ref={containerRef}
      role="application"
      aria-label={`Map of listings near ${school}`}
      className={cn("h-full w-full rounded-3xl border bg-muted", className)}
    />
  );
}
