import type { Metadata } from "next";
import { Suspense } from "react";
import { AlumniBrowser } from "@/components/features/alumni/AlumniBrowser";

export const metadata: Metadata = {
  title: "Alumni",
  description:
    "Alumni of the Department of Information Technology, Jadavpur University, batch by batch.",
};

function AlumniFallback() {
  return (
    <div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Loading alumni"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-28 animate-pulse rounded-card border border-line bg-surface-1"
        />
      ))}
    </div>
  );
}

export default function AlumniPage() {
  return (
    <main id="main" className="min-h-[70svh] pt-(--nav-h)">
      <div className="px-(--gutter) py-16">
        <header className="mb-10 border-b border-line pb-6">
          <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
            Our community
          </p>
          <h1 className="font-heading text-h2 font-light uppercase">Alumni</h1>
          <p className="mt-3 max-w-2xl font-body text-small text-fg-3">
            Graduates of the Department of Information Technology, organised by
            passing-out batch.
          </p>
        </header>

        <Suspense fallback={<AlumniFallback />}>
          <AlumniBrowser />
        </Suspense>
      </div>
    </main>
  );
}
