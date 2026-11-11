import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { json, safeHandler, sanitizeSearch } from "@/lib/server/http";
import { parseListParams } from "@/lib/server/list-params";
import { INQUIRY_STATUSES } from "@/lib/validation";

export const GET = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const p = parseListParams(request.nextUrl.searchParams, [
    "created_at",
    "updated_at",
    "full_name",
    "status",
    "service",
    "reference_number",
  ]);

  let query = db().from("project_inquiries").select("*", { count: "exact" });

  if ((INQUIRY_STATUSES as readonly string[]).includes(p.status)) query = query.eq("status", p.status);
  if (p.service) query = query.eq("service", p.service.slice(0, 120));

  const term = sanitizeSearch(p.q);
  if (term) {
    query = query.or(
      `full_name.ilike.%${term}%,email.ilike.%${term}%,reference_number.ilike.%${term}%,company_name.ilike.%${term}%`
    );
  }

  const { data, count, error } = await query
    .order(p.sort, { ascending: p.dir === "asc" })
    .range(p.from, p.to);
  if (error) throw new Error(error.message);

  return json({
    success: true,
    items: data,
    page: p.page,
    pageSize: p.pageSize,
    total: count ?? 0,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / p.pageSize)),
  });
});
