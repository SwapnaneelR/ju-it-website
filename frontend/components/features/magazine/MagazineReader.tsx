"use client";

import Image from "next/image";
import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import {
  DEFAULT_MAGAZINE_VOLUME_ID,
  MAGAZINE_SUBTITLE,
  MAGAZINE_TITLE,
  MAGAZINE_VOLUMES,
  type MagazineVolume,
  getMagazineVolume,
} from "@/config/magazine";

interface PageFlipController {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  turnToPage: (pageNum: number) => void;
}

interface FlipBookHandle {
  pageFlip: () => PageFlipController | undefined;
}

interface MagazinePageProps {
  src: string;
  pageNumber: number;
  volumeLabel: string;
  priority?: boolean;
}

const MagazinePage = forwardRef<HTMLDivElement, MagazinePageProps>(
  function MagazinePage({ src, pageNumber, volumeLabel, priority = false }, ref) {
    return (
      <div
        ref={ref}
        className="relative h-full w-full overflow-hidden border border-line bg-bg"
      >
        <Image
          src={src}
          alt={`${volumeLabel} — Page ${pageNumber}`}
          fill
          priority={priority}
          sizes="(max-width: 992px) 90vw, 520px"
          className="select-none object-contain"
        />
      </div>
    );
  },
);

export function MagazineReader({
  initialVolumeId = DEFAULT_MAGAZINE_VOLUME_ID,
}: {
  initialVolumeId?: string;
}) {
  const [selectedVolumeId, setSelectedVolumeId] = useState<string>(() =>
    getMagazineVolume(initialVolumeId).id,
  );
  const [currentPage, setCurrentPage] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const flipBookRef = useRef<FlipBookHandle | null>(null);

  const activeVolume: MagazineVolume = getMagazineVolume(selectedVolumeId);
  const totalPages = activeVolume.pages.length;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(mediaQuery.matches);
    syncPreference();

    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  const handleSelectVolume = useCallback((volumeId: string) => {
    setSelectedVolumeId(volumeId);
    setCurrentPage(0);
  }, []);

  const handlePrevPage = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipPrev();
  }, []);

  const handleNextPage = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipNext();
  }, []);

  const handleTurnToPage = useCallback((pageIndex: number) => {
    if (pageIndex < 0 || pageIndex >= totalPages) {
      return;
    }
    flipBookRef.current?.pageFlip()?.turnToPage(pageIndex);
  }, [totalPages]);

  const handleViewerKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement ||
      event.target instanceof HTMLSelectElement ||
      event.target instanceof HTMLButtonElement
    ) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrevPage();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNextPage();
    }
  };

  const displayPage = totalPages > 0 ? Math.min(currentPage + 1, totalPages) : 0;

  return (
    <section className="mx-auto max-w-page px-(--gutter) py-[clamp(3rem,8vh,6rem)]">
      <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
        <div>
          <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
            Department Publication
          </p>
          <h1 className="font-heading text-h1 font-light uppercase">
            {MAGAZINE_TITLE}
          </h1>
          <p className="mt-3 max-w-prose font-body text-small text-fg-3">
            {MAGAZINE_SUBTITLE}
          </p>
        </div>
        <div className="flex items-center gap-3 border border-line bg-surface-2 px-4 py-2.5">
          <BookOpen
            aria-hidden="true"
            className="size-4 text-accent-cyan"
            strokeWidth={1.75}
          />
          <span className="font-heading text-eyebrow font-semibold uppercase tracking-[0.16em] text-fg-1">
            {activeVolume.available
              ? `${activeVolume.label} · ${totalPages} Pages`
              : `${activeVolume.label} · Coming Soon`}
          </span>
        </div>
      </header>

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-[16rem]">
          <label
            htmlFor="magazine-volume-select"
            className="font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted"
          >
            Select Volume
          </label>
          <div className="relative">
            <select
              id="magazine-volume-select"
              value={activeVolume.id}
              onChange={(event) => handleSelectVolume(event.target.value)}
              className="min-h-11 w-full appearance-none border border-line-strong bg-surface-5 py-2.5 pl-4 pr-11 font-heading text-[0.82rem] font-medium uppercase tracking-[0.1em] text-fg transition-colors hover:border-line-hover focus:border-fg"
            >
              {MAGAZINE_VOLUMES.map((volume) => (
                <option key={volume.id} value={volume.id}>
                  {volume.available
                    ? volume.label
                    : `${volume.label} (Coming Soon)`}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.75}
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-muted"
            />
          </div>
        </div>

        <p className="font-heading text-caption uppercase tracking-[0.14em] text-fg-muted">
          Click or drag page corners to flip
        </p>
      </div>

      <div
        tabIndex={0}
        onKeyDown={handleViewerKeyDown}
        className="border border-line bg-surface-1 p-4 sm:p-8"
      >
        {activeVolume.available && totalPages > 0 ? (
          <div className="flex flex-col items-center gap-8">
            <div className="flex w-full justify-center overflow-hidden py-2">
              <HTMLFlipBook
                key={activeVolume.id}
                ref={flipBookRef}
                width={460}
                height={651}
                size="stretch"
                minWidth={260}
                maxWidth={560}
                minHeight={368}
                maxHeight={792}
                startPage={0}
                drawShadow
                flippingTime={reducedMotion ? 0 : 700}
                usePortrait
                startZIndex={0}
                autoSize
                maxShadowOpacity={0.45}
                showCover
                mobileScrollSupport
                clickEventForward
                useMouseEvents
                swipeDistance={30}
                showPageCorners
                disableFlipByClick={false}
                className="mx-auto shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
                style={{}}
                onFlip={(event: { data: number }) => {
                  if (typeof event?.data === "number") {
                    setCurrentPage(event.data);
                  }
                }}
              >
                {activeVolume.pages.map((src, index) => (
                  <MagazinePage
                    key={src}
                    src={src}
                    pageNumber={index + 1}
                    volumeLabel={activeVolume.label}
                    priority={index < 2}
                  />
                ))}
              </HTMLFlipBook>
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleTurnToPage(0)}
                  disabled={currentPage === 0}
                  aria-label="First page"
                  className="flex min-h-11 min-w-11 items-center justify-center border border-line-strong bg-surface-2 px-3 text-fg-1 transition-colors hover:border-fg hover:bg-surface-3 hover:text-fg disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronsLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={handlePrevPage}
                  disabled={currentPage === 0}
                  aria-label="Previous page"
                  className="inline-flex min-h-11 items-center gap-2 border border-line-strong bg-surface-2 px-4 py-2.5 font-heading text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-fg-1 transition-colors hover:border-fg hover:bg-contrast hover:text-contrast-fg disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  <span>Prev</span>
                </button>
              </div>

              <p
                aria-live="polite"
                className="font-heading text-small font-medium uppercase tracking-[0.14em] text-fg-1 tabular-nums"
              >
                Page {displayPage} of {totalPages}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleNextPage}
                  disabled={currentPage >= totalPages - 1}
                  aria-label="Next page"
                  className="inline-flex min-h-11 items-center gap-2 border border-line-strong bg-surface-2 px-4 py-2.5 font-heading text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-fg-1 transition-colors hover:border-fg hover:bg-contrast hover:text-contrast-fg disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <span>Next</span>
                  <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => handleTurnToPage(totalPages - 1)}
                  disabled={currentPage >= totalPages - 1}
                  aria-label="Last page"
                  className="flex min-h-11 min-w-11 items-center justify-center border border-line-strong bg-surface-2 px-3 text-fg-1 transition-colors hover:border-fg hover:bg-surface-3 hover:text-fg disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronsRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[420px] flex-col items-center justify-center px-6 py-16 text-center">
            <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-accent-cyan">
              Archive Pending
            </p>
            <h2 className="font-heading text-h2 font-light uppercase text-fg">
              {activeVolume.label} — Coming Soon
            </h2>
            <p className="mt-4 max-w-prose font-body text-small text-fg-3">
              Digitized pages for {activeVolume.label} of {MAGAZINE_TITLE} are
              being prepared and will be published here shortly.
            </p>
            <button
              type="button"
              onClick={() => handleSelectVolume(DEFAULT_MAGAZINE_VOLUME_ID)}
              className="mt-8 inline-flex min-h-11 items-center gap-2 border border-contrast bg-contrast px-6 py-3 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-contrast-fg transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent-red hover:bg-accent-red hover:text-white"
            >
              Read Volume 6 Now
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
