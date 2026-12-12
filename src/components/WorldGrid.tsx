import CardImage from "./CardImage";
import Reveal from "./Reveal";

const CARDS = [
  {
    eyebrow: "Vineyard Tours",
    title: "Walk the Estate",
    description:
      "A guided walk through our vineyards and cellar, ending with a tasting of wines made from grapes grown right here in Nashik.",
    image: "/images/wine-cellar.jpg",
    cta: "Discover more",
    href: "#vineyard-tours",
    layout: "lg:col-span-2 lg:row-span-2",
  },
  {
    eyebrow: "Bon Vivant Gift Card",
    title: "Thoughtful Gestures",
    description:
      "A Bon Vivant Gift Card is the perfect token of gratitude.",
    image: "/images/gift-boxes.jpg",
    cta: "Shop now",
    href: "#gift-card",
    layout: "",
  },
  {
    eyebrow: "Bon Vivant Boutique",
    title: "The Table Linens Edit",
    description: "Hand-loomed linens and tableware, made for gathering.",
    image: "/images/table-linens.jpg",
    cta: "Shop now",
    href: "#boutique",
    layout: "",
  },
];

export default function WorldGrid() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10">
      <Reveal className="max-w-xl">
        <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
          Beyond Your Room
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          Tours, gifts and keepsakes from the estate.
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
                <p className="text-[11px] uppercase tracking-normal text-white/70">
                  {card.eyebrow}
                </p>
                <h3 className="mt-1 font-medium tracking-tight text-xl">
                  {card.title}
                </h3>
                <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/80">
                  {card.description}
                </p>
                <a
                  href={card.href}
                  className="mt-3 inline-block rounded-full border border-white/60 px-5 py-2 text-xs uppercase tracking-normal transition-colors hover:bg-white hover:text-foreground"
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
