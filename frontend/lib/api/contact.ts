import { request } from "./client";
import type { PaginationMeta } from "./notices";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  created_at: string;
}

export interface ContactApiResponse {
  success: true;
  data: ContactMessage[];
  pagination: PaginationMeta;
}

export const contactApi = {
  submit: (data: { name: string; email: string; subject: string; message: string }) =>
    request<{ success: true; data: ContactMessage }>("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  list: (params?: { page?: number; read?: "true" | "false" }) => {
    const qs = new URLSearchParams();
    if (params?.page != null) qs.set("page", String(params.page));
    if (params?.read) qs.set("read", params.read);
    const q = qs.toString();
    return request<ContactApiResponse>(`/api/contact${q ? `?${q}` : ""}`);
  },

  markRead: (id: string) =>
    request<{ success: true; data: ContactMessage }>(`/api/contact/${id}/read`, {
      method: "PATCH",
    }),

  delete: (id: string) =>
    request<{ success: true; message: string }>(`/api/contact/${id}`, {
      method: "DELETE",
    }),
};
