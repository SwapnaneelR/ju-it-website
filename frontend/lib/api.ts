const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export type AdminRole = "admin" | "super_admin";

export type AdminStatus = "pending" | "approved";

export interface AdminUser {
  _id: string;
  username: string;
  email: string;
  role: AdminRole;
  status: AdminStatus;
  createdAt: string;
  updatedAt: string;
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Request failed");
  return data as T;
}

export const api = {
  auth: {
    setupRequired: () => request<{ required: boolean }>("/api/auth/setup-required"),
    register: (data: { username: string; email: string; password: string }) =>
      request<{ admin: AdminUser }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    login: (email: string, password: string) =>
      request<{ token: string; admin: AdminUser }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    me: () => request<{ admin: AdminUser }>("/api/auth/me"),
  },
  admins: {
    list: () => request<{ admins: AdminUser[] }>("/api/admins"),
    pending: () => request<{ admins: AdminUser[] }>("/api/admins/pending"),
    approve: (id: string) =>
      request<{ admin: AdminUser }>(`/api/admins/${id}/approve`, { method: "POST" }),
    reject: (id: string) =>
      request<{ message: string }>(`/api/admins/${id}/reject`, { method: "DELETE" }),
    create: (data: { username: string; email: string; password: string; role?: AdminRole }) =>
      request<{ admin: AdminUser }>("/api/admins", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<{ username: string; email: string; password: string; role: AdminRole }>) =>
      request<{ admin: AdminUser }>(`/api/admins/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ message: string }>(`/api/admins/${id}`, { method: "DELETE" }),
  },
};
