import Image from "next/image";
import {
  achievementHighlights,
  achievementStats,
  recruiters,
} from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const stagger = [0, 80, 160, 240, 320, 400] as const;
const eyebrow = "Achievements & placements";
const title = "Outcomes worth highlighting";
const recruiterTitle = "Recruiters";

export function Achievements() {
  return (
    <section id="achievements" className="py-[clamp(3rem,8vh,6rem)]">
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <SectionHeader eyebrow={eyebrow} title={title} />

        <Reveal>
          <div className="grid grid-cols-2 gap-y-8 border-y border-line py-9 md:flex md:flex-wrap md:items-center md:justify-between md:gap-y-0">
            {achievementStats.map((stat) => (
              <div
                key={stat.id}
                className="relative px-5 text-center md:px-8 md:text-left md:first:pl-0 md:last:pr-0 md:before:absolute md:before:left-0 md:before:top-1/2 md:before:h-9 md:before:w-px md:before:-translate-y-1/2 md:before:bg-line md:before:content-[''] md:first:before:hidden"
              >
                <p className="font-heading text-[clamp(1.6rem,2.2vw,2.2rem)] font-light tabular-nums text-fg">
                  {stat.value}
                </p>
                <p className="mt-2 font-heading text-caption font-semibold uppercase tracking-[0.12em] text-fg-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-[clamp(3rem,7vh,5rem)] grid gap-6 md:grid-cols-3">
          {achievementHighlights.map((item, index) => (
            <Reveal key={item.id} delay={stagger[index] ?? 0}>
              <article className="group flex h-full flex-col rounded-card border border-line-glass bg-surface-alt p-8 shadow-[0_10px_30px_rgba(0,0,0,.5)] transition duration-[350ms] ease-out-expo hover:-translate-y-1.5 hover:border-line-glass-hover hover:shadow-[0_20px_45px_rgba(0,0,0,.7),0_0_35px_rgba(0,229,255,.08)]">
                <p className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                  {item.tag}
                </p>
                <h3 className="mt-5 font-heading text-h3 font-semibold transition-colors duration-200 group-hover:text-accent-cyan">
                  {item.title}
                </h3>
                <p className="mt-4 text-[0.94rem] leading-[1.65] text-fg-3">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-[clamp(4rem,10vh,8rem)]">
          <h3 className="font-heading text-mega font-light">{recruiterTitle}</h3>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {recruiters.map((recruiter, index) => (
              <Reveal key={recruiter.id} delay={stagger[index % stagger.length]}>
                <div className="group flex aspect-square w-full items-center justify-center border border-line-strong bg-bg p-4 transition-colors hover:border-line-hover">
                  {recruiter.logoSrc ? (
                    <Image
                      src={recruiter.logoSrc}
                      alt={recruiter.name}
                      width={160}
                      height={160}
                      className="max-h-[70%] max-w-[70%] object-contain grayscale transition duration-300 group-hover:grayscale-0"
                    />
                  ) : (
                    <span className="text-center font-heading text-small font-medium uppercase tracking-[0.12em] text-fg-muted">
                      {recruiter.name}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
