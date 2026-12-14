"use client";

import { useState, useEffect, type FormEvent } from "react";
import { AuthGuard } from "@/components/admin/AuthGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { api, type AdminUser, type AdminRole } from "@/lib/api";
import { Users, Plus, Pencil, Trash2, X, ShieldCheck, Shield, Clock, Check, Ban } from "lucide-react";

function AdminsContent({ user }: { user: AdminUser }) {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [pending, setPending] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editTarget, setEditTarget] = useState<AdminUser | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function refresh() {
    setLoading(true);
    try {
      const [a, p] = await Promise.all([api.admins.list(), api.admins.pending()]);
      setAdmins(a.admins);
      setPending(p.admins);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  async function handleApprove(id: string) {
    setActionId(id);
    try {
      await api.admins.approve(id);
      await refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed");
    } finally {
      setActionId(null);
    }
  }

  async function handleReject(id: string) {
    if (!confirm("Reject and remove this registration request?")) return;
    setActionId(id);
    try {
      await api.admins.reject(id);
      setPending((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed");
    } finally {
      setActionId(null);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this admin?")) return;
    setActionId(id);
    try {
      await api.admins.delete(id);
      setAdmins((prev) => prev.filter((a) => a._id !== id));
    } finally {
      setActionId(null);
    }
  }


  return (
    <div className="flex min-h-screen bg-bg">
      <AdminSidebar user={user} />

      <main className="flex-1 overflow-y-auto p-8">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-4 w-4 text-fg-ghost" />
              <span className="font-heading text-[0.72rem] uppercase tracking-widest text-fg-ghost">Admin Management</span>
            </div>
            <h1 className="font-heading text-h2 font-bold text-fg">Admins</h1>
          </div>
          <button
            onClick={() => { setModal("add"); setError(""); }}
            className="flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2.5 font-heading text-[0.78rem] font-semibold uppercase tracking-wider text-bg transition-all hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            Add Admin
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Pending requests */}
            {pending.length > 0 && (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-400" />
                  <h2 className="font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-amber-400">
                    Pending Requests ({pending.length})
                  </h2>
                </div>
                <div className="rounded-[var(--radius-panel)] border border-amber-400/20 bg-amber-400/5 overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-amber-400/10">
                        <Th>Username</Th>
                        <Th>Email</Th>
                        <Th>Requested</Th>
                        <Th right>Actions</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {pending.map((admin) => (
                        <tr key={admin._id} className="border-b border-amber-400/10 last:border-0">
                          <td className="px-5 py-4 text-small font-medium text-fg-1">{admin.username}</td>
                          <td className="px-5 py-4 text-small text-fg-muted">{admin.email}</td>
                          <td className="px-5 py-4 text-small text-fg-muted">
                            {new Date(admin.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleApprove(admin._id)}
                                disabled={actionId === admin._id}
                                className="flex items-center gap-1.5 rounded-lg bg-accent-green/10 px-3 py-1.5 font-heading text-[0.68rem] font-semibold uppercase tracking-wider text-accent-green transition-colors hover:bg-accent-green/20 disabled:opacity-40"
                              >
                                <Check className="h-3 w-3" />
                                Approve
                              </button>
                              <button
                                onClick={() => handleReject(admin._id)}
                                disabled={actionId === admin._id}
                                className="flex items-center gap-1.5 rounded-lg bg-accent-red/10 px-3 py-1.5 font-heading text-[0.68rem] font-semibold uppercase tracking-wider text-accent-red-soft transition-colors hover:bg-accent-red/20 disabled:opacity-40"
                              >
                                <Ban className="h-3 w-3" />
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Active admins */}
            <section>
              <div className="mb-3 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-fg-ghost" />
                <h2 className="font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-ghost">
                  Active Admins ({admins.length})
                </h2>
              </div>
              <div className="rounded-[var(--radius-panel)] border border-line bg-surface-1 overflow-hidden">
                {admins.length === 0 ? (
                  <div className="py-12 text-center text-fg-muted text-small">No active admins.</div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-line">
                        <Th>Username</Th>
                        <Th>Email</Th>
                        <Th>Role</Th>
                        <Th>Joined</Th>
                        <Th right>Actions</Th>
                      </tr>
                    </thead>
                    <tbody>
                      {admins.map((admin) => (
                        <tr key={admin._id} className="border-b border-line last:border-0 transition-colors hover:bg-surface-2">
                          <td className="px-5 py-4 text-small font-medium text-fg-1">{admin.username}</td>
                          <td className="px-5 py-4 text-small text-fg-muted">{admin.email}</td>
                          <td className="px-5 py-4"><RoleBadge role={admin.role} /></td>
                          <td className="px-5 py-4 text-small text-fg-muted">
                            {new Date(admin.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => { setEditTarget(admin); setModal("edit"); setError(""); }}
                                className="rounded-lg p-1.5 text-fg-ghost transition-colors hover:bg-surface-3 hover:text-fg-1"
                                title="Edit"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              {admin._id !== user._id && (
                                <button
                                  onClick={() => handleDelete(admin._id)}
                                  disabled={actionId === admin._id}
                                  className="rounded-lg p-1.5 text-fg-ghost transition-colors hover:bg-accent-red/10 hover:text-accent-red-soft disabled:opacity-40"
                                  title="Delete"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      {modal && (
        <AdminModal
          mode={modal}
          target={editTarget}
          error={error}
          onError={setError}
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

function RoleBadge({ role }: { role: AdminRole }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-heading text-[0.65rem] font-semibold uppercase tracking-wider ${
      role === "super_admin" ? "bg-accent-cyan/10 text-accent-cyan" : role === "teacher" ? "bg-amber-400/10 text-amber-400" : "bg-surface-3 text-fg-muted"
    }`}>
      {role === "super_admin" ? <ShieldCheck className="h-3 w-3" /> : <Shield className="h-3 w-3" />}
      {role === "super_admin" ? "Super Admin" : role === "teacher" ? "Teacher" : "Admin"}
    </span>
  );
}

function AdminModal({ mode, target, error, onError, onClose, onSuccess }: {
  mode: "add" | "edit";
  target: AdminUser | null;
  error: string;
  onError: (e: string) => void;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [username, setUsername] = useState(target?.username ?? "");
  const [email, setEmail] = useState(target?.email ?? "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>(target?.role ?? "admin");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    onError("");
    setLoading(true);
    try {
      if (mode === "add") {
        await api.admins.create({ username, email, password, role });
      } else if (target) {
        const updates: Parameters<typeof api.admins.update>[1] = { username, email, role };
        if (password) updates.password = password;
        await api.admins.update(target._id, updates);
      }
      onSuccess();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Operation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-[var(--radius-panel)] border border-line bg-surface-1 shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-heading text-[0.9rem] font-semibold text-fg">
            {mode === "add" ? "Add Admin Directly" : "Edit Admin"}
          </h2>
          <button onClick={onClose} className="text-fg-ghost hover:text-fg-1">
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 p-5">
          {(["Username", "Email"] as const).map((label) => (
            <div key={label}>
              <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">{label}</label>
              <input
                type={label === "Email" ? "email" : "text"}
                value={label === "Username" ? username : email}
                onChange={(e) => label === "Username" ? setUsername(e.target.value) : setEmail(e.target.value)}
                required={mode === "add"}
                className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
              />
            </div>
          ))}
          <div>
            <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">
              {mode === "add" ? "Password" : "New Password (blank = keep)"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required={mode === "add"}
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-heading text-[0.72rem] font-semibold uppercase tracking-widest text-fg-muted">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-small text-fg outline-none focus:border-accent-cyan/50"
            >
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          {error && (
            <p className="rounded-lg border border-accent-red/20 bg-accent-red/5 px-3.5 py-2.5 text-small text-accent-red-soft">{error}</p>
          )}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 rounded-lg border border-line py-2.5 font-heading text-[0.78rem] font-medium text-fg-muted hover:border-line-hover hover:text-fg">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 rounded-lg bg-accent-cyan py-2.5 font-heading text-[0.78rem] font-semibold text-bg hover:brightness-110 disabled:opacity-50">
              {loading ? "Saving…" : mode === "add" ? "Add Admin" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminsPage() {
  return <AuthGuard requiredRole="super_admin">{(user) => <AdminsContent user={user} />}</AuthGuard>;
}
