import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import BigFigures from "@/components/page/BigFigures";
import ClosingBanner from "@/components/page/ClosingBanner";
import PageHero from "@/components/page/PageHero";
import SplitFeature from "@/components/page/SplitFeature";
import Statement from "@/components/page/Statement";
import { mailto } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Dining at Bon Vivant, Nashik: all-day restaurant, wine tasting and dinners among the vines.",
};

// NOT YET CONFIRMED BY THE RESORT: venues, hours and menus are placeholders
// based on common resort practice. Check every line before launch.
const HOURS: [string, string][] = [
  ["Breakfast", "7.30 to 10.30"],
  ["Lunch", "12.30 to 3.00"],
  ["Dinner", "7.30 to 11.00"],
];

const KITCHEN = [
  {
    title: "From Maharashtra",
    text: "Misal pav the Nashik way, thalipeeth with white butter, puran poli and seasonal vegetables from nearby farms.",
  },
  {
    title: "Indian Classics",
    text: "Slow-cooked dals and curries, breads from the tandoor and fragrant rice.",
  },
  {
    title: "Grills & Continental",
    text: "Wood-fired flatbreads, hand-made pasta, grills and fresh salads.",
  },
];

const GRAPES = [
  { name: "Chenin Blanc", style: "White", pairing: "Spiced starters and paneer" },
  { name: "Sauvignon Blanc", style: "White", pairing: "Salads and fresh cheese" },
  { name: "Shiraz", style: "Red", pairing: "Tandoori dishes and grills" },
  { name: "Cabernet Sauvignon", style: "Red", pairing: "Rich, slow-cooked curries" },
];

export default function DiningPage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image="/images/resort/restaurant.jpg"
          alt="The restaurant at Bon Vivant"
          title="Dining"
          line="Long tables, local produce and the wines of Nashik."
        />

        <Statement title="From the vineyard to your table">
          Our kitchen cooks with the season. Expect Maharashtrian favourites,
          familiar Indian classics and simple European plates, with a wine list
          that stays close to home.
        </Statement>

        <SplitFeature
          image="/images/resort/restaurant-window.jpg"
          alt="Tables beside tall windows in the restaurant"
          eyebrow="All day"
          title="The Dining Room"
          text="Breakfast to dinner in a light-filled room with tall arched windows."
          facts={HOURS}
        />
        {/* Confirm the bakery's name, menu and hours with the resort. */}
        <SplitFeature
          image="/images/resort/bakery.jpg"
          alt="The bakery and cafe, with leather seating beside glass walls"
          eyebrow="Daytime"
          title="The Bakery"
          text="Coffee, fresh bakes and light plates in a bright room under a glass roof."
        />
        <SplitFeature
          reverse
          image="/images/wine-cellar.jpg"
          alt="Oak barrels lining a wine cellar"
          eyebrow="Tastings"
          title="Wine Cellar"
          text="A guided flight of Nashik wines with a short lesson in how to taste them, and small plates to go alongside."
          facts={[
            ["Tastings", "11 am to 7 pm"],
            ["Duration", "About 45 minutes"],
            ["Booking", "A day ahead"],
          ]}
        />
        <SplitFeature
          id="vineyard-dinners"
          image="/images/vineyard-dinner.jpg"
          alt="A table set between rows of vines"
          eyebrow="On request"
          title="Dinner Among the Vines"
          text="A private table between the rows, with a set menu planned with you. Lovely for anniversaries, proposals and small gatherings."
          facts={[
            ["Served", "Evenings, weather permitting"],
            ["Guests", "2 to 20"],
            ["Booking", "Two days ahead"],
          ]}
          link={{ label: "Enquire", href: mailto("Vineyard dinner enquiry") }}
        />

        <section className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10">
          <Reveal>
            <h2 className="text-center font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
              On the table
            </h2>
            <div className="mt-14 grid gap-12 text-center sm:grid-cols-3">
              {KITCHEN.map((item) => (
                <div key={item.title}>
                  <h3 className="font-serif text-xl font-light text-foreground">
                    {item.title}
                  </h3>
                  <span className="mx-auto mt-4 block h-px w-10 bg-gold" />
                  <p className="mx-auto mt-4 max-w-[18rem] text-sm leading-loose text-foreground/70">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-12 text-center text-sm text-muted">
              Vegetarian, vegan and Jain meals on request. Please tell us about
              allergies.
            </p>
          </Reveal>
        </section>

        <section className="bg-[#ece5d3]">
          <Reveal className="mx-auto grid max-w-[1280px] gap-12 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="text-label uppercase text-muted">Nashik in a glass</p>
              <h2 className="mt-3 font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
                Four grapes to know
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-loose text-foreground/70">
                Warm days and cool nights have made Nashik the heart of Indian
                wine. Start with these.
              </p>
              <BigFigures
                className="mt-10"
                items={[
                  ["White", "Chilled"],
                  ["Red", "Cool"],
                ]}
              />
            </div>
            <ul className="border-b border-foreground/10 lg:col-span-7 lg:col-start-6">
              {GRAPES.map((grape) => (
                <li
                  key={grape.name}
                  className="flex flex-col gap-1 border-t border-foreground/10 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="font-serif text-xl font-light text-foreground">
                    {grape.name}
                    <span className="ml-3 font-sans text-label uppercase text-muted">
                      {grape.style}
                    </span>
                  </span>
                  <span className="text-sm text-foreground/65">{grape.pairing}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <ClosingBanner
          image="/images/resort/restaurant-booth.jpg"
          alt="A quiet corner of the restaurant"
          title="Reserve a table"
          text="Tell us the date, time and number of guests, and anything we should know."
          primary={{
            label: "Email reservations",
            href: mailto("Table reservation", "Date:\nTime:\nGuests:\nNotes:\n"),
          }}
          secondary={{ label: "Stay with us", href: "/rooms" }}
        />
      </main>
      <Footer showCta={false} />
    </>
  );
}
