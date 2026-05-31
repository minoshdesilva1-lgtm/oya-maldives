"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import TornEdge from "@/components/ui/TornEdge";
import SeasonStrip from "@/components/ui/SeasonStrip";
import { breaks } from "@/content/breaks";
import { rise, inView } from "@/lib/motion";

export default function SurfSection() {
  return (
    <section className="section-pad content-px relative overflow-hidden">
      <div className="maxw grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="relative order-2 h-[clamp(340px,46vw,560px)] overflow-hidden rounded-image shadow-lift lg:order-1"
        >
          <TornEdge edge="top" height={32} />
          <Image
            src="/images/surf-break.webp"
            alt="Surfers in the lineup at the reef break just off Himmafushi"
            fill
            sizes="(max-width: 1024px) 100vw, 620px"
            className="object-cover"
          />
        </motion.div>

        <div className="order-1 lg:order-2">
          <SectionHeader
            eyebrow="the waves"
            title="Right off the island"
            align="left"
            tone="lagoon"
          />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-teak-muted">
            Himmafushi sits right beside{" "}
            <span className="font-semibold text-teak">Jailbreaks</span> — a fast,
            long right-hand reef break with three connecting take-off zones and
            barrel sections. It&rsquo;s an easy paddle-out from the island, with
            more world-class waves a short boat ride away.
          </p>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {breaks.map((b) => (
              <li
                key={b.name}
                className={`rounded-pill px-4 py-1.5 text-sm font-medium ${
                  b.highlight
                    ? "bg-lagoon text-white"
                    : "bg-sand text-teak"
                }`}
              >
                {b.name}
              </li>
            ))}
          </ul>

          <div className="mt-8 max-w-md">
            <SeasonStrip />
          </div>

          <div className="mt-9">
            <ArrowPill href="/surf" variant="lagoon" size="lg">
              Plan your surf trip
            </ArrowPill>
          </div>
        </div>
      </div>
    </section>
  );
}
