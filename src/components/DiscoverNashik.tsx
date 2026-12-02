"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const HIGHLIGHTS = [
  {
    eyebrow: "Wine & Vineyards",
    title: "India's Wine Capital",
    description: "Tastings and cellar walks at Sula, Vallonné and more.",
    image: "/images/vineyard-terraces.jpg",
    href: "/explore#wine",
  },
  {
    eyebrow: "Temples",
    title: "Trimbakeshwar & Panchavati",
    description: "An ancient pilgrimage city on the Godavari.",
    image: "/images/temple-india.jpg",
    href: "/explore#spiritual",
  },
  {
    eyebrow: "Heritage",
    title: "Pandavleni Caves",
    description: "Rock-cut Buddhist caves a short drive from the city.",
    image: "/images/ellora-caves.jpg",
    href: "/explore#heritage",
  },
  {
    eyebrow: "Day Trips",
    title: "Igatpuri & Bhandardara",
    description: "Hill stations, lakes and waterfalls in the Western Ghats.",
    image: "/images/hills-waterfall.jpg",
    href: "/explore#nature",
  },
];

export default function DiscoverNashik() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-footer text-cta-foreground">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
            Around the resort
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light sm:text-5xl">
            Discover <span className="italic">Nashik</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cta-foreground/70">
            Vineyards, temples, caves and hill stations, all within an easy
            drive of the resort.
          </p>

          <ul className="mt-10 divide-y divide-cta-foreground/15 border-y border-cta-foreground/15">
            {HIGHLIGHTS.map((item, i) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group flex items-center justify-between gap-6 py-5 transition-opacity duration-500 ${
                    active === i ? "opacity-100" : "opacity-45 hover:opacity-80"
                  }`}
                >
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-gold">
                      {item.eyebrow}
                    </span>
                    <span className="mt-1 block font-serif text-2xl sm:text-3xl">
                      {item.title}
                    </span>
                    <span
                      className={`block overflow-hidden text-sm text-cta-foreground/70 transition-all duration-500 ${
                        active === i
                          ? "mt-2 max-h-16 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      {item.description}
                    </span>
                  </span>
                  <ArrowRight
                    size={22}
                    className={`shrink-0 transition-transform duration-500 ${
                      active === i ? "translate-x-0" : "-translate-x-2"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/explore"
            className="mt-10 inline-block rounded-full border border-cta-foreground/50 px-8 py-3 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-cta-foreground hover:text-footer"
          >
            Explore Nashik
          </a>
        </Reveal>

        <Reveal delay={0.15} className="hidden lg:block">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            {HIGHLIGHTS.map((item, i) => (
              <Image
                key={item.image}
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 40vw, 0px"
                className={`object-cover transition-opacity duration-[900ms] ease-out ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
