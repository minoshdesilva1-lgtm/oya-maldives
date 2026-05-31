import { season } from "@/content/breaks";

/** Compact 12-month surf-season bar: good months lagoon, peak swell darker. */
export default function SeasonStrip({ showLabel = true }: { showLabel?: boolean }) {
  return (
    <div>
      {showLabel && (
        <p className="label mb-2 text-teak-muted">
          Surf season · best{" "}
          <span className="text-lagoon">Mar–Oct</span> · peak{" "}
          <span className="text-lagoon">Jun–Aug</span>
        </p>
      )}
      <div className="flex gap-1">
        {season.map((m) => (
          <div key={m.month} className="flex-1 text-center">
            <div
              className={`h-9 rounded-md ${
                m.peak
                  ? "bg-lagoon"
                  : m.good
                    ? "bg-lagoon/45"
                    : "bg-sand"
              }`}
              title={`${m.month}${m.peak ? " — peak swell" : m.good ? " — good" : ""}`}
            />
            <span className="mt-1 block text-[0.6rem] font-medium text-teak-muted">
              {m.month.charAt(0)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
