import { API_BASE, request } from "./client";

export interface Notice {
  id: string;
  title: string;
  description: string | null;
  category: string;
  attachment_url: string | null;
  /** Set for files in Google Drive. */
  attachment_download_url: string | null;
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
  if (params.search?.trim()) url.searchParams.set("search", params.search.trim());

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

/** The fields the admin form sends. Only those present are changed. */
export interface NoticeInput {
  title?: string;
  description?: string;
  category?: string;
  status?: "published" | "draft";
  isPinned?: string;
  expiresAt?: string;
  driveFileId?: string;
}

/**
 * Sends a file straight to Google Drive, using a one-off link from the backend,
 * and returns its Drive id. Large files never pass through our server.
 */
export async function uploadAttachment(
  file: File,
  mimeType: string,
  onProgress: (percent: number) => void,
): Promise<string> {
  const { uploadUrl } = await request<{ uploadUrl: string }>("/attachments/upload-link", {
    method: "POST",
    body: JSON.stringify({ name: file.name, mimeType, size: file.size }),
  });

  return new Promise((resolve, reject) => {
    // XMLHttpRequest, because fetch cannot report upload progress.
    const xhr = new XMLHttpRequest();
    const fail = () => reject(new Error("The file could not be uploaded. Please try again."));
    xhr.open("PUT", uploadUrl);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onerror = fail;
    xhr.onload = () => {
      if (xhr.status < 200 || xhr.status >= 300) return fail();
      try {
        resolve((JSON.parse(xhr.responseText) as { id: string }).id);
      } catch {
        fail();
      }
    };
    xhr.send(file);
  });
}

export const noticesApi = {
  manage: (params: { tab: ManageTab; page: number; search: string }) => {
    const query = new URLSearchParams({ tab: params.tab, page: String(params.page) });
    if (params.search) query.set("search", params.search);
    return request<{ data: AdminNotice[]; pagination: PaginationMeta }>(
      `/notices/manage?${query}`,
    );
  },
  create: (input: NoticeInput) =>
    request<{ data: Notice }>("/addnotice", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: NoticeInput) =>
    request<{ data: Notice }>(`/notices/${id}`, { method: "PUT", body: JSON.stringify(input) }),
  remove: (id: string) =>
    request<{ success: true }>(`/notices/${id}`, { method: "DELETE" }),
};
