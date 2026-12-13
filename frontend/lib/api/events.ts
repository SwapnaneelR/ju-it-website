import { API_BASE, request } from "./client";
import type { PaginationMeta } from "./notices";

export type EventStatus = "upcoming" | "ongoing" | "completed" | "draft";

interface EventBase {
  id: string;
  title: string;
  type: string;
  startDate: string;
  endDate: string;
  description: string | null;
  venue: string | null;
  coverImage: string | null;
  status: EventStatus;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface DepartmentalEvent extends EventBase {
  eventCategory: "departmental";
  sponsor: string | null;
  coordinator: string | null;
}

export interface ExtramuralEvent extends EventBase {
  eventCategory: "extramural";
  organizer: string | null;
  participants: string[];
  achievement: string | null;
}

export type AnyEvent = DepartmentalEvent | ExtramuralEvent;

export interface EventsApiResponse<T extends AnyEvent = AnyEvent> {
  success: true;
  data: T[];
  pagination: PaginationMeta;
}

export async function fetchDepartmentalEvents(params: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  revalidate?: number | false;
}): Promise<EventsApiResponse<DepartmentalEvent>> {
  const url = new URL(`${API_BASE}/api/events/departmental`);
  if (params.page != null) url.searchParams.set("page", String(params.page));
  if (params.limit != null) url.searchParams.set("limit", String(params.limit));
  if (params.status) url.searchParams.set("status", params.status);
  if (params.search?.trim()) url.searchParams.set("search", params.search.trim());

  const cacheOpt =
    params.revalidate === false
      ? { cache: "no-store" as const }
      : { next: { revalidate: params.revalidate ?? 60 } };

  const res = await fetch(url.toString(), cacheOpt);
  if (!res.ok) throw new Error(`Failed to load events (HTTP ${res.status})`);
  return res.json() as Promise<EventsApiResponse<DepartmentalEvent>>;
}

export async function fetchExtramuralEvents(params: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  revalidate?: number | false;
}): Promise<EventsApiResponse<ExtramuralEvent>> {
  const url = new URL(`${API_BASE}/api/events/extramural`);
  if (params.page != null) url.searchParams.set("page", String(params.page));
  if (params.limit != null) url.searchParams.set("limit", String(params.limit));
  if (params.status) url.searchParams.set("status", params.status);
  if (params.search?.trim()) url.searchParams.set("search", params.search.trim());

  const cacheOpt =
    params.revalidate === false
      ? { cache: "no-store" as const }
      : { next: { revalidate: params.revalidate ?? 60 } };

  const res = await fetch(url.toString(), cacheOpt);
  if (!res.ok) throw new Error(`Failed to load events (HTTP ${res.status})`);
  return res.json() as Promise<EventsApiResponse<ExtramuralEvent>>;
}

export const eventsApi = {
  list: (params?: { category?: string; status?: string; search?: string }) => {
    const qs = new URLSearchParams();
    if (params?.category) qs.set("category", params.category);
    if (params?.status) qs.set("status", params.status);
    if (params?.search) qs.set("search", params.search);
    const q = qs.toString();
    return request<EventsApiResponse>(`/api/events${q ? `?${q}` : ""}`);
  },
  manage: (params?: { status?: string; category?: string; page?: number; search?: string }) => {
    const qs = new URLSearchParams();
    if (params?.status) qs.set("status", params.status);
    if (params?.category) qs.set("category", params.category);
    if (params?.page != null) qs.set("page", String(params.page));
    if (params?.search?.trim()) qs.set("search", params.search.trim());
    const q = qs.toString();
    return request<EventsApiResponse>(`/api/events${q ? `?${q}` : ""}`);
  },
  get: (id: string) =>
    request<{ success: true; data: AnyEvent }>(`/api/events/${id}`),
  create: (data: Record<string, unknown>) =>
    request<{ success: true; data: AnyEvent }>("/api/events", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Record<string, unknown>) =>
    request<{ success: true; data: AnyEvent }>(`/api/events/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    request<{ success: true; message: string }>(`/api/events/${id}`, {
      method: "DELETE",
    }),
};
