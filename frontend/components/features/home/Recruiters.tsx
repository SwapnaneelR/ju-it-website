import Image from "next/image";
import { recruiters } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

const stagger = [0, 80, 160, 240, 320, 400] as const;

export function Recruiters() {
  return (
    <section
      id="recruiters"
      className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
    >
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <Reveal>
          <h2 className="font-heading text-mega font-light">Recruiters</h2>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-[1vw]">
          {recruiters.map((recruiter, index) => (
            <Reveal key={recruiter.id} delay={stagger[index % stagger.length]}>
              <div className="group flex h-[10vh] w-[10vh] items-center justify-center border border-[#676767] bg-bg p-3 transition-colors duration-300 hover:border-line-hover lg:h-[30vh] lg:w-[30vh] lg:p-6">
                {recruiter.logoSrc ? (
                  <Image
                    src={recruiter.logoSrc}
                    alt={recruiter.name}
                    width={240}
                    height={240}
                    className="max-h-full max-w-full object-contain transition duration-300"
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
    </section>
  );
}
