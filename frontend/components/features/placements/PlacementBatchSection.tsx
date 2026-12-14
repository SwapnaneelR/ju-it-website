import type { PlacementBatch } from "@/config/placements";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function PlacementBatchSection({ batch }: { batch: PlacementBatch }) {
  const primaryStats = [
    { label: "Average Package", value: batch.averagePackage },
    { label: "Highest Package", value: batch.highestPackage },
    { label: "Placed", value: batch.placedPercentage },
    { label: "Offers > 10 LPA", value: String(batch.offersAbove10Lpa) },
  ];

  const secondarySpecs = [
    { label: "No. of Students", value: String(batch.totalStudents) },
    { label: "Admitted in Higher Studies", value: String(batch.higherStudiesCount) },
    { label: "Largest Recruiter", value: `${String(batch.largestRecruiter)}(${batch.largestRecruiterCount} offers)` },
  ];

  return (
    <section aria-label={batch.label}>
      <SectionHeader
        eyebrow={`Batch ${batch.batch}`}
        title={batch.label}
        className="mb-8"
      />

      <div className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {primaryStats.map((stat, index) => (
          <div
            key={stat.label}
            className={`px-5 py-7 ${
              index % 2 === 1 ? "border-l border-line" : ""
            } ${index >= 2 ? "border-t border-line lg:border-t-0 lg:border-l" : ""}`}
          >
            <p className="font-heading text-[clamp(1.6rem,2.2vw,2.2rem)] font-light tracking-[-0.02em] tabular-nums text-fg">
              {stat.value}
            </p>
            <p className="mt-2 font-heading text-caption uppercase tracking-[0.12em] text-fg-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <dl className="grid grid-cols-1 border-b border-line bg-surface-1 sm:grid-cols-3">
        {secondarySpecs.map((spec, index) => (
          <div
            key={spec.label}
            className={`px-5 py-5 ${
              index > 0 ? "border-t border-line-faint sm:border-t-0 sm:border-l sm:border-line" : ""
            }`}
          >
            <dt className="font-heading text-caption font-semibold uppercase tracking-[0.12em] text-fg-muted">
              {spec.label}
            </dt>
            <dd className="mt-1.5 font-heading text-[1.15rem] font-normal tabular-nums text-fg-1">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
