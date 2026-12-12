import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardImage from "@/components/CardImage";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Weddings & Meetings | Bon Vivant Resort & Spa",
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
    title: "Weddings",
    description:
      "Ceremonies on the lawns with a vineyard backdrop and dedicated event planning.",
  },
  {
    title: "Pre-wedding Functions",
    description: "Haldi, mehendi and sangeet, each with its own setting.",
  },
  {
    title: "Celebrations",
    description: "Receptions, anniversaries and family gatherings.",
  },
  {
    title: "Meetings & Offsites",
    description: "Time away for teams, with rooms, dining and space to meet.",
  },
];

const SPACES = [
  {
    title: "Lawns",
    description: "Open-air settings for ceremonies and evening receptions.",
    image: "/wedding.png",
  },
  {
    title: "Banquet Space",
    description: "Indoor space for functions, dinners and meetings.",
    image: "/images/table-linens.jpg",
  },
  {
    title: "Stay Together",
    description: "Rooms, suites and villas so your guests can stay on site.",
    image: "/031.png",
  },
];

const BUTTON =
  "inline-block rounded-full bg-cta px-10 py-4 text-xs uppercase tracking-normal text-cta-foreground transition-colors hover:bg-accent";

export default function WeddingsPage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <section className="relative h-[75svh] min-h-[480px] w-full overflow-hidden">
          <Image
            src="/wedding.png"
            alt="A wedding on the lawns at Bon Vivant"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/40" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-12 text-white sm:px-10 sm:pb-16">
            <h1 className="font-serif text-5xl font-light leading-[1.05] sm:text-6xl lg:text-7xl">
              Weddings <span className="italic">&amp; Meetings</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-white/85 sm:text-lg">
              Celebrate among the vineyards of Nashik.
            </p>
          </div>
        </section>

        <Reveal className="mx-auto max-w-2xl px-6 py-20 text-center">
          <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
            One setting for every <span className="italic">occasion</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground/70">
            Terraced lawns, a private vineyard backdrop and dedicated event
            planning, with your guests staying just a few steps away.
          </p>
          <a href={ENQUIRY_LINK} className={`mt-8 ${BUTTON}`}>
            Enquire by email
          </a>
        </Reveal>

        <section className="bg-[#ece5d3]">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-12 px-6 py-20 text-center sm:px-10 lg:grid-cols-4">
            {OCCASIONS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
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

        <section className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10">
          <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
            The Spaces
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {SPACES.map((space, i) => (
              <Reveal key={space.title} delay={i * 0.1}>
                <CardImage
                  src={space.image}
                  alt={space.title}
                  className="aspect-[4/3] w-full"
                />
                <h3 className="mt-4 text-lg font-medium tracking-tight text-foreground">
                  {space.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-foreground/70">
                  {space.description}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="px-6 pb-20 text-center">
          <h2 className="font-serif text-3xl font-light text-foreground sm:text-4xl">
            Tell us about your day
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-foreground/70">
            Share your dates and guest numbers and our team will get back to
            you.
          </p>
          <a href={ENQUIRY_LINK} className={`mt-8 ${BUTTON}`}>
            Enquire by email
          </a>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
