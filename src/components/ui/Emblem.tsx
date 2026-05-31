import Link from "next/link";

/**
 * The OYA emblem, recreated as inline SVG from the brand reference
 * (a thin circle crossed by a single tapered, flowing "sun-on-the-water" wave).
 * Uses currentColor so it inherits text color.
 */
export function Emblem({
  className,
  title = "OYA Maldives emblem",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={title}
      fill="none"
    >
      <circle
        cx="50"
        cy="47"
        r="30"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <path
        d="M8 63 C 26 54 38 53 50 56 C 62 59 74 53 92 42 C 74 57 62 63 50 60 C 38 57 26 58 8 63 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Full wordmark lockup: emblem + serif "OYA" with spaced "MALDIVES" beneath. */
export function Logo({
  className,
  stacked = true,
  href = "/",
}: {
  className?: string;
  stacked?: boolean;
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="OYA Maldives — home"
      className={`group inline-flex items-center gap-3 text-teak ${className ?? ""}`}
    >
      <Emblem className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="flex flex-col leading-none">
        <span className="serif text-[1.7rem] font-semibold tracking-[0.04em] leading-[0.85]">
          OYA
        </span>
        {stacked && (
          <span className="serif text-[0.6rem] font-medium uppercase tracking-[0.55em] text-teak-muted">
            Maldives
          </span>
        )}
      </span>
    </Link>
  );
}
