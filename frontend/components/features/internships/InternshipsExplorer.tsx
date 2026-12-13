"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { InternshipBatch } from "@/config/internships";
import { InternshipBatchSection } from "./InternshipBatchSection";

export function InternshipsExplorer({
  batches,
}: {
  batches: readonly InternshipBatch[];
}) {
  const [selectedBatch, setSelectedBatch] = useState(batches[0]?.batch ?? "");

  const currentBatch =
    batches.find((item) => item.batch === selectedBatch) ?? batches[0];

  if (!currentBatch) {
    return null;
  }

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <label
          htmlFor="internship-batch-select"
          className="font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted"
        >
          Select Batch
        </label>
        <div className="relative min-w-[13rem]">
          <select
            id="internship-batch-select"
            value={currentBatch.batch}
            onChange={(event) => setSelectedBatch(event.target.value)}
            className="w-full appearance-none rounded border border-line-strong bg-surface-5 px-4 py-3 pr-10 font-heading text-small font-medium uppercase tracking-[0.08em] text-fg transition-colors hover:border-line-hover"
          >
            {batches.map((item) => (
              <option key={item.batch} value={item.batch}>
                {item.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            strokeWidth={1.75}
            className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-muted"
          />
        </div>
      </div>

      <div key={currentBatch.batch} className="animate-fade-in">
        <InternshipBatchSection batch={currentBatch} />
      </div>
    </div>
  );
}
