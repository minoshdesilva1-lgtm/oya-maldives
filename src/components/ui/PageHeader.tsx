"use client";

import { motion } from "motion/react";
import { rise, stagger } from "@/lib/motion";

/** Consistent inner-page header: script eyebrow + uppercase display + lead. */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  tone = "clay",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "clay" | "lagoon";
}) {
  return (
    <motion.header
      variants={stagger}
      initial="hidden"
      animate="show"
      className="content-px maxw flex flex-col items-center pb-6 pt-16 text-center sm:pt-24"
    >
      <motion.span
        variants={rise}
        className="eyebrow text-[clamp(2rem,4.4vw,3.2rem)] -mb-1"
      >
        {eyebrow}
      </motion.span>
      <motion.h1
        variants={rise}
        className={`display text-[clamp(2.6rem,8vw,6rem)] ${tone === "lagoon" ? "text-lagoon" : "text-clay"}`}
      >
        {title}
      </motion.h1>
      {lead && (
        <motion.p
          variants={rise}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-teak-muted"
        >
          {lead}
        </motion.p>
      )}
    </motion.header>
  );
}
