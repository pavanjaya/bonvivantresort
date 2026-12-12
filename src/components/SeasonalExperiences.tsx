"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import CardImage from "./CardImage";
import Reveal from "./Reveal";

const EXPERIENCES = [
  {
    eyebrow: "Nashik Wine Country",
    title: "A Harvest Table",
    description:
      "Join our estate's winemakers for a seasonal supper among the vines, paired with our own label from the vineyards of Nashik.",
    image: "/images/harvest-table.jpg",
    href: "#harvest",
  },
  {
    eyebrow: "Wellness Retreats",
    title: "The Sommelier's Wellness Programme",
    description:
      "A three-day retreat pairing restorative spa rituals with mindful tasting, led by our resident sommelier and wellness advisor.",
    image: "/images/wellness-spa.jpg",
    href: "#wellness-programme",
  },
  {
    eyebrow: "Bon Vivant Villas",
    title: "Private Villas",
    description:
      "Three- to six-bedroom villas with private pools and dedicated villa hosts, set apart from the main resort for complete privacy.",
    image: "/images/villa-pool-dusk.jpg",
    href: "/rooms/villa",
  },
  {
    eyebrow: "Morning",
    title: "Sunrise Among the Vines",
    description:
      "Guided yoga and breathwork on the vineyard terraces, followed by a slow breakfast as the mist lifts.",
    image: "/images/vineyard-sunrise.jpg",
    href: "#sunrise",
  },
  {
    eyebrow: "Dining",
    title: "Chef's Table Under the Canopy",
    description:
      "A multi-course dinner paired with regional wines, served at a long table among the vines.",
    image: "/images/vineyard-dinner.jpg",
    href: "#chefs-table",
  },
  {
    eyebrow: "Culture",
    title: "Evening Aarti at Panchavati",
    description:
      "A guided evening on the Godavari ghats, with the aarti, the old temples and local street food.",
    image: "/images/river-ghat.jpg",
    href: "/explore#spiritual",
  },
];

export default function SeasonalExperiences() {
  const scroller = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({
      left: direction * el.clientWidth * 0.6,
      behavior: "smooth",
    });
  }

  return (
    <section id="experiences" className="scroll-mt-24 py-16">
      <Reveal className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-end sm:px-10">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
            Seasonal Experiences
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/70">
            Across the estate, discover new and noteworthy experiences that
            provide an authentic connection to Nashik's wine country.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Previous experiences"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground hover:text-background"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Next experiences"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground hover:text-background"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </Reveal>

      <div
        ref={scroller}
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-2 sm:scroll-px-10 sm:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {EXPERIENCES.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className="group relative block aspect-[3/4] w-[78vw] shrink-0 snap-start overflow-hidden sm:w-[340px] lg:w-[400px]"
          >
            <CardImage
              src={item.image}
              alt={item.title}
              className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-105"
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 78vw"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
              <div>
                <p className="text-[11px] uppercase tracking-normal text-white/75">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 font-medium tracking-tight text-xl leading-snug">
                  {item.title}
                </h3>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-foreground">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
