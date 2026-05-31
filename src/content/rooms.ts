export type Room = {
  slug: string;
  name: string;
  priceFrom: number;
  image: string;
  alt: string;
  blurb: string;
  description: string;
  amenities: string[];
};

const baseAmenities = [
  "King bed",
  "A/C",
  "Hot water",
  "Ensuite bathroom",
  "Fridge",
  "Coffee machine",
  "Fast WiFi",
  "Rattan headboard",
];

export const rooms: Room[] = [
  {
    slug: "ocean-room",
    name: "Ocean Room",
    priceFrom: 111,
    image: "/images/room-clean.webp",
    alt: "Bright, spotless OYA bedroom with a cane headboard, white bedding and a palm framed in the window",
    blurb: "Bright, breezy and steps from the break.",
    description:
      "Our signature room — a calm, light-filled space with a cane headboard, crisp white bedding and a window that frames the palms. Spotless, modern and built for an easy reset after a session.",
    amenities: baseAmenities,
  },
  {
    slug: "garden-room",
    name: "Garden Room",
    priceFrom: 91,
    image: "/images/room-cane-warm.webp",
    alt: "Warm, golden-lit OYA room with a rattan headboard and soft pillows",
    blurb: "Warm, golden light and rattan calm.",
    description:
      "A snug, golden-toned room wrapped in rattan and teak. Tucked toward the garden side of the house for quiet mornings and slow, sun-faded afternoons.",
    amenities: baseAmenities,
  },
  {
    slug: "family-room",
    name: "Family Room",
    priceFrom: 81,
    image: "/images/terrace-lounge.webp",
    alt: "OYA terrace lounge with raffia fringe pendant lamps and cane Chandigarh chairs on a wood deck",
    blurb: "Bunk beds for groups and families.",
    description:
      "Room for the whole crew — a King plus bunk beds, with the same brand-new comfort throughout. Perfect for families or a small group of friends sharing the island.",
    amenities: [...baseAmenities, "Bunk beds", "Family layout"],
  },
];
