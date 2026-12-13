"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** A programme's history, newest first. The line fills as the page scrolls. */
export function Timeline({ title, entries }: { title: string; entries: { years: string; text: string }[] }) {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.6;
      const box = element.getBoundingClientRect();
      const progress = still ? 1 : Math.min(1, Math.max(0, (marker - box.top) / box.height));
      if (fill.current) fill.current.style.transform = `scaleY(${progress})`;
      for (const item of element.querySelectorAll<HTMLElement>("li")) {
        item.dataset.passed = String(still || item.getBoundingClientRect().top + 32 < marker);
      }
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section aria-labelledby="history-heading">
      <h2 id="history-heading" className="mb-12 font-heading text-h2 font-light uppercase lg:text-center">{title}</h2>

      <div className="relative">
        <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-line-strong lg:left-1/2">
          <span ref={fill} className="block h-full w-full origin-top bg-fg [transform:scaleY(0)]" />
        </span>

        <ol ref={list} className="space-y-8 lg:space-y-0">
          {entries.map((entry, index) => {
            const right = index % 2 === 1;
            return (
              <li key={entry.years} className="group relative pl-10 lg:grid lg:grid-cols-2 lg:pb-6 lg:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-8 z-10 size-[15px] rounded-full border border-line-hover bg-bg transition-all duration-500 group-data-[passed=true]:border-fg group-data-[passed=true]:bg-fg group-data-[passed=true]:shadow-[0_0_0_6px_var(--line-glass)] lg:left-[calc(50%-7px)]"
                />
                <Reveal className={cn(right ? "lg:col-start-2 lg:pl-14" : "lg:pr-14")}>
                  <article className="rounded-card border border-line-glass bg-surface-1 p-6 transition duration-300 ease-out-expo hover:-translate-y-1 hover:border-line-glass-hover sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <p className="font-heading text-[clamp(2rem,4vw,3rem)] font-light tabular-nums leading-none">{entry.years}</p>
                      {index === 0 && (
                        <span className="rounded-pill bg-contrast px-3 py-1 font-heading text-caption font-semibold uppercase tracking-[0.12em] text-contrast-fg">
                          Latest
                        </span>
                      )}
                    </div>
                    <p className="mt-3 font-heading text-caption font-semibold uppercase tracking-[0.2em] text-fg-muted">
                      Information Technology
                    </p>
                    <p className="mt-4 border-t border-line pt-4 text-fg-2">{entry.text}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
