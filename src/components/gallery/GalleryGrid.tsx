"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gallery } from "@/content/gallery";
import { EASE_OYA } from "@/lib/motion";

const aspect: Record<string, string> = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  normal: "aspect-[4/5]",
};

export default function GalleryGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const n = gallery.length;

  const go = useCallback(
    (dir: number) =>
      setOpen((p) => (p === null ? p : (p + dir + n) % n)),
    [n],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <>
      <div className="columns-2 gap-5 md:columns-3 [&>*]:mb-5">
        {gallery.map((g, i) => (
          <motion.button
            key={g.src}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: EASE_OYA }}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-image shadow-soft"
            aria-label={`Open photo: ${g.caption}`}
          >
            <div className={`relative ${aspect[g.span ?? "normal"]}`}>
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teak/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="eyebrow absolute bottom-3 left-4 text-2xl text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {g.caption}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-teak/90 p-4 backdrop-blur-sm"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={gallery[open].caption}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-teak"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-teak sm:left-8"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-teak sm:right-8"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>

            <motion.figure
              key={open}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: EASE_OYA }}
              className="relative flex max-h-[86vh] max-w-4xl flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[78vh] w-[88vw] max-w-4xl overflow-hidden rounded-image">
                <Image
                  src={gallery[open].src}
                  alt={gallery[open].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="eyebrow mt-3 text-3xl text-honey">
                {gallery[open].caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
