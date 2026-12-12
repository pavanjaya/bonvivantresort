import Reveal from "./Reveal";

// Placeholder list: replace with the resort's actual facilities.
const FACILITIES = [
  {
    title: "Swimming Pool",
    description: "A landscaped pool with loungers and poolside service.",
  },
  {
    title: "Spa & Wellness",
    description: "Treatment rooms, steam and guided wellness programmes.",
  },
  {
    title: "Restaurant & Bar",
    description: "All-day dining with a wine list drawn from Nashik.",
  },
  {
    title: "Wine Cellar",
    description: "A tasting room and cellar walks on the estate.",
  },
  {
    title: "Events & Lawns",
    description: "Open lawns and banquet space for weddings and gatherings.",
  },
  {
    title: "Fitness Centre",
    description: "A well-equipped gym open from early morning.",
  },
  {
    title: "Family Friendly",
    description: "A kids' play area and family-sized rooms and villas.",
  },
  {
    title: "Airport Transfers",
    description: "Pick-up from Nashik Airport and the railway station.",
  },
];

// The four-point star from the Bon Vivant emblem.
function Star() {
  return (
    <svg
      viewBox="115 106 176 176"
      aria-hidden="true"
      className="mx-auto h-5 w-5 text-gold"
      fill="currentColor"
    >
      <path d="M202.99 106.07L221.065 154.937C222.828 159.686 225.595 163.999 229.177 167.581C232.759 171.163 237.072 173.93 241.821 175.693L290.688 193.769L241.821 211.844C237.069 213.602 232.754 216.367 229.171 219.95C225.589 223.533 222.823 227.848 221.065 232.6L202.99 281.439L184.914 232.6C183.162 227.849 180.403 223.534 176.825 219.951C173.247 216.368 168.935 213.602 164.187 211.844L115.32 193.769L164.187 175.693C168.932 173.93 173.241 171.162 176.819 167.58C180.396 163.998 183.157 159.685 184.914 154.937L202.99 106.07Z" />
    </svg>
  );
}

export default function Facilities() {
  return (
    <section className="bg-[#ece5d3]">
      <div className="mx-auto max-w-[1280px] px-6 py-20 text-center sm:px-10 lg:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-normal text-muted">
            At the resort
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-foreground sm:text-4xl">
            Everything you <span className="italic">need</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground/70">
            Pool, spa, dining and more on the estate, so a long weekend or a
            week among the vines feels effortless.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4 lg:gap-x-10">
          {FACILITIES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.1}>
              <Star />
              <h3 className="mt-5 text-base font-medium tracking-tight text-foreground sm:text-lg">
                {item.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-foreground/65">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <a
            href="/rooms"
            className="mt-16 inline-block rounded-full border border-foreground/40 px-8 py-3 text-xs uppercase tracking-normal text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            View rooms
          </a>
        </Reveal>
      </div>
    </section>
  );
}
