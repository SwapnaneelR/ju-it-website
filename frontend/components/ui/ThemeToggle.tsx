"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import {
  applyTheme,
  getCurrentTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  nextTheme,
  notifyThemeChange,
  setTheme,
  subscribeTheme,
} from "@/lib/theme";

const TRANSITION_CLASS = "theme-transition";
const TRANSITION_DURATION = 450;

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const transitionTimer = useRef<number | null>(null);

  useEffect(() => {
    if (document.documentElement.dataset.theme === undefined) {
      applyTheme(getCurrentTheme());
      notifyThemeChange();
    }

    return () => {
      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  const toggle = () => {
    const root = document.documentElement;

    root.classList.add(TRANSITION_CLASS);
    setTheme(nextTheme(theme));

    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
    }

    transitionTimer.current = window.setTimeout(() => {
      root.classList.remove(TRANSITION_CLASS);
      transitionTimer.current = null;
    }, TRANSITION_DURATION);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === "light" ? "Switch to dark mode" : "Switch to light mode"
      }
      aria-pressed={theme === "light"}
      className={cn(
        "relative flex size-11 items-center justify-center rounded-full text-nav-text transition-colors hover:border-line-strong hover:nav-text-hover",
        className,
      )}
    >
      <Sun
        aria-hidden="true"
        strokeWidth={1.75}
        className="theme-icon theme-icon-sun size-[18px]"
      />
      <Moon
        aria-hidden="true"
        strokeWidth={1.75}
        className="theme-icon theme-icon-moon size-[18px]"
      />
    </button>
  );
}
