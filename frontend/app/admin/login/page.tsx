"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, Eye, EyeOff } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.auth.setupRequired()
      .then(({ required }) => { if (required) router.replace("/admin/setup"); })
      .catch(() => {});
  }, [router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token } = await api.auth.login(email, password);
      localStorage.setItem("admin_token", token);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-2">
            <Shield className="h-6 w-6 text-accent-cyan" />
          </div>
          <h1 className="font-heading text-h3 font-bold text-fg">Admin Login</h1>
          <p className="mt-1.5 text-small text-fg-muted">
            JU IT Department — Admin Panel
          </p>
        </div>

        {/* Card */}
        <form
          onSubmit={onSubmit}
          className="rounded-[var(--radius-panel)] border border-line bg-surface-1 p-6 shadow-[0_8px_32px_rgba(0,0,0,.4)]"
        >
          <div className="space-y-4">
            {/* Email */}
            <div>
              <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@example.com"
                className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg placeholder:text-fg-ghost outline-none transition-colors focus:border-accent-cyan/50 focus:bg-surface-3"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 pr-10 text-small text-fg placeholder:text-fg-ghost outline-none transition-colors focus:border-accent-cyan/50 focus:bg-surface-3"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-ghost hover:text-fg-muted"
                  tabIndex={-1}
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full rounded-lg bg-accent-cyan px-4 py-3 font-heading text-[0.82rem] font-semibold uppercase tracking-widest text-ink transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-[0.78rem] text-fg-ghost">
          Need access?{" "}
          <Link href="/admin/register" className="text-fg-muted underline underline-offset-4 hover:text-fg-1">
            Request it here
          </Link>
        </p>
      </div>
    </div>
  );
}
