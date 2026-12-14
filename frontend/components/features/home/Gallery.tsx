"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { galleryImages } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Autoplay from "embla-carousel-autoplay";

export function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true }, [
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    queueMicrotask(sync);
    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);
    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  return (
    <section
      id="gallery"
      className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
    >
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <SectionHeader
          eyebrow="Campus Life"
          title="Gallery"
          action={
            galleryImages.length > 1 ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center border border-line text-fg-muted transition-colors hover:border-line-hover hover:text-fg"
                >
                  <span aria-hidden="true">&#8592;</span>
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center border border-line text-fg-muted transition-colors hover:border-line-hover hover:text-fg"
                >
                  <span aria-hidden="true">&#8594;</span>
                </button>
              </div>
            ) : null
          }
        />

        <Reveal>
          {galleryImages.length === 0 ? (
            <div className="flex aspect-[16/7] items-center justify-center border border-line bg-surface-1">
              <p className="font-heading text-small uppercase tracking-[0.12em] text-fg-muted">
                Gallery images coming soon
              </p>
            </div>
          ) : (
            <div>
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="-ml-4 flex">
                  {galleryImages.map((image, index) => (
                    <div
                      key={image.id}
                      className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_70%] lg:flex-[0_0_50%]"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface-1">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 70vw, 100vw"
                          className="object-cover"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {scrollSnaps.length > 1 && (
                <div className="mt-6 flex items-center gap-2" aria-label="Gallery position">
                  {scrollSnaps.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => scrollTo(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      aria-current={index === selectedIndex ? "true" : undefined}
                      className={[
                        "h-2 w-2 rounded-full border border-line transition-colors",
                        index === selectedIndex ? "bg-fg" : "bg-transparent hover:border-line-hover",
                      ].join(" ")}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
