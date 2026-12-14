import { request } from "./client";

export type AdminRole = "admin" | "super_admin" | "teacher";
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

export const authApi = {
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
};

export const adminsApi = {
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
  update: (
    id: string,
    data: Partial<{ username: string; email: string; password: string; role: AdminRole }>,
  ) =>
    request<{ admin: AdminUser }>(`/api/admins/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    request<{ message: string }>(`/api/admins/${id}`, { method: "DELETE" }),
};
