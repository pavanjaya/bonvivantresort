import Reveal from "./Reveal";
import CardImage from "./CardImage";
import type { PlaceholderTone } from "./PlaceholderImage";

const HIGHLIGHTS: {
  tone: PlaceholderTone;
  image: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    tone: "olive",
    eyebrow: "Wine & Vineyards",
    image: "/images/vineyard-terraces.jpg",
    title: "India's Wine Capital",
    description: "Tastings and cellar walks at Sula, Vallonné and more.",
    href: "/explore#wine",
  },
  {
    tone: "charcoal",
    eyebrow: "Temples",
    image: "/images/temple-india.jpg",
    title: "Trimbakeshwar & Panchavati",
    description: "An ancient pilgrimage city on the Godavari.",
    href: "/explore#spiritual",
  },
  {
    tone: "sand",
    eyebrow: "Heritage",
    image: "/images/ellora-caves.jpg",
    title: "Pandavleni Caves",
    description: "Rock-cut Buddhist caves a short drive from the city.",
    href: "/explore#heritage",
  },
  {
    tone: "ocean",
    eyebrow: "Day Trips",
    image: "/images/hills-waterfall.jpg",
    title: "Igatpuri & Bhandardara",
    description: "Hill stations, lakes and waterfalls in the Western Ghats.",
    href: "/explore#nature",
  },
];

export default function DiscoverNashik() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
            Discover Nashik
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/70">
            Vineyards, temples, caves and hill stations, all within an easy
            drive of the resort.
          </p>
        </div>
        <a
          href="/explore"
          className="inline-block border-b border-foreground/40 pb-0.5 text-xs uppercase tracking-[0.15em] text-foreground hover:border-foreground"
        >
          Explore Nashik
        </a>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
          <a href={item.href} className="group block">
            <CardImage
              src={item.image}
              alt={item.title}
              tone={item.tone}
              className="aspect-[3/4] w-full transition-opacity group-hover:opacity-90"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            />
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">
              {item.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-xl font-light text-foreground">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              {item.description}
            </p>
          </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
