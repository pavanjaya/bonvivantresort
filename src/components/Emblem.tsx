"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RING_PATH, STAR_PATH } from "@/lib/mark";

// The Bon Vivant emblem: a ring with a four-point star. The star turns very
// slowly, which gives the large background version a quiet sense of life.
export default function Emblem({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 404 386"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d={RING_PATH}
        fill="currentColor"
      />
      <motion.path
        d={STAR_PATH}
        fill="currentColor"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}
