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

const API_BASE = (
  process.env["NEXT_PUBLIC_API_URL"] ?? "http://localhost:3001"
).replace(/\/$/, "");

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

  if (!res.ok) {
    throw new Error(`Failed to load notices (HTTP ${res.status})`);
  }

  return res.json() as Promise<NoticesApiResponse>;
}
