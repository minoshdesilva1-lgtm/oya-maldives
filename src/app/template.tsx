"use client";

import { motion } from "motion/react";
import { EASE_OYA } from "@/lib/motion";

/** Re-mounts on every route change → a gentle page-transition fade (BRIEF §5). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OYA }}
    >
      {children}
    </motion.div>
  );
}
