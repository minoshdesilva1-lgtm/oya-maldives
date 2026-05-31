/**
 * Large, faint tone-on-tone palm frond bleeding from a corner (BRIEF §4.5).
 * ~7% opacity, decorative only.
 */
export default function PalmWatermark({
  corner = "top-right",
  className = "",
  size = 520,
}: {
  corner?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  className?: string;
  size?: number;
}) {
  const pos: Record<string, string> = {
    "top-right": "-top-16 -right-16 rotate-[15deg]",
    "top-left": "-top-16 -left-16 -rotate-[15deg] -scale-x-100",
    "bottom-right": "-bottom-20 -right-16 rotate-[150deg]",
    "bottom-left": "-bottom-20 -left-16 -rotate-[150deg] -scale-x-100",
  };
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 select-none text-sand-deep opacity-[0.5] ${pos[corner]} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="currentColor">
        {/* stylised palm frond: central rachis + tapering leaflets */}
        <g>
          <path
            d="M100 6 C 102 70 104 130 110 196 C 106 150 104 90 100 6 Z"
            opacity="0.9"
          />
          {Array.from({ length: 13 }).map((_, i) => {
            const t = i / 12;
            const y = 18 + t * 150;
            const len = 70 * (1 - t * 0.65);
            return (
              <g key={i}>
                <path
                  d={`M101 ${y} C ${101 - len * 0.5} ${y - len * 0.5}, ${101 - len} ${y - len * 0.2}, ${101 - len} ${y + 6} C ${101 - len * 0.55} ${y + 2}, ${101 - len * 0.2} ${y + 3}, 101 ${y}`}
                  opacity="0.85"
                />
                <path
                  d={`M101 ${y} C ${101 + len * 0.5} ${y - len * 0.5}, ${101 + len} ${y - len * 0.2}, ${101 + len} ${y + 6} C ${101 + len * 0.55} ${y + 2}, ${101 + len * 0.2} ${y + 3}, 101 ${y}`}
                  opacity="0.85"
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
