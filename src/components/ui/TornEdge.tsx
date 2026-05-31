/**
 * Ragged paper edge (BRIEF §4.5). Sits over the top or bottom of a photo so the
 * chalk surface appears torn across it. `color` should match the surface above
 * the photo (chalk by default).
 */
const TEAR =
  "M0,0 H1200 V17 L1160,26 L1120,13 L1080,30 L1040,19 L1000,32 L960,15 L920,28 L880,18 L840,31 L800,21 L760,34 L720,17 L680,29 L640,14 L600,31 L560,20 L520,33 L480,17 L440,28 L400,14 L360,31 L320,19 L280,33 L240,16 L200,29 L160,18 L120,32 L80,20 L40,33 L0,18 Z";

export default function TornEdge({
  edge = "top",
  color = "var(--color-chalk)",
  className = "",
  height = 34,
}: {
  edge?: "top" | "bottom";
  color?: string;
  className?: string;
  height?: number;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-10 ${edge === "top" ? "top-0" : "bottom-0"} ${className}`}
      style={{
        height,
        transform: edge === "bottom" ? "rotate(180deg)" : undefined,
        filter: "drop-shadow(0 5px 5px rgba(51,39,28,0.12))",
      }}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path d={TEAR} fill={color} />
      </svg>
    </div>
  );
}
