"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  ATTACHMENT_MAX_MB,
  ATTACHMENT_TYPES,
  attachmentMimeType,
} from "@/config/notices";

const ACCEPT = [
  ...Object.keys(ATTACHMENT_TYPES).map((extension) => `.${extension}`),
  ...new Set(Object.values(ATTACHMENT_TYPES)),
].join(",");
const TYPE_LABEL = "PDF, JPG, PNG, Word, Excel or PowerPoint";

function Preview({ file }: { file: File }) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    if (imageRef.current) imageRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <img ref={imageRef} alt="Attachment preview" className="max-h-56 w-full border-t border-line object-contain" />
  );
}

/** One attachment, added by pasting, dragging in, or choosing a file. */
export function AttachmentInput({
  file,
  onChange,
  hasExisting = false,
}: {
  file: File | null;
  onChange: (file: File | null) => void;
  hasExisting?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const accept = useCallback(
    (next: File) => {
      if (!attachmentMimeType(next)) {
        setError(`Only ${TYPE_LABEL} files can be attached.`);
      } else if (next.size === 0) {
        setError("The file is empty.");
      } else if (next.size > ATTACHMENT_MAX_MB * 1024 * 1024) {
        setError(`The file is larger than ${ATTACHMENT_MAX_MB} MB.`);
      } else {
        setError("");
        onChange(next);
      }
    },
    [onChange],
  );

  // Ctrl+V anywhere on the form attaches a copied screenshot.
  useEffect(() => {
    function onPaste(event: ClipboardEvent) {
      const pasted = event.clipboardData?.files[0];
      if (!pasted) return;
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;
      // Text copied from Word also carries a picture of itself; keep the text.
      if (typing && event.clipboardData?.getData("text/plain")) return;
      event.preventDefault();
      accept(pasted);
    }
    // Stops the browser from opening a file dropped just outside the box.
    const block = (event: DragEvent) => event.preventDefault();

    window.addEventListener("paste", onPaste);
    window.addEventListener("dragover", block);
    window.addEventListener("drop", block);
    return () => {
      window.removeEventListener("paste", onPaste);
      window.removeEventListener("dragover", block);
      window.removeEventListener("drop", block);
    };
  }, [accept]);

  function clear() {
    onChange(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) accept(dropped);
      }}
    >
      <input
        id="n-file"
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        onChange={(e) => {
          const chosen = e.target.files?.[0];
          if (chosen) accept(chosen);
          e.target.value = "";
        }}
        className="peer sr-only"
      />

      {file ? (
        <div className={cn("border bg-surface-4", dragging ? "border-accent-cyan" : "border-line-strong")}>
          <div className="flex items-center gap-3 px-4 py-3">
            <FileText className="size-4 shrink-0 text-fg-muted" strokeWidth={1.5} />
            <span className="min-w-0 flex-1 truncate font-body text-small text-fg-2">{file.name}</span>
            <span className="shrink-0 font-heading text-[0.68rem] text-fg-ghost">
              {(file.size / 1024 / 1024).toFixed(1)} MB
            </span>
            <button type="button" onClick={clear} aria-label="Remove attachment" className="ml-2 text-fg-ghost hover:text-fg-2">
              <X className="size-4" strokeWidth={1.5} />
            </button>
          </div>
          {file.type.startsWith("image/") && <Preview file={file} />}
        </div>
      ) : (
        <label
          htmlFor="n-file"
          className={cn(
            "flex cursor-pointer flex-col items-center gap-3 border border-dashed bg-surface-4 px-6 py-8 text-center transition-colors hover:border-line-hover hover:bg-surface-3 peer-focus-visible:border-accent-cyan",
            dragging ? "border-accent-cyan" : "border-line-strong",
          )}
        >
          <Upload className="size-6 text-fg-ghost" strokeWidth={1.5} />
          <span className="font-body text-small text-fg-muted">
            {hasExisting ? "Replace the current file (optional)" : "Choose a file, drag it here, or press Ctrl+V"}
          </span>
          <span className="font-body text-[0.72rem] text-fg-ghost">{TYPE_LABEL}, up to {ATTACHMENT_MAX_MB} MB</span>
        </label>
      )}

      {error && (
        <p role="alert" className="mt-2 font-body text-[0.72rem] text-accent-red-soft">
          {error}
        </p>
      )}
    </div>
  );
}
