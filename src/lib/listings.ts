import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";
import room4 from "@/assets/room-4.jpg";
import room5 from "@/assets/room-5.jpg";
import room6 from "@/assets/room-6.jpg";

/** Leasy is launching with UC Riverside. */
export const SCHOOLS = ["UC Riverside"] as const;

export type Coords = { lat: number; lng: number };

/** Campus reference point used as the map anchor. */
export const CAMPUS_COORDS: Record<string, Coords> = {
  "UC Riverside": { lat: 33.9737, lng: -117.3281 },
};

export const ROOM_TYPES = [
  "Private room",
  "Shared room",
  "Entire unit",
  "Studio",
  "Master w/ bath",
] as const;

export type RoomType = (typeof ROOM_TYPES)[number];

export const PROPERTY_TYPES = ["House", "Apartment", "Room", "Co-living"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const PREFERENCES = [
  "Master Bedroom",
  "Pet Friendly",
  "No Smoking",
  "Private Bathroom",
  "In-Unit Laundry",
  "Furnished",
  "Utilities Included",
  "Parking Included",
  "Walking Distance to Campus",
  "Wheelchair Accessible",
] as const;
export type Preference = (typeof PREFERENCES)[number];

export type ApplianceGroup = {
  group: string;
  items: string[];
};

export type Poster = {
  name: string;
  program: string;
  emailDomain: string;
  verifiedEmail: boolean;
  languages: string[];
  responseRatePct: number;
  avgResponseHours: number;
};

export type ListingStatus = "Open" | "Touring" | "In Final Review";


export type Listing = {
  id: string;
  title: string;
  address: string;
  school: string;
  approxArea: string;
  coords: Coords;
  propertyType: PropertyType;
  poster: Poster;
  roomType: RoomType;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  capacity: number;
  term: string;
  photos: string[];
  appliances: ApplianceGroup[];
  commute: {
    walk: number;
    bike: number;
    transit: number;
    car: number;
    scooter: number;
  };
  distanceMiles: number;
  preferences: Preference[];
  status: ListingStatus;
  postedDaysAgo: number;
  stats: {
    inquiriesThisWeek: number;
    inquiryCap: number;
    toursBooked: number;
    tourCap: number;
    landlordReview: boolean;
    reviewProgress: number;
  };
  tourSlots: string[];
  verified: boolean;
};

/** "House for 4 people - Master Bedroom" */
export function standardTitle(listing: Listing) {
  const people = `${listing.capacity} ${listing.capacity === 1 ? "person" : "people"}`;
  return `${listing.propertyType} for ${people} - ${listing.roomType}`;
}

export const LISTINGS: Listing[] = [
  {
    id: "l1",
    title: "Sunny private room near University Ave",
    address: "3200 University Ave",
    school: "UC Riverside",
    approxArea: "University Ave & Canyon Crest Dr",
    coords: { lat: 33.9755, lng: -117.3265 },
    propertyType: "House",
    poster: {
      name: "Maya Okonjo",
      program: "Psychology '26",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English", "Yoruba"],
      responseRatePct: 96,
      avgResponseHours: 6,
    },
    roomType: "Private room",
    price: 850,
    beds: 1,
    baths: 1,
    sqft: 180,
    capacity: 1,
    term: "Jun – Aug sublease",
    photos: [room1, room3, room5, room2],
    appliances: [
      { group: "Kitchen", items: ["Dishwasher", "Refrigerator", "Gas stove", "Microwave"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet"] },
      { group: "Laundry", items: ["In-unit washer/dryer"] },
      { group: "Living room", items: ["Sofa", "Dining table", "TV"] },
    ],
    commute: { walk: 12, bike: 5, transit: 8, car: 4, scooter: 7 },
    distanceMiles: 0.6,
    preferences: ["No Smoking", "In-Unit Laundry", "Walking Distance to Campus", "Furnished"],
    status: "In Final Review",
    postedDaysAgo: 12,
    stats: {
      inquiriesThisWeek: 9,
      inquiryCap: 15,
      toursBooked: 4,
      tourCap: 6,
      landlordReview: true,
      reviewProgress: 80,
    },
    tourSlots: ["Fri 10:00 AM", "Fri 4:30 PM", "Sat 11:00 AM", "Sun 1:00 PM"],
    verified: true,
  },
  {
    id: "l2",
    title: "2 rooms in a 5-bed house",
    address: "2800 Canyon Crest Dr",
    school: "UC Riverside",
    approxArea: "Canyon Crest Dr & Linden St",
    coords: { lat: 33.971, lng: -117.33 },
    propertyType: "House",
    poster: {
      name: "Daniel Reyes",
      program: "Civil Engineering '25",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English", "Spanish"],
      responseRatePct: 88,
      avgResponseHours: 11,
    },
    roomType: "Shared room",
    price: 720,
    beds: 2,
    baths: 2,
    sqft: 310,
    capacity: 2,
    term: "12-month lease",
    photos: [room2, room4, room3, room6],
    appliances: [
      { group: "Kitchen", items: ["Refrigerator", "Electric stove", "Microwave"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet"] },
      { group: "Laundry", items: ["Shared laundry in basement"] },
      { group: "Living room", items: ["Sofa", "Dining table"] },
    ],
    commute: { walk: 9, bike: 4, transit: 6, car: 3, scooter: 5 },
    distanceMiles: 0.4,
    preferences: ["Pet Friendly", "No Smoking", "Walking Distance to Campus", "Parking Included"],
    status: "Touring",
    postedDaysAgo: 5,
    stats: {
      inquiriesThisWeek: 14,
      inquiryCap: 15,
      toursBooked: 5,
      tourCap: 6,
      landlordReview: false,
      reviewProgress: 25,
    },
    tourSlots: ["Thu 3:00 PM", "Sat 9:30 AM", "Sat 2:00 PM"],
    verified: true,
  },
  {
    id: "l3",
    title: "Quiet studio near the Botanic Gardens",
    address: "1200 Linden St",
    school: "UC Riverside",
    approxArea: "Linden St & Blaine St",
    coords: { lat: 33.978, lng: -117.324 },
    propertyType: "Apartment",
    poster: {
      name: "Sophie Lin",
      program: "Public Policy '26",
      emailDomain: "ucr.edu",
      verifiedEmail: false,
      languages: ["English", "Mandarin"],
      responseRatePct: 72,
      avgResponseHours: 22,
    },
    roomType: "Studio",
    price: 1150,
    beds: 1,
    baths: 1,
    sqft: 400,
    capacity: 1,
    term: "Sept start, 10-month",
    photos: [room6, room5, room1, room3],
    appliances: [
      { group: "Kitchen", items: ["Dishwasher", "Refrigerator", "Induction cooktop"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet"] },
      { group: "Laundry", items: ["In-unit washer/dryer"] },
    ],
    commute: { walk: 7, bike: 3, transit: 5, car: 3, scooter: 4 },
    distanceMiles: 0.3,
    preferences: [
      "Private Bathroom",
      "In-Unit Laundry",
      "No Smoking",
      "Utilities Included",
      "Walking Distance to Campus",
    ],
    status: "Open",
    postedDaysAgo: 2,
    stats: {
      inquiriesThisWeek: 4,
      inquiryCap: 15,
      toursBooked: 1,
      tourCap: 6,
      landlordReview: false,
      reviewProgress: 10,
    },
    tourSlots: ["Wed 5:00 PM", "Fri 12:00 PM", "Sun 4:00 PM"],
    verified: false,
  },
  {
    id: "l4",
    title: "Master bedroom, full house share",
    address: "1500 Iowa Ave",
    school: "UC Riverside",
    approxArea: "Iowa Ave & Watkins Dr",
    coords: { lat: 33.965, lng: -117.335 },
    propertyType: "House",
    poster: {
      name: "Arjun Mehta",
      program: "Data Science '26",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English", "Hindi"],
      responseRatePct: 94,
      avgResponseHours: 8,
    },
    roomType: "Master w/ bath",
    price: 950,
    beds: 1,
    baths: 1,
    sqft: 250,
    capacity: 2,
    term: "Jan – Dec lease",
    photos: [room4, room1, room2, room5],
    appliances: [
      { group: "Kitchen", items: ["Dishwasher", "Refrigerator", "Gas stove", "Oven"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet (private)"] },
      { group: "Laundry", items: ["In-unit washer/dryer"] },
      { group: "Living room", items: ["Sofa", "Dining table", "TV", "TV stand"] },
    ],
    commute: { walk: 20, bike: 7, transit: 11, car: 5, scooter: 10 },
    distanceMiles: 1.0,
    preferences: [
      "Master Bedroom",
      "Private Bathroom",
      "In-Unit Laundry",
      "Parking Included",
      "No Smoking",
    ],
    status: "In Final Review",
    postedDaysAgo: 21,
    stats: {
      inquiriesThisWeek: 7,
      inquiryCap: 15,
      toursBooked: 3,
      tourCap: 6,
      landlordReview: true,
      reviewProgress: 60,
    },
    tourSlots: ["Thu 1:00 PM", "Fri 6:00 PM", "Sat 10:30 AM", "Sun 11:00 AM"],
    verified: true,
  },
  {
    id: "l5",
    title: "Whole 3-bed flat for a group",
    address: "900 Watkins Dr",
    school: "UC Riverside",
    approxArea: "Watkins Dr & Chicago Ave",
    coords: { lat: 33.982, lng: -117.32 },
    propertyType: "Apartment",
    poster: {
      name: "Chloe Bennett",
      program: "Architecture M.Arch",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English"],
      responseRatePct: 91,
      avgResponseHours: 9,
    },
    roomType: "Entire unit",
    price: 2800,
    beds: 3,
    baths: 2,
    sqft: 1100,
    capacity: 4,
    term: "Aug – Aug lease",
    photos: [room3, room2, room4, room6],
    appliances: [
      {
        group: "Kitchen",
        items: ["Dishwasher", "Refrigerator", "Gas stove", "Microwave", "Disposal"],
      },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet"] },
      { group: "Laundry", items: ["In-unit washer/dryer"] },
      { group: "Living room", items: ["Sofa", "Dining table", "TV"] },
    ],
    commute: { walk: 14, bike: 6, transit: 9, car: 4, scooter: 8 },
    distanceMiles: 0.7,
    preferences: [
      "In-Unit Laundry",
      "Furnished",
      "Utilities Included",
      "Walking Distance to Campus",
      "Wheelchair Accessible",
    ],
    status: "Open",
    postedDaysAgo: 30,
    stats: {
      inquiriesThisWeek: 11,
      inquiryCap: 15,
      toursBooked: 6,
      tourCap: 6,
      landlordReview: true,
      reviewProgress: 95,
    },
    tourSlots: ["Fri 9:00 AM", "Sat 1:00 PM", "Sun 3:30 PM"],
    verified: true,
  },
  {
    id: "l6",
    title: "Summer sublet, furnished room",
    address: "2200 Chicago Ave",
    school: "UC Riverside",
    approxArea: "Chicago Ave & Central Ave",
    coords: { lat: 33.968, lng: -117.34 },
    propertyType: "Co-living",
    poster: {
      name: "Yuki Tanaka",
      program: "Computer Science '27",
      emailDomain: "ucr.edu",
      verifiedEmail: false,
      languages: ["English", "Japanese"],
      responseRatePct: 64,
      avgResponseHours: 30,
    },
    roomType: "Private room",
    price: 780,
    beds: 1,
    baths: 2,
    sqft: 160,
    capacity: 1,
    term: "May – Aug sublease",
    photos: [room5, room6, room1, room4],
    appliances: [
      { group: "Kitchen", items: ["Shared - Refrigerator", "Microwave", "Toaster oven"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet (private)"] },
      { group: "Laundry", items: ["Laundry on floor"] },
    ],
    commute: { walk: 16, bike: 6, transit: 10, car: 4, scooter: 8 },
    distanceMiles: 0.9,
    preferences: ["Furnished", "Utilities Included", "No Smoking", "Walking Distance to Campus"],
    status: "Open",
    postedDaysAgo: 1,
    stats: {
      inquiriesThisWeek: 2,
      inquiryCap: 15,
      toursBooked: 1,
      tourCap: 6,
      landlordReview: false,
      reviewProgress: 5,
    },
    tourSlots: ["Wed 2:00 PM", "Thu 11:00 AM", "Sat 4:00 PM"],
    verified: false,
  },
  {
    id: "l7",
    title: "Room in Canyon Crest four-plex",
    address: "3500 Central Ave",
    school: "UC Riverside",
    approxArea: "Central Ave & Everton Dr",
    coords: { lat: 33.985, lng: -117.315 },
    propertyType: "Room",
    poster: {
      name: "Priya Raman",
      program: "Neuroscience '26",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English", "Tamil"],
      responseRatePct: 90,
      avgResponseHours: 7,
    },
    roomType: "Shared room",
    price: 680,
    beds: 1,
    baths: 1,
    sqft: 170,
    capacity: 2,
    term: "Sept – Jun lease",
    photos: [room2, room5, room3],
    appliances: [
      { group: "Kitchen", items: ["Shared - Dishwasher", "Microwave", "Refrigerator"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet"] },
      { group: "Laundry", items: ["Shared laundry in building"] },
    ],
    commute: { walk: 22, bike: 8, transit: 13, car: 6, scooter: 11 },
    distanceMiles: 1.2,
    preferences: ["Furnished", "No Smoking", "Walking Distance to Campus"],
    status: "Open",
    postedDaysAgo: 3,
    stats: {
      inquiriesThisWeek: 6,
      inquiryCap: 15,
      toursBooked: 2,
      tourCap: 6,
      landlordReview: false,
      reviewProgress: 15,
    },
    tourSlots: ["Fri 2:00 PM", "Sat 12:00 PM"],
    verified: true,
  },
  {
    id: "l8",
    title: "Co-living suite off Magnolia",
    address: "5200 Magnolia Ave",
    school: "UC Riverside",
    approxArea: "Magnolia Ave & Arlington Ave",
    coords: { lat: 33.96, lng: -117.345 },
    propertyType: "Co-living",
    poster: {
      name: "Diego Alvarez",
      program: "Film & TV MFA",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English", "Spanish"],
      responseRatePct: 83,
      avgResponseHours: 14,
    },
    roomType: "Private room",
    price: 1100,
    beds: 1,
    baths: 1,
    sqft: 210,
    capacity: 3,
    term: "Flexible monthly",
    photos: [room6, room1, room4],
    appliances: [
      { group: "Kitchen", items: ["Dishwasher", "Refrigerator", "Gas stove", "Microwave"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet (private)"] },
      { group: "Laundry", items: ["In-unit washer/dryer"] },
      { group: "Living room", items: ["Sofa", "Dining table", "TV", "TV stand"] },
    ],
    commute: { walk: 32, bike: 11, transit: 18, car: 8, scooter: 15 },
    distanceMiles: 1.6,
    preferences: [
      "Private Bathroom",
      "In-Unit Laundry",
      "Furnished",
      "Utilities Included",
      "Wheelchair Accessible",
    ],
    status: "Touring",
    postedDaysAgo: 8,
    stats: {
      inquiriesThisWeek: 10,
      inquiryCap: 15,
      toursBooked: 4,
      tourCap: 6,
      landlordReview: false,
      reviewProgress: 35,
    },
    tourSlots: ["Thu 6:00 PM", "Sun 10:00 AM"],
    verified: true,
  },
  {
    id: "l9",
    title: "Bungalow near the Box Springs",
    address: "4100 Rustin Ave",
    school: "UC Riverside",
    approxArea: "Rustin Ave & Blaine St",
    coords: { lat: 33.977, lng: -117.318 },
    propertyType: "House",
    poster: {
      name: "Hannah Boyd",
      program: "Animal Science '25",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English"],
      responseRatePct: 97,
      avgResponseHours: 4,
    },
    roomType: "Entire unit",
    price: 2100,
    beds: 3,
    baths: 2,
    sqft: 1200,
    capacity: 4,
    term: "12-month lease",
    photos: [room4, room3, room6, room2],
    appliances: [
      { group: "Kitchen", items: ["Dishwasher", "Refrigerator", "Electric stove", "Microwave"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet"] },
      { group: "Laundry", items: ["In-unit washer/dryer"] },
      { group: "Living room", items: ["Sofa", "Dining table"] },
    ],
    commute: { walk: 18, bike: 6, transit: 12, car: 5, scooter: 9 },
    distanceMiles: 0.9,
    preferences: ["Pet Friendly", "In-Unit Laundry", "Parking Included", "No Smoking"],
    status: "Open",
    postedDaysAgo: 6,
    stats: {
      inquiriesThisWeek: 5,
      inquiryCap: 15,
      toursBooked: 2,
      tourCap: 6,
      landlordReview: false,
      reviewProgress: 20,
    },
    tourSlots: ["Fri 3:00 PM", "Sat 10:00 AM"],
    verified: true,
  },
  {
    id: "l10",
    title: "Room in Mission Grove duplex",
    address: "6200 Mission Grove Pkwy",
    school: "UC Riverside",
    approxArea: "Mission Grove Pkwy & Magnolia Ave",
    coords: { lat: 33.955, lng: -117.35 },
    propertyType: "Room",
    poster: {
      name: "Tyler Nguyen",
      program: "Business '27",
      emailDomain: "ucr.edu",
      verifiedEmail: true,
      languages: ["English", "Vietnamese"],
      responseRatePct: 86,
      avgResponseHours: 12,
    },
    roomType: "Master w/ bath",
    price: 920,
    beds: 1,
    baths: 1,
    sqft: 230,
    capacity: 1,
    term: "Aug – May lease",
    photos: [room1, room2, room5],
    appliances: [
      { group: "Kitchen", items: ["Shared - Dishwasher", "Refrigerator", "Gas stove"] },
      { group: "Bedroom", items: ["Bed frame", "Desk", "Closet (private)"] },
      { group: "Laundry", items: ["In-unit washer/dryer"] },
      { group: "Living room", items: ["Sofa", "TV"] },
    ],
    commute: { walk: 35, bike: 12, transit: 20, car: 9, scooter: 16 },
    distanceMiles: 1.8,
    preferences: [
      "Master Bedroom",
      "Private Bathroom",
      "In-Unit Laundry",
      "Parking Included",
      "Walking Distance to Campus",
    ],
    status: "Touring",
    postedDaysAgo: 4,
    stats: {
      inquiriesThisWeek: 8,
      inquiryCap: 15,
      toursBooked: 3,
      tourCap: 6,
      landlordReview: false,
      reviewProgress: 30,
    },
    tourSlots: ["Wed 4:00 PM", "Sat 11:30 AM"],
    verified: true,
  },
];
