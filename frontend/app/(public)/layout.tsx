import { Suspense } from "react";
import { UIProvider } from "@/components/ui/UIProvider";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <UIProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-[var(--gutter)] focus:top-4 focus:z-[100] focus:bg-contrast focus:px-5 focus:py-3 focus:font-heading focus:text-body focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-contrast-fg"
      >
        Skip to content
      </a>
      <Suspense>
        <SmoothScroll />
        <SiteNav />
      </Suspense>
      {children}
      <SiteFooter />
    </UIProvider>
  );
}
