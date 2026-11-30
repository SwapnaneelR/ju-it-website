"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { UserPlus, Eye, EyeOff, Clock } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminRegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.auth.register({ username, email, password });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg px-4">
        <div className="w-full max-w-sm text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-accent-cyan/30 bg-accent-cyan/10">
            <Clock className="h-7 w-7 text-accent-cyan" />
          </div>
          <h1 className="font-heading text-h3 font-bold text-fg">Request Submitted</h1>
          <p className="mt-3 text-small text-fg-muted leading-relaxed">
            Your registration is pending review. A super admin will approve or reject your request. You will be able to log in once approved.
          </p>
          <Link
            href="/admin/login"
            className="mt-6 inline-block font-heading text-[0.78rem] font-semibold uppercase tracking-widest text-accent-cyan hover:brightness-125"
          >
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-2">
            <UserPlus className="h-6 w-6 text-accent-cyan" />
          </div>
          <h1 className="font-heading text-h3 font-bold text-fg">Request Access</h1>
          <p className="mt-1.5 text-small text-fg-muted">
            Submit your details — a super admin will review your request.
          </p>
        </div>

        {/* Card */}
        <form
          onSubmit={onSubmit}
          className="rounded-[var(--radius-panel)] border border-line bg-surface-1 p-6 shadow-[0_8px_32px_rgba(0,0,0,.4)]"
        >
          <div className="space-y-4">
            <Field label="Username" value={username} onChange={setUsername} placeholder="yourname" />
            <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.edu" />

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
              {loading ? "Submitting…" : "Request Access"}
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-[0.78rem] text-fg-ghost">
          Already approved?{" "}
          <Link href="/admin/login" className="text-fg-muted underline underline-offset-4 hover:text-fg-1">
            Sign in
          </Link>
        </p>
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
