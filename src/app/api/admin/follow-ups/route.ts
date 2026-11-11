import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { json, safeHandler } from "@/lib/server/http";
import { parseListParams } from "@/lib/server/list-params";
import { FOLLOW_UP_STATUSES } from "@/lib/validation";

export const GET = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const p = parseListParams(request.nextUrl.searchParams, ["follow_up_date", "created_at", "status"], "follow_up_date");
  const sp = request.nextUrl.searchParams;

  let query = db()
    .from("follow_ups")
    .select("*, project_inquiries(reference_number, full_name, email, service)", { count: "exact" });

  if ((FOLLOW_UP_STATUSES as readonly string[]).includes(p.status)) query = query.eq("status", p.status);
  if (sp.get("due") === "1") {
    query = query.eq("status", "pending").lte("follow_up_date", new Date().toISOString());
  }

  const { data, count, error } = await query
    .order(p.sort, { ascending: sp.get("dir") ? p.dir === "asc" : true })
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
