"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { alumniApi, type Alumni } from "@/lib/api";
import { MIN_ALUMNI_BATCH } from "@/config/alumni";

function parseBatch(value: string | null): number | undefined {
  if (!value) return undefined;
  const batch = Number(value);
  return Number.isInteger(batch) && batch >= MIN_ALUMNI_BATCH
    ? batch
    : undefined;
}

interface LoadedAlumni {
  data: Alumni[];
  batches: number[];
  batch: number | null;
  forParam: number | undefined;
}

function LoadingSkeleton() {
  return (
    <div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Loading alumni"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-28 animate-pulse rounded-card border border-line bg-surface-1"
        />
      ))}
    </div>
  );
}

export function AlumniBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const batchParam = parseBatch(searchParams.get("batch"));

  const [loaded, setLoaded] = useState<LoadedAlumni | null>(null);
  const [errorFor, setErrorFor] = useState<number | undefined | "init">("init");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;

    alumniApi
      .list({ batch: batchParam })
      .then((result) => {
        if (cancelled) return;
        setLoaded({
          data: result.data,
          batches: result.batches,
          batch: result.batch,
          forParam: batchParam,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setErrorFor(batchParam);
      });

    return () => {
      cancelled = true;
    };
  }, [batchParam]);

  const isError = errorFor === batchParam;
  const isLoading = !isError && loaded?.forParam !== batchParam;

  const filtered = useMemo(() => {
    const rows = loaded?.data ?? [];
    const query = search.trim().toLowerCase();
    if (!query) return rows;
    return rows.filter(
      (alum) =>
        alum.name.toLowerCase().includes(query) ||
        (alum.company ?? "").toLowerCase().includes(query),
    );
  }, [loaded, search]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (isError) {
    return (
      <div className="border-t border-line py-20 text-center">
        <p className="font-heading text-h3 font-light text-fg-3">
          Could not load alumni
        </p>
        <p className="mt-3 font-body text-small text-fg-muted">
          Please refresh the page to try again.
        </p>
      </div>
    );
  }

  if (!loaded || loaded.batches.length === 0) {
    return (
      <div className="border-t border-line py-20 text-center">
        <p className="font-heading text-h3 font-light text-fg-3">
          No alumni yet
        </p>
        <p className="mt-3 font-body text-small text-fg-muted">
          Alumni records will appear here once they are added.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end gap-5">
        <div>
          <label
            htmlFor="alumni-batch"
            className="mb-2 block font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted"
          >
            Batch
          </label>
          <select
            id="alumni-batch"
            value={batchParam ?? loaded.batch ?? ""}
            onChange={(event) =>
              router.push(`/alumni?batch=${event.target.value}`)
            }
            className="h-11 rounded-lg border border-line bg-surface-2 px-3.5 font-heading text-[0.85rem] text-fg outline-none focus:border-accent-cyan/60"
          >
            {loaded.batches.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-[14rem] flex-1">
          <label
            htmlFor="alumni-search"
            className="mb-2 block font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted"
          >
            Search
          </label>
          <input
            id="alumni-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name or company"
            className="h-11 w-full rounded-lg border border-line bg-surface-2 px-3.5 font-body text-small text-fg outline-none placeholder:text-fg-ghost focus:border-accent-cyan/60"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border-t border-line py-20 text-center">
          <p className="font-heading text-h3 font-light text-fg-3">
            No matches
          </p>
          <p className="mt-3 font-body text-small text-fg-muted">
            Try a different search term in this batch.
          </p>
        </div>
      ) : (
        <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((alum) => (
              <li
                key={alum.id}
                className="flex flex-col gap-1 rounded-card border border-line bg-surface-1 p-5"
              >
                <h2 className="font-heading text-[1.15rem] font-light text-fg">
                  {alum.name}
                </h2>
                {alum.company && (
                  <p className="font-body text-small text-fg-muted">
                    {alum.company}
                  </p>
                )}
                {alum.linkedin_url && (
                  <a
                    href={alum.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${alum.name} on LinkedIn`}
                    className="mt-3 inline-flex items-center gap-1.5 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-accent-cyan hover:brightness-110"
                  >
                    LinkedIn
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-center font-heading text-[0.68rem] uppercase tracking-[0.12em] text-fg-ghost">
            Showing {filtered.length} of {loaded.data.length} alumni · Batch{" "}
            {loaded.batch}
          </p>
        </>
      )}
    </div>
  );
}
