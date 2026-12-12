import {
  Car,
  Coffee,
  SwimmingPool,
  WifiHigh,
} from "@phosphor-icons/react/dist/ssr";
import Reveal from "./Reveal";
import Accordion from "./page/Accordion";
import BigFigures from "./page/BigFigures";
import ClosingBanner from "./page/ClosingBanner";
import {
  ARRIVAL,
  GOOD_TO_KNOW,
  INCLUDED,
  RESERVATIONS,
} from "@/lib/stay";

const ICONS = {
  breakfast: Coffee,
  wifi: WifiHigh,
  parking: Car,
  pool: SwimmingPool,
};

const HEADING =
  "font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]";

export default function StayInfo() {
  return (
    <>
      <section className="bg-[#ece5d3]">
        <Reveal className="mx-auto max-w-[1280px] px-6 py-16 text-center sm:px-10">
          <h2 className={HEADING}>Included with every stay</h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:justify-center sm:gap-24">
            {INCLUDED.map((item) => {
              const Icon = ICONS[item.id];
              return (
                <li key={item.id} className="flex flex-col items-center gap-3">
                  <Icon size={48} weight="thin" className="text-gold" />
                  <span className="text-sm text-foreground">{item.title}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      <section
        id="good-to-know"
        className="mx-auto w-full max-w-[1280px] scroll-mt-20 px-6 py-20 sm:px-10 lg:py-28"
      >
        <Reveal className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-label uppercase text-muted">Before you arrive</p>
            <h2 className={`mt-3 ${HEADING}`}>Good to know</h2>

            <BigFigures
              className="mt-10"
              items={[
                ["Check-in", ARRIVAL.checkIn],
                ["Check-out", ARRIVAL.checkOut],
              ]}
            />
            <p className="mt-6 max-w-[18rem] text-sm leading-relaxed text-foreground/60">
              {ARRIVAL.note}
            </p>
          </div>

          <Accordion
            name="stay"
            items={GOOD_TO_KNOW}
            className="lg:col-span-7 lg:col-start-6"
          />
        </Reveal>
      </section>

      <ClosingBanner
        image="/images/resort/reception-desk.jpg"
        alt="The reception at Bon Vivant"
        title="Speak with our reservations team"
        text="For longer stays, celebrations and anything you would like arranged before you arrive."
        primary={{
          label: "Email reservations",
          href: `mailto:${RESERVATIONS.email}`,
        }}
        secondary={{ label: "Weddings & groups", href: "/weddings" }}
      >
        {RESERVATIONS.phone ? (
          <a
            href={`tel:${RESERVATIONS.phone.replace(/\s/g, "")}`}
            className="mt-6 text-sm underline underline-offset-4"
          >
            {RESERVATIONS.phone}
          </a>
        ) : null}
      </ClosingBanner>
    </>
  );
}
