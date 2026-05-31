"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OYA } from "@/lib/motion";

export type AccordionItem = { title: string; content: string };

/**
 * Two looks (BRIEF §6.4 / §6.10):
 *  - "contrast": active row is solid clay with white text, inactive on sand.
 *  - "list": hairline-divided rows with a chevron that rotates on open.
 */
export default function Accordion({
  items,
  variant = "list",
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  variant?: "contrast" | "list";
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  if (variant === "contrast") {
    return (
      <div className="flex flex-col gap-3">
        {items.map((it, i) => {
          const active = open === i;
          return (
            <div
              key={it.title}
              className={`overflow-hidden rounded-2xl transition-colors duration-300 ${
                active ? "bg-clay text-white shadow-soft" : "bg-sand text-teak"
              }`}
            >
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`${baseId}-${i}`}
                onClick={() => setOpen(active ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-body text-sm font-semibold uppercase tracking-[0.06em]">
                  {it.title}
                </span>
                <Chevron active={active} light={active} />
              </button>
              <Panel id={`${baseId}-${i}`} active={active}>
                <p
                  className={`px-6 pb-6 text-[0.95rem] leading-relaxed ${
                    active ? "text-white/90" : "text-teak-muted"
                  }`}
                >
                  {it.content}
                </p>
              </Panel>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {items.map((it, i) => {
        const active = open === i;
        return (
          <div key={it.title} className="border-b hairline">
            <button
              type="button"
              aria-expanded={active}
              aria-controls={`${baseId}-${i}`}
              onClick={() => setOpen(active ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-body text-sm font-semibold uppercase tracking-[0.05em] text-teak sm:text-[0.95rem]">
                {it.title}
              </span>
              <Chevron active={active} />
            </button>
            <Panel id={`${baseId}-${i}`} active={active}>
              <p className="pb-6 pr-8 text-[0.95rem] leading-relaxed text-teak-muted">
                {it.content}
              </p>
            </Panel>
          </div>
        );
      })}
    </div>
  );
}

function Panel({
  id,
  active,
  children,
}: {
  id: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence initial={false}>
      {active && (
        <motion.div
          id={id}
          role="region"
          key="content"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_OYA }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Chevron({ active, light = false }: { active: boolean; light?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
        active ? "rotate-180" : ""
      } ${light ? "text-white" : "text-teak"}`}
      fill="none"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
