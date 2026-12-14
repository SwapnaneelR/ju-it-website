"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { ATTACHMENT_MAX_MB, ATTACHMENT_TYPES, attachmentMimeType } from "@/config/notices";
import {
  api,
  uploadAttachment,
  type CurriculumEntry,
  type CurriculumInput,
  type Program,
} from "@/lib/api";
import { useList } from "@/lib/useList";
import { DeleteButton } from "./DeleteButton";
import { actionClass, inputClass, labelClass, primaryClass } from "./styles";

const ALLOWED = [ATTACHMENT_TYPES.pdf, ATTACHMENT_TYPES.docx];

function fileProblem(file: File): string {
  if (!ALLOWED.includes(attachmentMimeType(file) ?? "")) return "Only PDF or Word (.docx) files can be attached.";
  if (file.size === 0) return "The file is empty.";
  if (file.size > ATTACHMENT_MAX_MB * 1024 * 1024) return `The file is larger than ${ATTACHMENT_MAX_MB} MB.`;
  return "";
}

/** One of a row's two files: keep it, replace it or remove it. */
function FileField({
  id,
  label,
  current,
  file,
  removed,
  onFile,
  onRemoved,
}: {
  id: string;
  label: string;
  current: string | null;
  file: File | null;
  removed: boolean;
  onFile: (file: File | null) => void;
  onRemoved: (removed: boolean) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label} (PDF or Word)</label>
      <input
        id={id}
        type="file"
        accept=".pdf,.docx"
        onChange={(e) => {
          onFile(e.target.files?.[0] ?? null);
          onRemoved(false);
        }}
        className={inputClass}
      />
      {current && !file && (
        <div className="mt-2 flex flex-wrap items-center gap-3 text-small">
          {removed ? (
            <span className="text-accent-red-soft">The current file will be removed.</span>
          ) : (
            <a href={current} target="_blank" rel="noopener noreferrer" className="text-accent-cyan underline">
              View current file
            </a>
          )}
          <button type="button" onClick={() => onRemoved(!removed)} className="text-fg-muted underline">
            {removed ? "Keep it" : "Remove it"}
          </button>
        </div>
      )}
    </div>
  );
}

function CurriculumForm({
  entry,
  onDone,
}: {
  entry?: CurriculumEntry;
  onDone: (saved: boolean) => void;
}) {
  const [program, setProgram] = useState<Program>(entry?.program ?? "UG");
  const [years, setYears] = useState(entry?.years ?? "");
  const [syllabus, setSyllabus] = useState<File | null>(null);
  const [curriculum, setCurriculum] = useState<File | null>(null);
  const [removeSyllabus, setRemoveSyllabus] = useState(false);
  const [removeCurriculum, setRemoveCurriculum] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function save() {
    if (!/^\d{4}\s*[-–]\s*(\d{4}|current)$/i.test(years.trim())) return setError("Years must look like 2019-2024 or 2025-current.");
    const problem = [syllabus, curriculum].map((f) => (f ? fileProblem(f) : "")).find(Boolean);
    if (problem) return setError(problem);
    setError("");

    const input: CurriculumInput = { years: years.trim() };
    const upload = (file: File, what: string) =>
      uploadAttachment(file, attachmentMimeType(file)!, (percent) => setStatus(`Uploading the ${what}… ${percent}%`));

    try {
      setStatus("Saving…");
      if (syllabus) input.syllabusFileId = await upload(syllabus, "syllabus");
      else if (removeSyllabus) input.syllabusFileId = null;
      if (curriculum) input.curriculumFileId = await upload(curriculum, "curriculum");
      else if (removeCurriculum) input.curriculumFileId = null;

      if (entry) await api.curriculum.update(entry.id, input);
      else await api.curriculum.create({ ...input, program });
      onDone(true);
    } catch (err) {
      setError(err instanceof TypeError ? "Could not reach the backend." : (err as Error).message);
      setStatus("");
    }
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
      className="mx-auto max-w-2xl space-y-6"
    >
      <h2 className="font-heading text-h3 font-medium">{entry ? `Edit ${entry.program} ${entry.years}` : "Add a year"}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-program" className={labelClass}>Programme</label>
          <select id="c-program" value={program} disabled={!!entry} onChange={(e) => setProgram(e.target.value as Program)} className={inputClass}>
            <option value="UG">UG</option>
            <option value="PG">PG</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-years" className={labelClass}>Years</label>
          <input id="c-years" value={years} onChange={(e) => setYears(e.target.value)} placeholder="2024-2028" className={inputClass} />
        </div>
      </div>

      <FileField id="c-syllabus" label="Syllabus" current={entry?.syllabus_url ?? null} file={syllabus} removed={removeSyllabus} onFile={setSyllabus} onRemoved={setRemoveSyllabus} />
      <FileField id="c-curriculum" label="Curriculum" current={entry?.curriculum_url ?? null} file={curriculum} removed={removeCurriculum} onFile={setCurriculum} onRemoved={setRemoveCurriculum} />

      {status && <p role="status" className="text-small text-fg-muted">{status}</p>}
      {error && <p role="alert" className="text-small text-accent-red-soft">{error}</p>}

      <div className="flex gap-3">
        <button type="submit" disabled={!!status} className={primaryClass}>Save</button>
        <button type="button" disabled={!!status} onClick={() => onDone(false)} className={actionClass}>Cancel</button>
      </div>
    </form>
  );
}

export function ManageCurriculum() {
  const { items, error, reload } = useList(api.curriculum.list);
  // null = the list, "new" = a blank form, a row = editing it.
  const [editing, setEditing] = useState<CurriculumEntry | "new" | null>(null);
  const [failure, setFailure] = useState("");

  if (editing) {
    return (
      <CurriculumForm
        entry={editing === "new" ? undefined : editing}
        onDone={(saved) => {
          setEditing(null);
          if (saved) reload();
        }}
      />
    );
  }

  async function remove(id: string) {
    setFailure("");
    try {
      await api.curriculum.remove(id);
      reload();
    } catch (err) {
      setFailure((err as Error).message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <button type="button" onClick={() => setEditing("new")} className={primaryClass}>
          <Plus className="size-4" /> Add a year
        </button>
      </div>

      {(failure || error) && <p role="alert" className="mb-4 text-small text-accent-red-soft">{failure || error}</p>}

      {!items ? (
        !error && <p className="py-10 text-center text-small text-fg-muted">Loading…</p>
      ) : items.length === 0 ? (
        <p className="py-10 text-center text-small text-fg-muted">No years have been added.</p>
      ) : (
        <ul className="border-t border-line">
          {items.map((entry) => (
            <li key={entry.id} className="flex flex-col gap-3 border-b border-line py-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="flex flex-wrap items-center gap-3 font-heading text-h3 font-medium">
                  {entry.program} {entry.years}
                  {/* Rows arrive newest first within each programme. */}
                  {items.find((row) => row.program === entry.program)?.id === entry.id && (
                    <span className="border border-accent-cyan/40 px-2 py-0.5 text-caption font-semibold uppercase tracking-[0.12em] text-accent-cyan">
                      Shown on {entry.program} page
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-[0.72rem] text-fg-muted">
                  Syllabus: {entry.syllabus_url ? "uploaded" : "missing"} · Curriculum: {entry.curriculum_url ? "uploaded" : "missing"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => setEditing(entry)} className={actionClass}>
                  <Pencil className="size-3.5" /> Edit / Upload
                </button>
                <DeleteButton question={`Delete ${entry.program} ${entry.years} and its files?`} onConfirm={() => remove(entry.id)} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
