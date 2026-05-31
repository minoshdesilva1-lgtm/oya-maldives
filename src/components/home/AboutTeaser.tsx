"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import TornEdge from "@/components/ui/TornEdge";
import PalmWatermark from "@/components/ui/PalmWatermark";
import { rise, inView } from "@/lib/motion";

export default function AboutTeaser() {
  return (
    <section className="section-pad content-px relative overflow-hidden bg-chalk-2">
      <PalmWatermark corner="bottom-left" size={520} className="hidden md:block" />
      <div className="maxw grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <SectionHeader
            eyebrow="about us"
            title="Built for calm & connection"
            align="left"
          />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-teak-muted">
            OYA is a design-led, eco-conscious guesthouse made to feel like home
            on a quiet local island. Open sand spaces, rattan and teak, and the
            steady sound of nature — built so you can slow down, surf, and meet
            good people.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-teak-muted">
            Brand-new and lovingly run, it&rsquo;s the kind of place you arrive at
            as a guest and leave as a friend.
          </p>
          <div className="mt-9">
            <ArrowPill href="/about" variant="secondary" size="lg">
              More about us
            </ArrowPill>
          </div>
        </div>

        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="relative h-[clamp(340px,46vw,560px)] overflow-hidden rounded-image shadow-lift"
        >
          <TornEdge edge="top" height={34} />
          <Image
            src="/images/signage-bougainvillea.webp"
            alt="The wooden OYA Maldives signage with pink bougainvillea against a white wall"
            fill
            sizes="(max-width: 1024px) 100vw, 620px"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
