import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { PREFERENCE_AREAS, matchesDealbreakers, matchesPreference, optionalMatchCount, preferenceKey, togglePreferenceSelection } from "./browse-preferences";

const listing = {
  appliances: [{ group: "Kitchen", items: ["Dishwasher", "Refrigerator"] }, { group: "Bedroom", items: ["Carpet", "Desk"] }],
  preferences: ["No Smoking", "In-Unit Laundry"] as ("No Smoking" | "In-Unit Laundry")[],
  roomType: "Private room" as const,
};

describe("Browse preferences", () => {
  test("includes all six requested areas and their exact options", () => {
    assert.deepEqual(PREFERENCE_AREAS.map((group) => group.area), ["Living Room", "Kitchen", "Bedroom", "Bathroom/Laundry", "General", "Lifestyle"]);
    assert.deepEqual(PREFERENCE_AREAS.map((group) => group.options.length), [4, 7, 9, 3, 18, 10]);
    assert.ok(PREFERENCE_AREAS[4].options.includes("Within 5 miles of EV Charging"));
    assert.deepEqual(PREFERENCE_AREAS[5].options, ["Male Only", "Female Only", "Co-ed", "Wheelchair Accessible", "Pet Friendly", "Non-Smoking", "Vegetarian", "Halal", "Kosher", "Vegan"]);
  });
  test("requires every selected dealbreaker", () => {
    assert.equal(matchesDealbreakers(listing, ["Kitchen:Dishwasher", "Bedroom:Desk"]), true);
    assert.equal(matchesDealbreakers(listing, ["Kitchen:Dishwasher", "General:Pool"]), false);
  });
  test("optional preferences count matches without requiring all", () => {
    assert.equal(optionalMatchCount(listing, ["Kitchen:Dishwasher", "General:Pool"]), 1);
    assert.equal(matchesDealbreakers(listing, []), true);
  });
  test("room-specific options do not match another room", () => {
    assert.equal(matchesPreference(listing, preferenceKey("Bedroom", "Carpet")), true);
    assert.equal(matchesPreference(listing, preferenceKey("Living Room", "Carpet")), false);
  });
  test("existing amenity names match the new choices", () => {
    assert.equal(matchesPreference(listing, "Kitchen:Fridge"), true);
    assert.equal(matchesPreference(listing, "Lifestyle:Non-Smoking"), true);
    assert.equal(matchesPreference(listing, "Bathroom/Laundry:In-unit Washer & Dryer"), true);
  });
  test("multiple selections are supported and a choice belongs to only one priority", () => {
    const current = { dealbreakers: [preferenceKey("Kitchen", "Dishwasher")], optional: [preferenceKey("Bedroom", "Desk")] };
    const next = togglePreferenceSelection(current, "dealbreakers", "Bedroom:Desk");
    assert.deepEqual(next.dealbreakers, ["Kitchen:Dishwasher", "Bedroom:Desk"]);
    assert.deepEqual(next.optional, []);
    assert.deepEqual(togglePreferenceSelection(next, "dealbreakers", "Bedroom:Desk").dealbreakers, ["Kitchen:Dishwasher"]);
  });
});