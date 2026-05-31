"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import { rooms } from "@/content/rooms";

export default function RoomsTeaser() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current) return;
      const overflow =
        track.current.scrollWidth - viewport.current.offsetWidth;
      setDrag(overflow > 0 ? overflow : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="content-px maxw">
        <SectionHeader eyebrow="stay" title="Your Island Room" />
      </div>

      <div
        ref={viewport}
        className="relative mt-14 overflow-hidden pl-[var(--content-pad)]"
      >
        {/* DRAG hint badge */}
        <motion.div
          aria-hidden
          animate={{ opacity: dragging ? 0 : 1, scale: dragging ? 0.85 : 1 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-clay/90 text-white backdrop-blur md:grid"
        >
          <span className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="M8 12h8M8 12l3-3M8 12l3 3M16 12l-3-3M16 12l-3 3"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="label text-[0.6rem] text-white">Drag</span>
          </span>
        </motion.div>

        <motion.div
          ref={track}
          drag="x"
          dragConstraints={{ left: -drag, right: 0 }}
          dragElastic={0.08}
          onDragStart={() => setDragging(true)}
          onDragEnd={() => setDragging(false)}
          whileTap={{ cursor: "grabbing" }}
          className="flex w-max cursor-grab gap-6 pr-[var(--content-pad)]"
        >
          {rooms.map((room) => (
            <article
              key={room.slug}
              className="relative h-[clamp(360px,46vw,520px)] w-[clamp(260px,33vw,380px)] shrink-0 overflow-hidden rounded-image shadow-soft"
            >
              <Image
                src={room.image}
                alt={room.alt}
                fill
                draggable={false}
                sizes="(max-width: 768px) 80vw, 380px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teak/75 via-teak/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <h3 className="serif text-2xl font-semibold text-white">
                    {room.name}
                  </h3>
                  <p className="text-sm text-white/80">{room.blurb}</p>
                </div>
                <p className="shrink-0 text-right font-body text-sm font-medium text-white">
                  <span className="block text-xs uppercase tracking-wider text-white/70">
                    from
                  </span>
                  ${room.priceFrom}
                  <span className="text-white/70">/night</span>
                </p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      <div className="content-px maxw mt-12 flex justify-center">
        <ArrowPill href="/rooms" variant="secondary" size="lg">
          View all rooms
        </ArrowPill>
      </div>
    </section>
  );
}
