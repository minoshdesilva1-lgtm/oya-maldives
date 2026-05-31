"use client";

import Image from "next/image";
import { motion } from "motion/react";

const drop = {
  hidden: (tilt: number) => ({ opacity: 0, y: -64, rotate: tilt - 9 }),
  show: (tilt: number) => ({
    opacity: 1,
    y: 0,
    rotate: tilt,
    transition: { type: "spring" as const, stiffness: 90, damping: 9, mass: 0.8 },
  }),
};

/** White-bordered photo pinned to the clothesline with a wooden peg (BRIEF §4.5). */
export default function Polaroid({
  src,
  alt,
  caption,
  tilt = 0,
  className = "",
  sizes = "(max-width: 768px) 45vw, 220px",
}: {
  src: string;
  alt: string;
  caption: string;
  tilt?: number;
  className?: string;
  sizes?: string;
}) {
  return (
    <motion.figure
      variants={drop}
      custom={tilt}
      whileHover={{ rotate: 0, y: -6, transition: { duration: 0.3 } }}
      className={`relative origin-top shadow-soft ${className}`}
      style={{ transformOrigin: "top center" }}
    >
      {/* wooden peg */}
      <span
        aria-hidden
        className="absolute -top-3 left-1/2 z-20 h-5 w-3 -translate-x-1/2 rounded-sm"
        style={{
          background:
            "linear-gradient(180deg,#caa06a,#9c7338)",
          boxShadow: "0 2px 4px rgba(51,39,28,.35)",
        }}
      />
      <div className="bg-white p-2.5 pb-9">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-sand">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>
        <figcaption className="eyebrow absolute inset-x-0 bottom-1.5 text-center text-[1.4rem] leading-none text-honey">
          {caption}
        </figcaption>
      </div>
    </motion.figure>
  );
}
