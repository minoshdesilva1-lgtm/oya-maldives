"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/ui/Emblem";
import ArrowPill from "@/components/ui/ArrowPill";
import { navLinks, site } from "@/content/site";
import { EASE_OYA } from "@/lib/motion";
import type Lenis from "lenis";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll while the mobile overlay is open.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the overlay on route change.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky z-50"
      style={{ top: "var(--frame-margin)" }}
    >
      <div className="content-px">
        <nav
          aria-label="Primary"
          className={`mt-3 flex items-center justify-between gap-4 rounded-pill transition-all duration-400 ${
            scrolled
              ? "bg-chalk/85 px-5 py-2.5 shadow-soft backdrop-blur-md ring-1 ring-sand-deep/50"
              : "px-2 py-3"
          }`}
        >
          <Logo />

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`label transition-colors hover:text-clay ${
                    isActive(l.href) ? "text-clay" : "text-teak"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ArrowPill href={site.whatsappLink} size="md">
                Book on WhatsApp
              </ArrowPill>
            </div>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full text-teak ring-1 ring-sand-deep/60 lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-0.5 w-5 bg-teak" />
                <span className="block h-0.5 w-5 bg-teak" />
                <span className="block h-0.5 w-5 bg-teak" />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-sand lg:hidden"
          >
            <div className="content-px flex items-center justify-between py-6">
              <Logo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full text-teak ring-1 ring-sand-deep"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
              className="content-px flex flex-1 flex-col justify-center gap-2"
            >
              {navLinks.map((l) => (
                <motion.li
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0, transition: { ease: EASE_OYA } },
                  }}
                >
                  <Link
                    href={l.href}
                    className={`display block py-2 text-[2.6rem] ${
                      isActive(l.href) ? "text-clay" : "text-teak"
                    }`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <div className="content-px pb-10">
              <ArrowPill href={site.whatsappLink} size="lg">
                Book on WhatsApp
              </ArrowPill>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
