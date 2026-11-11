import "server-only";

export interface ListParams {
  q: string;
  status: string;
  service: string;
  sort: string;
  dir: "asc" | "desc";
  page: number;
  pageSize: number;
  from: number;
  to: number;
}

/** Parses and clamps pagination/search/sort query parameters. */
export function parseListParams(
  sp: URLSearchParams,
  allowedSorts: string[],
  defaultSort = "created_at"
): ListParams {
  const page = Math.max(1, Math.min(10_000, parseInt(sp.get("page") || "1", 10) || 1));
  const pageSize = Math.max(1, Math.min(100, parseInt(sp.get("pageSize") || "20", 10) || 20));
  const sortParam = sp.get("sort") || defaultSort;
  const sort = allowedSorts.includes(sortParam) ? sortParam : defaultSort;
  const dir = sp.get("dir") === "asc" ? "asc" : "desc";
  return {
    q: (sp.get("q") || "").slice(0, 120),
    status: sp.get("status") || "",
    service: sp.get("service") || "",
    sort,
    dir,
    page,
    pageSize,
    from: (page - 1) * pageSize,
    to: (page - 1) * pageSize + pageSize - 1,
  };
}
