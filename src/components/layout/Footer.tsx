"use client";

import Link from "next/link";
import { Emblem } from "@/components/ui/Emblem";
import { scrollToTop } from "@/components/layout/SmoothScroll";
import { site, socials, navLinks } from "@/content/site";

export default function Footer() {
  return (
    <footer className="relative mt-10">
      {/* BACK TO TOP — clay circle notched into the top edge of the sand band */}
      <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-full bg-chalk p-2.5">
          <button
            type="button"
            onClick={scrollToTop}
            className="grid h-24 w-24 place-items-center rounded-full bg-clay text-white transition-colors duration-300 hover:bg-clay-deep sm:h-28 sm:w-28"
          >
            <span className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                <path
                  d="M12 19V5M5 12l7-7 7 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="label text-[0.6rem] text-white">Back to top</span>
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-[var(--radius-card)] bg-sand">
        <div className="content-px maxw pb-12 pt-28 sm:pt-32">
          {/* top row */}
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <address className="not-italic">
              <p className="label mb-3 text-clay">Find us</p>
              {site.address.lines.map((l) => (
                <p key={l} className="text-sm leading-relaxed text-teak">
                  {l}
                </p>
              ))}
              <a
                href={site.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-teak transition-colors hover:text-clay"
              >
                WhatsApp {site.whatsapp}
              </a>
            </address>

            <p className="serif max-w-sm text-right text-[1.45rem] leading-snug text-teak md:text-left">
              {site.mission}
            </p>
          </div>

          {/* socials */}
          <ul className="mt-12 grid grid-cols-2 gap-4 border-y hairline py-7 sm:flex sm:items-center sm:justify-between">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label text-teak transition-colors hover:text-clay"
                >
                  {s.label}
                </a>
              </li>
            ))}
            {navLinks.slice(1).map((l) => (
              <li key={l.href} className="hidden sm:block">
                <Link
                  href={l.href}
                  className="label text-teak transition-colors hover:text-clay"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* bottom bar */}
          <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <p className="order-2 text-xs text-teak-muted sm:order-1">
              © 2026 OYA Maldives. All rights reserved.
            </p>
            <div className="order-1 flex items-center gap-2 text-teak sm:order-2">
              <Emblem className="h-6 w-6" />
              <span className="serif text-xl font-semibold tracking-[0.06em]">
                OYA
              </span>
            </div>
            <div className="order-3 flex gap-6">
              <span className="label cursor-default text-teak-muted">
                Privacy Policy
              </span>
              <span className="label cursor-default text-teak-muted">Terms</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
