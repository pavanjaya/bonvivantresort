import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingBar from "@/components/BookingBar";
import RoomCard from "@/components/RoomCard";
import StayInfo from "@/components/StayInfo";
import { ROOMS } from "@/lib/rooms";
import { mailto } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Standard rooms and suites at Bon Vivant Lifestyle Resort & Spa, Nashik.",
};

export default async function RoomsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const asString = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;

  // Until online booking is connected, a search offers to email the dates.
  const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);
  const checkIn = asString(params.checkin) ?? "";
  const checkOut = asString(params.checkout) ?? "";
  const room = ROOMS.find((r) => r.slug === asString(params.type));
  const enquiry =
    isDate(checkIn) && isDate(checkOut)
      ? mailto(
          "Room enquiry",
          `Check in: ${checkIn}\nCheck out: ${checkOut}\nGuests: ${Number(asString(params.guests)) || 2}\nRoom: ${room?.name ?? "Any"}\n\nName:\nPhone:\n`,
        )
      : null;

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-[1600px] px-6 pt-14 pb-8 sm:px-10">
          <p className="text-label uppercase tracking-normal text-muted">
            70 Rooms &amp; Suites
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-3xl font-light leading-tight text-foreground sm:text-4xl">
            Rooms &amp; Suites
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/70">
            Standard rooms and suites, each with the same quiet comfort.
            Check availability below or browse each room type in detail.
          </p>
        </section>

        <section className="mx-auto flex max-w-[1600px] justify-center px-4 sm:px-10">
          <BookingBar
            id="booking"
            defaultCheckIn={asString(params.checkin) ?? ""}
            defaultCheckOut={asString(params.checkout) ?? ""}
            defaultGuests={Number(asString(params.guests)) || 2}
            defaultRoomType={asString(params.type) ?? "any"}
          />
        </section>

        {enquiry ? (
          <p className="mx-auto max-w-xl px-6 pt-6 text-center text-sm text-foreground/70">
            Online booking is opening soon.{" "}
            <a
              href={enquiry}
              className="text-foreground underline decoration-gold underline-offset-4 hover:text-cta"
            >
              Email these dates to our reservations team
            </a>
          </p>
        ) : null}

        <section className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 sm:px-10">
          {ROOMS.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </section>

        <StayInfo />
      </main>
      <Footer showCta={false} />
    </>
  );
}
