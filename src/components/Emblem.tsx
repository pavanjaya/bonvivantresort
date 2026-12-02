"use client";

import { motion, useReducedMotion } from "framer-motion";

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
        d="M213.567 385.188C75.4622 387.298 1.07816 301.253 0.0232644 194.453C-1.57333 88.2222 79.1686 1.09389 192.84 0.0389969C330.974 -2.0993 402.678 83.9741 403.819 190.233C405.358 297.005 327.268 384.105 213.567 385.188ZM306.769 200.269C306.056 121.294 283.105 46.1406 206.525 48.1078C131.257 50.0466 97.1302 116.134 96.9022 184.959C96.617 264.56 124.158 336.549 197.259 336.578C272.299 336.606 307.396 269.492 306.769 200.269Z"
        fill="currentColor"
      />
      <motion.path
        d="M202.99 106.07L221.065 154.937C222.828 159.686 225.595 163.999 229.177 167.581C232.759 171.163 237.072 173.93 241.821 175.693L290.688 193.769L241.821 211.844C237.069 213.602 232.754 216.367 229.171 219.95C225.589 223.533 222.823 227.848 221.065 232.6L202.99 281.439L184.914 232.6C183.162 227.849 180.403 223.534 176.825 219.951C173.247 216.368 168.935 213.602 164.187 211.844L115.32 193.769L164.187 175.693C168.932 173.93 173.241 171.162 176.819 167.58C180.396 163.998 183.157 159.685 184.914 154.937L202.99 106.07Z"
        fill="currentColor"
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}
