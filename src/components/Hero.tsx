"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, Volume2, VolumeX } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Browsers only autoplay muted video, and React doesn't render the
    // `muted` attribute on the server (Safari then blocks autoplay).
    video.muted = true;
    video.defaultMuted = true;
    video.play().catch(() => {});
  }, []);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setMuted(next);
    if (video.paused) video.play().catch(() => {});
  }

  function scrollToNext() {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-black"
    >
      <motion.div
        className="absolute inset-0"
        style={{ y: reduce ? 0 : videoY }}
        initial={reduce ? false : { scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: EASE }}
      >
        <video
          ref={videoRef}
          poster="/hero-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        >
          {/* Upright phones get a centre crop of the same film, a fifth the size. */}
          <source
            src="/hero-video-mobile.mp4"
            type="video/mp4"
            media="(max-width: 767px) and (orientation: portrait)"
          />
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/30" />

      <motion.div
        className="absolute inset-x-0 bottom-0 px-6 pb-12 text-white sm:px-10 sm:pb-16"
        style={{ y: reduce ? 0 : textY, opacity: reduce ? 1 : textOpacity }}
      >
        <h1 className="font-serif text-4xl font-light leading-[1.08] sm:text-5xl lg:text-6xl">
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
            >
              Live Well
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block"
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
            >
              Bon Vivant
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="mt-6 max-w-md text-sm leading-relaxed text-white/85 sm:text-base"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: EASE }}
        >
          A wine country resort in Nashik, India.
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute bottom-24 right-6 flex items-center gap-5 text-white sm:bottom-16 sm:right-28"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/20 backdrop-blur transition-colors hover:bg-black/40"
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <button
          type="button"
          onClick={scrollToNext}
          className="hidden items-center gap-4 sm:flex"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-white/70">
            <motion.span
              animate={reduce ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={18} />
            </motion.span>
          </span>
          <span className="text-base">Scroll to discover</span>
        </button>
      </motion.div>
    </section>
  );
}
