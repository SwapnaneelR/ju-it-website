"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type RevealDelay = 0 | 80 | 160 | 240 | 320 | 400;

const delayClasses: Record<RevealDelay, string> = {
  0: "delay-0",
  80: "delay-[80ms]",
  160: "delay-[160ms]",
  240: "delay-[240ms]",
  320: "delay-[320ms]",
  400: "delay-[400ms]",
};

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: RevealDelay;
}) {
  const elementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.dataset.shown = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.shown = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      data-shown="false"
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out-soft",
        delayClasses[delay],
        "data-[shown=true]:translate-y-0 data-[shown=true]:opacity-100 data-[shown=false]:translate-y-6 data-[shown=false]:opacity-0",
        "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
