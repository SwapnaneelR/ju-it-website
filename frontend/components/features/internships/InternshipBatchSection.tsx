import type { InternshipBatch } from "@/config/internships";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function InternshipBatchSection({ batch }: { batch: InternshipBatch }) {
  return (
    <section aria-label={batch.label}>
      <SectionHeader
        eyebrow={`Batch ${batch.batch}`}
        title={batch.label}
        action={
          <span className="font-heading text-eyebrow uppercase tracking-[0.2em] text-fg-muted">
            {batch.records.length} Students
          </span>
        }
        className="mb-8"
      />

      <div className="border-t border-line">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12">
          {batch.records.map((record, index) => (
            <div
              key={`${batch.batch}-${record.studentName}-${record.company}`}
              className="flex items-center justify-between gap-4 border-b border-line-faint px-2 py-4 transition-colors hover:bg-surface-1"
            >
              <div className="flex min-w-0 items-baseline gap-4">
                <span
                  aria-hidden="true"
                  className="font-heading text-small tabular-nums text-fg-dim"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="truncate font-heading text-[1.05rem] font-normal tracking-[0.01em] text-fg">
                  {record.studentName}
                </span>
              </div>
              <span className="shrink-0 font-body text-small text-fg-2">
                {record.company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
