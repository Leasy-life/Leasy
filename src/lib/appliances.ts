/** Catalog a poster picks from, so listings stay consistent and complete. */
export const APPLIANCE_CATALOG: { area: string; items: string[] }[] = [
  {
    area: "Kitchen",
    items: [
      "Gas stove",
      "Electric stove",
      "Oven",
      "Fridge",
      "Freezer",
      "Dishwasher",
      "Microwave",
      "Disposal",
      "Toaster oven",
    ],
  },
  {
    area: "Bedroom",
    items: ["Bed frame", "Mattress", "Desk", "Desk chair", "Closet", "Dresser", "Blackout blinds"],
  },
  {
    area: "Laundry",
    items: ["Washer/dryer in unit", "Shared laundry in building", "Laundromat within 2 blocks"],
  },
  {
    area: "Comfort",
    items: ["Central AC", "Heat pump", "Ceiling fan", "Smart thermostat", "Double-pane windows"],
  },
  {
    area: "Building & extras",
    items: ["Parking spot", "Bike storage", "Backyard", "Furnished common areas", "Elevator"],
  },
];
