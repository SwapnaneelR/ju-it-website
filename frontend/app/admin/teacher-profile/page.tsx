"use client";

import { useState, useEffect, type FormEvent } from "react";
import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  api,
  type AdminUser,
  type TeacherProfile,
  type Publication,
  type StudyMaterial,
  type Course,
  type Award,
  type PublicationType,
} from "@/lib/api";
import {
  FileText, BookOpen, GraduationCap, Trophy, ChevronDown,
  Plus, Pencil, Trash2, X, Loader2, ExternalLink,
} from "lucide-react";

type Tab = "bio" | "publications" | "materials" | "courses" | "awards";

const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "bio", label: "Bio & Research", icon: FileText },
  { key: "publications", label: "Publications", icon: BookOpen },
  { key: "materials", label: "Study Materials", icon: GraduationCap },
  { key: "courses", label: "Courses", icon: ChevronDown },
  { key: "awards", label: "Awards", icon: Trophy },
];

const PUB_TYPES: { value: PublicationType; label: string }[] = [
  { value: "journal", label: "Journal" },
  { value: "conference", label: "Conference" },
  { value: "book", label: "Book" },
  { value: "other", label: "Other" },
];

function TeacherProfileContent({ user }: { user: AdminUser }) {
  const [profile, setProfile] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("bio");

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const res = await api.teacherProfile.me();
      setProfile(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  if (loading) return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />
      <div className="flex flex-1 items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
      </div>
    </div>
  );

  if (error || !profile) return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />
      <main className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <p className="font-body text-small text-accent-red-soft">{error || "No profile linked to your account."}</p>
          <p className="mt-2 font-body text-[0.78rem] text-fg-muted">Ask a super admin to link your account to a faculty record.</p>
        </div>
      </main>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <FileText className="h-4 w-4 text-fg-ghost" />
            <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">
              Teacher / My Profile
            </span>
          </div>
          <h1 className="font-heading text-h2 font-bold text-fg">My Profile</h1>
          <p className="mt-1 font-body text-small text-fg-muted">
            Manage your public profile, publications, and study materials.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-1 overflow-x-auto border border-line bg-surface-1 p-1 w-fit max-w-full rounded-lg">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider transition-colors ${
                tab === key ? "bg-accent-cyan text-bg" : "text-fg-muted hover:text-fg-1"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {tab === "bio" && <BioTab profile={profile} onUpdate={setProfile} />}
        {tab === "publications" && <PublicationsTab profile={profile} onUpdate={setProfile} />}
        {tab === "materials" && <StudyMaterialsTab profile={profile} onUpdate={setProfile} />}
        {tab === "courses" && <CoursesTab profile={profile} onUpdate={setProfile} />}
        {tab === "awards" && <AwardsTab profile={profile} onUpdate={setProfile} />}
      </main>
    </div>
  );
}

// --- Bio Tab ---

