"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import Monogram from "@/components/ui/Monogram";
import { testimonials } from "@/content/testimonials";
import { EASE_OYA } from "@/lib/motion";

export default function TestimonialsStrip() {
  const n = testimonials.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => setI((p) => (p + dir + n) % n),
    [n],
  );

  // gentle autoplay; disabled under reduced motion + while hovered
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    const t = setInterval(() => go(1), 5500);
    return () => clearInterval(t);
  }, [go, paused]);

  const prev = (i - 1 + n) % n;
  const next = (i + 1) % n;
  const current = testimonials[i];

  return (
    <section className="section-pad content-px relative overflow-hidden">
      <div className="maxw">
        <SectionHeader eyebrow="guests" title="What people are saying" />

        <div
          className="relative mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* three-up avatar row */}
          <div className="flex items-center justify-center gap-4 sm:gap-8">
            <Monogram
              t={testimonials[prev]}
              className="hidden h-40 w-40 opacity-50 blur-[1px] sm:block"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: EASE_OYA }}
              >
                <Monogram
                  t={current}
                  className="h-56 w-56 shadow-lift sm:h-64 sm:w-64"
                  large
                />
              </motion.div>
            </AnimatePresence>
            <Monogram
              t={testimonials[next]}
              className="hidden h-40 w-40 opacity-50 blur-[1px] sm:block"
            />
          </div>

          {/* arrows */}
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="absolute left-0 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-teak shadow-soft transition-transform hover:scale-105 sm:left-[12%]"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="absolute right-0 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-teak shadow-soft transition-transform hover:scale-105 sm:right-[12%]"
          >
            <Arrow dir="right" />
          </button>

          {/* quote */}
          <div className="mx-auto mt-10 max-w-2xl text-center">
            <span
              aria-hidden
              className="serif block text-6xl leading-none text-clay"
            >
              &rdquo;
            </span>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE_OYA }}
              >
                <p className="serif text-2xl leading-snug text-teak sm:text-3xl">
                  {current.quote}
                </p>
                <footer className="mt-4">
                  <span className="font-body text-sm font-semibold text-teak">
                    {current.name}
                  </span>
                  <span className="font-body text-sm text-teak-muted">
                    {" "}
                    · {current.trip}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* dots */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, d) => (
              <button
                key={d}
                type="button"
                aria-label={`Go to testimonial ${d + 1}`}
                aria-current={d === i}
                onClick={() => setI(d)}
                className={`h-2 rounded-full transition-all ${
                  d === i ? "w-6 bg-clay" : "w-2 bg-sand-deep"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <ArrowPill href="/testimonials" variant="secondary" size="lg">
            Read all stories
          </ArrowPill>
        </div>
      </div>
    </section>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
