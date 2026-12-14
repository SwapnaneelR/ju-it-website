"use client";

import { useState, useEffect, type FormEvent } from "react";
import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { api, type AdminUser, type Faculty, type TeacherProfileStub } from "@/lib/api";
import { GraduationCap, Plus, Trash2, X, User, Loader2 } from "lucide-react";

function TeachersContent({ user }: { user: AdminUser }) {
  const [profiles, setProfiles] = useState<TeacherProfileStub[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    try {
      const [profilesRes, facultyRes, adminsRes] = await Promise.all([
        api.teacherProfile.list(),
        api.faculty.list("faculty"),
        api.admins.list(),
      ]);
      setProfiles(profilesRes.data);
      setFaculty(facultyRes.data);
      setAdmins(adminsRes.admins.filter((a) => a.role === "teacher"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this teacher profile? The admin account will remain.")) return;
    setActionId(id);
    try {
      await api.teacherProfile.delete(id);
      setProfiles((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setActionId(null);
    }
  }

  const profiledFacultyIds = new Set(profiles.map((p) => p.facultyId));
  const profiledAdminIds = new Set(profiles.map((p) => p.adminId));

  const availableFaculty = faculty.filter((f) => !profiledFacultyIds.has(f.id));
  const availableAdmins = admins.filter((a) => !profiledAdminIds.has(a._id));

  function getFacultyName(id: string) {
    return faculty.find((f) => f.id === id)?.name ?? id;
  }
  function getAdminUsername(id: string) {
    return admins.find((a) => a._id === id)?.username ?? id;
  }

  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <GraduationCap className="h-4 w-4 text-fg-ghost" />
              <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">
                Super Admin / Teachers
              </span>
            </div>
            <h1 className="font-heading text-h2 font-bold text-fg">Teacher Profiles</h1>
            <p className="mt-1 font-body text-small text-fg-muted">
              Link teacher admin accounts to faculty members.
            </p>
          </div>
          <button
            onClick={() => setModal(true)}
            className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2.5 font-heading text-[0.78rem] font-semibold uppercase tracking-wider text-bg transition-all hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            Link Teacher
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
          </div>
        ) : profiles.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-line rounded-lg">
            <GraduationCap className="mx-auto h-10 w-10 text-fg-ghost mb-3" />
            <p className="font-body text-small text-fg-ghost">No teacher profiles yet.</p>
            <p className="mt-1 font-body text-[0.78rem] text-fg-ghost">
              Create a teacher admin account first, then link it here.
            </p>
          </div>
        ) : (
          <div className="rounded-[var(--radius-panel)] border border-line bg-surface-1 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-line">
                  <Th>Faculty Member</Th>
                  <Th>Admin Account</Th>
                  <Th right>Actions</Th>
                </tr>
              </thead>
              <tbody>
                {profiles.map((profile) => (
                  <tr key={profile.id} className="border-b border-line last:border-0 hover:bg-surface-2 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-cyan/10">
                          <User className="h-4 w-4 text-accent-cyan" />
                        </div>
                        <span className="font-body text-small font-medium text-fg-1">
                          {getFacultyName(profile.facultyId)}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-small text-fg-muted">
                      @{getAdminUsername(profile.adminId)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleDelete(profile.id)}
                          disabled={actionId === profile.id}
                          className="rounded-lg p-1.5 text-fg-ghost transition-colors hover:bg-accent-red/10 hover:text-accent-red-soft disabled:opacity-40"
                          title="Unlink"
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

        <div className="mt-8 rounded-lg border border-line bg-surface-1 p-5">
          <p className="font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-ghost mb-3">
            Teacher Admin Accounts
          </p>
          {admins.length === 0 ? (
            <p className="text-small text-fg-muted">
              No teacher accounts yet. Create one via{" "}
              <a href="/admin/admins" className="text-accent-cyan underline">Admins</a>{" "}
              with role set to &ldquo;Teacher&rdquo;.
            </p>
          ) : (
            <ul className="space-y-2">
              {admins.map((a) => (
                <li key={a._id} className="flex items-center gap-3 text-small">
                  <span className="font-medium text-fg-1">@{a.username}</span>
                  <span className="text-fg-muted">{a.email}</span>
                  {profiledAdminIds.has(a._id) ? (
                    <span className="rounded-full bg-accent-cyan/10 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-accent-cyan">
                      Linked
                    </span>
                  ) : (
                    <span className="rounded-full bg-surface-3 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-fg-muted">
                      Not linked
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {modal && (
        <LinkModal
          availableFaculty={availableFaculty}
          availableAdmins={availableAdmins}
          onClose={() => setModal(false)}
          onSuccess={() => { setModal(false); refresh(); }}
        />
      )}
    </div>
  );
}

function LinkModal({
  availableFaculty,
  availableAdmins,
  onClose,
  onSuccess,
}: {
  availableFaculty: Faculty[];
  availableAdmins: AdminUser[];
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [facultyId, setFacultyId] = useState("");
  const [adminId, setAdminId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!facultyId || !adminId) { setError("Both faculty member and admin account are required."); return; }
    setLoading(true);
    setError("");
    try {
      await api.teacherProfile.create({ facultyId, adminId });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to link");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-[var(--radius-panel)] border border-line bg-surface-1 shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-heading text-[0.9rem] font-semibold text-fg">Link Teacher to Faculty</h2>
          <button onClick={onClose} className="text-fg-ghost hover:text-fg-1"><X className="h-4 w-4" /></button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 p-5">
          <div>
            <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
              Faculty Member <span className="text-accent-red-soft">*</span>
            </label>
            <select
              value={facultyId}
              onChange={(e) => setFacultyId(e.target.value)}
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            >
              <option value="">Select faculty member…</option>
              {availableFaculty.map((f) => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
            {availableFaculty.length === 0 && (
              <p className="mt-1 text-[0.68rem] text-fg-ghost">All faculty members already have profiles.</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
              Teacher Admin Account <span className="text-accent-red-soft">*</span>
            </label>
            <select
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            >
              <option value="">Select teacher account…</option>
              {availableAdmins.map((a) => (
                <option key={a._id} value={a._id}>@{a.username} ({a.email})</option>
              ))}
            </select>
            {availableAdmins.length === 0 && (
              <p className="mt-1 text-[0.68rem] text-fg-ghost">
                No unlinked teacher accounts. Create one in{" "}
                <a href="/admin/admins" className="text-accent-cyan underline">Admins</a>.
              </p>
            )}
          </div>

          {error && (
            <p className="rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 rounded-lg border border-line py-2.5 font-heading text-[0.78rem] font-medium text-fg-muted hover:border-line-hover hover:text-fg">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent-cyan py-2.5 font-heading text-[0.78rem] font-semibold text-bg hover:brightness-110 disabled:opacity-50">
              {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {loading ? "Linking…" : "Link"}
            </button>
          </div>
        </form>
      </div>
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

export default function TeachersPage() {
  return (
    <AuthGuard requiredRole="super_admin">
      {(user) => <TeachersContent user={user} />}
    </AuthGuard>
  );
}
