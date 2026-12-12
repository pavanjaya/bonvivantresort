import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CardImage from "@/components/CardImage";
import ClosingBanner from "@/components/page/ClosingBanner";
import PageHero from "@/components/page/PageHero";
import Statement from "@/components/page/Statement";
import { mailto } from "@/lib/contact";
import { SEASONS } from "@/lib/nashik";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Vineyard walks, tastings, sunrise yoga, cooking and days out around Nashik with Bon Vivant.",
};

// NOT YET CONFIRMED BY THE RESORT: which experiences run, and their timings,
// are placeholders. Check every line before launch.
const EXPERIENCES = [
  {
    id: "vineyard-walk",
    title: "Vineyard Walk and Tasting",
    when: "Late afternoon · 90 minutes",
    text: "Walk the rows with a guide, see how the grapes are grown and finish with a tasting as the sun goes down.",
    image: "/images/wine-cellar.jpg",
  },
  {
    id: "harvest",
    title: "Harvest Mornings",
    when: "In season · 2 hours",
    text: "Pick alongside the growers, follow the fruit to the press and sit down to a country breakfast.",
    image: "/images/harvest-grapes.jpg",
  },
  {
    id: "sunrise",
    title: "Sunrise Yoga",
    when: "Every morning · 60 minutes",
    text: "A calm practice outdoors while the mist lifts, followed by tea.",
    image: "/images/vineyard-sunrise.jpg",
  },
  {
    id: "cooking",
    title: "The Maharashtrian Kitchen",
    when: "Late morning · 2 hours",
    text: "Cook with our chefs, from grinding the masala to eating what you made.",
    image: "/images/harvest-table.jpg",
  },
  {
    id: "aarti",
    title: "Evening Aarti on the Godavari",
    when: "Evening · about 3 hours",
    text: "A guided visit to Panchavati and Ramkund, with temple lamps on the river and street food after.",
    image: "/images/ramkund.jpg",
  },
  {
    id: "trimbakeshwar",
    title: "A Day at Trimbakeshwar",
    when: "Early start · half day",
    text: "One of the twelve Jyotirlingas, set below the Brahmagiri hills, about 30 km from the city.",
    image: "/images/trimbakeshwar.jpg",
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image="/images/sula-vineyards.jpg"
          alt="Vineyard rows beside a lake at sunset"
          title="Experiences"
          line="Vines, temples, hills and unhurried days."
        />

        <Statement title="Days shaped around you">
          Do all of it or none of it. Our team can plan a morning among the
          vines, an evening in old Nashik or a full day in the hills.
        </Statement>

        <section className="mx-auto grid max-w-[1280px] gap-x-10 gap-y-20 px-6 pb-24 sm:grid-cols-2 sm:px-10">
          {EXPERIENCES.map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 2) * 0.1}
              className={i % 2 ? "sm:translate-y-16" : ""}
            >
              <article id={item.id} className="scroll-mt-28">
                <CardImage
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/5] w-full"
                />
                <p className="mt-6 text-label uppercase text-muted">{item.when}</p>
                <h2 className="mt-2 font-serif text-2xl font-light text-foreground">
                  {item.title}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/70">
                  {item.text}
                </p>
              </article>
            </Reveal>
          ))}
        </section>

        <section className="mt-10 bg-[#ece5d3]">
          <Reveal className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10">
            <h2 className="text-center font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
              When to come
            </h2>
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
            <p className="mt-12 text-center">
              <a
                href="/explore"
                className="py-2 text-sm text-foreground underline decoration-gold underline-offset-4 hover:text-cta"
              >
                More places to see around Nashik
              </a>
            </p>
          </Reveal>
        </section>

        <ClosingBanner
          image="/images/fort-sunrise.jpg"
          alt="A hill fort against a golden sunrise"
          title="Plan your days with us"
          text="Tell us when you are coming and what you enjoy."
          primary={{
            label: "Plan an experience",
            href: mailto("Experience enquiry", "Dates:\nGuests:\nInterested in:\n"),
          }}
          secondary={{ label: "Stay with us", href: "/rooms" }}
        />
      </main>
      <Footer showCta={false} />
    </>
  );
}
