import Link from "next/link";
import { BedDouble, Eye, Users } from "lucide-react";
import CardImage from "./CardImage";
import type { Room } from "@/lib/rooms";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="flex flex-col">
      <Link href={`/rooms/${room.slug}`} className="block">
        <CardImage
          src={room.image}
          alt={room.name}
          tone={room.tone}
          className="aspect-[4/3] w-full"
        />
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="mt-2 font-medium tracking-tight text-base sm:text-lg text-foreground">
            <Link href={`/rooms/${room.slug}`} className="py-1.5 hover:opacity-80">
              {room.name}
            </Link>
          </h3>
        </div>
        {room.pricePerNight ? (
          <div className="shrink-0 text-right">
            <p className="font-medium tracking-tight text-base sm:text-lg text-foreground">
              ₹{room.pricePerNight.toLocaleString("en-IN")}
            </p>
            <p className="text-label uppercase tracking-normal text-muted">
              per night
            </p>
          </div>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-label uppercase tracking-normal text-foreground/60">
        <span className="flex items-center gap-1.5">
          <Users size={13} />
          Up to {room.maxGuests} guests
        </span>
        <span className="flex items-center gap-1.5">
              <BedDouble size={13} />
              {room.bedConfig}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye size={13} />
              {room.view}
            </span>
      </div>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/70">
        {room.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href={`/rooms/${room.slug}`}
          className="inline-block w-fit rounded-full border border-foreground/40 px-8 py-3 text-button uppercase tracking-normal text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          View Details
        </Link>
        <a
          href={`/rooms?type=${room.slug}#booking`}
          className="inline-block w-fit rounded-full border border-foreground/40 px-8 py-3 text-button uppercase tracking-normal text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          Reserve This Room
        </a>
      </div>
    </article>
  );
}
