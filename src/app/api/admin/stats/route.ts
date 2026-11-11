import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/server/supabase";
import { requireAdmin } from "@/lib/server/auth";
import { json, safeHandler } from "@/lib/server/http";

export const GET = safeHandler(async (request: NextRequest): Promise<NextResponse> => {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const client = db();
  const head = { count: "exact" as const, head: true };
  const nowIso = new Date().toISOString();

  const [total, fresh, reviewing, contacted, inProgress, completed, rejected, newContacts, totalContacts, pendingFollowUps, dueFollowUps, recent] =
    await Promise.all([
      client.from("project_inquiries").select("id", head),
      client.from("project_inquiries").select("id", head).eq("status", "new"),
      client.from("project_inquiries").select("id", head).eq("status", "reviewing"),
      client.from("project_inquiries").select("id", head).eq("status", "contacted"),
      client.from("project_inquiries").select("id", head).eq("status", "in_progress"),
      client.from("project_inquiries").select("id", head).eq("status", "completed"),
      client.from("project_inquiries").select("id", head).eq("status", "rejected"),
      client.from("contacts").select("id", head).eq("status", "new"),
      client.from("contacts").select("id", head),
      client.from("follow_ups").select("id", head).eq("status", "pending"),
      client.from("follow_ups").select("id", head).eq("status", "pending").lte("follow_up_date", nowIso),
      client
        .from("project_inquiries")
        .select("id, reference_number, full_name, email, service, budget, status, created_at")
        .order("created_at", { ascending: false })
        .limit(6),
    ]);

  for (const r of [total, fresh, reviewing, contacted, inProgress, completed, rejected, newContacts, totalContacts, pendingFollowUps, dueFollowUps, recent]) {
    if (r.error) throw new Error(r.error.message);
  }

  return json({
    success: true,
    stats: {
      totalInquiries: total.count ?? 0,
      newInquiries: fresh.count ?? 0,
      inProgress: inProgress.count ?? 0,
      completed: completed.count ?? 0,
      byStatus: {
        new: fresh.count ?? 0,
        reviewing: reviewing.count ?? 0,
        contacted: contacted.count ?? 0,
        in_progress: inProgress.count ?? 0,
        completed: completed.count ?? 0,
        rejected: rejected.count ?? 0,
      },
      totalContacts: totalContacts.count ?? 0,
      newContacts: newContacts.count ?? 0,
      pendingFollowUps: pendingFollowUps.count ?? 0,
      dueFollowUps: dueFollowUps.count ?? 0,
    },
    recentInquiries: recent.data ?? [],
  });
});
