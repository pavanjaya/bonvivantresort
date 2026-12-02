"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import Logo from "./Logo";

const NAV_LINKS = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Dining", href: "/#dining" },
  { label: "Wellness", href: "/#wellness" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Explore Nashik", href: "/explore" },
  { label: "Location", href: "/#visit" },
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
            <button
              aria-label="Search"
              className="hidden opacity-80 transition-opacity hover:opacity-100 sm:block"
            >
              <Search size={16} />
            </button>
            <a
              href="/rooms#booking"
              onClick={closeMenu}
              className={`rounded-full border px-6 py-2.5 text-xs uppercase tracking-[0.15em] transition-colors ${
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
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-footer px-6 pb-10 pt-32 text-cta-foreground sm:px-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <nav aria-label="Main">
              <ul className="space-y-1 sm:space-y-2">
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
                      className="block font-serif text-4xl leading-tight transition-colors hover:text-gold sm:text-6xl lg:text-7xl"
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
              <span>Bon Vivant Resort &amp; Spa, Nashik, Maharashtra</span>
              <a
                href="mailto:reservations@bonvivantresort.com"
                className="hover:text-cta-foreground"
              >
                reservations@bonvivantresort.com
              </a>
              <a href="tel:+912530000000" className="hover:text-cta-foreground">
                +91 253 000 0000
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
