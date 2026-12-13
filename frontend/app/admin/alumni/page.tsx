"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  GraduationCap,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Search,
  ExternalLink,
} from "lucide-react";
import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { alumniApi, type AdminUser, type Alumni } from "@/lib/api";
import { parseAlumniCsv, type ParsedAlumniRow } from "@/lib/alumniCsv";
import { MIN_ALUMNI_BATCH } from "@/config/alumni";

function AlumniContent({ user }: { user: AdminUser }) {
  const [rows, setRows] = useState<Alumni[]>([]);
  const [batches, setBatches] = useState<number[]>([]);
  const [batch, setBatch] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState<
    { mode: "add" } | { mode: "edit"; target: Alumni } | null
  >(null);
  const [importOpen, setImportOpen] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);

  const load = useCallback(async (targetBatch?: number | null) => {
    setLoading(true);
    setError("");
    try {
      const result = await alumniApi.list({ batch: targetBatch ?? undefined });
      setRows(result.data);
      setBatches(result.batches);
      setBatch(result.batch);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load alumni.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      try {
        const result = await alumniApi.list({});
        if (cancelled) return;
        setRows(result.data);
        setBatches(result.batches);
        setBatch(result.batch);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Failed to load alumni.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return rows;
    return rows.filter(
      (row) =>
        row.name.toLowerCase().includes(query) ||
        (row.company ?? "").toLowerCase().includes(query),
    );
  }, [rows, search]);

  async function refresh(targetBatch?: number | null) {
    await load(targetBatch);
  }

  async function handleDelete(target: Alumni) {
    if (!confirm(`Delete ${target.name}?`)) return;
    setActionId(target.id);
    try {
      await alumniApi.remove(target.id);
      await refresh(batch);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete.");
    } finally {
      setActionId(null);
    }
  }

  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-fg-ghost" />
              <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">
                Alumni Management
              </span>
            </div>
            <h1 className="font-heading text-h2 font-bold text-fg">Alumni</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setImportOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 font-heading text-[0.78rem] font-semibold uppercase tracking-wider text-fg-1 transition-colors hover:border-line-hover hover:text-fg"
            >
              <Upload className="h-4 w-4" />
              Import CSV
            </button>
            <button
              onClick={() => setModal({ mode: "add" })}
              className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2.5 font-heading text-[0.78rem] font-semibold uppercase tracking-wider text-ink transition-all hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              Add Alumni
            </button>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-end gap-4">
          <div>
            <label
              htmlFor="admin-alumni-batch"
              className="mb-1.5 block font-heading text-[0.7rem] font-semibold uppercase tracking-widest text-fg-muted"
            >
              Batch
            </label>
            <select
              id="admin-alumni-batch"
              value={batch ?? ""}
              disabled={batches.length === 0}
              onChange={(event) => load(Number(event.target.value))}
              className="h-10 rounded-lg border border-line bg-surface-2 px-3 font-heading text-[0.82rem] text-fg outline-none focus:border-accent-cyan/60 disabled:opacity-50"
            >
              {batches.length === 0 && <option value="">No batches</option>}
              {batches.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-[16rem] flex-1">
            <label
              htmlFor="admin-alumni-search"
              className="mb-1.5 block font-heading text-[0.7rem] font-semibold uppercase tracking-widest text-fg-muted"
            >
              Search
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-ghost" />
              <input
                id="admin-alumni-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or company"
                className="h-10 w-full rounded-lg border border-line bg-surface-2 pl-9 pr-3 font-body text-small text-fg outline-none placeholder:text-fg-ghost focus:border-accent-cyan/60"
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="mb-4 rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">
            {error}
          </p>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
          </div>
        ) : (
          <div className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface-1">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-small text-fg-muted">
                {rows.length === 0
                  ? "No alumni in this batch yet."
                  : "No matches for your search."}
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-line">
                    <Th>Name</Th>
                    <Th>Company</Th>
                    <Th>LinkedIn</Th>
                    <Th>Batch</Th>
                    <Th right>Actions</Th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-line last:border-0 transition-colors hover:bg-surface-2"
                    >
                      <td className="px-5 py-4 text-small font-medium text-fg-1">
                        {row.name}
                      </td>
                      <td className="px-5 py-4 text-small text-fg-muted">
                        {row.company ?? "—"}
                      </td>
                      <td className="px-5 py-4 text-small text-fg-muted">
                        {row.linkedin_url ? (
                          <a
                            href={row.linkedin_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-accent-cyan hover:brightness-110"
                          >
                            Profile
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-5 py-4 text-small text-fg-muted">
                        {row.batch}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setModal({ mode: "edit", target: row })}
                            className="rounded-lg p-1.5 text-fg-ghost transition-colors hover:bg-surface-3 hover:text-fg-1"
                            title="Edit"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(row)}
                            disabled={actionId === row.id}
                            className="rounded-lg p-1.5 text-fg-ghost transition-colors hover:bg-accent-red/10 hover:text-accent-red-soft disabled:opacity-40"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>

      {modal && (
        <AlumniModal
          mode={modal.mode}
          target={modal.mode === "edit" ? modal.target : null}
          defaultBatch={batch}
          onClose={() => setModal(null)}
          onSuccess={async () => {
            setModal(null);
            await refresh(batch);
          }}
        />
      )}

      {importOpen && (
        <ImportModal
          defaultBatch={batch}
          onClose={() => setImportOpen(false)}
          onSuccess={async () => {
            setImportOpen(false);
            await refresh(batch);
          }}
        />
      )}
    </div>
  );
}

function Th({ children, right }: { children: React.ReactNode; right?: boolean }) {
  return (
    <th
      className={`px-5 py-3.5 font-heading text-[0.68rem] font-semibold uppercase tracking-widest text-fg-ghost ${
        right ? "text-right" : "text-left"
      }`}
    >
      {children}
    </th>
  );
}

function AlumniModal({
  mode,
  target,
  defaultBatch,
  onClose,
  onSuccess,
}: {
  mode: "add" | "edit";
  target: Alumni | null;
  defaultBatch: number | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [name, setName] = useState(target?.name ?? "");
  const [company, setCompany] = useState(target?.company ?? "");
  const [linkedin, setLinkedin] = useState(target?.linkedin_url ?? "");
  const [batch, setBatch] = useState(
    String(target?.batch ?? defaultBatch ?? new Date().getFullYear()),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    const batchValue = Number(batch);
    if (!Number.isInteger(batchValue) || batchValue < MIN_ALUMNI_BATCH) {
      setError(`Batch must be ${MIN_ALUMNI_BATCH} or later.`);
      return;
    }

    const payload = {
      name,
      company: company.trim() || null,
      linkedin_url: linkedin.trim() || null,
      batch: batchValue,
    };

    setLoading(true);
    try {
      if (mode === "add") {
        await alumniApi.create(payload);
      } else if (target) {
        await alumniApi.update(target.id, payload);
      }
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Operation failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[var(--radius-panel)] border border-line bg-surface-1 shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-heading text-[0.9rem] font-semibold text-fg">
            {mode === "add" ? "Add Alumni" : "Edit Alumni"}
          </h2>
          <button onClick={onClose} className="text-fg-ghost hover:text-fg-1">
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 p-5">
          <Field label="Name" id="alumni-name">
            <input
              id="alumni-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className={inputClass}
            />
          </Field>
          <Field label="Company (optional)" id="alumni-company">
            <input
              id="alumni-company"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="LinkedIn URL (optional)" id="alumni-linkedin">
            <input
              id="alumni-linkedin"
              type="url"
              value={linkedin}
              onChange={(event) => setLinkedin(event.target.value)}
              placeholder="https://www.linkedin.com/in/..."
              className={inputClass}
            />
          </Field>
          <Field label="Batch (passing-out year)" id="alumni-batch">
            <input
              id="alumni-batch"
              type="number"
              min={MIN_ALUMNI_BATCH}
              max={2100}
              value={batch}
              onChange={(event) => setBatch(event.target.value)}
              required
              className={inputClass}
            />
          </Field>

          {error && (
            <p className="rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-line py-2.5 font-heading text-[0.78rem] font-medium text-fg-muted hover:border-line-hover hover:text-fg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-accent-cyan py-2.5 font-heading text-[0.78rem] font-semibold text-ink hover:brightness-110 disabled:opacity-50"
            >
              {loading ? "Saving…" : mode === "add" ? "Add Alumni" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50";

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function ImportModal({
  defaultBatch,
  onClose,
  onSuccess,
}: {
  defaultBatch: number | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [mode, setMode] = useState<"multi" | "single">("multi");
  const [singleBatch, setSingleBatch] = useState(
    String(defaultBatch ?? new Date().getFullYear()),
  );
  const [importMode, setImportMode] = useState<"append" | "replace">("append");
  const [rawText, setRawText] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const parsed = useMemo(() => {
    if (rawText == null) return null;
    if (mode === "single") {
      const batch = Number(singleBatch);
      if (!Number.isInteger(batch) || batch < MIN_ALUMNI_BATCH) {
        return {
          rows: [] as ParsedAlumniRow[],
          errors: [`Pick a batch (${MIN_ALUMNI_BATCH} or later) first.`],
          batches: [] as number[],
        };
      }
      return parseAlumniCsv(rawText, { mode: "single", batch });
    }
    return parseAlumniCsv(rawText, { mode: "multi" });
  }, [rawText, mode, singleBatch]);

  async function onFile(file: File | undefined) {
    setError("");
    setRawText(null);
    setFileName(file?.name ?? "");
    if (!file) return;
    setRawText(await file.text());
  }

  async function onSubmit() {
    if (!parsed || parsed.rows.length === 0 || parsed.errors.length > 0) return;

    if (
      importMode === "replace" &&
      !confirm(
        `Replace every record in the batches present in this file (${parsed.batches.join(
          ", ",
        )})? Other batches are kept.`,
      )
    ) {
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const result = await alumniApi.importBulk({
        items: parsed.rows.map((row) => ({
          name: row.name,
          company: row.company,
          linkedin_url: row.linkedin_url,
          batch: row.batch,
        })),
        mode: importMode,
      });
      alert(
        `Import complete: ${result.created} created, ${result.updated} updated, ${result.deleted} deleted.`,
      );
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Import failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[var(--radius-panel)] border border-line bg-surface-1 shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-heading text-[0.9rem] font-semibold text-fg">
            Import Alumni CSV
          </h2>
          <button onClick={onClose} className="text-fg-ghost hover:text-fg-1">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <fieldset>
            <legend className="mb-2 font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
              CSV shape
            </legend>
            <div className="flex flex-wrap gap-4">
              <Radio
                name="csv-mode"
                checked={mode === "multi"}
                onChange={() => setMode("multi")}
                label="Multiple batches (batch column)"
              />
              <Radio
                name="csv-mode"
                checked={mode === "single"}
                onChange={() => setMode("single")}
                label="Single batch (pick below)"
              />
            </div>
          </fieldset>

          {mode === "single" && (
            <Field label="Batch for every row" id="import-single-batch">
              <input
                id="import-single-batch"
                type="number"
                min={MIN_ALUMNI_BATCH}
                max={2100}
                value={singleBatch}
                onChange={(event) => setSingleBatch(event.target.value)}
                className={inputClass}
              />
            </Field>
          )}

          <p className="font-body text-small text-fg-muted">
            Columns: <code>name</code>, <code>company</code>,{" "}
            <code>linkedin_url</code>
            {mode === "multi" ? (
              <>
                , <code>batch</code>
              </>
            ) : null}
            . Header row required.
          </p>

          <Field label="CSV file" id="import-file">
            <input
              id="import-file"
              type="file"
              accept=".csv,text/csv"
              onChange={(event) => onFile(event.target.files?.[0])}
              className="block w-full text-small text-fg-muted file:mr-3 file:rounded-lg file:border-0 file:bg-surface-3 file:px-3 file:py-2 file:font-heading file:text-[0.72rem] file:font-semibold file:uppercase file:tracking-wider file:text-fg-1"
            />
          </Field>

          <fieldset>
            <legend className="mb-2 font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
              Import mode
            </legend>
            <div className="flex flex-wrap gap-4">
              <Radio
                name="import-mode"
                checked={importMode === "append"}
                onChange={() => setImportMode("append")}
                label="Append / update (upsert)"
              />
              <Radio
                name="import-mode"
                checked={importMode === "replace"}
                onChange={() => setImportMode("replace")}
                label="Replace batches in file"
              />
            </div>
          </fieldset>

          {parsed && (
            <div className="rounded-lg border border-line bg-surface-2 px-3.5 py-3 text-small">
              <p className="text-fg-1">
                {fileName}: {parsed.rows.length} valid row
                {parsed.rows.length === 1 ? "" : "s"}
                {parsed.batches.length > 0
                  ? ` across batch${parsed.batches.length === 1 ? "" : "es"} ${parsed.batches.join(", ")}`
                  : ""}
                .
              </p>
              {parsed.errors.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-accent-red-soft">
                  {parsed.errors.slice(0, 6).map((message) => (
                    <li key={message}>{message}</li>
                  ))}
                  {parsed.errors.length > 6 && (
                    <li>…and {parsed.errors.length - 6} more.</li>
                  )}
                </ul>
              )}
            </div>
          )}

          {error && (
            <p className="rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-line py-2.5 font-heading text-[0.78rem] font-medium text-fg-muted hover:border-line-hover hover:text-fg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onSubmit}
              disabled={
                submitting ||
                !parsed ||
                parsed.rows.length === 0 ||
                parsed.errors.length > 0
              }
              className="flex-1 rounded-lg bg-accent-cyan py-2.5 font-heading text-[0.78rem] font-semibold text-ink hover:brightness-110 disabled:opacity-50"
            >
              {submitting ? "Importing…" : "Import"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Radio({
  name,
  checked,
  onChange,
  label,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex items-center gap-2 font-body text-small text-fg-1">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-3.5 w-3.5 accent-accent-cyan"
      />
      {label}
    </label>
  );
}

export default function AlumniAdminPage() {
  return (
    <AuthGuard>
      {(user) => <AlumniContent user={user} />}
    </AuthGuard>
  );
}
