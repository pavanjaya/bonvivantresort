import type { Metadata } from "next";
import {
  Drop,
  FlowerLotus,
  Footprints,
  HandHeart,
  Leaf,
  PersonSimpleTaiChi,
} from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/page/Accordion";
import BigFigures from "@/components/page/BigFigures";
import ClosingBanner from "@/components/page/ClosingBanner";
import PageHero from "@/components/page/PageHero";
import SplitFeature from "@/components/page/SplitFeature";
import Statement from "@/components/page/Statement";
import { mailto } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Wellness",
  description:
    "Spa treatments, yoga, pool and fitness at Bon Vivant, a resort among the vineyards of Nashik.",
};

// NOT YET CONFIRMED BY THE RESORT: treatments, timings and policies are
// placeholders based on common spa practice. Check every line before launch.
const TREATMENTS = [
  {
    icon: HandHeart,
    title: "Abhyanga",
    time: "60 min",
    text: "A warm-oil, full-body Ayurvedic massage with long, rhythmic strokes.",
  },
  {
    icon: Drop,
    title: "Shirodhara",
    time: "45 min",
    text: "A steady stream of warm oil over the forehead, for deep rest.",
  },
  {
    icon: FlowerLotus,
    title: "Aromatherapy",
    time: "60 min",
    text: "A gentle massage with essential oils chosen for your mood.",
  },
  {
    icon: PersonSimpleTaiChi,
    title: "Deep Tissue",
    time: "60 min",
    text: "Firm, focused work for tired shoulders, back and legs.",
  },
  {
    icon: Leaf,
    title: "Grape Seed Scrub",
    time: "45 min",
    text: "An exfoliating ritual inspired by the vineyard around you.",
  },
  {
    icon: Footprints,
    title: "Foot Reflexology",
    time: "45 min",
    text: "Pressure-point work for the feet, welcome after a day of walking.",
  },
];

const VISIT = [
  {
    title: "Before you arrive",
    detail:
      "Please come 15 minutes early so there is time to change and settle in.",
  },
  {
    title: "Booking",
    detail:
      "Book at least a few hours ahead. Weekends fill up first, so reserve when you book your room.",
  },
  {
    title: "Your health",
    detail:
      "Tell your therapist about pregnancy, injuries, allergies or medical conditions before the treatment begins.",
  },
  {
    title: "Changes and cancellations",
    detail: "Please give us four hours' notice to avoid a charge.",
  },
];

export default function WellnessPage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image="/images/garden-spa.jpg"
          alt="Two treatment beds with rolled towels in a warmly lit spa room"
          title="Wellness"
          line="Slow mornings, warm oil and very little to do."
        />

        <Statement title="Rest, the way it should feel">
          The pace here is gentle. Begin with yoga as the light comes up, give
          an afternoon to the spa, and end the day by the water.
        </Statement>

        <section className="mx-auto max-w-[1280px] px-6 pb-24 sm:px-10">
          <Reveal className="text-center">
            <p className="text-label uppercase text-muted">The spa</p>
            <h2 className="mt-3 font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
              Treatments
            </h2>
            <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {TREATMENTS.map((item) => (
                <li key={item.title} className="flex flex-col items-center">
                  <item.icon
                    size={52}
                    weight="thin"
                    aria-hidden
                    className="text-gold"
                  />
                  <h3 className="mt-6 font-serif text-xl font-light text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-label uppercase text-muted">{item.time}</p>
                  <p className="mt-3 max-w-[17rem] text-sm leading-relaxed text-foreground/65">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <SplitFeature
          image="/images/resort/pool.jpg"
          alt="The pool and loungers at Bon Vivant"
          eyebrow="Body and breath"
          title="Yoga, Pool and Fitness"
          text="Join a morning session outdoors, swim before lunch or keep your routine in the fitness room."
          facts={[
            ["Morning yoga", "7.00 to 8.00 am"],
            ["Swimming pool", "7 am to 7 pm"],
            ["Fitness room", "6 am to 10 pm"],
            ["Spa", "9 am to 8 pm"],
          ]}
        />

        <section className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10">
          <Reveal className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
                Your visit
              </h2>
              <BigFigures
                className="mt-10"
                items={[
                  ["Opens", "9 am"],
                  ["Closes", "8 pm"],
                ]}
              />
            </div>
            <Accordion
              name="visit"
              items={VISIT}
              className="lg:col-span-7 lg:col-start-6"
            />
          </Reveal>
        </section>

        <ClosingBanner
          image="/images/suite-tub.jpg"
          alt="Soft curtains beside a shelf of bath things"
          title="Book a treatment"
          text="Tell us which treatment you would like, and when."
          primary={{
            label: "Email reservations",
            href: mailto("Spa booking", "Treatment:\nDate:\nPreferred time:\nGuests:\n"),
          }}
          secondary={{ label: "Stay with us", href: "/rooms" }}
        />
      </main>
      <Footer showCta={false} />
    </>
  );
}
