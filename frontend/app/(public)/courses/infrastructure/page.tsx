import type { Metadata } from "next";
import { ComingSoon, CoursePage } from "@/components/features/courses/CoursePage";

export const metadata: Metadata = { title: "Infrastructure" };

export default function InfrastructurePage() {
  return (
    <CoursePage title="Infrastructure">
      <ComingSoon items={["Laboratories", "Research and project labs", "Equipment summary"]} />
    </CoursePage>
  );
}
