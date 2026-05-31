"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import ArrowPill from "@/components/ui/ArrowPill";
import TornEdge from "@/components/ui/TornEdge";
import PalmWatermark from "@/components/ui/PalmWatermark";
import { site } from "@/content/site";
import { EASE_OYA } from "@/lib/motion";

export default function Hero() {
  const imgWrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgWrap,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);

  const item = {
    hidden: { opacity: 0, y: 26 },
    show: (d: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: EASE_OYA, delay: d },
    }),
  };

  return (
    <section className="relative overflow-hidden content-px pb-[var(--section-pad)] pt-14 sm:pt-20">
      <PalmWatermark corner="top-right" size={620} className="hidden md:block" />

      <div className="maxw relative">
        {/* trust line */}
        <motion.p
          variants={item}
          custom={0}
          initial="hidden"
          animate="show"
          className="mb-6 text-center text-sm font-medium text-honey"
        >
          ★ {site.rating} · #1 on Himmafushi · Tripadvisor Travelers&rsquo;
          Choice
        </motion.p>

        {/* two-voice headline */}
        <div className="relative text-center">
          <motion.span
            variants={item}
            custom={0.08}
            initial="hidden"
            animate="show"
            className="eyebrow relative z-10 block text-[clamp(2.2rem,6.5vw,4.6rem)]"
          >
            surf. explore. connect.
          </motion.span>
          <motion.h1
            variants={item}
            custom={0.16}
            initial="hidden"
            animate="show"
            className="display -mt-3 text-[clamp(3.1rem,12vw,8.6rem)] sm:-mt-6"
          >
            Surf the
            <br />
            Maldives
          </motion.h1>
        </div>

        {/* lead */}
        <motion.p
          variants={item}
          custom={0.26}
          initial="hidden"
          animate="show"
          className="mx-auto mt-7 max-w-xl text-center text-lg leading-relaxed text-teak-muted"
        >
          A new eco-conscious surf guesthouse on Himmafushi, steps from the
          legendary Jailbreaks break.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          custom={0.34}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <ArrowPill href={site.whatsappLink} size="lg">
            Book on WhatsApp
          </ArrowPill>
          <ArrowPill href="/rooms" variant="secondary" size="lg">
            See the rooms
          </ArrowPill>
        </motion.div>

        {/* hero image with torn top edge + parallax */}
        <motion.div
          ref={imgWrap}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_OYA, delay: 0.3 }}
          className="relative mt-12 h-[clamp(320px,52vw,620px)] overflow-hidden rounded-image shadow-lift"
        >
          <TornEdge edge="top" height={38} />
          <motion.div style={{ y }} className="absolute inset-0 scale-110">
            <Image
              src="/images/surf-break.webp"
              alt="The famous surf break off Himmafushi — surfers in the lineup with a shade hut on the sand"
              fill
              priority
              sizes="(max-width: 1320px) 100vw, 1320px"
              className="object-cover"
            />
          </motion.div>

          {/* paragraph flanking the image (lower-left overlay) */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teak/70 to-transparent p-6 sm:p-10">
            <p className="max-w-md font-body text-base leading-relaxed text-white sm:text-lg">
              Calm rooms, real island life, and waves at your doorstep —{" "}
              <span className="font-semibold">from ${site.priceFrom} a night.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