function BioTab({ profile, onUpdate }: { profile: TeacherProfile; onUpdate: (p: TeacherProfile) => void }) {
  const [bio, setBio] = useState(profile.bio ?? "");
  const [interests, setInterests] = useState(profile.research_interests.join(", "));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      const res = await api.teacherProfile.updateMe({
        bio: bio.trim() || null,
        research_interests: interests.split(",").map((s) => s.trim()).filter(Boolean),
      });
      onUpdate(res.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-5">
      <Field label="Bio">
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={6}
          placeholder="A short professional biography…"
          className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50 resize-y"
        />
      </Field>

      <Field label="Research Interests" hint="Comma-separated">
        <input
          type="text"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          placeholder="Machine Learning, Computer Vision, NLP…"
          className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
        />
      </Field>

      {error && <ErrorBox message={error} />}

      <button
        type="submit"
        disabled={saving}
        className="flex items-center gap-2 rounded-lg bg-accent-cyan px-5 py-2.5 font-heading text-[0.78rem] font-semibold text-bg hover:brightness-110 disabled:opacity-50"
      >
        {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        {saving ? "Saving…" : saved ? "Saved!" : "Save Changes"}
      </button>
    </form>
  );
}

// --- Publications Tab ---

function PublicationsTab({ profile, onUpdate }: { profile: TeacherProfile; onUpdate: (p: TeacherProfile) => void }) {
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [target, setTarget] = useState<Publication | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("Delete this publication?")) return;
    setActionId(id);
    try {
      const res = await api.teacherProfile.deletePublication(id);
      onUpdate(res.data);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setActionId(null);
    }
  }

  const sorted = [...profile.publications].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-heading text-[0.78rem] font-semibold uppercase tracking-widest text-fg-muted">
          {profile.publications.length} publication{profile.publications.length !== 1 ? "s" : ""}
        </p>
        <button
          onClick={() => { setTarget(null); setModal("add"); }}
          className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-bg hover:brightness-110"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {sorted.length === 0 ? (
        <EmptyState label="No publications yet." />
      ) : (
        <ul className="space-y-3">
          {sorted.map((pub) => (
            <li key={pub.id} className="rounded-lg border border-line bg-surface-1 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider ${pubTypeBadge(pub.type)}`}>
                      {pub.type}
                    </span>
                    {pub.year && <span className="text-[0.72rem] text-fg-muted">{pub.year}</span>}
                  </div>
                  <p className="mt-1.5 font-body text-small font-medium text-fg">{pub.title}</p>
                  <p className="mt-0.5 text-[0.78rem] text-fg-muted">{pub.authors}</p>
                  {pub.venue && <p className="mt-0.5 text-[0.72rem] italic text-fg-ghost">{pub.venue}</p>}
                  {pub.url && (
                    <a href={pub.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-[0.72rem] text-accent-cyan hover:underline">
                      <ExternalLink className="h-3 w-3" /> View
                    </a>
                  )}
                </div>
                <div className="flex shrink-0 gap-1">
                  <button onClick={() => { setTarget(pub); setModal("edit"); }} className="rounded-lg p-1.5 text-fg-ghost hover:bg-surface-3 hover:text-fg-1">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(pub.id)} disabled={actionId === pub.id} className="rounded-lg p-1.5 text-fg-ghost hover:bg-accent-red/10 hover:text-accent-red-soft disabled:opacity-40">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {modal && (
        <PublicationModal
          mode={modal}
          target={target}
          onClose={() => { setModal(null); setTarget(null); }}
          onSuccess={(data) => { onUpdate(data); setModal(null); setTarget(null); }}
        />
      )}
    </div>
  );
}

function PublicationModal({
  mode, target, onClose, onSuccess,
}: {
  mode: "add" | "edit";
  target: Publication | null;
  onClose: () => void;
  onSuccess: (data: TeacherProfile) => void;
}) {
  const [title, setTitle] = useState(target?.title ?? "");
  const [authors, setAuthors] = useState(target?.authors ?? "");
  const [venue, setVenue] = useState(target?.venue ?? "");
  const [year, setYear] = useState(target?.year?.toString() ?? "");
  const [url, setUrl] = useState(target?.url ?? "");
  const [type, setType] = useState<PublicationType>(target?.type ?? "journal");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = {
      title, authors, venue: venue || null, year: year ? parseInt(year) : null,
      url: url || null, type,
    };
    try {
      const res = mode === "add"
        ? await api.teacherProfile.addPublication(payload)
        : await api.teacherProfile.updatePublication(target!.id, payload);
      onSuccess(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal title={mode === "add" ? "Add Publication" : "Edit Publication"} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Title" required>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className={inputClass} />
        </Field>
        <Field label="Authors" required>
          <input type="text" value={authors} onChange={(e) => setAuthors(e.target.value)} required placeholder="Author A, Author B, …" className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Venue / Journal">
            <input type="text" value={venue} onChange={(e) => setVenue(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Year">
            <input type="number" value={year} onChange={(e) => setYear(e.target.value)} min={1900} max={2100} className={inputClass} />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Type" required>
            <select value={type} onChange={(e) => setType(e.target.value as PublicationType)} className={inputClass}>
              {PUB_TYPES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </Field>
          <Field label="URL">
            <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" className={inputClass} />
          </Field>
        </div>
        {error && <ErrorBox message={error} />}
        <ModalActions onClose={onClose} loading={loading} label={mode === "add" ? "Add" : "Save"} />
      </form>
    </Modal>
  );
}

// --- Study Materials Tab ---

function StudyMaterialsTab({ profile, onUpdate }: { profile: TeacherProfile; onUpdate: (p: TeacherProfile) => void }) {
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [target, setTarget] = useState<StudyMaterial | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("Delete this study material?")) return;
    setActionId(id);
    try {
      const res = await api.teacherProfile.deleteStudyMaterial(id);
      onUpdate(res.data);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setActionId(null);
    }
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-heading text-[0.78rem] font-semibold uppercase tracking-widest text-fg-muted">
          {profile.study_materials.length} material{profile.study_materials.length !== 1 ? "s" : ""}
        </p>
        <button
          onClick={() => { setTarget(null); setModal("add"); }}
          className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-bg hover:brightness-110"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {profile.study_materials.length === 0 ? (
        <EmptyState label="No study materials yet." />
      ) : (
        <ul className="space-y-3">
          {profile.study_materials.map((mat) => (
            <li key={mat.id} className="rounded-lg border border-line bg-surface-1 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-body text-small font-medium text-fg">{mat.title}</p>
                  {mat.subject && <p className="mt-0.5 text-[0.72rem] uppercase tracking-wide text-fg-muted">{mat.subject}{mat.year ? ` · ${mat.year}` : ""}</p>}
                  {mat.description && <p className="mt-1 text-[0.78rem] text-fg-2">{mat.description}</p>}
                  <div className="mt-1.5 flex flex-wrap gap-3">
                    {mat.file_url && (
                      <a href={mat.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[0.72rem] text-accent-cyan hover:underline">
                        <ExternalLink className="h-3 w-3" /> File
                      </a>
                    )}
                    {mat.external_url && (
                      <a href={mat.external_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[0.72rem] text-accent-cyan hover:underline">
                        <ExternalLink className="h-3 w-3" /> Link
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button onClick={() => { setTarget(mat); setModal("edit"); }} className="rounded-lg p-1.5 text-fg-ghost hover:bg-surface-3 hover:text-fg-1">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(mat.id)} disabled={actionId === mat.id} className="rounded-lg p-1.5 text-fg-ghost hover:bg-accent-red/10 hover:text-accent-red-soft disabled:opacity-40">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {modal && (
        <StudyMaterialModal
          mode={modal}
          target={target}
          onClose={() => { setModal(null); setTarget(null); }}
          onSuccess={(data) => { onUpdate(data); setModal(null); setTarget(null); }}
        />
      )}
    </div>
  );
}

function StudyMaterialModal({
  mode, target, onClose, onSuccess,
}: {
  mode: "add" | "edit";
  target: StudyMaterial | null;
  onClose: () => void;
  onSuccess: (data: TeacherProfile) => void;
}) {
  const [title, setTitle] = useState(target?.title ?? "");
  const [description, setDescription] = useState(target?.description ?? "");
  const [subject, setSubject] = useState(target?.subject ?? "");
  const [fileUrl, setFileUrl] = useState(target?.file_url ?? "");
  const [externalUrl, setExternalUrl] = useState(target?.external_url ?? "");
  const [year, setYear] = useState(target?.year?.toString() ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = {
      title, description: description || null, subject: subject || null,
      file_url: fileUrl || null, external_url: externalUrl || null,
      year: year ? parseInt(year) : null,
    };
    try {
      const res = mode === "add"
        ? await api.teacherProfile.addStudyMaterial(payload)
        : await api.teacherProfile.updateStudyMaterial(target!.id, payload);
      onSuccess(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal title={mode === "add" ? "Add Study Material" : "Edit Study Material"} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Title" required>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Subject">
            <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Database Management" className={inputClass} />
          </Field>
          <Field label="Year">
            <input type="number" value={year} onChange={(e) => setYear(e.target.value)} min={1900} max={2100} className={inputClass} />
          </Field>
        </div>
        <Field label="Description">
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={`${inputClass} resize-y`} />
        </Field>
        <Field label="File URL (Vercel Blob / Drive)">
          <input type="url" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} placeholder="https://…" className={inputClass} />
        </Field>
        <Field label="External Link">
          <input type="url" value={externalUrl} onChange={(e) => setExternalUrl(e.target.value)} placeholder="https://…" className={inputClass} />
        </Field>
        {error && <ErrorBox message={error} />}
        <ModalActions onClose={onClose} loading={loading} label={mode === "add" ? "Add" : "Save"} />
      </form>
    </Modal>
  );
}

// --- Courses Tab ---

function CoursesTab({ profile, onUpdate }: { profile: TeacherProfile; onUpdate: (p: TeacherProfile) => void }) {
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [target, setTarget] = useState<Course | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("Remove this course?")) return;
    setActionId(id);
    try {
      const res = await api.teacherProfile.deleteCourse(id);
      onUpdate(res.data);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setActionId(null);
    }
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-heading text-[0.78rem] font-semibold uppercase tracking-widest text-fg-muted">
          {profile.courses_taught.length} course{profile.courses_taught.length !== 1 ? "s" : ""}
        </p>
        <button
          onClick={() => { setTarget(null); setModal("add"); }}
          className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-bg hover:brightness-110"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {profile.courses_taught.length === 0 ? (
        <EmptyState label="No courses listed yet." />
      ) : (
        <ul className="space-y-2">
          {profile.courses_taught.map((course) => (
            <li key={course.id} className="flex items-center justify-between gap-4 rounded-lg border border-line bg-surface-1 px-4 py-3">
              <div>
                <p className="font-body text-small font-medium text-fg">{course.name}</p>
                <p className="mt-0.5 text-[0.72rem] text-fg-muted">
                  {[course.code, course.semester].filter(Boolean).join(" · ")}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button onClick={() => { setTarget(course); setModal("edit"); }} className="rounded-lg p-1.5 text-fg-ghost hover:bg-surface-3 hover:text-fg-1">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => handleDelete(course.id)} disabled={actionId === course.id} className="rounded-lg p-1.5 text-fg-ghost hover:bg-accent-red/10 hover:text-accent-red-soft disabled:opacity-40">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {modal && (
        <CourseModal
          mode={modal}
          target={target}
          onClose={() => { setModal(null); setTarget(null); }}
          onSuccess={(data) => { onUpdate(data); setModal(null); setTarget(null); }}
        />
      )}
    </div>
  );
}

function CourseModal({ mode, target, onClose, onSuccess }: {
  mode: "add" | "edit";
  target: Course | null;
  onClose: () => void;
  onSuccess: (data: TeacherProfile) => void;
}) {
  const [name, setName] = useState(target?.name ?? "");
  const [code, setCode] = useState(target?.code ?? "");
  const [semester, setSemester] = useState(target?.semester ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = { name, code: code || null, semester: semester || null };
    try {
      const res = mode === "add"
        ? await api.teacherProfile.addCourse(payload)
        : await api.teacherProfile.updateCourse(target!.id, payload);
      onSuccess(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal title={mode === "add" ? "Add Course" : "Edit Course"} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Course Name" required>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Data Structures and Algorithms" className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Course Code">
            <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. IT301" className={inputClass} />
          </Field>
          <Field label="Semester">
            <input type="text" value={semester} onChange={(e) => setSemester(e.target.value)} placeholder="e.g. Odd 2024" className={inputClass} />
          </Field>
        </div>
        {error && <ErrorBox message={error} />}
        <ModalActions onClose={onClose} loading={loading} label={mode === "add" ? "Add" : "Save"} />
      </form>
    </Modal>
  );
}

// --- Awards Tab ---

function AwardsTab({ profile, onUpdate }: { profile: TeacherProfile; onUpdate: (p: TeacherProfile) => void }) {
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [target, setTarget] = useState<Award | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("Delete this award?")) return;
    setActionId(id);
    try {
      const res = await api.teacherProfile.deleteAward(id);
      onUpdate(res.data);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setActionId(null);
    }
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-heading text-[0.78rem] font-semibold uppercase tracking-widest text-fg-muted">
          {profile.awards.length} award{profile.awards.length !== 1 ? "s" : ""}
        </p>
        <button
          onClick={() => { setTarget(null); setModal("add"); }}
          className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-bg hover:brightness-110"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {profile.awards.length === 0 ? (
        <EmptyState label="No awards listed yet." />
      ) : (
        <ul className="space-y-2">
          {profile.awards.map((award) => (
            <li key={award.id} className="flex items-center justify-between gap-4 rounded-lg border border-line bg-surface-1 px-4 py-3">
              <div>
                <p className="font-body text-small font-medium text-fg">{award.title}</p>
                {(award.year || award.description) && (
                  <p className="mt-0.5 text-[0.72rem] text-fg-muted">
                    {[award.year, award.description].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 gap-1">
                <button onClick={() => { setTarget(award); setModal("edit"); }} className="rounded-lg p-1.5 text-fg-ghost hover:bg-surface-3 hover:text-fg-1">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => handleDelete(award.id)} disabled={actionId === award.id} className="rounded-lg p-1.5 text-fg-ghost hover:bg-accent-red/10 hover:text-accent-red-soft disabled:opacity-40">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {modal && (
        <AwardModal
          mode={modal}
          target={target}
          onClose={() => { setModal(null); setTarget(null); }}
          onSuccess={(data) => { onUpdate(data); setModal(null); setTarget(null); }}
        />
      )}
    </div>
  );
}

function AwardModal({ mode, target, onClose, onSuccess }: {
  mode: "add" | "edit";
  target: Award | null;
  onClose: () => void;
  onSuccess: (data: TeacherProfile) => void;
}) {
  const [title, setTitle] = useState(target?.title ?? "");
  const [year, setYear] = useState(target?.year?.toString() ?? "");
  const [description, setDescription] = useState(target?.description ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = { title, year: year ? parseInt(year) : null, description: description || null };
    try {
      const res = mode === "add"
        ? await api.teacherProfile.addAward(payload)
        : await api.teacherProfile.updateAward(target!.id, payload);
      onSuccess(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal title={mode === "add" ? "Add Award" : "Edit Award"} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Title" required>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Year">
            <input type="number" value={year} onChange={(e) => setYear(e.target.value)} min={1900} max={2100} className={inputClass} />
          </Field>
          <Field label="Issuer / Description">
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} />
          </Field>
        </div>
        {error && <ErrorBox message={error} />}
        <ModalActions onClose={onClose} loading={loading} label={mode === "add" ? "Add" : "Save"} />
      </form>
    </Modal>
  );
}

// --- Shared UI helpers ---

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-[var(--radius-panel)] border border-line bg-surface-1 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface-1 px-5 py-4">
          <h2 className="font-heading text-[0.9rem] font-semibold text-fg">{title}</h2>
          <button onClick={onClose} className="text-fg-ghost hover:text-fg-1"><X className="h-4 w-4" /></button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function ModalActions({ onClose, loading, label }: { onClose: () => void; loading: boolean; label: string }) {
  return (
    <div className="flex gap-3 pt-1">
      <button type="button" onClick={onClose} className="flex-1 rounded-lg border border-line py-2.5 font-heading text-[0.78rem] font-medium text-fg-muted hover:border-line-hover hover:text-fg">
        Cancel
      </button>
      <button type="submit" disabled={loading} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent-cyan py-2.5 font-heading text-[0.78rem] font-semibold text-bg hover:brightness-110 disabled:opacity-50">
        {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        {loading ? "Saving…" : label}
      </button>
    </div>
  );
}

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
        {label}
        {required && <span className="ml-1 text-accent-red-soft">*</span>}
        {hint && <span className="ml-2 normal-case tracking-normal font-normal text-fg-ghost">({hint})</span>}
      </label>
      {children}
    </div>
  );
}

function ErrorBox({ message }: { message: string }) {
  return (
    <p className="rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">
      {message}
    </p>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="py-12 text-center rounded-lg border border-dashed border-line">
      <p className="font-body text-small text-fg-ghost">{label}</p>
    </div>
  );
}

function pubTypeBadge(type: PublicationType) {
  const map: Record<PublicationType, string> = {
    journal: "bg-accent-cyan/10 text-accent-cyan",
    conference: "bg-accent-green/10 text-accent-green",
    book: "bg-amber-400/10 text-amber-400",
    other: "bg-surface-3 text-fg-muted",
  };
  return map[type];
}

const inputClass = "w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50";

export default function TeacherProfilePage() {
  return (
    <AuthGuard requiredRole={["teacher", "super_admin"]}>
      {(user) => <TeacherProfileContent user={user} />}
    </AuthGuard>
  );
}
