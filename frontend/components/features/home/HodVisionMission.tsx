import Image from "next/image";
import { hodMessage, visionMission } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

const HOD_IMAGE_SRC = "/hod.jpeg";
const HOD_IMAGE_ALT =
    "Head of Department, Department of Information Technology";

export function HodVisionMission() {
    return (
        <section
            id="hod-vision-mission"
            className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
        >
            <div className="mx-auto max-w-page px-[var(--gutter)]">
                <div className="grid gap-[4vw] lg:grid-cols-5">
                    <Reveal className="lg:col-span-3">
                        <div>
                            <h2 className="font-heading text-h2 font-light uppercase text-fg">
                                {hodMessage.heading}
                            </h2>
                            <div className="mt-12 grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(220px,300px)] md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] sm:items-center">
                                <div className="max-w-prose space-y-5 font-body text-body text-fg-3">
                                    {hodMessage.paragraphs.map(
                                        (paragraph, index) => (
                                            <p key={index}>{paragraph}</p>
                                        ),
                                    )}
                                </div>
                                <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-bg-1">
                                    <Image
                                        src={HOD_IMAGE_SRC}
                                        alt={HOD_IMAGE_ALT}
                                        fill
                                        sizes="(min-width: 768px) 340px, (min-width: 640px) 300px, 100vw"
                                        className="object-cover rounded-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={160} className="lg:col-span-2">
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
                                    {visionMission.missionItems.map(
                                        (item, index) => (
                                            <li
                                                key={index}
                                                className="flex items-start gap-3"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="mt-[0.65em] h-1.5 w-1.5 shrink-0 bg-accent-cyan"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
