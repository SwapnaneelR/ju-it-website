"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, type AdminUser, type AdminRole } from "@/lib/api";
import { getToken, clearToken } from "@/lib/auth";

interface AuthGuardProps {
  children: (user: AdminUser) => React.ReactNode;
  requiredRole?: AdminRole | AdminRole[];
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }
    api.auth.me()
      .then(({ admin }) => {
        if (requiredRole) {
          const allowed = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
          if (!allowed.includes(admin.role)) {
            router.replace("/admin/dashboard");
            return;
          }
        }
        setUser(admin);
      })
      .catch(() => {
        clearToken();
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
