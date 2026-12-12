import type { Metadata } from "next";
import {
  Cheers,
  FlowerLotus,
  Handshake,
} from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ClosingBanner from "@/components/page/ClosingBanner";
import PageHero from "@/components/page/PageHero";
import SplitFeature from "@/components/page/SplitFeature";
import Statement from "@/components/page/Statement";
import RingsIcon from "@/components/RingsIcon";

export const metadata: Metadata = {
  title: "Weddings & Meetings",
  description:
    "Destination weddings, celebrations and meetings at Bon Vivant, a resort among the vineyards of Nashik.",
};

const ENQUIRY_LINK = `mailto:reservations@bonvivantresort.com?subject=${encodeURIComponent(
  "Event enquiry",
)}&body=${encodeURIComponent(
  "Name:\nPhone:\nType of event:\nPreferred dates:\nNumber of guests:\nRooms needed:\n",
)}`;

// Placeholder copy: confirm which events and spaces the resort offers.
const OCCASIONS = [
  {
    icon: RingsIcon,
    title: "Weddings",
    description:
      "Ceremonies on the lawns with a vineyard backdrop and dedicated event planning.",
  },
  {
    icon: FlowerLotus,
    title: "Pre-wedding Functions",
    description: "Haldi, mehendi and sangeet, each with its own setting.",
  },
  {
    icon: Cheers,
    title: "Celebrations",
    description: "Receptions, anniversaries and family gatherings.",
  },
  {
    icon: Handshake,
    title: "Meetings & Offsites",
    description: "Time away for teams, with rooms, dining and space to meet.",
  },
];

const SPACES = [
  {
    title: "Lawns",
    description: "Open-air settings for ceremonies and evening receptions.",
    image: "/images/wedding-lawn.jpg",
  },
  {
    title: "Banquet Space",
    description: "Indoor space for functions, dinners and meetings.",
    image: "/images/resort/banquet.jpg",
  },
  {
    title: "Foyer",
    description: "A bright, arched foyer to welcome guests before a function.",
    image: "/images/resort/foyer.jpg",
  },
  {
    title: "Stay Together",
    description: "Standard rooms and suites so your guests can stay on site.",
    image: "/images/resort/standard-bed.jpg",
  },
];

export default function WeddingsPage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image="/images/resort/wedding-lawn.jpg"
          alt="A wedding ceremony on the lawns at Bon Vivant"
          title="Weddings & Meetings"
          line="Celebrate among the vineyards of Nashik."
        />

        <Statement title="One setting for every occasion">
          Terraced lawns, a vineyard backdrop and time for every ritual, with
          your guests staying just a few steps away.
        </Statement>

        {SPACES.map((space, i) => (
          <SplitFeature
            key={space.title}
            reverse={i % 2 === 1}
            image={space.image}
            alt={space.title}
            eyebrow="The spaces"
            title={space.title}
            text={space.description}
            link={
              space.title === "Stay Together"
                ? { label: "See rooms", href: "/rooms" }
                : { label: "Enquire", href: ENQUIRY_LINK }
            }
          />
        ))}

        <section className="mx-auto max-w-[1280px] px-6 py-24 text-center sm:px-10">
          <Reveal>
            <h2 className="font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
              Occasions we host
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
            {OCCASIONS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <item.icon
                  size={52}
                  weight="thin"
                  aria-hidden
                  className="mx-auto mb-5 text-gold"
                />
                <h3 className="text-base font-medium tracking-tight text-foreground sm:text-lg">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-foreground/65">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <ClosingBanner
          image="/images/resort/prefunction.jpg"
          alt="A long gallery outside the banquet hall"
          title="Tell us about your day"
          text="Share your dates and guest numbers and our team will get back to you."
          primary={{ label: "Enquire by email", href: ENQUIRY_LINK }}
          secondary={{ label: "Contact us", href: "/contact" }}
        />
      </main>
      <Footer showCta={false} />
    </>
  );
}
