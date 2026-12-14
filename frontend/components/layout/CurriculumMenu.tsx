"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { COURSE_LINKS } from "@/config/courses";

// Menu-only: "All Courses" links to the /courses overview and is not part of
// COURSE_LINKS, so it stays out of the overview page's own link list.
const COURSE_MENU_LINKS = [
  ...COURSE_LINKS,
  { label: "All Courses", href: "/courses" },
] as const;

/** Desktop "Courses" dropdown. */
export function CurriculumMenu() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const isActive = COURSE_MENU_LINKS.some((item) => pathname === item.href);

  const close = () => {
    setOpen(false);
    setPinned(false);
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        close();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!pinned) setOpen(false);
      }}
      className="relative"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          if (pinned) {
            close();
          } else {
            setPinned(true);
            setOpen(true);
          }
        }}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="curriculum-menu"
        className={cn(
          "flex items-center gap-1.5 whitespace-nowrap font-heading text-[0.9rem] font-medium uppercase tracking-wide transition-colors text-nav-text",
          isActive && "italic",
        )}
      >
        Courses
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <div id="curriculum-menu" className="absolute left-0 top-full z-50 pt-3">
          <ul className="min-w-[15rem] overflow-hidden rounded-panel border border-line-strong bg-surface-1 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-md">
            {COURSE_MENU_LINKS.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "group flex items-center justify-between gap-6 whitespace-nowrap rounded-tile px-3.5 py-2.5 font-heading text-[0.82rem] uppercase tracking-[0.08em] transition-colors",
                      current ? "bg-surface-3 italic text-fg" : "text-fg-3 hover:bg-surface-3 hover:text-fg",
                    )}
                  >
                    {item.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={cn(
                        "size-3.5 transition-all duration-200",
                        current
                          ? "text-fg-2 opacity-100"
                          : "text-fg-ghost opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

/** The same links as an expandable row in the full-screen menu. */
export function MobileCurriculumMenu({
  rowClass,
  onNavigate,
}: {
  rowClass: string;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = COURSE_MENU_LINKS.some((item) => pathname === item.href);

  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-curriculum-menu"
        className={cn(rowClass, "w-full justify-between gap-4 text-left", isActive ? "italic text-fg" : "text-fg-2")}
      >
        <span>Courses</span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.25}
          className={cn("size-[clamp(1.5rem,2.4vw,2.4rem)] shrink-0 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <ul id="mobile-curriculum-menu" className="pb-4 pl-[clamp(0.5rem,2vw,1.5rem)]">
          {COURSE_MENU_LINKS.map((item) => {
            const current = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex min-h-[clamp(3rem,6vh,4.5rem)] items-center border-t border-line-faint font-heading text-[clamp(1.3rem,2.4vw,2rem)] font-light tracking-[-0.01em] transition-colors hover:text-fg",
                    current ? "italic text-fg" : "text-fg-3",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}
