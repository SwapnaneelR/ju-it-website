"use client";

import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminNoticeForm } from "@/components/admin/AdminNoticeForm";
import { Bell } from "lucide-react";
import type { AdminUser } from "@/lib/api";

function NoticesContent({ user }: { user: AdminUser }) {
  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Bell className="h-4 w-4 text-fg-ghost" />
            <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">
              Admin / Notices
            </span>
          </div>
          <h1 className="font-heading text-h2 font-bold text-fg">Post a Notice</h1>
          <p className="mt-1 text-small text-fg-muted">
            Fill in the details below — the notice will appear on the board immediately.
          </p>
        </div>

        <div className="rounded-[var(--radius-panel)] border border-line bg-surface-1 p-6 lg:p-8">
          <AdminNoticeForm />
        </div>
      </main>
    </div>
  );
}

export default function AdminNoticesPage() {
  return <AuthGuard>{(user) => <NoticesContent user={user} />}</AuthGuard>;
}
