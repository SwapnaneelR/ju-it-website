"use client";

import { useEffect, useRef } from "react";
import { useUI } from "./UIProvider";

interface SmoothScrollInstance {
  raf: (time: number) => void;
  stop: () => void;
  start: () => void;
  destroy: () => void;
}

export function SmoothScroll() {
  const { menuOpen } = useUI();
  const instanceRef = useRef<SmoothScrollInstance | null>(null);
  const menuOpenRef = useRef(menuOpen);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
    const instance = instanceRef.current;

    if (!instance) {
      return;
    }

    if (menuOpen) {
      instance.stop();
    } else {
      instance.start();
    }
  }, [menuOpen]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches) {
      return;
    }

    let cancelled = false;
    let frame = 0;

    import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled || reduceMotion.matches) {
          return;
        }

        const instance = new Lenis({
          duration: 1.1,
          smoothWheel: true,
        }) as unknown as SmoothScrollInstance;

        instanceRef.current = instance;

        if (menuOpenRef.current) {
          instance.stop();
        }

        const raf = (time: number) => {
          instance.raf(time);
          frame = window.requestAnimationFrame(raf);
        };

        frame = window.requestAnimationFrame(raf);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, []);

  return null;
}
