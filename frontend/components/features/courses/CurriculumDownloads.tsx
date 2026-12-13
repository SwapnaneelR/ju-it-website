"use client";

import { Download } from "lucide-react";
import { curriculumApi, type CurriculumEntry, type Program } from "@/lib/api";
import { useList } from "@/lib/useList";

const GROUPS: { program: Program; name: string }[] = [
  { program: "UG", name: "Undergraduate" },
  { program: "PG", name: "Postgraduate" },
];

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 border px-3 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] sm:px-4";

export function DownloadButton({ href, label }: { href: string | null; label: string }) {
  const content = (
    <>
      <Download aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.75} />
      <span className="sr-only sm:not-sr-only">Download</span>
    </>
  );

  if (!href) {
    return (
      <button type="button" disabled aria-label={`${label} (not uploaded yet)`} className={`${buttonClass} cursor-not-allowed border-line-hover text-fg opacity-50`}>
        {content}
      </button>
    );
  }

  return (
    <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className={`${buttonClass} border-contrast bg-contrast text-contrast-fg transition-colors hover:bg-transparent hover:text-fg`}>
      {content}
    </a>
  );
}

function YearTable({ program, name, rows }: { program: Program; name: string; rows: CurriculumEntry[] }) {
  return (
    <div className="border border-line bg-surface-1 p-5 sm:p-8">
      <h3 className="font-heading text-[2rem] font-light uppercase">{program}</h3>
      <p className="mb-6 text-small text-fg-muted">{name}</p>

      {rows.length === 0 ? (
        <p className="border-t border-line py-4 text-small text-fg-muted">Nothing has been added yet.</p>
      ) : (
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-line-strong font-heading text-[0.68rem] uppercase tracking-[0.12em] text-fg-muted">
              <th scope="col" className="py-3 pr-3 font-semibold">Year</th>
              <th scope="col" className="py-3 pr-3 font-semibold">Syllabus</th>
              <th scope="col" className="py-3 font-semibold">Curriculum</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-line last:border-b-0">
                <th scope="row" className="whitespace-nowrap py-3 pr-3 font-normal text-fg-1">{row.years}</th>
                <td className="py-3 pr-3">
                  <DownloadButton href={row.syllabus_url} label={`Download ${program} syllabus ${row.years}`} />
                </td>
                <td className="py-3">
                  <DownloadButton href={row.curriculum_url} label={`Download ${program} curriculum ${row.years}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/** Syllabus and curriculum files for every year. */
export function CurriculumDownloads() {
  const { items, error, reload } = useList(curriculumApi.list);
  const missing = items?.some((row) => !row.syllabus_url || !row.curriculum_url);

  return (
    <section aria-labelledby="curriculum-heading">
      <h2 id="curriculum-heading" className="mb-6 font-heading text-[1.6rem] font-light uppercase">Curriculum</h2>

      {!items ? (
        error ? (
          <p role="alert" className="border border-line bg-surface-1 p-5 text-small text-fg-muted">
            The curriculum files could not be loaded. <button type="button" onClick={reload} className="underline">Try again</button>
          </p>
        ) : (
          <p role="status" className="border border-line bg-surface-1 p-5 text-small text-fg-muted">Loading…</p>
        )
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {GROUPS.map((group) => (
            <YearTable key={group.program} {...group} rows={items.filter((row) => row.program === group.program)} />
          ))}
        </div>
      )}

      {missing && <p className="mt-4 text-small text-fg-muted">Greyed-out files have not been uploaded yet.</p>}
    </section>
  );
}
