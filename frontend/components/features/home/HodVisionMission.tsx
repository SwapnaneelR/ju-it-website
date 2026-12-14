import { hodMessage, visionMission } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

export function HodVisionMission() {
  return (
    <section
      id="hod-vision-mission"
      className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
    >
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <div className="grid gap-[4vw] lg:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="font-heading text-h2 font-light uppercase text-fg">
                {hodMessage.heading}
              </h2>
              <div className="mt-6 max-w-prose space-y-5 font-body text-body text-fg-3">
                {hodMessage.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-[4vw] lg:pt-0">
              <div>
                <h2 className="font-heading text-h2 font-light uppercase text-fg">
                  {visionMission.visionHeading}
                </h2>
                <p className="mt-6 max-w-prose font-body text-body text-fg-3">
                  {visionMission.visionText}
                </p>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <h2 className="font-heading text-h2 font-light uppercase text-fg">
                  {visionMission.missionHeading}
                </h2>
                <ul className="mt-6 max-w-prose space-y-3.5 font-body text-body text-fg-3">
                  {visionMission.missionItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[0.65em] h-1.5 w-1.5 shrink-0 bg-accent-cyan"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
