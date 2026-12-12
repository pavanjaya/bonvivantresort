import type { PlaceholderTone } from "@/components/PlaceholderImage";

export type Room = {
  slug: string;
  tone: PlaceholderTone;
  gallery: PlaceholderTone[];
  image: string;
  galleryImages: string[];
  name: string;
  sizeSqm: number;
  maxGuests: number;
  // In rupees. Hidden everywhere while null.
  pricePerNight: number | null;
  bedConfig: string;
  view: string;
  description: string;
  longDescription: string;
  amenities: string[];
};

// Sizes, prices, bed types and amenities are placeholders. Confirm them with
// the resort before launch.
export const ROOMS: Room[] = [
  {
    slug: "standard",
    tone: "sand",
    gallery: ["sand", "olive", "terracotta", "charcoal"],
    image: "/images/resort/standard-bed.jpg",
    galleryImages: [
      "/images/resort/standard-room.jpg",
      "/images/resort/standard-desk.jpg",
      "/images/resort/standard-vanity.jpg",
      "/images/resort/standard-shower.jpg",
    ],
    name: "Standard Room",
    sizeSqm: 45,
    maxGuests: 2,
    pricePerNight: null,
    bedConfig: "1 King Bed or 2 Twin Beds",
    view: "Garden View",
    description:
      "A calm room looking over the grounds, with soft light, warm wood and nowhere you need to be.",
    longDescription:
      "The Standard Room looks over the resort's lawns and flowering trees. Finished in warm, natural materials, it is a calm base for exploring Nashik's wine country, close to the dining room and the pool and quiet enough to feel like a retreat.",
    amenities: [
      "Rain shower",
      "Minibar",
      "Air conditioning",
      "High-speed WiFi",
      "In-room safe",
      "Tea & coffee maker",
      "Daily housekeeping",
    ],
  },
  {
    slug: "suite",
    tone: "charcoal",
    gallery: ["charcoal", "sand", "gold", "olive"],
    image: "/images/resort/suite-bed.jpg",
    galleryImages: [
      "/images/resort/suite-lounge.jpg",
      "/images/resort/suite-room.jpg",
      "/images/resort/suite-bathtub.jpg",
      "/images/resort/suite-bathroom.jpg",
    ],
    name: "Suite",
    sizeSqm: 65,
    maxGuests: 3,
    pricePerNight: null,
    bedConfig: "1 King Bed",
    view: "Pool View",
    description:
      "A separate living area and a private balcony, with room to settle in for a longer stay.",
    longDescription:
      "The Suite pairs a bedroom with a separate living area and a private balcony. A soaking tub and daybed add to the space, making it as suited to a slow afternoon in as to an evening at the resort's dining room.",
    amenities: [
      "Separate living area",
      "Private balcony",
      "Soaking tub",
      "Daybed",
      "Minibar",
      "Air conditioning",
      "High-speed WiFi",
      "In-room safe",
      "Bathrobe & slippers",
    ],
  },
];

export function getRoomBySlug(slug: string) {
  return ROOMS.find((room) => room.slug === slug);
}
