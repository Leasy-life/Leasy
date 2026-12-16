import type { Listing } from "@/lib/listings";

export const PREFERENCE_AREAS = [
  { area: "Living Room", options: ["Furnished", "Carpet", "Wood", "Tile"] },
  { area: "Kitchen", options: ["Dishwasher", "Gas Stove", "Electric Stove", "Fridge", "Oven", "Fan", "Sink Garbage Disposal"] },
  { area: "Bedroom", options: ["Master", "Carpet", "Hard Floor", "Bed Frame", "Closet", "Mattress", "Desk", "Ceiling Fan", "Window"] },
  { area: "Bathroom/Laundry", options: ["Shared Bathroom", "Own Bathroom", "In-unit Washer & Dryer"] },
  { area: "General", options: ["A/C", "Parking", "Fireplace", "Pool", "Backyard", "Garage", "Basement", "EV Charger", "Within 5 miles of EV Charging", "Trash Service", "Trash Disposal", "Balcony", "Elevator", "Bike Rack", "Gated", "Gym", "Gardening Service", "Cleaners"] },
  { area: "Lifestyle", options: ["Male Only", "Female Only", "Co-ed", "Wheelchair Accessible", "Pet Friendly", "Non-Smoking", "Vegetarian", "Halal", "Kosher", "Vegan"] },
] as const;

export type PreferenceKey = `${(typeof PREFERENCE_AREAS)[number]["area"]}:${string}`;
export const preferenceKey = (area: (typeof PREFERENCE_AREAS)[number]["area"], option: string): PreferenceKey => `${area}:${option}`;

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const ALIASES: Record<string, string[]> = {
  Fridge: ["Refrigerator"],
  "Sink Garbage Disposal": ["Disposal", "Garbage disposal"],
  "In-unit Washer & Dryer": ["In-unit washer/dryer", "Washer/dryer in unit", "In-Unit Laundry"],
  "Own Bathroom": ["Private Bathroom", "Private bath", "Ensuite"],
  Master: ["Master Bedroom", "Master w/ bath"],
  "A/C": ["AC", "Central AC", "Air conditioning"],
  Parking: ["Parking Included", "Parking spot"],
  "Bike Rack": ["Bike storage"],
  "Non-Smoking": ["No Smoking"],
  Furnished: ["Furnished common areas"],
  "Male Only": ["Males only", "Men only", "All male"],
  "Female Only": ["Females only", "Women only", "All female"],
  "Co-ed": ["Coed", "Mixed gender"],
};

type PreferenceListing = Pick<Listing, "appliances" | "preferences" | "roomType">;

export function matchesPreference(listing: PreferenceListing, key: PreferenceKey): boolean {
  const [area, option] = key.split(":");
  if (!area || !option) return false;
  const candidates = [option, ...(ALIASES[option] ?? [])].map(normalize);
  const areaGroups = area === "Bathroom/Laundry" ? ["Bathroom", "Laundry"] : [area];
  const items = listing.appliances
    .filter((group) => area === "General" || areaGroups.some((name) => normalize(name) === normalize(group.group)))
    .flatMap((group) => group.items);
  // Legacy listing tags describe whole-property amenities, not room-specific flooring.
  const tags = ["General", "Lifestyle", "Bathroom/Laundry"].includes(area) || option === "Furnished" || option === "Master"
    ? [...listing.preferences, ...(option === "Master" ? [listing.roomType] : [])]
    : [];
  return [...items, ...tags].some((item) => candidates.includes(normalize(item)));
}

export function matchesDealbreakers(listing: PreferenceListing, keys: PreferenceKey[]): boolean {
  return keys.every((key) => matchesPreference(listing, key));
}

export function optionalMatchCount(listing: PreferenceListing, keys: PreferenceKey[]): number {
  return keys.filter((key) => matchesPreference(listing, key)).length;
}

export function togglePreferenceSelection(
  current: { dealbreakers: PreferenceKey[]; optional: PreferenceKey[] },
  kind: "dealbreakers" | "optional",
  key: PreferenceKey,
) {
  const other = kind === "dealbreakers" ? "optional" : "dealbreakers";
  return {
    ...current,
    [kind]: current[kind].includes(key) ? current[kind].filter((item) => item !== key) : [...current[kind], key],
    [other]: current[other].filter((item) => item !== key),
  };
}