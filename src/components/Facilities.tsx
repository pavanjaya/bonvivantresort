import {
  Barbell,
  Car,
  Cheers,
  FlowerLotus,
  ForkKnife,
  SwimmingPool,
  UsersThree,
  Wine,
} from "@phosphor-icons/react/dist/ssr";
import Reveal from "./Reveal";

// Placeholder list: confirm with the resort before launch.
const FACILITIES = [
  {
    icon: SwimmingPool,
    title: "Swimming Pool",
    description: "A landscaped pool with loungers and poolside service.",
    href: "/wellness",
  },
  {
    icon: FlowerLotus,
    title: "Spa & Wellness",
    description: "Massages, Ayurvedic therapies and morning yoga.",
    href: "/wellness",
  },
  {
    icon: ForkKnife,
    title: "Restaurant & Bar",
    description: "All-day dining with a wine list drawn from Nashik.",
    href: "/dining",
  },
  {
    icon: Wine,
    title: "Wine Cellar",
    description: "Guided tastings of Nashik wines.",
    href: "/dining",
  },
  {
    icon: Cheers,
    title: "Events & Lawns",
    description: "Open lawns and banquet space for weddings and gatherings.",
    href: "/weddings",
  },
  {
    icon: Barbell,
    title: "Fitness Centre",
    description: "A fitness room open from early morning.",
    href: "/wellness",
  },
  {
    icon: UsersThree,
    title: "Family Friendly",
    description: "Space for families to relax together.",
    href: "/rooms",
  },
  {
    icon: Car,
    title: "Transfers",
    description: "We can help arrange a car from the airport or station.",
    href: "/contact#getting-here",
  },
];

export default function Facilities() {
  return (
    <section className="bg-[#ece5d3]">
      <div className="mx-auto max-w-[1280px] px-6 py-20 text-center sm:px-10 lg:py-28">
        <Reveal>
          <p className="text-label uppercase tracking-normal text-muted">
            At the resort
          </p>
          <h2 className="mt-3 font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
            At your ease
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground/70">
            Pool, spa, dining and more on the estate, so a long weekend or a
            week among the vines feels effortless.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4 lg:gap-x-10">
          {FACILITIES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.1}>
              <a href={item.href} className="group block">
                <item.icon
                  size={48}
                  weight="thin"
                  aria-hidden
                  className="mx-auto text-gold"
                />
                <h3 className="mt-5 text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-cta sm:text-lg">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-foreground/65">
                  {item.description}
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <a
            href="/rooms"
            className="mt-16 inline-block rounded-full border border-foreground/40 px-8 py-3 text-button uppercase tracking-normal text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            View rooms
          </a>
        </Reveal>
      </div>
    </section>
  );
}
