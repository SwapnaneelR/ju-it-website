"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { RefreshCw } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { fetchNotices, type Notice } from "@/lib/api";
import { NoticeCard } from "./NoticeCard";
import { NoticeFilters } from "./NoticeFilters";

const PAGE_SIZE = 20;
const stagger = [0, 80, 160, 240, 320, 400] as const;

function LoadingSkeleton() {
  return (
    <div
      className="border-t border-line"
      aria-busy="true"
      aria-label="Loading notices"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="border-b border-line py-6 lg:py-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-8">
            <div className="h-4 w-24 animate-pulse rounded bg-surface-3 md:w-28" />
            <div className="flex-1 space-y-3">
              <div className="h-3 w-20 animate-pulse rounded bg-surface-3" />
              <div className="h-6 w-3/4 animate-pulse rounded bg-surface-3" />
              <div className="h-4 w-full animate-pulse rounded bg-surface-3" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-surface-3" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function NoticeBoard() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [fetchState, setFetchState] = useState<"loading" | "idle" | "error">(
    "loading",
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [loadingMore, setLoadingMore] = useState(false);

  // Only the newest request may update the list
  const latestRequest = useRef(0);

  // Debounce search input by 400 ms
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(
    async (page: number, reset: boolean) => {
      const requestId = ++latestRequest.current;
      if (page === 1) setFetchState("loading");
      setLoadingMore(page > 1);

      try {
        const result = await fetchNotices({
          page,
          limit: PAGE_SIZE,
          category: category !== "All" ? category : undefined,
          search: debouncedSearch || undefined,
          revalidate: false,
        });
        if (requestId !== latestRequest.current) return;

        setNotices((prev) =>
          reset ? result.data : [...prev, ...result.data],
        );
        setPagination({
          page: result.pagination.page,
          totalPages: result.pagination.totalPages,
          total: result.pagination.total,
        });
        setFetchState("idle");
      } catch (err) {
        if (requestId !== latestRequest.current) return;
        setErrorMsg(
          err instanceof Error ? err.message : "Failed to load notices.",
        );
        setFetchState("error");
      } finally {
        if (requestId === latestRequest.current) setLoadingMore(false);
      }
    },
    [category, debouncedSearch],
  );

  // Reload on filter or debounced search change
  useEffect(() => {
    load(1, true);
  }, [load]);

  function handleCategoryChange(cat: string) {
    setCategory(cat);
    setSearch("");
  }

  return (
    <section className="py-[clamp(4rem,10vh,8rem)]">
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <Reveal>
          <SectionHeader eyebrow="Department notices" title="Notice Board" />
        </Reveal>

        <Reveal delay={80}>
          <div className="mb-10">
            <NoticeFilters
              activeCategory={category}
              onCategoryChange={handleCategoryChange}
              search={search}
              onSearchChange={setSearch}
            />
          </div>
        </Reveal>

        {/* ── Loading ─────────────────────────────────────────────────── */}
        {fetchState === "loading" && <LoadingSkeleton />}

        {/* ── Error ───────────────────────────────────────────────────── */}
        {fetchState === "error" && (
          <div className="flex flex-col items-center gap-6 py-20 text-center">
            <p className="font-body text-lead text-fg-3">{errorMsg}</p>
            <button
              type="button"
              onClick={() => load(1, true)}
              className="inline-flex h-11 items-center gap-2 border border-line-strong bg-surface-4 px-6 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-fg-2 transition-colors hover:border-line-hover hover:text-fg"
            >
              <RefreshCw aria-hidden="true" className="size-4" strokeWidth={1.5} />
              Try Again
            </button>
          </div>
        )}

        {/* ── Empty ───────────────────────────────────────────────────── */}
        {fetchState === "idle" && notices.length === 0 && (
          <div className="border-t border-line py-20 text-center">
            <p className="font-heading text-h3 font-light text-fg-3">
              No notices found
            </p>
            <p className="mt-3 font-body text-small text-fg-muted">
              {debouncedSearch || category !== "All"
                ? "Try adjusting your search term or category filter."
                : "There are no active notices at this time."}
            </p>
          </div>
        )}

        {/* ── Notice list ─────────────────────────────────────────────── */}
        {fetchState === "idle" && notices.length > 0 && (
          <>
            <div className="border-t border-line">
              {notices.map((notice, index) => (
                <Reveal key={notice.id} delay={stagger[index % stagger.length]}>
                  <NoticeCard notice={notice} />
                </Reveal>
              ))}
            </div>

            {/* Count line */}
            <p className="mt-8 text-center font-heading text-[0.68rem] uppercase tracking-[0.12em] text-fg-ghost">
              Showing {notices.length} of {pagination.total} notice
              {pagination.total !== 1 ? "s" : ""}
            </p>

            {/* Load more */}
            {pagination.page < pagination.totalPages && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => load(pagination.page + 1, false)}
                  disabled={loadingMore}
                  className="inline-flex h-11 items-center gap-2 border border-line-strong bg-surface-4 px-8 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-fg-2 transition-colors hover:border-line-hover hover:text-fg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loadingMore
                    ? "Loading…"
                    : `Load More (${pagination.total - notices.length} remaining)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
