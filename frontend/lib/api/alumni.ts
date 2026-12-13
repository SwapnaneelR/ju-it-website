import { request } from "./client";

export interface Alumni {
  id: string;
  name: string;
  company: string | null;
  linkedin_url: string | null;
  batch: number;
}

export interface AlumniApiResponse {
  success: true;
  data: Alumni[];
  batch: number | null;
  batches: number[];
}

export interface AlumniInput {
  name: string;
  company?: string | null;
  linkedin_url?: string | null;
  batch: number;
}

export interface AlumniImportItem {
  name: string;
  company?: string | null;
  linkedin_url?: string | null;
  batch?: number;
}

export type AlumniImportMode = "append" | "replace";

export interface AlumniImportPayload {
  items: AlumniImportItem[];
  mode: AlumniImportMode;
  batch?: number;
}

export interface AlumniImportResult {
  success: true;
  created: number;
  updated: number;
  deleted: number;
}

export const alumniApi = {
  list: (params: { batch?: number; search?: string } = {}) => {
    const qs = new URLSearchParams();
    if (params.batch != null) qs.set("batch", String(params.batch));
    if (params.search?.trim()) qs.set("search", params.search.trim());
    const query = qs.toString();
    return request<AlumniApiResponse>(`/api/alumni${query ? `?${query}` : ""}`);
  },
  create: (data: AlumniInput) =>
    request<{ success: true; data: Alumni }>("/api/alumni", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<AlumniInput>) =>
    request<{ success: true; data: Alumni }>(`/api/alumni/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  remove: (id: string) =>
    request<{ success: true; message: string }>(`/api/alumni/${id}`, {
      method: "DELETE",
    }),
  importBulk: (payload: AlumniImportPayload) =>
    request<AlumniImportResult>("/api/alumni/import", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
