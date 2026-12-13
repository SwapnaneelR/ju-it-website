"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Pin, ExternalLink, Download, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import type { Notice } from "@/lib/api";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function fmt(iso: string) {
  return dateFormatter.format(new Date(iso));
}

/** Saves the file. A plain `download` link is ignored for other origins. */
async function downloadFile(url: string, title: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(await res.blob());
    const extension = url.split(".").pop();
    link.download = `${title.replace(/[\\/:*?"<>|]+/g, "-")}.${extension}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  } catch {
    window.open(url, "_blank", "noopener");
  }
}

export function AttachmentModal({
  url,
  type,
  title,
  onClose,
}: {
  url: string;
  type: string | null;
  title: string;
  onClose: () => void;
}) {
  const isImage = type === "jpeg" || type === "png";
  const isPdf = type === "pdf";

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border border-line-strong bg-surface-3 shadow-[0_24px_64px_rgba(0,0,0,.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-4">
          <h2 className="min-w-0 truncate font-heading text-h3 font-medium">
            {title}
          </h2>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => void downloadFile(url, title)}
              className="inline-flex h-9 items-center gap-1.5 border border-line-strong bg-surface-4 px-3.5 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-fg-2 transition-colors hover:border-line-hover hover:text-fg"
            >
              <Download className="size-3.5" strokeWidth={1.5} />
              Download
            </button>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center border border-line-strong bg-surface-4 text-fg-muted transition-colors hover:border-line-hover hover:text-fg"
            >
              <X className="size-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Attachment content */}
        <div className="flex-1 overflow-auto">
          {isImage && (
            <img
              src={url}
              alt={title}
              className="h-auto max-h-[75vh] w-full object-contain"
            />
          )}
          {isPdf && (
            <iframe
              src={url}
              title={title}
              className="h-[75vh] w-full border-0"
            />
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

const actionClass =
  "inline-flex h-9 items-center gap-1.5 border border-line-strong bg-surface-4 px-3.5 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-fg-2 transition-colors hover:border-line-hover hover:text-fg";

export function NoticeCard({ notice }: { notice: Notice }) {
  const [modalOpen, setModalOpen] = useState(false);
  const hasAttachment = !!notice.attachment_url;

  return (
    <>
      {modalOpen && notice.attachment_url && (
        <AttachmentModal
          url={notice.attachment_url}
          type={notice.attachment_type}
          title={notice.title}
          onClose={() => setModalOpen(false)}
        />
      )}

      <article
        className={cn(
          "group border-b border-line py-6 lg:py-8",
          notice.is_pinned && "border-l-2 border-l-accent-cyan pl-5 lg:pl-6",
        )}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
          {/* Date */}
          <div className="shrink-0 md:w-28 lg:w-32">
            <time
              dateTime={notice.created_at}
              className="font-heading text-small font-medium uppercase tracking-[0.12em] text-fg-muted"
            >
              {fmt(notice.created_at)}
            </time>
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {notice.is_pinned && (
                <span className="inline-flex items-center gap-1.5 font-heading text-[0.65rem] font-semibold uppercase tracking-widest text-accent-cyan">
                  <Pin aria-hidden="true" className="size-3" />
                  Pinned
                </span>
              )}
              <Badge>{notice.category}</Badge>
            </div>

            <h3 className="mt-3 font-heading text-h3 font-medium leading-snug transition-colors duration-200 group-hover:text-accent-cyan">
              {notice.title}
            </h3>

            {notice.description && (
              <p className="mt-2 line-clamp-2 font-body text-small leading-relaxed text-fg-3">
                {notice.description}
              </p>
            )}

            {notice.expires_at && (
              <p className="mt-3 font-heading text-[0.68rem] uppercase tracking-widest text-fg-ghost">
                Expires {fmt(notice.expires_at)}
              </p>
            )}
          </div>

          {/* View button */}
          {hasAttachment && (
            <div className="flex shrink-0 gap-2 self-start">
              {notice.attachment_download_url ? (
                // Drive files open on Drive's own view-only page.
                <>
                  <a href={notice.attachment_url!} target="_blank" rel="noopener noreferrer" className={actionClass}>
                    <ExternalLink className="size-3.5" strokeWidth={1.5} />
                    View
                  </a>
                  <a href={notice.attachment_download_url} className={actionClass}>
                    <Download className="size-3.5" strokeWidth={1.5} />
                    Download
                  </a>
                </>
              ) : (
                <button type="button" onClick={() => setModalOpen(true)} className={actionClass}>
                  <ExternalLink className="size-3.5" strokeWidth={1.5} />
                  View
                </button>
              )}
            </div>
          )}
        </div>
      </article>
    </>
  );
}
