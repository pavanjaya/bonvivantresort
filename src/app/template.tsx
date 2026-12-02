"use client";

import { motion, useReducedMotion } from "framer-motion";

// A template re-mounts on every navigation, which gives each page a soft
// fade-in as you move between routes.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
