import type { Metadata } from "next";
import { Hanken_Grotesk, Poppins } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/ui/UIProvider";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { SiteNav } from "@/components/sections/SiteNav";
import { SiteFooter } from "@/components/sections/SiteFooter";

const heading = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-heading-family",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Department of Information Technology | Jadavpur University",
    template: "%s | JU IT",
  },
  description:
    "Official website of the Department of Information Technology at Jadavpur University.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} h-full`}>
      <body className="min-h-full overflow-x-hidden bg-bg font-body text-fg antialiased">
        <UIProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-[var(--gutter)] focus:top-4 focus:z-[100] focus:bg-white focus:px-5 focus:py-3 focus:font-heading focus:text-body focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-ink"
          >
            Skip to content
          </a>
          <SmoothScroll />
          <SiteNav />
          {children}
          <SiteFooter />
        </UIProvider>
      </body>
    </html>
  );
}
