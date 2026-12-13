import type { Metadata } from "next";
import { Hanken_Grotesk, Poppins } from "next/font/google";
import "./globals.css";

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

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} h-full`}>
      {/* <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head> */}
      <body className="min-h-full overflow-x-hidden bg-bg font-body text-fg antialiased">
        {children}
      </body>
    </html>
  );
}
