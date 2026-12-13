import type { Metadata } from "next";
import { ProgramPage } from "@/components/features/courses/ProgramPage";
import { UG_PROGRAM } from "@/content/programs";

export const metadata: Metadata = { title: "UG Program" };

export default function UgProgramPage() {
  return <ProgramPage title="UG Program" content={UG_PROGRAM} />;
}
