import { Download } from "lucide-react";
import { CURRICULUM } from "@/config/courses";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 border px-3 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] sm:px-4";

function DownloadButton({ href, label }: { href: string | null; label: string }) {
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

export function CurriculumDownloads() {
  const missingFiles = CURRICULUM.some((group) =>
    group.rows.some((row) => !row.syllabus || !row.curriculum),
  );

  return (
    <section aria-labelledby="curriculum-heading">
      <h2 id="curriculum-heading" className="mb-6 font-heading text-[1.6rem] font-light uppercase">
        Curriculum
      </h2>

      <div className="grid gap-5 lg:grid-cols-2">
        {CURRICULUM.map((group) => (
          <div key={group.program} className="border border-line bg-surface-1 p-5 sm:p-8">
            <h3 className="font-heading text-[2rem] font-light uppercase">{group.program}</h3>
            <p className="mb-6 text-small text-fg-muted">{group.name}</p>

            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-line-strong font-heading text-[0.68rem] uppercase tracking-[0.12em] text-fg-muted">
                  <th scope="col" className="py-3 pr-3 font-semibold">Year</th>
                  <th scope="col" className="py-3 pr-3 font-semibold">Syllabus</th>
                  <th scope="col" className="py-3 font-semibold">Curriculum</th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row) => (
                  <tr key={row.years} className="border-b border-line last:border-b-0">
                    <th scope="row" className="whitespace-nowrap py-3 pr-3 font-normal text-fg-1">
                      {row.years}
                    </th>
                    <td className="py-3 pr-3">
                      <DownloadButton href={row.syllabus} label={`Download ${group.program} syllabus ${row.years}`} />
                    </td>
                    <td className="py-3">
                      <DownloadButton href={row.curriculum} label={`Download ${group.program} curriculum ${row.years}`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {missingFiles && (
        <p className="mt-4 text-small text-fg-muted">
          Greyed-out files have not been uploaded yet.
        </p>
      )}
    </section>
  );
}
