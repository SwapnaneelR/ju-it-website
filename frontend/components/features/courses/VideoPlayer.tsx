"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, X } from "lucide-react";
import type { VideoLecture } from "@/lib/api";
import { videoSource } from "@/lib/video";

const controlClass =
  "inline-flex h-11 items-center justify-center gap-2 border border-line-strong bg-surface-4 px-3.5 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-fg-2 hover:border-line-hover hover:text-fg";

/** A pop-up player. The native dialog keeps focus inside and closes on Escape. */
export function VideoPlayer({ video, onClose }: { video: VideoLecture; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const source = videoSource(video.url);

  useEffect(() => {
    ref.current?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      onClose={onClose}
      // A click on the backdrop lands on the dialog itself.
      onClick={(event) => event.target === event.currentTarget && onClose()}
      aria-label={video.title}
      data-lenis-prevent
      className="m-auto w-[min(64rem,calc(100vw-2rem))] border border-line-strong bg-surface-3 p-0 text-fg backdrop:bg-black/90"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <h2 className="min-w-0 truncate font-heading text-[1.1rem] font-light">{video.title}</h2>
        <div className="flex shrink-0 gap-2">
          <a href={video.url} target="_blank" rel="noopener noreferrer" className={controlClass}>
            <ExternalLink aria-hidden="true" className="size-3.5" />
            <span className="max-sm:sr-only">Open on {source?.provider}</span>
          </a>
          <button type="button" onClick={onClose} aria-label="Close" className={controlClass}>
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
      {source && (
        <iframe
          src={source.embed}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="aspect-video w-full border-0 bg-black"
        />
      )}
    </dialog>,
    document.body,
  );
}
