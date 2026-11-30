"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/cn";

export const CATEGORIES = [
  "All",
  "Examination",
  "Placement",
  "Internship",
  "Academic",
  "Holiday",
  "Events",
  "General",
] as const;

export type NoticeCategory = (typeof CATEGORIES)[number];

export function NoticeFilters({
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
}: {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  search: string;
  onSearchChange: (s: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Category filter pills */}
      <div
        role="group"
        aria-label="Filter notices by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              aria-pressed={isActive}
              className={cn(
                "h-9 min-w-11 rounded-full border px-4 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-200",
                isActive
                  ? "border-transparent bg-white text-ink shadow-[0_0_16px_rgba(255,255,255,.18)]"
                  : "border-line-strong bg-surface-4 text-fg-muted hover:border-line-hover hover:text-fg-2",
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search input */}
      <div className="relative shrink-0 lg:w-60">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-fg-ghost"
          strokeWidth={1.5}
        />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search notices…"
          aria-label="Search notices by title or description"
          className="h-9 w-full rounded-full border border-line-strong bg-surface-5 pl-9 pr-4 font-body text-small text-fg placeholder:text-fg-ghost focus:border-fg-muted focus:outline-none focus:ring-4 focus:ring-fg-ghost/20"
        />
      </div>
    </div>
  );
}
