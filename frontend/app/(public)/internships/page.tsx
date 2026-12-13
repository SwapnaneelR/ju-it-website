import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InternshipsExplorer } from "@/components/features/internships/InternshipsExplorer";
import { INTERNSHIP_BATCHES } from "@/config/internships";

export const metadata: Metadata = {
  title: "Internships",
  description:
    "Batch-wise student internship offers and recruiting companies for the Department of Information Technology, Jadavpur University.",
};

export default function InternshipsPage() {
  return (
    <main id="main" className="min-h-[70svh] pt-(--nav-h)">
      <div className="mx-auto max-w-page px-(--gutter) py-[clamp(3rem,8vh,6rem)]">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
              Industry Training
            </p>
            <h1 className="font-heading text-h1 font-light uppercase">
              Internships
            </h1>
            <p className="mt-3 max-w-prose font-body text-lead font-light text-fg-2">
              Batch-wise internship selections and partner organizations across
              the Department of Information Technology.
            </p>
          </div>
          <Link
            href="/placements"
            className="group inline-flex items-center gap-1.5 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-4 transition-colors hover:text-fg-2"
          >
            View Placements
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </header>

        <InternshipsExplorer batches={INTERNSHIP_BATCHES} />
      </div>
    </main>
  );
}
