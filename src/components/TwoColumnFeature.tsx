import Reveal from "./Reveal";
import Image from "next/image";
import PlaceholderImage from "./PlaceholderImage";

const ITEMS = [
  {
    tone: "sand" as const,
    image: "/images/resort/suite-bed.jpg",
    eyebrow: "Rooms & Suites",
    title: "Rooms Among the Vines",
    description:
      "Standard rooms and suites set across the estate's vineyard grounds in Nashik, each with the same quiet comfort.",
    href: "/rooms",
  },
  {
    tone: "charcoal" as const,
    image: "/images/resort/wedding-lawn.jpg",
    eyebrow: "Weddings & Celebrations",
    title: "Destination Weddings at Bon Vivant",
    description:
      "Terraced lawns, a vineyard backdrop, time for every ritual and your people a few steps away.",
    href: "/weddings",
  },
];

export default function TwoColumnFeature() {
  return (
    <section className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 sm:px-10">
      {ITEMS.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.15}>
        <article className="flex flex-col">
          {item.image ? (
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <PlaceholderImage tone={item.tone} className="aspect-[4/3] w-full" />
          )}
          <p className="mt-5 text-label uppercase tracking-normal text-muted">
            {item.eyebrow}
          </p>
          <h3 className="mt-2 font-medium tracking-tight text-base sm:text-lg text-foreground">
            {item.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/70">
            {item.description}
          </p>
          <a
            href={item.href}
            className="mt-4 inline-block w-fit rounded-full border border-foreground/40 px-8 py-3 text-button uppercase tracking-normal text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            Discover more
          </a>
        </article>
        </Reveal>
      ))}
    </section>
  );
}
