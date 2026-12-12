import CardImage from "./CardImage";
import Reveal from "./Reveal";

const CARDS = [
  {
    eyebrow: "Vineyard Tours",
    title: "Walk the Estate",
    description:
      "A guided walk through the vines and cellar, ending with a tasting of Nashik wines.",
    image: "/images/harvest-grapes.jpg",
    cta: "Discover more",
    href: "/experiences#vineyard-walk",
    layout: "lg:col-span-2 lg:row-span-2",
  },
  {
    eyebrow: "Wellness",
    title: "Time at the Spa",
    description: "Ayurvedic therapies, massages and morning yoga.",
    image: "/images/garden-spa.jpg",
    cta: "View treatments",
    href: "/wellness",
    layout: "",
  },
  {
    eyebrow: "Find Us",
    title: "Getting Here",
    description: "By road from Mumbai and Pune, or via Nashik's station and airport.",
    image: "/images/resort/night-exterior.jpg",
    cta: "Plan the journey",
    href: "/contact#getting-here",
    layout: "",
  },
];

export default function WorldGrid() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10">
      <Reveal className="max-w-xl">
        <h2 className="font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
          Beyond Your Room
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          Vineyard walks, spa time and the way here.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:h-[480px] lg:grid-cols-3 lg:grid-rows-2">
        {CARDS.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.1} className={card.layout}>
            <article className="group relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-full">
              <CardImage
                src={card.image}
                alt={card.title}
                className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                sizes="(min-width: 1024px) 66vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="text-label uppercase tracking-normal text-white/70">
                  {card.eyebrow}
                </p>
                <h3 className="mt-1 font-medium tracking-tight text-base sm:text-lg">
                  {card.title}
                </h3>
                <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/80">
                  {card.description}
                </p>
                <a
                  href={card.href}
                  className="mt-3 inline-block rounded-full border border-white/60 px-5 py-2 text-button uppercase tracking-normal transition-colors hover:bg-white hover:text-foreground"
                >
                  {card.cta}
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
