"use client";

import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { ManageNotices } from "@/components/admin/ManageNotices";
import Link from "next/link";
import { Bell } from "lucide-react";
import type { AdminUser } from "@/lib/api";

function NoticesContent({ user }: { user: AdminUser }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg pt-[var(--nav-h)] md:flex-row">
      <div className="hidden md:block [&>aside]:h-[calc(100dvh-var(--nav-h))]">
        <AdminSidebar user={user} />
      </div>
      {/* On phones the sidebar would fill the screen, so show a link back instead. */}
      <Link href="/admin/dashboard" className="border-b border-line px-4 py-3 text-small text-fg-muted md:hidden">
        ← Dashboard
      </Link>

      <main className="min-w-0 flex-1 overflow-y-auto p-4 md:p-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <Bell className="h-4 w-4 text-fg-ghost" />
            <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">
              Admin / Notices
            </span>
          </div>
          <h1 className="font-heading text-h2 font-bold text-fg">Notices</h1>
          <p className="mt-1 text-small text-fg-muted">
            Post, edit and remove notices on the department board.
          </p>
        </div>

        <div className="rounded-[var(--radius-panel)] border border-line bg-surface-1 p-4 md:p-6 lg:p-8">
          <ManageNotices />
        </div>
      </main>
    </div>
  );
}

export default function AdminNoticesPage() {
  return <AuthGuard>{(user) => <NoticesContent user={user} />}</AuthGuard>;
}
