import type { Metadata } from "next";
import { AddNoticeForm } from "@/components/pages/addnotice/AddNoticeForm";

export const metadata: Metadata = {
  title: "Add Notice",
  description: "Publish a new notice to the department notice board.",
};

export default function AddNoticePage() {
  return (
    <main id="main" className="pt-[var(--nav-h)]">
      <AddNoticeForm />
    </main>
  );
}
