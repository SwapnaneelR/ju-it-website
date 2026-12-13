import type { Metadata } from "next";
import { CoursePage } from "@/components/features/courses/CoursePage";
import { InfrastructureTables } from "@/components/features/courses/InfrastructureTables";

export const metadata: Metadata = { title: "Infrastructure" };

export default function InfrastructurePage() {
  return (
    <CoursePage title="Infrastructure">
      <InfrastructureTables />
    </CoursePage>
  );
}
