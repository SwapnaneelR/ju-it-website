"use client";

import { Video } from "lucide-react";
import { AdminPage } from "@/components/admin/AdminPage";
import { ManageVideos } from "@/components/admin/ManageVideos";

export default function AdminVideosPage() {
  return (
    <AdminPage title="Videos" description="Add, edit and remove video lectures." icon={Video}>
      <ManageVideos />
    </AdminPage>
  );
}
