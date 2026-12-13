"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { VideoLecture } from "@/lib/api";
import { formatLectureDate, videoSource } from "@/lib/video";

const cardClass = "w-[min(78vw,21rem)] shrink-0 snap-start";
const arrowClass =
  "inline-flex size-11 items-center justify-center border border-line-strong bg-surface-1 text-fg-2 transition-colors hover:border-fg hover:text-fg disabled:pointer-events-none disabled:opacity-30";

function Thumbnail({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- remote thumbnails from YouTube and Drive
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="size-full object-cover brightness-75 grayscale transition duration-500 ease-out-soft group-hover:scale-[1.03] group-hover:brightness-100 group-hover:grayscale-0 group-focus-visible:grayscale-0"
    />
  );
}

/** One subject's lectures as a horizontally sliding row, with arrows when it overflows. */
export function VideoRail({
  subject,
  videos,
  onPlay,
}: {
  subject: string;
  videos: VideoLecture[];
  onPlay: (video: VideoLecture) => void;
}) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, videos.length]);

  const slide = (direction: 1 | -1) =>
    rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <div>
      {!(edges.start && edges.end) && (
        <div className="mb-4 flex justify-end gap-2">
          <button type="button" aria-label={`Earlier ${subject} lectures`} disabled={edges.start} onClick={() => slide(-1)} className={arrowClass}>
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" aria-label={`Later ${subject} lectures`} disabled={edges.end} onClick={() => slide(1)} className={arrowClass}>
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      )}

      <ul
        ref={rail}
        onScroll={measure}
        className="flex snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none]"
      >
        {videos.length === 0
          ? // Placeholders until an admin adds lectures.
            [1, 2, 3].map((number) => (
              <li key={number} aria-hidden="true" className={cardClass}>
                <div className="flex aspect-video items-center justify-center border border-dashed border-line-strong bg-surface-1">
                  <Play className="size-6 text-fg-ghost" strokeWidth={1.25} />
                </div>
                <p className="mt-3 text-small text-fg-dim">Lecture coming soon</p>
              </li>
            ))
          : videos.map((video) => (
              <li key={video.id} className={cardClass}>
                <button type="button" onClick={() => onPlay(video)} className="group block w-full cursor-pointer text-left">
                  <span className="relative block aspect-video overflow-hidden border border-line bg-surface-2 transition-colors group-hover:border-line-glass-hover">
                    <Thumbnail src={videoSource(video.url)?.thumbnail ?? ""} />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex size-12 items-center justify-center border border-white/70 bg-black/60 text-white transition-colors group-hover:bg-white group-hover:text-black">
                        <Play aria-hidden="true" className="size-4 fill-current" />
                      </span>
                    </span>
                  </span>
                  <span className="mt-3 block font-heading text-[1.05rem] leading-snug text-fg-1">{video.title}</span>
                  {video.date && <span className="mt-1 block text-small text-fg-muted">{formatLectureDate(video.date)}</span>}
                </button>
              </li>
            ))}
      </ul>
    </div>
  );
}
