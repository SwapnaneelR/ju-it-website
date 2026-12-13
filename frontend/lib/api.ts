// ── Shared base URL ───────────────────────────────────────────────────────────
const API_BASE = (
  process.env["NEXT_PUBLIC_API_URL"] ?? "http://localhost:5000"
).replace(/\/$/, "");

// ── Notice types ──────────────────────────────────────────────────────────────
export interface Notice {
  id: string;
  title: string;
  description: string | null;
  category: string;
  attachment_url: string | null;
  attachment_type: string | null;
  created_at: string;
  updated_at: string;
  expires_at: string | null;
  is_pinned: boolean;
  status: string;
  created_by: string | null;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface NoticesApiResponse {
  success: true;
  data: Notice[];
  pagination: PaginationMeta;
}

export async function fetchNotices(params: {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  revalidate?: number | false;
}): Promise<NoticesApiResponse> {
  const url = new URL(`${API_BASE}/notices`);

  if (params.page != null) url.searchParams.set("page", String(params.page));
  if (params.limit != null) url.searchParams.set("limit", String(params.limit));
  if (params.category && params.category !== "All")
    url.searchParams.set("category", params.category);
  if (params.search?.trim())
    url.searchParams.set("search", params.search.trim());

  const cacheOpt =
    params.revalidate === false
      ? { cache: "no-store" as const }
      : { next: { revalidate: params.revalidate ?? 60 } };

  const res = await fetch(url.toString(), cacheOpt);
  if (!res.ok) throw new Error(`Failed to load notices (HTTP ${res.status})`);
  return res.json() as Promise<NoticesApiResponse>;
}

export type ManageTab = "live" | "drafts" | "expired";

export interface AdminNotice extends Notice {
  created_by_name: string | null;
}

// ── Admin types ───────────────────────────────────────────────────────────────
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

// ── Admin API client ──────────────────────────────────────────────────────────
function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      // The browser sets the multipart header itself for file uploads.
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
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
  notices: {
    manage: (params: { tab: ManageTab; page: number; search: string }) => {
      const query = new URLSearchParams({ tab: params.tab, page: String(params.page) });
      if (params.search) query.set("search", params.search);
      return request<{ data: AdminNotice[]; pagination: PaginationMeta }>(
        `/notices/manage?${query}`,
      );
    },
    create: (body: FormData) =>
      request<{ data: Notice }>("/addnotice", { method: "POST", body }),
    update: (id: string, body: FormData) =>
      request<{ data: Notice }>(`/notices/${id}`, { method: "PUT", body }),
    remove: (id: string) =>
      request<{ success: true }>(`/notices/${id}`, { method: "DELETE" }),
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
