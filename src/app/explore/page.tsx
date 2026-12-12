import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardImage from "@/components/CardImage";
import {
  ATTRACTION_GROUPS,
  EVENTS,
  GETTING_HERE,
  SEASONS,
} from "@/lib/nashik";

export const metadata: Metadata = {
  title: "Explore Nashik — Bon Vivant Resort & Spa",
  description:
    "Vineyards, temples, caves and hill stations around Nashik, plus when to visit and how to get to Bon Vivant.",
};

export default function ExplorePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-[1600px] px-6 pt-14 pb-10 sm:px-10">
          <p className="text-[11px] uppercase tracking-normal text-muted">
            Around the Resort
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl">
            Explore Nashik
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/70">
            India's wine capital, an ancient pilgrimage city and the gateway to
            the Western Ghats, all within an easy drive of Bon Vivant. Our
            concierge can plan any of these for you.
          </p>
          <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-normal text-foreground/70">
            {ATTRACTION_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="border-b border-foreground/30 pb-0.5 hover:border-foreground hover:text-foreground"
              >
                {group.title}
              </a>
            ))}
            <a
              href="#when"
              className="border-b border-foreground/30 pb-0.5 hover:border-foreground hover:text-foreground"
            >
              When to Visit
            </a>
            <a
              href="#getting-here"
              className="border-b border-foreground/30 pb-0.5 hover:border-foreground hover:text-foreground"
            >
              Getting Here
            </a>
          </nav>
        </section>

        {ATTRACTION_GROUPS.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className="mx-auto max-w-[1600px] scroll-mt-24 px-6 py-12 sm:px-10"
          >
            <h2 className="font-serif text-3xl font-light text-foreground">
              {group.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/70">
              {group.intro}
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <article key={item.name}>
                  <CardImage
                    src={item.image}
                    alt={item.name}
                    tone={item.tone}
                    className="aspect-[4/3] w-full"
                  />
                  <p className="mt-4 text-[11px] uppercase tracking-normal text-muted">
                    {item.distance}
                  </p>
                  <h3 className="mt-2 font-medium tracking-tight text-xl text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section
          id="when"
          className="mx-auto max-w-[1600px] scroll-mt-24 px-6 py-12 sm:px-10"
        >
          <h2 className="font-serif text-3xl font-light text-foreground">
            When to Visit
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {SEASONS.map((season) => (
              <div key={season.title} className="border-t border-foreground/20 pt-5">
                <p className="text-[11px] uppercase tracking-normal text-muted">
                  {season.period}
                </p>
                <h3 className="mt-2 font-medium tracking-tight text-xl text-foreground">
                  {season.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {season.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10">
          <h2 className="font-serif text-3xl font-light text-foreground">
            Festivals &amp; Events
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {EVENTS.map((event) => (
              <div key={event.name} className="border-t border-foreground/20 pt-5">
                <p className="text-[11px] uppercase tracking-normal text-muted">
                  {event.when}
                </p>
                <h3 className="mt-2 font-medium tracking-tight text-xl text-foreground">
                  {event.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="getting-here"
          className="mx-auto max-w-[1600px] scroll-mt-24 px-6 py-12 sm:px-10"
        >
          <h2 className="font-serif text-3xl font-light text-foreground">
            Getting Here
          </h2>
          <ul className="mt-8 max-w-2xl divide-y divide-border/80 border-y border-border/80">
            {GETTING_HERE.map((route) => (
              <li
                key={route.from}
                className="flex flex-col gap-1 py-4 text-sm sm:flex-row sm:justify-between"
              >
                <span className="text-foreground">{route.from}</span>
                <span className="text-foreground/70">{route.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto flex max-w-[1600px] justify-center px-6 pb-20 pt-8 sm:px-10">
          <a
            href="/rooms"
            className="rounded-full bg-cta px-10 py-4 text-xs uppercase tracking-normal text-cta-foreground transition-colors hover:bg-accent"
          >
            Plan Your Stay
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
