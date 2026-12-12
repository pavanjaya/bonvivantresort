import { RING_PATH, STAR_PATH } from "@/lib/mark";
import Reveal from "../Reveal";

// The meaning of the logo, as set out in the brand presentation. The shapes are
// drawn still and unaltered so each part can be read on its own.
const PARTS = [
  {
    title: "The North Star",
    paths: [STAR_PATH],
    text: "Also called Polaris, it has guided travellers, explorers and seekers for centuries. The four-point star stands for constancy, direction, purpose and inner truth.",
  },
  {
    title: "The Circle",
    paths: [RING_PATH],
    text: "The circle is the globe, and our place on it: a destination worth travelling to, wherever your journey begins.",
  },
  {
    title: "The Compass",
    paths: [RING_PATH, STAR_PATH],
    text: "Together they read as a compass, pointing to a home for modern hospitality that stays rooted in culture.",
  },
];

export default function LogoStory() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-24 text-center sm:px-10 lg:py-32">
      <Reveal>
        <p className="text-label uppercase text-muted">Our mark</p>
        <h2 className="mt-3 font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
          The meaning of our logo
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-loose text-foreground/70">
          A good stay helps you find your bearings again. That is why a guiding
          star sits at the heart of our name, inside the O of Bon.
        </p>

        <ul className="mt-16 grid gap-14 sm:grid-cols-3 sm:gap-8">
          {PARTS.map((part) => (
            <li key={part.title}>
              <svg
                viewBox="0 0 404 386"
                aria-hidden="true"
                className="mx-auto h-24 w-auto text-gold"
                fill="currentColor"
              >
                {part.paths.map((d) => (
                  <path key={d} d={d} />
                ))}
              </svg>
              <h3 className="mt-8 font-serif text-xl font-light text-foreground">
                {part.title}
              </h3>
              <span className="mx-auto mt-4 block h-px w-10 bg-gold" />
              <p className="mx-auto mt-4 max-w-[19rem] text-sm leading-loose text-foreground/70">
                {part.text}
              </p>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-16 max-w-xl font-serif text-xl font-light leading-relaxed text-foreground">
          Our guide toward meaningful rest, refined joy and cultural connection.
        </p>
      </Reveal>
    </section>
  );
}
