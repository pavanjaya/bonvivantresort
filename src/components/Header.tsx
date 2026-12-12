"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Emblem from "./Emblem";
import Logo from "./Logo";
import { RESERVATIONS } from "@/lib/stay";

const NAV_LINKS = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Weddings", href: "/weddings" },
  { label: "Dining", href: "/dining" },
  { label: "Wellness", href: "/wellness" },
  { label: "Experiences", href: "/experiences" },
  { label: "Explore Nashik", href: "/explore" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

// `overlay` floats the header transparently over a full-screen hero, then
// turns it solid once the page has scrolled.
export default function Header({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Unlock scrolling before following an in-page link, so anchors can scroll.
  function closeMenu() {
    document.body.style.overflow = "";
    setOpen(false);
  }

  const transparent = overlay && !scrolled && !open;
  const tone = open
    ? "bg-transparent text-cta-foreground"
    : transparent
      ? "bg-transparent text-white"
      : "bg-background/95 text-foreground backdrop-blur";

  return (
    <>
      <header
        className={`${
          overlay ? "fixed inset-x-0" : "sticky"
        } top-0 z-50 transition-colors duration-500 ${tone}`}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 sm:px-10">
          <button
            onClick={() => (open ? closeMenu() : setOpen(true))}
            className="-ml-2 flex h-11 w-11 items-center justify-center opacity-80 transition-opacity hover:opacity-100"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>

          <a
            href="/"
            onClick={closeMenu}
            className="absolute left-1/2 -translate-x-1/2"
          >
            <Logo height={36} />
          </a>

          <div className="flex items-center gap-5">
            <a
              href="/rooms#booking"
              onClick={closeMenu}
              className={`rounded-full border px-4 py-2.5 text-button uppercase tracking-normal transition-colors sm:px-6 ${
                open
                  ? "border-cta-foreground bg-cta-foreground text-footer hover:border-gold hover:bg-gold hover:text-cta-foreground"
                  : "border-cta bg-cta text-cta-foreground hover:border-accent hover:bg-accent"
              }`}
            >
              Reserve
            </a>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="menu"
            className="fixed inset-0 z-40 overflow-hidden bg-footer text-cta-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_50%,rgba(125,48,62,0.55),transparent_62%)]" />
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute -right-[40vh] top-1/2 h-[100vh] -translate-y-1/2 text-gold sm:-right-[26vh] sm:h-[112vh]"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 0.13, scale: 1 }}
              transition={{ duration: 1.8, ease: EASE }}
            >
              <Emblem className="h-full w-auto" />
            </motion.div>
            </div>
            <div className="relative flex h-full flex-col justify-between overflow-y-auto overflow-x-hidden overscroll-contain px-6 pb-10 pt-32 sm:px-10">
            <nav aria-label="Main">
              <ul className="space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.15 + i * 0.07,
                      ease: EASE,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="block font-serif text-[clamp(1.5rem,min(6vh,9vw),3.5rem)] leading-[1.15] transition-colors hover:text-gold"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-12 flex flex-col gap-2 text-sm text-cta-foreground/70 sm:flex-row sm:gap-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <span>Bon Vivant Lifestyle Resort &amp; Spa, Nashik, Maharashtra</span>
              <a
                href="mailto:reservations@bonvivantresort.com"
                className="hover:text-cta-foreground"
              >
                reservations@bonvivantresort.com
              </a>
              {RESERVATIONS.phone ? (
                <a
                  href={`tel:${RESERVATIONS.phone.replace(/\s/g, "")}`}
                  className="hover:text-cta-foreground"
                >
                  {RESERVATIONS.phone}
                </a>
              ) : null}
            </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
