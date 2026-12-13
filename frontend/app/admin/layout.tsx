import type { Metadata } from "next";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export const metadata: Metadata = {
  title: { default: "Admin Panel", template: "%s | Admin" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ThemeToggle className="fixed bottom-4 right-4 z-40 shadow-lg" />
    </>
  );
}
