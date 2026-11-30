"use client";

import { useState, useRef } from "react";
import { CheckCircle, AlertCircle, Upload, X, FileText, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const API_BASE = (process.env["NEXT_PUBLIC_API_URL"] ?? "http://localhost:3001").replace(/\/$/, "");

const CATEGORIES = ["General", "Examination", "Placement", "Internship", "Academic", "Holiday", "Events"] as const;

const EXPIRY_OPTIONS = [
  { label: "7 days",   value: "7" },
  { label: "15 days",  value: "15" },
  { label: "30 days",  value: "30" },
  { label: "90 days",  value: "90" },
  { label: "Custom",   value: "custom" },
  { label: "Never",    value: "never" },
] as const;

type SubmitState = "idle" | "loading" | "success" | "error";

function computeExpiresAt(option: string, customDate: string): string {
  if (option === "never") return "never";
  if (option === "custom") return customDate;
  const d = new Date();
  d.setDate(d.getDate() + parseInt(option, 10));
  return d.toISOString();
}

export function AddNoticeForm() {
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle]           = useState("");
  const [description, setDesc]      = useState("");
  const [category, setCategory]     = useState("General");
  const [expiry, setExpiry]         = useState("30");
  const [customDate, setCustomDate] = useState("");
  const [isPinned, setIsPinned]     = useState(false);
  const [status, setStatus]         = useState<"published" | "draft">("published");
  const [file, setFile]             = useState<File | null>(null);

  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage]         = useState("");

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFile(e.target.files?.[0] ?? null);
  }

  function clearFile() {
    setFile(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    if (!file) {
      setSubmitState("error");
      setMessage("Please attach a file (PDF, JPG, or PNG).");
      return;
    }

    if (expiry === "custom" && !customDate) {
      setSubmitState("error");
      setMessage("Please select a custom expiry date.");
      return;
    }

    setSubmitState("loading");
    setMessage("");

    const form = new FormData();
    form.append("title", title.trim());
    if (description.trim()) form.append("description", description.trim());
    form.append("category", category);
    form.append("status", status);
    form.append("isPinned", String(isPinned));
    form.append("expiresAt", computeExpiresAt(expiry, customDate));
    if (file) form.append("attachment", file);

    try {
      const res = await fetch(`${API_BASE}/addnotice`, { method: "POST", body: form });
      const data = await res.json() as { success: boolean; error?: string };

      if (!res.ok || !data.success) {
        setSubmitState("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }

      setSubmitState("success");
      setMessage("Notice published successfully.");
      // Reset form
      setTitle(""); setDesc(""); setCategory("General");
      setExpiry("30"); setCustomDate(""); setIsPinned(false);
      setStatus("published"); clearFile();
    } catch {
      setSubmitState("error");
      setMessage("Could not reach the backend. Make sure it is running on port 3001.");
    }
  }

  const fileIcon = file?.type === "application/pdf"
    ? <FileText className="size-4 shrink-0 text-fg-muted" strokeWidth={1.5} />
    : <ImageIcon className="size-4 shrink-0 text-fg-muted" strokeWidth={1.5} />;

  return (
    <section className="py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-[680px] px-[var(--gutter)]">

        {/* Header */}
        <div className="mb-10 border-b border-line pb-6">
          <p className="mb-3 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-fg-muted">
            Notice Board
          </p>
          <h1 className="font-heading text-h1 font-light uppercase">Add Notice</h1>
        </div>

        {/* Success / Error banner */}
        {submitState === "success" && (
          <div className="mb-8 flex items-center gap-3 border border-accent-green/30 bg-accent-green/5 px-5 py-4">
            <CheckCircle className="size-5 shrink-0 text-accent-green" strokeWidth={1.5} />
            <p className="font-body text-small text-accent-green">{message}</p>
          </div>
        )}
        {submitState === "error" && (
          <div className="mb-8 flex items-center gap-3 border border-accent-red-soft/30 bg-accent-red/5 px-5 py-4">
            <AlertCircle className="size-5 shrink-0 text-accent-red-soft" strokeWidth={1.5} />
            <p className="font-body text-small text-accent-red-soft">{message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-7">

          {/* Title */}
          <div>
            <label className={labelClass} htmlFor="n-title">
              Title <span className="text-accent-red-soft">*</span>
            </label>
            <input
              id="n-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. End Semester Exam Schedule"
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label className={labelClass} htmlFor="n-desc">Description</label>
            <textarea
              id="n-desc"
              rows={4}
              value={description}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Optional — additional details about the notice…"
              className={cn(inputClass, "resize-y")}
            />
          </div>

          {/* Category + Status — 2 col */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="n-category">Category</label>
              <select
                id="n-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClass}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass} htmlFor="n-status">Status</label>
              <select
                id="n-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as "published" | "draft")}
                className={inputClass}
              >
                <option value="published">Published</option>
                <option value="draft">Draft (hidden)</option>
              </select>
            </div>
          </div>

          {/* Expiry */}
          <div>
            <span className={labelClass}>Validity</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {EXPIRY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setExpiry(opt.value)}
                  aria-pressed={expiry === opt.value}
                  className={cn(
                    "h-9 rounded-full border px-4 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-colors",
                    expiry === opt.value
                      ? "border-transparent bg-white text-ink"
                      : "border-line-strong bg-surface-4 text-fg-muted hover:border-line-hover hover:text-fg-2",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {expiry === "custom" && (
              <input
                type="date"
                value={customDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setCustomDate(e.target.value)}
                className={cn(inputClass, "mt-3")}
              />
            )}
          </div>

          {/* Pinned toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={isPinned}
              onClick={() => setIsPinned((p) => !p)}
              className={cn(
                "relative h-6 w-11 rounded-full border transition-colors duration-200",
                isPinned
                  ? "border-accent-cyan bg-accent-cyan/20"
                  : "border-line-strong bg-surface-4",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-5 w-5 rounded-full border transition-transform duration-200",
                  isPinned
                    ? "translate-x-5 border-accent-cyan bg-accent-cyan"
                    : "translate-x-0 border-line-hover bg-surface-5",
                )}
              />
            </button>
            <span className="font-body text-small text-fg-2">
              Pin to top of notice board
            </span>
          </div>

          {/* File upload */}
          <div>
            <span className={labelClass}>
              Attachment <span className="text-accent-red-soft">*</span>
            </span>
            <p className="mb-3 font-body text-[0.72rem] text-fg-ghost">
              PDF, JPG or PNG — max 10 MB.
            </p>

            {file ? (
              <div className="flex items-center gap-3 border border-line-strong bg-surface-4 px-4 py-3">
                {fileIcon}
                <span className="min-w-0 flex-1 truncate font-body text-small text-fg-2">
                  {file.name}
                </span>
                <span className="shrink-0 font-heading text-[0.68rem] text-fg-ghost">
                  {(file.size / 1024 / 1024).toFixed(1)} MB
                </span>
                <button
                  type="button"
                  onClick={clearFile}
                  aria-label="Remove attachment"
                  className="ml-2 text-fg-ghost transition-colors hover:text-fg-2"
                >
                  <X className="size-4" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <label
                htmlFor="n-file"
                className="flex cursor-pointer flex-col items-center gap-3 border border-dashed border-line-strong bg-surface-4 px-6 py-8 transition-colors hover:border-line-hover hover:bg-surface-3"
              >
                <Upload className="size-6 text-fg-ghost" strokeWidth={1.5} />
                <span className="font-body text-small text-fg-muted">
                  Click to choose a file
                </span>
                <input
                  id="n-file"
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          {/* Submit */}
          <div className="border-t border-line pt-7">
            <button
              type="submit"
              disabled={submitState === "loading" || !title.trim() || !file}
              className="inline-flex h-12 w-full items-center justify-center gap-3 border border-white bg-white font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-red hover:bg-accent-red hover:text-white hover:shadow-[0_8px_24px_rgba(255,0,0,.35)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {submitState === "loading" ? "Publishing…" : "Publish Notice"}
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}

const labelClass =
  "mb-2 block font-heading text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-fg-muted";

const inputClass =
  "w-full border border-line-strong bg-surface-5 px-4 py-3 font-body text-small text-fg placeholder:text-fg-ghost focus:border-fg-muted focus:outline-none focus:ring-4 focus:ring-fg-ghost/20";
