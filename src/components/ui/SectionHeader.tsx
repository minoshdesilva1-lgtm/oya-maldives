"use client";

import { motion } from "motion/react";
import { rise, stagger, inView } from "@/lib/motion";

/**
 * The two-voice header pattern (BRIEF §4.4): tiny honey script eyebrow directly
 * above a large uppercase display headline, locked together as one unit.
 */
export default function SectionHeader({
  eyebrow,
  title,
  align = "center",
  tone = "clay",
  className = "",
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
  tone?: "clay" | "lagoon" | "teak";
  className?: string;
}) {
  const alignCls =
    align === "center" ? "items-center text-center" : "items-start text-left";
  const toneCls =
    tone === "lagoon"
      ? "text-lagoon"
      : tone === "teak"
        ? "text-teak"
        : "text-clay";

  return (
    <motion.header
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      className={`flex flex-col ${alignCls} ${className}`}
    >
      <motion.span
        variants={rise}
        className="eyebrow text-[clamp(2rem,4.4vw,3.2rem)] -mb-1"
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={rise}
        className={`display ${toneCls} text-[clamp(2.4rem,7vw,5.4rem)]`}
      >
        {title}
      </motion.h2>
    </motion.header>
  );
}
