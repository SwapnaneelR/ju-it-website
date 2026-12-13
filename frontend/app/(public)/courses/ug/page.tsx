import type { Metadata } from "next";
import { ComingSoon, CoursePage } from "@/components/features/courses/CoursePage";

export const metadata: Metadata = { title: "UG Program" };

export default function UgProgramPage() {
  return (
    <CoursePage title="UG Program">
      <ComingSoon items={["Syllabus and curriculum", "Programme profile", "Programme history timeline", "Educational objectives (PEOs)", "Specific outcomes (PSOs)", "Mission-PEO matrix"]} />
    </CoursePage>
  );
}
