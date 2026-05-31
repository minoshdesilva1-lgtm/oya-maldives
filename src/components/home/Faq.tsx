"use client";

import Image from "next/image";
import { motion } from "motion/react";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
import PalmWatermark from "@/components/ui/PalmWatermark";
import { faqs } from "@/content/faqs";
import { rise, inView } from "@/lib/motion";

export default function Faq() {
  return (
    <section className="section-pad content-px relative overflow-hidden">
      <PalmWatermark corner="top-left" size={520} className="hidden md:block" />
      <div className="maxw">
        <SectionHeader eyebrow="faq" title="Good to know" />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Accordion
            items={faqs.map((f) => ({ title: f.q, content: f.a }))}
            variant="list"
            defaultOpen={0}
          />
          <motion.div
            variants={rise}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="relative hidden aspect-[4/5] overflow-hidden rounded-image shadow-lift lg:block"
          >
            <Image
              src="/images/room-clean.webp"
              alt="A bright, clean OYA bedroom with a cane headboard and palm framed in the window"
              fill
              sizes="480px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
