"use client";

import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { LayoutDashboard, Users, ShieldCheck } from "lucide-react";
import type { AdminUser } from "@/lib/api";

function DashboardContent({ user }: { user: AdminUser }) {
  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />

      <main className="flex-1 overflow-y-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <LayoutDashboard className="h-4 w-4 text-fg-ghost" />
            <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">Dashboard</span>
          </div>
          <h1 className="font-heading text-h2 font-bold text-fg">
            Welcome back, {user.username}
          </h1>
          <p className="mt-1 text-small text-fg-muted">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            icon={<ShieldCheck className="h-5 w-5 text-accent-cyan" />}
            label="Your Role"
            value={user.role === "super_admin" ? "Super Admin" : "Admin"}
            accent="cyan"
          />
          <StatCard
            icon={<Users className="h-5 w-5 text-accent-green" />}
            label="Account"
            value={user.email}
            accent="green"
          />
        </div>

        {/* Info panel */}
        <div className="mt-8 rounded-[var(--radius-panel)] border border-line bg-surface-1 p-6">
          <h2 className="mb-1 font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-ghost">
            Account details
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Detail label="Username" value={user.username} />
            <Detail label="Email" value={user.email} />
            <Detail label="Role" value={user.role === "super_admin" ? "Super Admin" : "Admin"} />
            <Detail
              label="Member since"
              value={new Date(user.createdAt).toLocaleDateString("en-US", {
                year: "numeric", month: "long", day: "numeric",
              })}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon, label, value, accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: "cyan" | "green";
}) {
  return (
    <div className="rounded-[var(--radius-tile)] border border-line bg-surface-1 p-5">
      <div
        className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg ${
          accent === "cyan" ? "bg-accent-cyan/10" : "bg-accent-green/10"
        }`}
      >
        {icon}
      </div>
      <p className="font-heading text-[0.68rem] font-semibold uppercase tracking-widest text-fg-ghost">
        {label}
      </p>
      <p className="mt-1 text-small font-medium text-fg-1 truncate">{value}</p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-heading text-[0.68rem] font-semibold uppercase tracking-widest text-fg-ghost">
        {label}
      </p>
      <p className="mt-0.5 text-small text-fg-1">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  return <AuthGuard>{(user) => <DashboardContent user={user} />}</AuthGuard>;
}
