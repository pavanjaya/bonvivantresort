import {
  Baby,
  Car,
  Dumbbell,
  Flower2,
  PartyPopper,
  UtensilsCrossed,
  Waves,
  Wine,
} from "lucide-react";
import Reveal from "./Reveal";

// Placeholder list: replace with the resort's actual facilities.
const FACILITIES = [
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "A landscaped pool with loungers and poolside service.",
  },
  {
    icon: Flower2,
    title: "Spa & Wellness",
    description: "Treatment rooms, steam and guided wellness programmes.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant & Bar",
    description: "All-day dining with a wine list drawn from Nashik.",
  },
  {
    icon: Wine,
    title: "Wine Cellar",
    description: "A tasting room and cellar walks on the estate.",
  },
  {
    icon: PartyPopper,
    title: "Events & Lawns",
    description: "Open lawns and banquet space for weddings and gatherings.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Centre",
    description: "A well-equipped gym open from early morning.",
  },
  {
    icon: Baby,
    title: "Family Friendly",
    description: "A kids' play area and family-sized rooms and villas.",
  },
  {
    icon: Car,
    title: "Airport Transfers",
    description: "Pick-up from Nashik Airport and the railway station.",
  },
];

export default function Facilities() {
  return (
    <section className="bg-[#ece5d3]">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-3 lg:gap-16 lg:py-24">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            At the resort
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-foreground sm:text-4xl">
            Everything you <span className="italic">need</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/70">
            Seventy rooms and a full set of facilities, so a long weekend or a
            week among the vines feels effortless.
          </p>
          <a
            href="/rooms"
            className="mt-8 inline-block rounded-full border border-foreground/40 px-8 py-3 text-xs uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            View rooms
          </a>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-2">
          {FACILITIES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.1}>
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-foreground/25 text-foreground">
                  <item.icon size={20} strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/70">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
