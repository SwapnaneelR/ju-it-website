"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { api, type Faculty, type FacultyCategory, type AdminUser } from "@/lib/api";
import { uploadImage } from "@/lib/api/images";
import { UserCog, Plus, Pencil, Trash2, X, User, ExternalLink, Loader2 } from "lucide-react";

const CATEGORIES: { value: FacultyCategory; label: string }[] = [
  { value: "faculty", label: "Faculty" },
  { value: "staff", label: "Staff" },
  { value: "ex_faculty", label: "Ex-Faculty" },
];

function FacultyContent({ user }: { user: AdminUser }) {
  const [members, setMembers] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editTarget, setEditTarget] = useState<Faculty | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<FacultyCategory | "all">("all");

  async function refresh() {
    setLoading(true);
    try {
      const res = await api.faculty.list();
      setMembers(res.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setActionId(id);
    try {
      await api.faculty.remove(id);
      setMembers((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setActionId(null);
    }
  }

  const filtered =
    filterCategory === "all"
      ? members
      : members.filter((m) => m.category === filterCategory);

  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <UserCog className="h-4 w-4 text-fg-ghost" />
              <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">
                Super Admin / Faculty
              </span>
            </div>
            <h1 className="font-heading text-h2 font-bold text-fg">Faculty &amp; Staff</h1>
          </div>
          <button
            onClick={() => { setModal("add"); setEditTarget(null); }}
            className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2.5 font-heading text-[0.78rem] font-semibold uppercase tracking-wider text-bg transition-all hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            Add Member
          </button>
        </div>

        {/* Category filter */}
        <div className="mb-6 flex gap-1 rounded-lg border border-line bg-surface-1 p-1 w-fit">
          {[{ value: "all" as const, label: "All" }, ...CATEGORIES].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilterCategory(value)}
              className={`rounded-md px-4 py-1.5 font-heading text-[0.72rem] font-semibold uppercase tracking-wider transition-colors ${
                filterCategory === value
                  ? "bg-accent-cyan text-bg"
                  : "text-fg-muted hover:text-fg-1"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-body text-small text-fg-ghost">No members found.</p>
          </div>
        ) : (
          <div className="rounded-[var(--radius-panel)] border border-line bg-surface-1 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-line">
                  <Th>Name</Th>
                  <Th>Designation</Th>
                  <Th>Category</Th>
                  <Th>Email</Th>
                  <Th right>Actions</Th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((member) => (
                  <tr key={member.id} className="border-b border-line last:border-0 transition-colors hover:bg-surface-2">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {member.photo_url ? (
                          <img
                            src={member.photo_url}
                            alt={member.name}
                            referrerPolicy="no-referrer"
                            className="h-9 w-9 shrink-0 rounded-lg object-cover ring-1 ring-line"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-3 ring-1 ring-line">
                            <User className="h-4 w-4 text-fg-ghost" />
                          </div>
                        )}
                        <span className="font-body text-small font-medium text-fg-1">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-small text-fg-muted">{member.designation}</td>
                    <td className="px-5 py-4">
                      <CategoryBadge category={member.category} />
                    </td>
                    <td className="px-5 py-4 text-small text-fg-muted">{member.email}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => { setEditTarget(member); setModal("edit"); }}
                          className="rounded-lg p-1.5 text-fg-ghost transition-colors hover:bg-surface-3 hover:text-fg-1"
                          title="Edit"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(member.id, member.name)}
                          disabled={actionId === member.id}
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
          </div>
        )}
      </main>

      {modal && (
        <FacultyModal
          mode={modal}
          target={editTarget}
          onClose={() => { setModal(null); setEditTarget(null); }}
          onSuccess={() => { setModal(null); setEditTarget(null); refresh(); }}
        />
      )}
    </div>
  );
}

function Th({ children, right }: { children: React.ReactNode; right?: boolean }) {
  return (
    <th className={`px-5 py-3.5 font-heading text-[0.68rem] font-semibold uppercase tracking-widest text-fg-ghost ${right ? "text-right" : "text-left"}`}>
      {children}
    </th>
  );
}

function CategoryBadge({ category }: { category: FacultyCategory }) {
  const styles: Record<FacultyCategory, string> = {
    faculty: "bg-accent-cyan/10 text-accent-cyan",
    staff: "bg-surface-3 text-fg-muted",
    ex_faculty: "bg-amber-400/10 text-amber-400",
  };
  const labels: Record<FacultyCategory, string> = {
    faculty: "Faculty",
    staff: "Staff",
    ex_faculty: "Ex-Faculty",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-heading text-[0.65rem] font-semibold uppercase tracking-wider ${styles[category]}`}>
      {labels[category]}
    </span>
  );
}

function FacultyModal({
  mode,
  target,
  onClose,
  onSuccess,
}: {
  mode: "add" | "edit";
  target: Faculty | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [name, setName] = useState(target?.name ?? "");
  const [designation, setDesignation] = useState(target?.designation ?? "");
  const [email, setEmail] = useState(target?.email ?? "");
  const [qualification, setQualification] = useState(target?.qualification ?? "");
  const [category, setCategory] = useState<FacultyCategory>(target?.category ?? "faculty");
  const [ieeeUrl, setIeeeUrl] = useState(target?.relevant_links.ieee_explore ?? "");
  const [dblpUrl, setDblpUrl] = useState(target?.relevant_links.dblp ?? "");
  const [scholarUrl, setScholarUrl] = useState(target?.relevant_links.google_scholar ?? "");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(target?.photo_url ?? null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Photo must be JPEG or PNG.");
      return;
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    setError("");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let newPhotoUrl: string | undefined = undefined;

      if (photoFile) {
        setUploading(true);
        newPhotoUrl = await uploadImage(photoFile, (p) => setUploadProgress(p));
        setUploading(false);
      }

      const payload = {
        name,
        designation,
        email,
        qualification,
        category,
        ...(newPhotoUrl !== undefined ? { photo_url: newPhotoUrl } : {}),
        relevant_links: {
          ieee_explore: ieeeUrl.trim() || null,
          dblp: dblpUrl.trim() || null,
          google_scholar: scholarUrl.trim() || null,
        },
      };

      if (mode === "add") {
        await api.faculty.create(payload);
      } else if (target) {
        await api.faculty.update(target.id, payload);
      }

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Operation failed");
    } finally {
      setLoading(false);
      setUploading(false);
    }
  }

  const isBusy = loading || uploading;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-[var(--radius-panel)] border border-line bg-surface-1 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface-1 px-5 py-4">
          <h2 className="font-heading text-[0.9rem] font-semibold text-fg">
            {mode === "add" ? "Add Faculty / Staff" : "Edit Member"}
          </h2>
          <button onClick={onClose} className="text-fg-ghost hover:text-fg-1">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 p-5">
          {/* Photo upload */}
          <div>
            <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
              Photo
            </label>
            <div className="flex items-center gap-4">
              <div
                className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-line transition-colors hover:border-accent-cyan/50"
                onClick={() => fileInputRef.current?.click()}
              >
                {photoPreview ? (
                  <img src={photoPreview} alt="Preview" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                ) : (
                  <User className="h-7 w-7 text-fg-ghost" />
                )}
              </div>
              <div className="flex-1">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-lg border border-line px-3.5 py-2 font-heading text-[0.72rem] font-medium text-fg-muted transition-colors hover:border-line-hover hover:text-fg-1"
                >
                  {photoPreview ? "Change photo" : "Upload photo"}
                </button>
                <p className="mt-1 text-[0.68rem] text-fg-ghost">JPEG or PNG. Max 10 MB.</p>
                {uploading && (
                  <div className="mt-2">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-surface-3">
                      <div
                        className="h-full rounded-full bg-accent-cyan transition-all"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[0.68rem] text-fg-ghost">{uploadProgress}%</p>
                  </div>
                )}
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={onPhotoChange}
              className="hidden"
            />
          </div>

          {/* Name */}
          <Field label="Name" required>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            />
          </Field>

          {/* Designation */}
          <Field label="Designation">
            <input
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="e.g. Associate Professor"
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            />
          </Field>

          {/* Email */}
          <Field label="Email">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            />
          </Field>

          {/* Qualification */}
          <Field label="Qualification">
            <input
              type="text"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              placeholder="e.g. Ph.D. (IIT Kharagpur), M.Tech."
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            />
          </Field>

          {/* Category */}
          <Field label="Category" required>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as FacultyCategory)}
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            >
              {CATEGORIES.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </Field>

          {/* Relevant links */}
          <div className="rounded-lg border border-line bg-surface-2 p-4 space-y-3">
            <p className="font-heading text-[0.68rem] font-semibold uppercase tracking-widest text-fg-ghost flex items-center gap-1.5">
              <ExternalLink className="h-3 w-3" />
              Relevant Links
            </p>
            <Field label="Google Scholar Profile URL">
              <input
                type="url"
                value={scholarUrl}
                onChange={(e) => setScholarUrl(e.target.value)}
                placeholder="https://scholar.google.com/citations?user=..."
                className="w-full rounded-lg border border-line bg-surface-1 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
              />
            </Field>
            <Field label="IEEE Xplore Profile URL">
              <input
                type="url"
                value={ieeeUrl}
                onChange={(e) => setIeeeUrl(e.target.value)}
                placeholder="https://ieeexplore.ieee.org/author/..."
                className="w-full rounded-lg border border-line bg-surface-1 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
              />
            </Field>
            <Field label="DBLP Profile URL">
              <input
                type="url"
                value={dblpUrl}
                onChange={(e) => setDblpUrl(e.target.value)}
                placeholder="https://dblp.org/pid/..."
                className="w-full rounded-lg border border-line bg-surface-1 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
              />
            </Field>
          </div>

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
              disabled={isBusy}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent-cyan py-2.5 font-heading text-[0.78rem] font-semibold text-bg hover:brightness-110 disabled:opacity-50"
            >
              {isBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {uploading ? "Uploading…" : loading ? "Saving…" : mode === "add" ? "Add Member" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
        {label}
        {required && <span className="ml-1 text-accent-red-soft">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function FacultyPage() {
  return (
    <AuthGuard requiredRole="super_admin">
      {(user) => <FacultyContent user={user} />}
    </AuthGuard>
  );
}
