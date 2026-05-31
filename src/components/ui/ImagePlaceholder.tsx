/**
 * Clearly-labelled drop-in slot for photography we don't have yet (BRIEF §3).
 * Never used to fabricate stock — it tells the owner exactly what to add.
 */
export default function ImagePlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-image border-2 border-dashed border-sand-deep bg-sand/50 p-6 text-center ${className}`}
    >
      <span className="max-w-[16rem]">
        <span className="label block text-clay">Photo needed</span>
        <span className="mt-1 block text-sm text-teak-muted">{label}</span>
      </span>
    </div>
  );
}
