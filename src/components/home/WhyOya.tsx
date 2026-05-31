"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion, { type AccordionItem } from "@/components/ui/Accordion";
import { rise, inView } from "@/lib/motion";

const benefits: AccordionItem[] = [
  {
    title: "Steps from the surf",
    content:
      "Paddle out to Jailbreaks right off the island; boats to Sultans, Honkys & Cokes in minutes.",
  },
  {
    title: "Eco-conscious by design",
    content:
      "Low-impact, locally built, and designed to sit lightly on the island and its reef.",
  },
  {
    title: "Real island connection",
    content:
      "A communal sand gathering space, weekend activities, and genuine Maldivian hospitality.",
  },
  {
    title: "Brand-new comfort",
    content:
      "Spotless modern rooms — A/C, hot water, fridge, in-room coffee and fast WiFi throughout.",
  },
];

export default function WhyOya() {
  return (
    <section className="section-pad content-px relative">
      <div className="maxw grid items-center gap-12 lg:grid-cols-[1.05fr_0.85fr]">
        <div>
          <SectionHeader eyebrow="why us?" title="Why OYA" align="left" />
          <div className="mt-10">
            <Accordion items={benefits} variant="contrast" defaultOpen={0} />
          </div>
        </div>

        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="relative aspect-[4/5] overflow-hidden rounded-image shadow-lift lg:aspect-[3/4]"
        >
          <Image
            src="/images/common-pingpong.webp"
            alt="OYA common area with a blue ping-pong table, cane chairs and a raffia pendant lamp"
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
