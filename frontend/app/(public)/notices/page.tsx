import type { Metadata } from "next";
import { NoticeBoard } from "@/components/features/notices/NoticeBoard";

export const metadata: Metadata = {
  title: "Notices",
  description:
    "Official notices and announcements from the Department of Information Technology, Jadavpur University.",
};

export default function NoticesPage() {
  return (
    <main id="main" className="pt-[var(--nav-h)]">
      <NoticeBoard />
    </main>
  );
}
