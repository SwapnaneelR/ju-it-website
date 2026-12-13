import type { Metadata } from "next";
import { ClubCard } from "@/components/features/clubs/ClubCard";
import { Reveal } from "@/components/ui/Reveal";
import { CLUBS } from "@/config/clubs";

export const metadata: Metadata = {
  title: "Clubs",
  description:
    "Student clubs and societies of the Department of Information Technology, Jadavpur University.",
};

export default function ClubsPage() {
  return (
    <main id="main" className="min-h-[70svh] pt-(--nav-h)">
      <div className="mx-auto max-w-page px-(--gutter) py-[clamp(3rem,8vh,6rem)]">
        <header className="mb-12 border-b border-line pb-6">
          <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
            Student life
          </p>
          <h1 className="font-heading text-h1 font-light uppercase">Clubs</h1>
          <p className="mt-3 max-w-prose font-body text-lead font-light text-fg-2">
            Student-led communities and societies of the Department of
            Information Technology.
          </p>
        </header>

        <section aria-label="Department clubs">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {CLUBS.map((club, index) => (
              <Reveal key={club.id} delay={index === 0 ? 0 : 80}>
                <ClubCard club={club} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
