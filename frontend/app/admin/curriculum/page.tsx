"use client";

import { BookOpen } from "lucide-react";
import { AdminPage } from "@/components/admin/AdminPage";
import { ManageCurriculum } from "@/components/admin/ManageCurriculum";

export default function AdminCurriculumPage() {
  return (
    <AdminPage title="Curriculum" description="Upload the syllabus and curriculum for each year." icon={BookOpen}>
      <ManageCurriculum />
    </AdminPage>
  );
}
