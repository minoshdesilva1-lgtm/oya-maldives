import type { ReactNode } from "react";

/**
 * Sand note card with deckled top/bottom edges and two translucent honey
 * masking-tape strips on opposite corners (BRIEF §4.5).
 */
export default function TapedNote({
  children,
  className = "",
  tilt = -1.2,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
}) {
  return (
    <div
      className={`relative ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {/* tape — top-left */}
      <Tape className="-top-4 left-6 -rotate-12" />
      {/* tape — bottom-right */}
      <Tape className="-bottom-4 right-8 rotate-[8deg]" />

      <div className="deckle-mask bg-sand px-8 py-10 shadow-soft sm:px-12 sm:py-14">
        {children}
      </div>
    </div>
  );
}

function Tape({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-20 h-7 w-24 ${className}`}
      style={{
        background:
          "linear-gradient(90deg, color-mix(in srgb, var(--color-honey) 60%, transparent), color-mix(in srgb, var(--color-honey) 38%, transparent))",
        boxShadow: "var(--shadow-tape)",
        // frayed tape ends
        clipPath:
          "polygon(3% 0, 97% 0, 100% 22%, 98% 50%, 100% 80%, 96% 100%, 4% 100%, 0 78%, 2% 50%, 0 20%)",
      }}
    />
  );
}
