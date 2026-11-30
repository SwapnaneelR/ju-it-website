"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, type AdminUser, type AdminRole } from "@/lib/api";

interface AuthGuardProps {
  children: (user: AdminUser) => React.ReactNode;
  requiredRole?: AdminRole;
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.replace("/admin/login");
      return;
    }
    api.auth.me()
      .then(({ admin }) => {
        if (requiredRole && admin.role !== requiredRole) {
          router.replace("/admin/dashboard");
          return;
        }
        setUser(admin);
      })
      .catch(() => {
        localStorage.removeItem("admin_token");
        router.replace("/admin/login");
      })
      .finally(() => setLoading(false));
  }, [router, requiredRole]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
      </div>
    );
  }

  if (!user) return null;
  return <>{children(user)}</>;
}
