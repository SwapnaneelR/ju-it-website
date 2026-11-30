"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminSetupPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.auth.setupRequired()
      .then(({ required }) => {
        if (!required) router.replace("/admin/login");
        else setChecking(false);
      })
      .catch(() => setChecking(false));
  }, [router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.auth.register({ username, email, password });
      router.push("/admin/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Setup failed");
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-accent-cyan/30 bg-accent-cyan/10">
            <ShieldCheck className="h-6 w-6 text-accent-cyan" />
          </div>
          <h1 className="font-heading text-h3 font-bold text-fg">First-time Setup</h1>
          <p className="mt-1.5 text-small text-fg-muted">
            Create the Super Admin account
          </p>
        </div>

        {/* Notice */}
        <div className="mb-5 rounded-lg border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-3">
          <p className="text-[0.78rem] text-fg-muted leading-relaxed">
            This page is only available once — when no admins exist. After setup it will no longer be accessible.
          </p>
        </div>

        {/* Card */}
        <form
          onSubmit={onSubmit}
          className="rounded-[var(--radius-panel)] border border-line bg-surface-1 p-6 shadow-[0_8px_32px_rgba(0,0,0,.4)]"
        >
          <div className="space-y-4">
            <Field label="Username" value={username} onChange={setUsername} placeholder="superadmin" />
            <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="admin@example.edu" />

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

            {error && (
              <p className="rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full rounded-lg bg-accent-cyan px-4 py-3 font-heading text-[0.82rem] font-semibold uppercase tracking-widest text-ink transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating account…" : "Create Super Admin"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label, type = "text", value, onChange, placeholder,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        placeholder={placeholder}
        className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg placeholder:text-fg-ghost outline-none transition-colors focus:border-accent-cyan/50 focus:bg-surface-3"
      />
    </div>
  );
}
