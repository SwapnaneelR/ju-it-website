import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlacementBatchSection } from "@/components/features/placements/PlacementBatchSection";
import { Reveal } from "@/components/ui/Reveal";
import { PLACEMENT_BATCHES } from "@/config/placements";

export const metadata: Metadata = {
  title: "Placements",
  description:
    "Batch-wise placement statistics, packages, recruiters, and higher studies records for the Department of Information Technology, Jadavpur University.",
};

export default function PlacementsPage() {
  return (
    <main id="main" className="min-h-[70svh] pt-(--nav-h)">
      <div className="mx-auto max-w-page px-(--gutter) py-[clamp(3rem,8vh,6rem)]">
        <header className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
              Career Outcomes
            </p>
            <h1 className="font-heading text-h1 font-light uppercase">
              Placements
            </h1>
            <p className="mt-3 max-w-prose font-body text-lead font-light text-fg-2">
              Batch-wise placement performance, compensation metrics, higher
              studies admissions, and key recruiters.
            </p>
          </div>
          <Link
            href="/internships"
            className="group inline-flex items-center gap-1.5 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-4 transition-colors hover:text-fg-2"
          >
            View Internships
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </header>

        <div className="space-y-16">
          {PLACEMENT_BATCHES.map((batch, index) => (
            <Reveal key={batch.batch} delay={index === 0 ? 0 : 80}>
              <PlacementBatchSection batch={batch} />
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
