import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ABOUT_IMAGE_SRC = "/about-dept.jpeg";
const ABOUT_IMAGE_ALT = "Department of Information Technology";

const eyebrow = "Department of Information Technology";
const title = "About the department";
const lead =
  "Fusion of digital communication, network technologies and software methodologies necessitates new skills and theoretical background. There is a strong requirement of large number of trained professionals to meet the growing job market in IT sector. Thus, a new star is born in the form of a new academic programme at Jadavpur University in 2000 which in turn became a full-fledged department of Information Technology in 2001. ";
const paragraphs = [
  "Sometimes, we ask ourselves, “Why do we exist as a department? And, what really drives us?” Only two words answer these two questions: Hype and Trends. As we begin to mature, we see that the department is not growing vertically rather it penetrates horizontally through all bodies of knowledge: humanities, science and technology.",
  "So, we grow and fly in an ever expanding space and, even, the sky is not the limit!",
];
const specs = [
  { label: "Established", value: "2000" },
  { label: "Programs", value: "B.E. IT, M.E. IT" },
  { label: "NBA Accredition", value: "UG Program is accredited by National Board of Accredition" },
  { label: "Location", value: "Jadavpur University Salt Lake Campus, Kolkata" },
];

export function AboutDepartment() {
  return (
    <section
      id="about"
      className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
    >
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <SectionHeader eyebrow={eyebrow} title={title} />

        <div className="grid gap-[4vw] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <Reveal>
            <p className="max-w-prose font-body text-lead font-light text-fg-2">
              {lead}
            </p>
            <div className="mt-8 max-w-prose space-y-5 text-body text-fg-3">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden border border-line bg-bg-1">
                <Image
                  src={ABOUT_IMAGE_SRC}
                  alt={ABOUT_IMAGE_ALT}
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <dl className="mt-10 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {specs.map((spec) => (
              <div key={spec.label} className="border-b border-line py-4">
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
    </section>
  );
}
