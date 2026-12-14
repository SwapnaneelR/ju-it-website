import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { ResearchTabs } from "@/components/features/research/ResearchTabs";
import { RESEARCH_SCHOLARS } from "@/config/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research activities, publications, patents, and sponsored projects of the Department of Information Technology, Jadavpur University.",
};

export default function ResearchPage() {
  return (
    <main id="main" className="min-h-[70svh] pt-(--nav-h)">
      <div className="mx-auto max-w-page px-(--gutter) py-[clamp(3rem,8vh,6rem)]">
        <header className="mb-14 border-b border-line pb-6">
          <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
            Department of Information Technology
          </p>
          <h1 className="font-heading text-h1 font-light uppercase">Research</h1>
          <p className="mt-3 max-w-prose font-body text-lead font-light text-fg-2">
            Publications, patents, sponsored projects, and PhD scholar activity
            across the department.
          </p>
        </header>

        {/* Research Scholar Statistics */}
        <Reveal>
          <section aria-label="Research scholar statistics" className="mb-16">
            <h2 className="mb-6 font-heading text-h3 font-light uppercase tracking-[-0.01em] text-fg">
              Research Scholars
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-body text-small">
                <thead>
                  <tr className="border-b border-line">
                    <th className="py-3 pr-8 text-left font-heading text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-fg-ghost">
                      Year
                    </th>
                    <th className="py-3 pr-8 text-right font-heading text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-fg-ghost">
                      Registered
                    </th>
                    <th className="py-3 pr-8 text-right font-heading text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-fg-ghost">
                      PhD Awarded
                    </th>
                    <th className="py-3 text-right font-heading text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-fg-ghost">
                      Total Scholars
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {RESEARCH_SCHOLARS.map((row, i) => (
                    <tr
                      key={row.year}
                      className={`border-b border-line-faint transition-colors hover:bg-surface-1 ${
                        i === 0 ? "bg-surface-1/50" : ""
                      }`}
                    >
                      <td className="py-3.5 pr-8 font-heading text-[0.82rem] font-medium text-fg">
                        {row.year}
                      </td>
                      <td className="py-3.5 pr-8 text-right font-body text-[0.9rem] text-fg-2">
                        {row.registered ?? "—"}
                      </td>
                      <td className="py-3.5 pr-8 text-right font-body text-[0.9rem] text-fg-2">
                        {row.awarded ?? "—"}
                      </td>
                      <td className="py-3.5 text-right font-heading text-[0.9rem] font-semibold text-fg">
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </Reveal>

        {/* Publications / Patents / Sponsored Projects */}
        <Reveal delay={80}>
          <section aria-label="Research output">
            <h2 className="mb-6 font-heading text-h3 font-light uppercase tracking-[-0.01em] text-fg">
              Research Output
            </h2>
            <ResearchTabs />
          </section>
        </Reveal>
      </div>
    </main>
  );
}
