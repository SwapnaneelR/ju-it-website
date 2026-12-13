import type { Metadata } from "next";
import { ProgramPage } from "@/components/features/courses/ProgramPage";
import { PG_PROGRAM } from "@/content/programs";

export const metadata: Metadata = { title: "PG Program" };

export default function PgProgramPage() {
  return <ProgramPage title="PG Program" content={PG_PROGRAM} />;
}
