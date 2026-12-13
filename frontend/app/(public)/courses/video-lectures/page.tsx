import type { Metadata } from "next";
import { CoursePage } from "@/components/features/courses/CoursePage";
import { VideoLectures } from "@/components/features/courses/VideoLectures";

export const metadata: Metadata = { title: "Video Lectures" };

export default function VideoLecturesPage() {
  return (
    <CoursePage title="Video Lectures">
      <VideoLectures />
    </CoursePage>
  );
}
