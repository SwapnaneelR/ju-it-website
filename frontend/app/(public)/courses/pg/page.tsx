import type { Metadata } from "next";
import { ComingSoon, CoursePage } from "@/components/features/courses/CoursePage";

export const metadata: Metadata = { title: "PG Program" };

export default function PgProgramPage() {
  return (
    <CoursePage title="PG Program">
      <ComingSoon items={["Syllabus and curriculum", "Programme profile", "Programme history timeline", "Educational objectives (PEOs)", "Specific outcomes (PSOs)"]} />
    </CoursePage>
  );
}
