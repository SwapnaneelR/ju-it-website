export interface Pagination {
  page: number;
  limit: number;
  offset: number;
}

const MAX_LIMIT = 50;
const DEFAULT_LIMIT = 20;

export function parsePagination(page?: number, limit?: number): Pagination {
  const safePage = Math.max(1, Math.trunc(page ?? 1) || 1);
  const safeLimit = Math.min(
    MAX_LIMIT,
    Math.max(1, Math.trunc(limit ?? DEFAULT_LIMIT) || DEFAULT_LIMIT),
  );

  return {
    page: safePage,
    limit: safeLimit,
    offset: (safePage - 1) * safeLimit,
  };
}
