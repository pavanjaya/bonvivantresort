"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Minus, Plus } from "lucide-react";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";
import { ROOMS } from "@/lib/rooms";

const MAX_GUESTS = 6;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const ROOM_OPTIONS = [
  { value: "any", label: "All room types", note: "" },
  ...ROOMS.map((room) => ({
    value: room.slug,
    label: room.name,
    note: room.pricePerNight
      ? `₹${room.pricePerNight.toLocaleString("en-IN")} per night`
      : "",
  })),
];

type Panel = "dates" | "guests" | "room" | null;

// Dates travel in the URL as yyyy-mm-dd, read and written in local time.
function parseDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : undefined;
}

function toParam(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function label(date?: Date) {
  if (!date) return "Add date";
  return `${DAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

const SEGMENT =
  "flex w-full flex-col items-start gap-1 rounded-2xl px-6 py-3 text-left transition-colors sm:rounded-full";
const POPOVER =
  "z-40 rounded-3xl border border-border bg-white p-4 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.28)] sm:absolute sm:top-full sm:mt-3";

function Popover({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`${POPOVER} ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function BookingBar({
  className = "",
  id,
  defaultCheckIn = "",
  defaultCheckOut = "",
  defaultGuests = 2,
  defaultRoomType = "any",
}: {
  className?: string;
  id?: string;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
  defaultGuests?: number;
  defaultRoomType?: string;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [months, setMonths] = useState(1);
  const [range, setRange] = useState<DateRange | undefined>(() => {
    const from = parseDate(defaultCheckIn);
    return from ? { from, to: parseDate(defaultCheckOut) } : undefined;
  });
  const [guests, setGuests] = useState(defaultGuests);
  const [roomType, setRoomType] = useState(defaultRoomType);

  const room = ROOM_OPTIONS.find((o) => o.value === roomType) ?? ROOM_OPTIONS[0];
  const nights =
    range?.from && range.to
      ? Math.round((range.to.getTime() - range.from.getTime()) / 86_400_000)
      : 0;

  useEffect(() => {
    if (!panel) return;
    const onPointer = (e: MouseEvent) => {
      if (!formRef.current?.contains(e.target as Node)) setPanel(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanel(null);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  function toggle(next: Exclude<Panel, null>) {
    if (next === "dates") setMonths(window.innerWidth >= 768 ? 2 : 1);
    setPanel((current) => (current === next ? null : next));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!range?.from || !range.to) {
      setMonths(window.innerWidth >= 768 ? 2 : 1);
      setPanel("dates");
      return;
    }
    setPanel(null);
    const params = new URLSearchParams({
      checkin: toParam(range.from),
      checkout: toParam(range.to),
      guests: String(guests),
    });
    if (roomType !== "any") params.set("type", roomType);
    router.push(`/rooms?${params.toString()}`, { scroll: false });
  }

  const segment = (active: boolean) =>
    `${SEGMENT} ${active ? "bg-[#e6dcc4]" : "hover:bg-[#ece5d3]"}`;
  const caption = "text-label uppercase text-muted";

  return (
    <form
      id={id}
      ref={formRef}
      onSubmit={handleSubmit}
      className={`relative flex w-full max-w-4xl scroll-mt-28 flex-col gap-1 rounded-3xl border border-border bg-[#fffdf8] p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.22)] sm:flex-row sm:items-stretch sm:rounded-full ${className}`}
    >
      <div className="flex flex-col gap-1 sm:flex-[2] sm:flex-row">
        {(["Check in", "Check out"] as const).map((title, i) => (
          <button
            key={title}
            type="button"
            onClick={() => toggle("dates")}
            aria-expanded={panel === "dates"}
            className={`sm:flex-1 ${segment(panel === "dates")}`}
          >
            <span className={caption}>{title}</span>
            <span className="whitespace-nowrap text-sm text-foreground">
              {label(i === 0 ? range?.from : range?.to)}
            </span>
          </button>
        ))}

        <AnimatePresence>
          {panel === "dates" ? (
            <Popover className="booking-calendar flex flex-col items-center sm:left-1/2 sm:w-max sm:-translate-x-1/2">
              <DayPicker
                mode="range"
                min={1}
                numberOfMonths={months}
                defaultMonth={range?.from}
                disabled={{ before: new Date(new Date().setHours(0, 0, 0, 0)) }}
                selected={range}
                onSelect={(next, day) => {
                  // A click after a finished range starts a new one.
                  if (range?.from && range.to) setRange({ from: day });
                  else setRange(next);
                }}
              />
              <div className="mt-2 flex w-full items-center justify-between gap-6 border-t border-border px-2 pt-3 text-sm">
                <button
                  type="button"
                  onClick={() => setRange(undefined)}
                  className="text-muted underline-offset-4 hover:underline"
                >
                  Clear
                </button>
                <span className="text-foreground/70">
                  {nights
                    ? `${nights} ${nights === 1 ? "night" : "nights"}`
                    : range?.from
                      ? "Choose your check-out date"
                      : "Choose your check-in date"}
                </span>
                <button
                  type="button"
                  onClick={() => setPanel(null)}
                  className="rounded-full bg-cta px-5 py-2 text-button uppercase text-cta-foreground hover:bg-accent"
                >
                  Done
                </button>
              </div>
            </Popover>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="relative sm:flex-1">
        <button
          type="button"
          onClick={() => toggle("guests")}
          aria-expanded={panel === "guests"}
          className={`h-full ${segment(panel === "guests")}`}
        >
          <span className={caption}>Guests</span>
          <span className="whitespace-nowrap text-sm text-foreground">
            {guests} {guests === 1 ? "Guest" : "Guests"}
          </span>
        </button>
        <AnimatePresence>
          {panel === "guests" ? (
            <Popover className="sm:left-1/2 sm:w-60 sm:-translate-x-1/2">
              <div className="flex items-center justify-between gap-4 px-2">
                <span className="text-sm text-foreground">Guests</span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    aria-label="Fewer guests"
                    disabled={guests <= 1}
                    onClick={() => setGuests((g) => g - 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/30 transition-colors hover:border-foreground disabled:opacity-30"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-4 text-center text-sm">{guests}</span>
                  <button
                    type="button"
                    aria-label="More guests"
                    disabled={guests >= MAX_GUESTS}
                    onClick={() => setGuests((g) => g + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/30 transition-colors hover:border-foreground disabled:opacity-30"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </Popover>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="relative sm:flex-[1.3]">
        <button
          type="button"
          onClick={() => toggle("room")}
          aria-expanded={panel === "room"}
          className={`h-full ${segment(panel === "room")}`}
        >
          <span className={caption}>Room type</span>
          <span className="flex w-full items-center justify-between gap-2 whitespace-nowrap text-sm text-foreground">
            {room.label}
            <ChevronDown
              size={15}
              className={`transition-transform ${panel === "room" ? "rotate-180" : ""}`}
            />
          </span>
        </button>
        <AnimatePresence>
          {panel === "room" ? (
            <Popover className="sm:right-0 sm:w-72">
              <ul>
                {ROOM_OPTIONS.map((option) => (
                  <li key={option.value}>
                    <button
                      type="button"
                      onClick={() => {
                        setRoomType(option.value);
                        setPanel(null);
                      }}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-[#ece5d3]"
                    >
                      <span>
                        <span className="block text-sm text-foreground">
                          {option.label}
                        </span>
                        {option.note ? (
                          <span className="block text-xs text-muted">
                            {option.note}
                          </span>
                        ) : null}
                      </span>
                      {roomType === option.value ? (
                        <Check size={16} className="shrink-0 text-cta" />
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            </Popover>
          ) : null}
        </AnimatePresence>
      </div>

      <button
        type="submit"
        className="shrink-0 rounded-full bg-cta px-8 py-4 text-button uppercase text-cta-foreground transition-colors hover:bg-accent"
      >
        Check availability
      </button>
    </form>
  );
}
