import {
  AirplaneTilt,
  Car,
  Train,
} from "@phosphor-icons/react/dist/ssr";
import Emblem from "./Emblem";
import Reveal from "./Reveal";
import { MAP_LINK } from "@/lib/contact";
import { GETTING_HERE } from "@/lib/nashik";

const ICONS = { train: Train, air: AirplaneTilt, road: Car };

const MARKER =
  "relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full";

// A route line from the resort outwards, nearest first. Not drawn to scale.
export default function GettingHere() {
  return (
    <section id="getting-here" className="scroll-mt-24 bg-[#ece5d3]">
      <Reveal className="mx-auto max-w-[1280px] px-6 py-24 text-center sm:px-10">
        <p className="text-label uppercase text-muted">Find us</p>
        <h2 className="mt-3 font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
          Getting here
        </h2>

        <ol className="relative mx-auto mt-16 flex w-fit flex-col gap-10 text-left lg:grid lg:w-full lg:grid-cols-6 lg:gap-0 lg:text-center">
          <span
            aria-hidden="true"
            className="absolute bottom-7 left-7 top-7 w-px bg-gold/50 lg:bottom-auto lg:left-[8.33%] lg:right-[8.33%] lg:h-px lg:w-auto"
          />
          <li className="flex items-center gap-6 lg:flex-col lg:gap-5">
            <span className={`${MARKER} bg-cta`}>
              <Emblem className="h-6 w-auto text-gold" />
            </span>
            <span>
              <span className="block font-serif text-2xl font-light text-foreground">
                Bon Vivant
              </span>
              <span className="mt-1 block text-sm text-foreground/65">
                Your stay
              </span>
            </span>
          </li>
          {GETTING_HERE.map((stop) => {
            const Icon = ICONS[stop.mode];
            return (
              <li
                key={stop.from}
                className="flex items-center gap-6 lg:flex-col lg:gap-5"
              >
                <span className={`${MARKER} border border-gold/50 bg-[#ece5d3]`}>
                  <Icon size={28} weight="thin" aria-hidden className="text-cta" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-light text-foreground">
                    {stop.time}
                  </span>
                  <span className="mt-1 block text-sm text-foreground">
                    {stop.from}
                  </span>
                  <span className="mt-1 block text-label uppercase text-muted">
                    {stop.distance}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>

        <p className="mt-16 text-sm text-foreground/65">
          Times are approximate, by road. We can help arrange a car.
        </p>
        <a
          href={MAP_LINK}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-block rounded-full border border-foreground/40 px-8 py-3 text-button uppercase text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          Get directions
        </a>
      </Reveal>
    </section>
  );
}
