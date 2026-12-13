"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { api, uploadAttachment, type AdminNotice, type NoticeInput } from "@/lib/api";
import {
  NOTICE_CATEGORIES,
  NOTICE_EXPIRY_OPTIONS,
  attachmentMimeType,
  computeExpiresAt,
} from "@/config/notices";
import { AttachmentInput } from "./AttachmentInput";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

/** Creates a notice, or edits `notice` when one is given. */
export function AdminNoticeForm({
  notice,
  onSaved,
  onCancel,
}: {
  notice?: AdminNotice;
  onSaved: (message: string) => void;
  onCancel: () => void;
}) {
  const [opened] = useState(() => Date.now());
  const expired = !!notice?.expires_at && new Date(notice.expires_at).getTime() <= opened;
  const isLive = notice?.status === "published" && !expired;
  // An expired notice needs a new date before it can return to the board.
  const canKeepExpiry = !!notice && !expired;

  const [title, setTitle]           = useState(notice?.title ?? "");
  const [description, setDesc]      = useState(notice?.description ?? "");
  const [category, setCategory]     = useState(notice?.category ?? "General");
  const [expiry, setExpiry]         = useState(canKeepExpiry ? "keep" : "30");
  const [customDate, setCustomDate] = useState("");
  const [isPinned, setIsPinned]     = useState(notice?.is_pinned ?? false);
  const [file, setFile]             = useState<File | null>(null);
  const [saving, setSaving]         = useState(false);
  const [progress, setProgress]     = useState<number | null>(null);
  const [error, setError]           = useState("");

  const hasAttachment = !!file || !!notice?.attachment_url;
  const expiryOptions = canKeepExpiry
    ? [{ label: "Keep current", value: "keep" }, ...NOTICE_EXPIRY_OPTIONS]
    : NOTICE_EXPIRY_OPTIONS;

  async function save(status: "published" | "draft") {
    if (!title.trim()) return setError("Please add a title.");
    if (!hasAttachment) return setError("Please attach the notice file.");
    if (expiry === "custom" && !customDate) return setError("Please select a custom expiry date.");

    setSaving(true);
    setError("");

    const input: NoticeInput = {
      title: title.trim(),
      description: description.trim(),
      category,
      status,
      isPinned: String(isPinned),
    };
    if (expiry !== "keep") input.expiresAt = computeExpiresAt(expiry, customDate);

    try {
      if (file) {
        setProgress(0);
        // AttachmentInput only accepts files whose type is known.
        input.driveFileId = await uploadAttachment(file, attachmentMimeType(file)!, setProgress);
      }
      if (notice) await api.notices.update(notice.id, input);
      else await api.notices.create(input);
      onSaved(
        status === "draft"
          ? "Draft saved. It is not visible on the notice board."
          : isLive ? "Changes saved." : "Notice published.",
      );
    } catch (err) {
      // The typed details stay on screen so nothing has to be re-entered.
      setError(err instanceof TypeError ? "Could not reach the backend." : (err as Error).message);
      setProgress(null);
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void save("published");
      }}
      noValidate
      className="space-y-6"
    >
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
            rows={3}
            value={description}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Optional — additional details…"
            className={cn(inputClass, "resize-y")}
          />
        </div>

        {/* Category */}
        <div>
          <label className={labelClass} htmlFor="n-category">Category</label>
          <select id="n-category" value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            {NOTICE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Validity */}
        <div>
          <span className={labelClass}>Validity</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {expiryOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setExpiry(opt.value)}
                aria-pressed={expiry === opt.value}
                className={cn(
                  "h-8 rounded-full border px-3.5 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.1em] transition-colors",
                  expiry === opt.value
                    ? "border-transparent bg-contrast text-contrast-fg"
                    : "border-line-strong bg-surface-4 text-fg-muted hover:border-line-hover hover:text-fg-2",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {expiry === "keep" && (
            <p className="mt-2 font-body text-[0.72rem] text-fg-ghost">
              {notice?.expires_at ? `Expires ${dateFormatter.format(new Date(notice.expires_at))}` : "Never expires"}
            </p>
          )}
          {expiry === "custom" && (
            <input
              type="date"
              value={customDate}
              min={new Date(opened).toLocaleDateString("en-CA")}
              onChange={(e) => setCustomDate(e.target.value)}
              className={cn(inputClass, "mt-3")}
            />
          )}
        </div>

        {/* Pin toggle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            role="switch"
            aria-checked={isPinned}
            onClick={() => setIsPinned((p) => !p)}
            className={cn(
              "relative h-6 w-11 rounded-full border transition-colors duration-200",
              isPinned ? "border-accent-cyan bg-accent-cyan/20" : "border-line-strong bg-surface-4",
            )}
          >
            <span className={cn(
              "absolute top-0.5 h-5 w-5 rounded-full border transition-transform duration-200",
              isPinned ? "translate-x-5 border-accent-cyan bg-accent-cyan" : "translate-x-0 border-line-hover bg-surface-5",
            )} />
          </button>
          <span className="font-body text-small text-fg-2">Pin to top of notice board</span>
        </div>

        {/* Attachment */}
        <div>
          <span className={labelClass}>
            Attachment <span className="text-accent-red-soft">*</span>
          </span>
          {notice?.attachment_url && !file && (
            <a href={notice.attachment_url} target="_blank" rel="noreferrer" className="mb-3 inline-block font-body text-small text-accent-cyan underline">
              View current file
            </a>
          )}
          <AttachmentInput
            file={file}
            onChange={(next) => {
              setFile(next);
              setError("");
            }} hasExisting={!!notice?.attachment_url} />
        </div>

        {saving && progress !== null && (
          <div role="status">
            <p className="mb-2 font-body text-small text-fg-muted">
              {progress < 100 ? `Uploading the file… ${progress}%` : "Upload complete. Saving…"}
            </p>
            <div className="h-1 bg-surface-4">
              <div className="h-full bg-accent-cyan transition-[width]" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        {error && (
          <div role="alert" className="flex items-center gap-3 border border-accent-red-soft/30 bg-accent-red/5 px-5 py-4">
            <AlertCircle className="size-5 shrink-0 text-accent-red-soft" strokeWidth={1.5} />
            <p className="font-body text-small text-accent-red-soft">{error}</p>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" disabled={saving} className={cn(buttonClass, "border-contrast bg-contrast text-contrast-fg hover:border-accent-cyan hover:bg-accent-cyan/10 hover:text-accent-cyan sm:flex-1")}>
            {saving ? "Saving…" : isLive ? "Save changes" : "Publish"}
          </button>
          <button type="button" disabled={saving} onClick={() => void save("draft")} className={cn(buttonClass, "border-line-strong bg-surface-4 text-fg-2 hover:border-line-hover")}>
            {isLive ? "Move to drafts" : "Save draft"}
          </button>
          <button type="button" disabled={saving} onClick={onCancel} className={cn(buttonClass, "border-transparent text-fg-muted hover:text-fg-2")}>
            Cancel
          </button>
        </div>
      </form>
  );
}

const labelClass =
  "mb-2 block font-heading text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-fg-muted";

const inputClass =
  "w-full border border-line-strong bg-surface-5 px-4 py-3 font-body text-small text-fg placeholder:text-fg-ghost focus:border-fg-muted focus:outline-none focus:ring-4 focus:ring-fg-ghost/20";

const buttonClass =
  "inline-flex h-11 items-center justify-center border px-6 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.12em] transition-colors disabled:cursor-not-allowed disabled:opacity-40";
