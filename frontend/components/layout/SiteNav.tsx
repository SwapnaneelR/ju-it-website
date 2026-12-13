"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useUI } from "@/components/ui/UIProvider";
import { CurriculumMenu, MobileCurriculumMenu } from "@/components/layout/CurriculumMenu";
import { SITE_EMAIL, SITE_SOCIALS } from "@/config/site";

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const academicsLinks = [
  { label: "Faculty", href: "/faculty" },
  { label: "Courses", href: "/courses" },
  { label: "Research", href: "/research" },
];
const eventsLinks = [
  { label: "Extramural", href: "/events/extramural" },
  { label: "Departmental", href: "/events/departmental" },
];
const placementsLinks = [
  { label: "Placements", href: "/placements" },
  { label: "Internships", href: "/internships" },
];
const navItems = [
  { label: "Notices", href: "/notices" },
  { label: "Contact", href: "/contact" },
];
const mobileNavLinkClass =
  "flex min-h-[clamp(4rem,8vh,6rem)] items-center font-heading text-[clamp(2rem,3vw,3.2rem)] font-light tracking-[-0.02em] transition-colors hover:text-nav-text-hover";
const email = SITE_EMAIL;
const socials = SITE_SOCIALS;

export function SiteNav() {
  const pathname = usePathname();
  const { menuOpen, toggleMenu, closeMenu } = useUI();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const desktopMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const academicsRef = useRef<HTMLDivElement | null>(null);
  const academicsButtonRef = useRef<HTMLButtonElement | null>(null);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [academicsPinned, setAcademicsPinned] = useState(false);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);

  const eventsRef = useRef<HTMLDivElement | null>(null);
  const eventsButtonRef = useRef<HTMLButtonElement | null>(null);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [eventsPinned, setEventsPinned] = useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);

  const placementsRef = useRef<HTMLDivElement | null>(null);
  const placementsButtonRef = useRef<HTMLButtonElement | null>(null);
  const [placementsOpen, setPlacementsOpen] = useState(false);
  const [placementsPinned, setPlacementsPinned] = useState(false);
  const [mobilePlacementsOpen, setMobilePlacementsOpen] = useState(false);

  const isAcademicsActive = academicsLinks.some(
    (item) => pathname === item.href,
  );
  const isEventsActive = eventsLinks.some((item) => pathname === item.href);
  const isPlacementsActive = placementsLinks.some(
    (item) => pathname === item.href,
  );

  const closeAcademics = () => {
    setAcademicsOpen(false);
    setAcademicsPinned(false);
  };

  const closeEvents = () => {
    setEventsOpen(false);
    setEventsPinned(false);
  };

  const closePlacements = () => {
    setPlacementsOpen(false);
    setPlacementsPinned(false);
  };

  const handleCloseMenu = () => {
    setMobileAcademicsOpen(false);
    setMobileEventsOpen(false);
    setMobilePlacementsOpen(false);
    closeMenu();
  };

  useEffect(() => {
    if (!academicsOpen) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (
        academicsRef.current &&
        !academicsRef.current.contains(event.target as Node)
      ) {
        closeAcademics();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeAcademics();
        academicsButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [academicsOpen]);

  useEffect(() => {
    if (!eventsOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (eventsRef.current && !eventsRef.current.contains(event.target as Node)) {
        closeEvents();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeEvents();
        eventsButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [eventsOpen]);

  useEffect(() => {
    if (!placementsOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (placementsRef.current && !placementsRef.current.contains(event.target as Node)) {
        closePlacements();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePlacements();
        placementsButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [placementsOpen]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const overlay = overlayRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const desktopReturnTarget = desktopMenuButtonRef.current;
    const mobileReturnTarget = mobileMenuButtonRef.current;
    const closeButton = overlay?.querySelector<HTMLElement>(focusableSelector);

    closeButton?.focus();
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(overlay?.querySelectorAll<HTMLElement>(focusableSelector) ?? []);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = getFocusable();

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;

      const isDesktop = window.matchMedia("(min-width: 992px)").matches;
      const returnTarget = isDesktop ? desktopReturnTarget : mobileReturnTarget;

      (returnTarget ?? previousFocus)?.focus();
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-(--nav-h) items-center justify-between px-(--gutter)">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-(--nav-h) bg-linear-to-b from-nav-bg/65 to-transparent"
        />
        <div className="pointer-events-auto relative">
          <Logo />
        </div>
        <nav
          aria-label="Primary"
          className="pointer-events-auto relative hidden items-center gap-[clamp(1.25rem,calc(9vw-4.5rem),5rem)] lg:flex"
        >
          <Link
            href={navItems[0].href}
            aria-current={pathname === navItems[0].href ? "page" : undefined}
            className={cn(
              "font-heading text-[0.9rem] font-medium uppercase tracking-wide transition-colors hover:text-nav-text-hover",
              pathname === navItems[0].href
                ? "italic text-nav-text"
                : "text-nav-text",
            )}
          >
            {navItems[0].label}
          </Link>

          <div
            ref={academicsRef}
            onMouseEnter={() => setAcademicsOpen(true)}
            onMouseLeave={() => {
              if (!academicsPinned) {
                setAcademicsOpen(false);
              }
            }}
            className="relative"
          >
            <button
              ref={academicsButtonRef}
              type="button"
              onClick={() => {
                if (academicsPinned) {
                  closeAcademics();
                } else {
                  setAcademicsPinned(true);
                  setAcademicsOpen(true);
                }
              }}
              aria-haspopup="true"
              aria-expanded={academicsOpen}
              aria-controls="academics-menu"
              className="flex items-center gap-1.5 font-heading text-[0.9rem] font-medium uppercase tracking-wide transition-colors text-nav-text">
              Academics
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.75}
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  academicsOpen && "rotate-180",
                )}
              />
            </button>

            {academicsOpen && (
              <div
                id="academics-menu"
                className="absolute right-0 top-full z-50 pt-3"
              >
                <ul className="min-w-[13rem] overflow-hidden rounded-panel border border-line-strong bg-surface-1 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-md">
                  {academicsLinks.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAcademics}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "group flex items-center justify-between gap-6 rounded-tile px-3.5 py-2.5 font-heading text-[0.82rem] uppercase tracking-[0.08em] transition-colors",
                            isActive
                              ? "bg-surface-3 text-fg"
                              : "text-fg-3 hover:bg-surface-3 hover:text-fg",
                          )}
                        >
                          <span className={cn(isActive && "italic")}>
                            {item.label}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className={cn(
                              "size-3.5 transition-all duration-200",
                              isActive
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

          <CurriculumMenu />

          <div
            ref={eventsRef}
            onMouseEnter={() => setEventsOpen(true)}
            onMouseLeave={() => { if (!eventsPinned) setEventsOpen(false); }}
            className="relative"
          >
            <button
              ref={eventsButtonRef}
              type="button"
              onClick={() => {
                if (eventsPinned) {
                  closeEvents();
                } else {
                  setEventsPinned(true);
                  setEventsOpen(true);
                }
              }}
              aria-haspopup="true"
              aria-expanded={eventsOpen}
              aria-controls="events-menu"
              className={cn(
                "flex items-center gap-1.5 font-heading text-[0.9rem] font-medium uppercase tracking-wide transition-colors text-nav-text",
              )}
            >
              Events
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.75}
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  eventsOpen && "rotate-180",
                )}
              />
            </button>

            {eventsOpen && (
              <div id="events-menu" className="absolute right-0 top-full z-50 pt-3">
                <ul className="min-w-[13rem] overflow-hidden rounded-panel border border-line-strong bg-surface-1 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-md">
                  {eventsLinks.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeEvents}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "group flex items-center justify-between gap-6 rounded-tile px-3.5 py-2.5 font-heading text-[0.82rem] uppercase tracking-[0.08em] transition-colors",
                            isActive
                              ? "bg-surface-3 text-fg"
                              : "text-fg-3 hover:bg-surface-3 hover:text-fg",
                          )}
                        >
                          <span className={cn(isActive && "italic")}>{item.label}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className={cn(
                              "size-3.5 transition-all duration-200",
                              isActive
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

          <div
            ref={placementsRef}
            onMouseEnter={() => setPlacementsOpen(true)}
            onMouseLeave={() => { if (!placementsPinned) setPlacementsOpen(false); }}
            className="relative"
          >
            <button
              ref={placementsButtonRef}
              type="button"
              onClick={() => {
                if (placementsPinned) {
                  closePlacements();
                } else {
                  setPlacementsPinned(true);
                  setPlacementsOpen(true);
                }
              }}
              aria-haspopup="true"
              aria-expanded={placementsOpen}
              aria-controls="placements-menu"
              className={cn(
                "flex items-center gap-1.5 font-heading text-[0.9rem] font-medium uppercase tracking-wide transition-colors text-nav-text",
                isPlacementsActive && "italic",
              )}
            >
              Placements
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.75}
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  placementsOpen && "rotate-180",
                )}
              />
            </button>

            {placementsOpen && (
              <div id="placements-menu" className="absolute right-0 top-full z-50 pt-3">
                <ul className="min-w-[13rem] overflow-hidden rounded-panel border border-line-strong bg-surface-1 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-md">
                  {placementsLinks.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closePlacements}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "group flex items-center justify-between gap-6 rounded-tile px-3.5 py-2.5 font-heading text-[0.82rem] uppercase tracking-[0.08em] transition-colors",
                            isActive
                              ? "bg-surface-3 text-fg"
                              : "text-fg-3 hover:bg-surface-3 hover:text-fg",
                          )}
                        >
                          <span className={cn(isActive && "italic")}>{item.label}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className={cn(
                              "size-3.5 transition-all duration-200",
                              isActive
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

          <div className="flex items-center gap-6">
            <button
              ref={desktopMenuButtonRef}
              type="button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="font-heading text-[0.9rem] font-medium uppercase tracking-wide text-nav-text transition-colors hover:text-nav-text-hover"
            >
              Menu
            </button>
            <ThemeToggle />
          </div>
        </nav>
        <div className="pointer-events-auto relative flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            ref={mobileMenuButtonRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="flex min-h-11 items-center font-heading text-[0.9rem] font-semibold uppercase tracking-[0.12em] text-nav-text"
          >
            Menu
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="site-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 animate-fade-in overflow-y-auto bg-bg px-(--gutter) py-[calc(var(--nav-h)+2rem)]"
        >
          <button
            type="button"
            onClick={handleCloseMenu}
            className="absolute right-(--gutter) top-[1.6rem] flex min-h-11 items-center gap-2 font-heading text-[0.82rem] font-medium uppercase tracking-[0.12em] text-fg transition-colors hover:text-fg-2"
          >
            <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
            Close
          </button>

          <nav aria-label="Expanded" className="mx-auto max-w-page">
            <ul className="border-t border-line">
              <li className="border-b border-line">
                <Link
                  href={navItems[0].href}
                  onClick={handleCloseMenu}
                  aria-current={
                    pathname === navItems[0].href ? "page" : undefined
                  }
                  className={cn(
                    mobileNavLinkClass,
                    pathname === navItems[0].href
                      ? "italic text-fg"
                      : "text-fg-2",
                  )}
                >
                  {navItems[0].label}
                </Link>
              </li>

              <li className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setMobileAcademicsOpen((open) => !open)}
                  aria-expanded={mobileAcademicsOpen}
                  aria-controls="mobile-academics-menu"
                  className={cn(
                    mobileNavLinkClass,
                    "w-full justify-between gap-4 text-left",
                    isAcademicsActive ? "italic text-fg" : "text-fg-2",
                  )}
                >
                  <span>Academics</span>
                  <ChevronDown
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className={cn(
                      "size-[clamp(1.5rem,2.4vw,2.4rem)] shrink-0 transition-transform duration-200",
                      mobileAcademicsOpen && "rotate-180",
                    )}
                  />
                </button>

                {mobileAcademicsOpen && (
                  <ul
                    id="mobile-academics-menu"
                    className="pb-4 pl-[clamp(0.5rem,2vw,1.5rem)]"
                  >
                    {academicsLinks.map((item) => {
                      const isActive = pathname === item.href;

                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={handleCloseMenu}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-[clamp(3rem,6vh,4.5rem)] items-center border-t border-line-faint font-heading text-[clamp(1.3rem,2.4vw,2rem)] font-light tracking-[-0.01em] transition-colors hover:text-fg",
                              isActive ? "italic text-fg" : "text-fg-3",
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

              <MobileCurriculumMenu rowClass={mobileNavLinkClass} onNavigate={handleCloseMenu} />

              <li className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setMobileEventsOpen((open) => !open)}
                  aria-expanded={mobileEventsOpen}
                  aria-controls="mobile-events-menu"
                  className={cn(
                    mobileNavLinkClass,
                    "w-full justify-between gap-4 text-left",
                    isEventsActive ? "italic text-fg" : "text-fg-2",
                  )}
                >
                  <span>Events</span>
                  <ChevronDown
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className={cn(
                      "size-[clamp(1.5rem,2.4vw,2.4rem)] shrink-0 transition-transform duration-200",
                      mobileEventsOpen && "rotate-180",
                    )}
                  />
                </button>

                {mobileEventsOpen && (
                  <ul id="mobile-events-menu" className="pb-4 pl-[clamp(0.5rem,2vw,1.5rem)]">
                    {eventsLinks.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={handleCloseMenu}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-[clamp(3rem,6vh,4.5rem)] items-center border-t border-line-faint font-heading text-[clamp(1.3rem,2.4vw,2rem)] font-light tracking-[-0.01em] transition-colors hover:text-fg",
                              isActive ? "italic text-fg" : "text-fg-3",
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

              <li className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setMobilePlacementsOpen((open) => !open)}
                  aria-expanded={mobilePlacementsOpen}
                  aria-controls="mobile-placements-menu"
                  className={cn(
                    mobileNavLinkClass,
                    "w-full justify-between gap-4 text-left",
                    isPlacementsActive ? "italic text-fg" : "text-fg-2",
                  )}
                >
                  <span>Placements</span>
                  <ChevronDown
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className={cn(
                      "size-[clamp(1.5rem,2.4vw,2.4rem)] shrink-0 transition-transform duration-200",
                      mobilePlacementsOpen && "rotate-180",
                    )}
                  />
                </button>

                {mobilePlacementsOpen && (
                  <ul id="mobile-placements-menu" className="pb-4 pl-[clamp(0.5rem,2vw,1.5rem)]">
                    {placementsLinks.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={handleCloseMenu}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-[clamp(3rem,6vh,4.5rem)] items-center border-t border-line-faint font-heading text-[clamp(1.3rem,2.4vw,2rem)] font-light tracking-[-0.01em] transition-colors hover:text-fg",
                              isActive ? "italic text-fg" : "text-fg-3",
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

              <li className="border-b border-line">
                <Link
                  href="/magazine"
                  onClick={handleCloseMenu}
                  aria-current={pathname === "/magazine" ? "page" : undefined}
                  className={cn(
                    mobileNavLinkClass,
                    pathname === "/magazine" ? "italic text-fg" : "text-fg-2",
                  )}
                >
                  Magazine
                </Link>
              </li>

              <li className="border-b border-line">
                <Link
                  href="/clubs"
                  onClick={handleCloseMenu}
                  aria-current={pathname === "/clubs" ? "page" : undefined}
                  className={cn(
                    mobileNavLinkClass,
                    pathname === "/clubs" ? "italic text-fg" : "text-fg-2",
                  )}
                >
                  Clubs
                </Link>
              </li>

              <li className="border-b border-line">
                <Link
                  href={navItems[1].href}
                  onClick={handleCloseMenu}
                  aria-current={
                    pathname === navItems[1].href ? "page" : undefined
                  }
                  className={cn(
                    mobileNavLinkClass,
                    pathname === navItems[1].href
                      ? "italic text-fg"
                      : "text-fg-2",
                  )}
                >
                  {navItems[1].label}
                </Link>
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-8 border-t border-line pt-8">
              <a
                href={`mailto:${email}`}
                className="font-body text-small text-fg-2 underline decoration-1 underline-offset-4 transition-colors hover:text-accent-red-soft"
              >
                {email}
              </a>
              <ul className="flex items-center gap-3">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      className="flex size-11 items-center justify-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-fg"
                    >
                      <SocialIcon icon={social.icon} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
