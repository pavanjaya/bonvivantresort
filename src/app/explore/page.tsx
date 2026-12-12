import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GettingHere from "@/components/GettingHere";
import CardImage from "@/components/CardImage";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/page/Accordion";
import ClosingBanner from "@/components/page/ClosingBanner";
import PageHero from "@/components/page/PageHero";
import { mailto } from "@/lib/contact";
import {
  ATTRACTION_GROUPS,
  EVENTS,
  SEASONS,
} from "@/lib/nashik";

export const metadata: Metadata = {
  title: "Explore Nashik",
  description:
    "Vineyards, temples, caves and hill stations around Nashik, plus when to visit and how to get to Bon Vivant.",
};

const NAV = [
  ...ATTRACTION_GROUPS.map((group) => ({ id: group.id, title: group.title })),
  { id: "when", title: "When to Visit" },
  { id: "getting-here", title: "Getting Here" },
];

const HEADING =
  "font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]";

export default function ExplorePage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image="/images/hills-waterfall.jpg"
          alt="Green hills and waterfalls in the Western Ghats"
          title="Explore Nashik"
          line="Wine country, an ancient pilgrimage city and the gateway to the Western Ghats."
        />

        <nav
          aria-label="On this page"
          className="flex gap-2 overflow-x-auto px-6 py-8 sm:flex-wrap sm:justify-center"
        >
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 rounded-full border border-foreground/25 px-5 py-2.5 text-sm text-foreground transition-colors hover:border-cta hover:bg-cta hover:text-cta-foreground"
            >
              {item.title}
            </a>
          ))}
        </nav>

        {ATTRACTION_GROUPS.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className="mx-auto max-w-[1600px] scroll-mt-24 py-12 sm:px-10"
          >
            <Reveal className="px-6 text-center sm:px-0">
              <h2 className={HEADING}>{group.title}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/70">
                {group.intro}
              </p>
            </Reveal>
            {/* Swipe sideways on phones, grid on larger screens. */}
            <div className="mt-10 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 lg:flex lg:justify-center">
              {group.items.map((item) => (
                <article
                  key={item.name}
                  className="w-[78%] shrink-0 snap-start sm:w-auto lg:w-[calc((100%-4rem)/3)]"
                >
                  <CardImage
                    src={item.image}
                    alt={item.name}
                    tone={item.tone}
                    className="aspect-[4/3] w-full"
                  />
                  <p className="mt-5 text-label uppercase text-muted">
                    {item.distance}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-light text-foreground">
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

        <section id="when" className="mt-12 scroll-mt-20 bg-[#ece5d3]">
          <Reveal className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10">
            <h2 className={`text-center ${HEADING}`}>When to Visit</h2>
            <div className="mt-14 grid gap-12 text-center sm:grid-cols-3">
              {SEASONS.map((season) => (
                <div key={season.title}>
                  <p className="text-label uppercase text-muted">{season.period}</p>
                  <h3 className="mt-3 font-serif text-2xl font-light text-foreground">
                    {season.title}
                  </h3>
                  <span className="mx-auto mt-4 block h-px w-10 bg-gold" />
                  <p className="mx-auto mt-4 max-w-[19rem] text-sm leading-loose text-foreground/70">
                    {season.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <h2 className={`lg:col-span-4 ${HEADING}`}>Festivals &amp; Events</h2>
            <Accordion
              name="events"
              items={EVENTS.map((event) => ({
                title: `${event.name} · ${event.when}`,
                detail: event.description,
              }))}
              className="lg:col-span-7 lg:col-start-6"
            />
          </Reveal>
        </section>

        <GettingHere />

        <ClosingBanner
          image="/images/igatpuri.jpg"
          alt="A road winding through a green valley at sunset"
          title="Let us plan your days out"
          text="Tell us what you would like to see and we will help with the rest."
          primary={{
            label: "Plan an outing",
            href: mailto("Outing enquiry", "Dates:\nGuests:\nPlaces:\n"),
          }}
          secondary={{ label: "Stay with us", href: "/rooms" }}
        />
      </main>
      <Footer showCta={false} />
    </>
  );
}
