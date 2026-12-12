import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Armchair,
  Bathtub,
  Bed,
  Broom,
  CloudRain,
  Coffee,
  CoatHanger,
  Eye,
  LockKey,
  Snowflake,
  Sun,
  UsersThree,
  Wine,
  WifiHigh,
} from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardImage from "@/components/CardImage";
import Reveal from "@/components/Reveal";
import ClosingBanner from "@/components/page/ClosingBanner";
import PageHero from "@/components/page/PageHero";
import { ROOMS, getRoomBySlug } from "@/lib/rooms";

const AMENITY_ICONS: Record<string, typeof Wine> = {
  "Rain shower": CloudRain,
  Minibar: Wine,
  "Air conditioning": Snowflake,
  "High-speed WiFi": WifiHigh,
  "In-room safe": LockKey,
  "Tea & coffee maker": Coffee,
  "Daily housekeeping": Broom,
  "Separate living area": Armchair,
  "Private balcony": Sun,
  "Soaking tub": Bathtub,
  Daybed: Bed,
  "Bathrobe & slippers": CoatHanger,
};

export function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return {};
  return { title: room.name, description: room.description };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  const specs = [
    { icon: UsersThree, label: "Guests", value: `Up to ${room.maxGuests}` },
    { icon: Bed, label: "Bed", value: room.bedConfig },
    { icon: Eye, label: "View", value: room.view },
  ];
  const others = ROOMS.filter((other) => other.slug !== room.slug);

  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image={room.image}
          alt={room.name}
          title={room.name}
          line={room.description}
        />

        <Reveal className="mx-auto max-w-2xl px-6 py-20 text-center lg:py-28">
          <a
            href="/rooms"
            className="py-2 text-label uppercase text-muted underline decoration-gold underline-offset-4 hover:text-foreground"
          >
            All rooms and suites
          </a>
          <p className="mt-6 text-sm leading-loose text-foreground/70">
            {room.longDescription}
          </p>
          {room.pricePerNight ? (
            <p className="mt-6 font-serif text-2xl font-light text-foreground">
              ₹{room.pricePerNight.toLocaleString("en-IN")}
              <span className="ml-2 font-sans text-label uppercase text-muted">
                per night
              </span>
            </p>
          ) : null}
          <dl className="mt-12 grid grid-cols-3 divide-x divide-border border-y border-border py-8">
            {specs.map((spec) => (
              <div key={spec.label} className="flex flex-col items-center px-3">
                <spec.icon size={36} weight="thin" aria-hidden className="text-gold" />
                <dt className="mt-3 text-label uppercase text-muted">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <section className="mx-auto grid max-w-[1600px] gap-3 px-3 sm:grid-cols-2 sm:gap-4 sm:px-10">
          {room.galleryImages.map((src, i) => (
            <CardImage
              key={src}
              src={src}
              alt={`${room.name} photo ${i + 1}`}
              tone={room.gallery[i]}
              className="aspect-[4/3] w-full"
              sizes="(min-width: 640px) 50vw, 100vw"
            />
          ))}
        </section>

        <section className="mx-auto max-w-[1100px] px-6 py-24 text-center sm:px-10">
          <Reveal>
            <h2 className="font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
              In your room
            </h2>
            <ul className="mt-14 flex flex-wrap justify-center gap-y-10">
              {room.amenities.map((amenity) => {
                const Icon = AMENITY_ICONS[amenity] ?? Bed;
                return (
                  <li
                    key={amenity}
                    className="flex w-1/2 flex-col items-center gap-3 px-2 sm:w-1/5"
                  >
                    <Icon size={38} weight="thin" aria-hidden className="text-gold" />
                    <span className="text-sm text-foreground/80">{amenity}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </section>

        {others.map((other) => (
          <section key={other.slug} className="bg-[#ece5d3]">
            <p className="py-12 text-center text-sm text-foreground/70">
              Looking for something else?{" "}
              <a
                href={`/rooms/${other.slug}`}
                className="py-2 text-foreground underline decoration-gold underline-offset-4 hover:text-cta"
              >
                See the {other.name}
              </a>
            </p>
          </section>
        ))}

        <ClosingBanner
          image="/images/resort/pool.jpg"
          alt="The pool and loungers at Bon Vivant"
          title={`Reserve the ${room.name}`}
          text="Choose your dates and tell us how many are coming."
          primary={{
            label: "Choose dates",
            href: `/rooms?type=${room.slug}#booking`,
          }}
        />
      </main>
      <Footer showCta={false} />
    </>
  );
}
