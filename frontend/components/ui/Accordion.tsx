"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/** A dropdown section whose content slides open. */
export function Accordion({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={cn("rounded-panel border bg-surface-1 transition-colors duration-300", open ? "border-line-glass-hover" : "border-line hover:border-line-hover")}>
      <h2>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={id}
          className="group flex w-full cursor-pointer items-center justify-between gap-5 px-5 py-5 text-left sm:px-8 sm:py-6"
        >
          <span className="min-w-0">
            <span className="block font-heading text-[clamp(1.15rem,2.2vw,1.6rem)] font-light uppercase leading-tight">{title}</span>
            {meta && <span className="mt-1.5 block text-small text-fg-muted">{meta}</span>}
          </span>
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
              open ? "border-contrast bg-contrast text-contrast-fg" : "border-line-strong text-fg-2 group-hover:border-fg",
            )}
          >
            <ChevronDown aria-hidden="true" strokeWidth={1.5} className={cn("size-5 transition-transform duration-500 ease-out-expo", open && "rotate-180")} />
          </span>
        </button>
      </h2>

      <div
        id={id}
        className={cn(
          "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows] duration-500 ease-out-expo",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        {/* inert keeps closed content out of the tab order. */}
        <div inert={!open} className="min-h-0 overflow-hidden">
          <div className="border-t border-line px-5 py-6 sm:px-8 sm:py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
