"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { stagger, inView } from "@/lib/motion";

/** A string strung across the top; polaroids drop in and settle (BRIEF §6.7). */
export default function Clothesline({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* the string — a gentle catenary sag */}
      <svg
        aria-hidden
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="absolute left-0 right-0 top-1 h-10 w-full"
      >
        <path
          d="M0 6 Q 600 38 1200 6"
          fill="none"
          stroke="var(--color-sand-deep)"
          strokeWidth="2"
        />
      </svg>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="relative flex flex-wrap items-start justify-center gap-x-6 gap-y-12 pt-4"
      >
        {children}
      </motion.div>
    </div>
  );
}
