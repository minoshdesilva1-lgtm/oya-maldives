/**
 * The #1 signature device (BRIEF §4.1): a softly blurred, darkened warm tropical
 * photo fixed behind the whole site, with all real content living on a large
 * rounded-corner chalk panel that floats on top with ~28px of backdrop showing
 * on every side.
 */
export default function FloatingCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* fixed blurred backdrop */}
      <div aria-hidden className="fixed inset-0 -z-10 bg-teak">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/backdrop.webp)" }}
        />
        {/* warm darkening wash so the chalk card pops */}
        <div className="absolute inset-0 bg-teak/35" />
      </div>

      {/* the floating chalk card */}
      <div
        className="relative bg-chalk rounded-card shadow-lift"
        style={{
          margin: "var(--frame-margin)",
          borderRadius: "var(--radius-card)",
        }}
      >
        {children}
      </div>
    </>
  );
}
