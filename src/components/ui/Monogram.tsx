import type { Testimonial } from "@/content/testimonials";

/** Tasteful initial avatar on a sand background — used instead of fake faces. */
export default function Monogram({
  t,
  className = "",
  large = false,
}: {
  t: Testimonial;
  className?: string;
  large?: boolean;
}) {
  return (
    <div
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-image ${className}`}
      style={{
        background:
          "radial-gradient(120% 120% at 30% 20%, var(--color-chalk-2), var(--color-sand) 55%, var(--color-sand-deep))",
      }}
    >
      <span
        className={`serif font-semibold text-clay ${large ? "text-6xl" : "text-4xl"}`}
      >
        {t.initials}
      </span>
      <div className="absolute bottom-3 flex gap-0.5" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} viewBox="0 0 24 24" className="h-3 w-3 text-honey" fill="currentColor" aria-hidden>
            <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
          </svg>
        ))}
      </div>
    </div>
  );
}
