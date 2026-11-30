import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const eyebrow = "About the department";
const title = "A department built for what comes next";
const lead =
  "Add a concise introduction to the Department of Information Technology at Jadavpur University here.";
const paragraphs = [
  "Replace this paragraph with the department's history, academic philosophy, and the kind of problems its students and faculty work on.",
  "Use this space for research culture, industry connections, labs, and community. Keep it direct and specific to the department.",
];
const tags = ["Teaching", "Research", "Industry"];
const specs = [
  { label: "Established", value: "Add year" },
  { label: "Programs", value: "Add UG / PG / PhD programs" },
  { label: "Focus areas", value: "Add research domains" },
  { label: "Location", value: "Jadavpur, Kolkata" },
];

export function AboutDepartment() {
  return (
    <section
      id="about"
      className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
    >
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <SectionHeader eyebrow={eyebrow} title={title} />

        <div className="grid gap-[4vw] lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <p className="max-w-prose font-body text-lead font-light text-fg-2">
              {lead}
            </p>
            <div className="mt-8 max-w-prose space-y-5 text-body text-fg-3">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-pill border border-line-glass bg-white/[.04] px-3 py-1.5 font-heading text-[0.78rem] font-medium text-fg-1"
                >
                  <span aria-hidden="true" className="text-accent-cyan">
                    ✦
                  </span>
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <dl className="border-t border-line lg:border-l lg:border-t-0 lg:pl-[3vw]">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="border-b border-line py-4 lg:pl-[3vw]"
                >
                  <dt className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-muted">
                    {spec.label}
                  </dt>
                  <dd className="mt-2 text-[0.95rem] leading-normal text-fg-1">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
