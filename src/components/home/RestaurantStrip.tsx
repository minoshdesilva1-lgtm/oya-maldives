"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import ArrowPill from "@/components/ui/ArrowPill";
import { site } from "@/content/site";
import { rise, inView } from "@/lib/motion";

export default function RestaurantStrip() {
  return (
    <section className="section-pad content-px relative overflow-hidden bg-chalk-2">
      <div className="maxw grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="relative h-[clamp(300px,42vw,500px)] overflow-hidden rounded-image shadow-lift"
        >
          <Image
            src="/images/restaurant-burger.webp"
            alt="A double cheeseburger and a basket of fries on a sunlit wooden board at OYA Restaurant"
            fill
            sizes="(max-width: 1024px) 100vw, 620px"
            className="object-cover"
          />
        </motion.div>

        <div>
          <SectionHeader eyebrow="eat" title="OYA Restaurant" align="left" />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-teak-muted">
            Fresh, generous island cooking served in a relaxed, communal setting.
            Breakfast is included on many rates, and the kitchen keeps the good
            stuff coming from sunrise sessions to sunset.
          </p>
          <div className="mt-9">
            <ArrowPill href={site.whatsappLink} variant="secondary" size="lg">
              Ask about dining
            </ArrowPill>
          </div>
        </div>
      </div>
    </section>
  );
}
