"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { curriculumApi, type Program } from "@/lib/api";
import { useList } from "@/lib/useList";
import { DownloadButton } from "./CurriculumDownloads";

/** The newest year's files. Earlier years are listed on /courses. */
export function CurrentCurriculum({ program }: { program: Program }) {
  const { items, error, reload } = useList(curriculumApi.list);
  // The API lists each programme's newest years first.
  const latest = items?.find((row) => row.program === program);

  return (
    <aside
      aria-labelledby="current-heading"
      className="flex flex-col gap-6 rounded-card border border-line-glass bg-surface-1 p-6 sm:p-8 xl:flex-row xl:items-center xl:gap-10"
    >
      <div className="shrink-0">
        <h2 id="current-heading" className="font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
          Current syllabus &amp; curriculum
        </h2>
        {latest && (
          <p className="mt-3 font-heading text-[clamp(2rem,4vw,2.8rem)] font-light tabular-nums leading-none">{latest.years}</p>
        )}
      </div>

      <div className="min-w-0 flex-1">
        {latest ? (
          <dl className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10 xl:border-t-0">
            {[
              { label: "Syllabus", url: latest.syllabus_url },
              { label: "Curriculum", url: latest.curriculum_url },
            ].map((file) => (
              <div key={file.label} className="flex items-center justify-between gap-4 border-b border-line py-3">
                <dt className="text-fg-1">
                  {file.label}
                  {!file.url && <span className="block text-small text-fg-muted">Not uploaded yet</span>}
                </dt>
                <dd>
                  <DownloadButton href={file.url} label={`Download ${program} ${file.label.toLowerCase()} ${latest.years}`} />
                </dd>
              </div>
            ))}
          </dl>
        ) : error ? (
          <p role="alert" className="text-small text-fg-muted">
            The files could not be loaded. <button type="button" onClick={reload} className="underline">Try again</button>
          </p>
        ) : (
          <p role="status" className="text-small text-fg-muted">{items ? "Nothing has been added yet." : "Loading…"}</p>
        )}
      </div>

      <Link href="/courses" className="inline-flex shrink-0 items-center gap-2 font-heading text-caption font-semibold uppercase tracking-[0.12em] text-fg-muted hover:text-fg">
        Earlier years <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </Link>
    </aside>
  );
}
