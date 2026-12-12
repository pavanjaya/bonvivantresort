import type { PlaceholderTone } from "@/components/PlaceholderImage";

export type Attraction = {
  name: string;
  distance: string;
  description: string;
  tone: PlaceholderTone;
  image: string;
};

export type AttractionGroup = {
  id: string;
  title: string;
  intro: string;
  items: Attraction[];
};

// Distances are approximate, measured from Nashik city. Verify against the
// resort's actual address before launch.
export const ATTRACTION_GROUPS: AttractionGroup[] = [
  {
    id: "wine",
    title: "Wine & Vineyards",
    intro:
      "Nashik is India's wine capital. Tastings, cellar walks and long lunches among the vines are easy half-day outings.",
    items: [
      {
        name: "Sula Vineyards",
        image: "/images/sula-vineyards.jpg",
        distance: "~15 km",
        description:
          "India's best-known winery. Take a vineyard tour, taste the range and stay for lunch overlooking the lake.",
        tone: "olive",
      },
      {
        name: "Vallonné Vineyards",
        image: "/images/vallonne-vineyards.jpg",
        distance: "~20 km",
        description:
          "A quieter, boutique estate known for its tasting room and relaxed terrace dining.",
        tone: "sand",
      },
      {
        name: "Harvest season",
        image: "/images/harvest-grapes.jpg",
        distance: "Feb – Apr",
        description:
          "Grape-picking and crush season, when estates run harvest walks and grape-stomping experiences.",
        tone: "gold",
      },
    ],
  },
  {
    id: "spiritual",
    title: "Temples & Spiritual Nashik",
    intro:
      "One of India's oldest pilgrimage cities, set on the Godavari river and tied to the Ramayana.",
    items: [
      {
        name: "Trimbakeshwar Temple",
        image: "/images/trimbakeshwar.jpg",
        distance: "~30 km",
        description:
          "An ancient Shiva temple and one of the twelve Jyotirlingas, at the foot of the Brahmagiri hills and the source of the Godavari.",
        tone: "charcoal",
      },
      {
        name: "Panchavati & Ramkund",
        image: "/images/ramkund.jpg",
        distance: "In the city",
        description:
          "The riverside heart of old Nashik, with ghats, small temples and the evening aarti on the Godavari.",
        tone: "terracotta",
      },
      {
        name: "Kalaram Temple",
        image: "/images/kalaram.jpg",
        distance: "In the city",
        description:
          "A black-stone temple of Lord Rama in Panchavati, famous for its carved architecture.",
        tone: "charcoal",
      },
    ],
  },
  {
    id: "heritage",
    title: "Heritage & Caves",
    intro: "Ancient rock-cut caves and hilltop forts a short drive away.",
    items: [
      {
        name: "Pandavleni Caves",
        image: "/images/pandavleni.jpg",
        distance: "~8 km",
        description:
          "Buddhist rock-cut caves from the 1st century BCE on a hill outside the city, with sweeping views from the top.",
        tone: "sand",
      },
      {
        name: "Anjaneri Hill",
        image: "/images/fort-sunrise.jpg",
        distance: "~20 km",
        description:
          "A hill traditionally linked to Hanuman's birthplace, popular for a sunrise trek.",
        tone: "olive",
      },
    ],
  },
  {
    id: "nature",
    title: "Nature & Day Trips",
    intro:
      "Waterfalls, lakes and hill stations within a morning's drive, best in and just after the monsoon.",
    items: [
      {
        name: "Igatpuri",
        image: "/images/igatpuri.jpg",
        distance: "~45 km",
        description:
          "A cool hill town in the Western Ghats, known for misty views and the Vipassana centre.",
        tone: "ocean",
      },
      {
        name: "Bhandardara",
        image: "/images/bhandardara.jpg",
        distance: "~70 km",
        description:
          "Lake, waterfalls and the Randha Falls, with starry night skies and a camping scene.",
        tone: "ocean",
      },
      {
        name: "Saptashrungi",
        image: "/images/saptashrungi.jpg",
        distance: "~60 km",
        description:
          "A hilltop temple of the goddess, reached by a long stairway and a scenic drive.",
        tone: "gold",
      },
    ],
  },
];

export const SEASONS = [
  {
    period: "October – February",
    title: "Winter",
    description:
      "Clear, cool days and mild evenings. The best time for vineyard tours, sightseeing and outdoor weddings.",
  },
  {
    period: "February – April",
    title: "Harvest",
    description:
      "Grape harvest and crush season. Warm days, and wineries run their busiest programmes of the year.",
  },
  {
    period: "June – September",
    title: "Monsoon",
    description:
      "The hills turn green and waterfalls run full. Quiet, lush and good value for a slow getaway.",
  },
];

export const EVENTS = [
  {
    name: "Simhastha Kumbh Mela",
    when: "Every 12 years, next in 2027",
    description:
      "One of the world's largest religious gatherings, held at Nashik–Trimbakeshwar on the Godavari. Dates to be confirmed by the authorities; book early.",
  },
  {
    name: "Wine festivals",
    when: "Around February",
    description:
      "Music, food and wine events at the vineyards during harvest season.",
  },
  {
    name: "Ramnavami & Godavari aarti",
    when: "Through the year",
    description:
      "Festival processions and the evening aarti at Ramkund bring the old city to life.",
  },
];

// Approximate distances and times. Verify before launch.
export const GETTING_HERE: {
  from: string;
  mode: "train" | "air" | "road";
  time: string;
  distance: string;
}[] = [
  { from: "Nashik Road station", mode: "train", time: "40 min", distance: "20 km" },
  { from: "Nashik Airport", mode: "air", time: "45 min", distance: "24 km" },
  { from: "Shirdi", mode: "road", time: "2 hrs", distance: "90 km" },
  { from: "Mumbai", mode: "road", time: "3.5 to 4 hrs", distance: "170 km" },
  { from: "Pune", mode: "road", time: "4.5 hrs", distance: "210 km" },
];
