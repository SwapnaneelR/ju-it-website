import type { Metadata } from "next";
import { ComingSoon, CoursePage } from "@/components/features/courses/CoursePage";

export const metadata: Metadata = { title: "Video Lectures" };

export default function VideoLecturesPage() {
  return (
    <CoursePage title="Video Lectures">
      <ComingSoon items={["Recorded sessions, grouped by subject"]} />
    </CoursePage>
  );
}
