"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, LogOut, Shield, Bell, GraduationCap, Calendar, MessageSquare, BookOpen, Video, UserCog } from "lucide-react";
import { cn } from "@/lib/cn";
import type { AdminUser } from "@/lib/api";
import { clearToken } from "@/lib/auth";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/notices", label: "Notices", icon: Bell },
  { href: "/admin/alumni", label: "Alumni", icon: GraduationCap },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  { href: "/admin/curriculum", label: "Curriculum", icon: BookOpen },
  { href: "/admin/videos", label: "Videos", icon: Video },
  { href: "/admin/faculty", label: "Faculty", icon: UserCog, superAdminOnly: true },
  { href: "/admin/admins", label: "Admins", icon: Users, superAdminOnly: true },
];

export function AdminSidebar({ user }: { user: AdminUser }) {
  const pathname = usePathname();
  const router = useRouter();

  function logout() {
    clearToken();
    router.push("/admin/login");
  }

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-line bg-surface-1">
      {/* Logo area */}
      <div className="flex items-center gap-3 border-b border-line px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-cyan/10">
          <Shield className="h-4 w-4 text-accent-cyan" />
        </div>
        <div>
          <p className="font-heading text-[0.78rem] font-semibold uppercase tracking-widest text-fg-2">
            JU IT
          </p>
          <p className="font-heading text-[0.65rem] uppercase tracking-widest text-fg-ghost">
            Admin Panel
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 px-3 py-4">
        {navItems.map(({ href, label, icon: Icon, superAdminOnly }) => {
          if (superAdminOnly && user.role !== "super_admin") return null;
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-small transition-colors",
                active
                  ? "bg-accent-cyan/10 text-accent-cyan"
                  : "text-fg-muted hover:bg-surface-2 hover:text-fg-1"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="font-heading text-[0.78rem] font-medium tracking-wide">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User + logout */}
      <div className="border-t border-line p-3">
        <div className="mb-2 rounded-lg bg-surface-2 px-3 py-2.5">
          <p className="text-[0.78rem] font-medium text-fg-1 truncate">{user.username}</p>
          <p className="mt-0.5 text-[0.68rem] uppercase tracking-wider text-fg-ghost">
            {user.role === "super_admin" ? "Super Admin" : "Admin"}
          </p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-fg-muted transition-colors hover:bg-surface-2 hover:text-accent-red"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="font-heading text-[0.78rem] font-medium tracking-wide">Log out</span>
        </button>
      </div>
    </aside>
  );
}
