"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { SocialIconName } from "@/components/ui/SocialIcon";
import { useUI } from "@/components/ui/UIProvider";

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const navItems = [
  { label: "Home", href: "/" },
  { label: "Announcements", href: "/notices" },
  { label: "Faculty", href: "/faculty" },
  { label: "Courses", href: "/courses" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Placements", href: "/placements" },
];
const email = "department@example.edu";
const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "X", href: "#", icon: "x" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { menuOpen, toggleMenu, closeMenu } = useUI();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const desktopMenuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);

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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-[var(--nav-h)] items-center justify-between px-[var(--gutter)]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[var(--nav-h)] bg-gradient-to-b from-black/70 to-transparent"
        />
        <div className="pointer-events-auto relative">
          <Logo />
        </div>
        <nav
          aria-label="Primary"
          className="pointer-events-auto relative hidden items-center gap-[clamp(2rem,7vw,7rem)] lg:flex"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "font-heading text-[0.9rem] font-medium uppercase tracking-wide transition-colors hover:text-fg",
                  isActive ? "italic text-fg" : "text-fg-3",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            ref={desktopMenuButtonRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="font-heading text-[0.9rem] font-medium uppercase tracking-wide text-fg transition-colors hover:text-fg-2"
          >
            Menu
          </button>
        </nav>
        <button
          ref={mobileMenuButtonRef}
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          className="pointer-events-auto relative flex min-h-11 items-center font-heading text-[0.9rem] font-semibold uppercase tracking-[0.12em] text-fg lg:hidden"
        >
          Menu
        </button>
      </header>

      {menuOpen && (
        <div
          id="site-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 animate-fade-in overflow-y-auto bg-bg px-[var(--gutter)] py-[calc(var(--nav-h)+2rem)]"
        >
          <button
            type="button"
            onClick={closeMenu}
            className="absolute right-[var(--gutter)] top-[1.6rem] flex min-h-11 items-center gap-2 font-heading text-[0.82rem] font-medium uppercase tracking-[0.12em] text-fg transition-colors hover:text-fg-2"
          >
            <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
            Close
          </button>

          <nav aria-label="Expanded" className="mx-auto max-w-page">
            <ul className="border-t border-line">
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <li key={item.href} className="border-b border-line">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-[clamp(4rem,8vh,6rem)] items-center font-heading text-[clamp(2rem,3vw,3.2rem)] font-light tracking-[-0.02em] transition-colors hover:text-[#efefef]",
                        isActive ? "italic text-fg" : "text-fg-2",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-8">
              <a
                href={`mailto:${email}`}
                className="font-body text-small text-fg-2 underline decoration-1 underline-offset-4 transition-colors hover:text-accent-red-soft"
              >
                {email}
              </a>
              <ul className="flex items-center gap-5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      className="flex size-11 items-center justify-center text-fg-muted transition-colors hover:text-fg"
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
