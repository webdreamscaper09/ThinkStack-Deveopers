"use client";

import React from "react";
import Link from "next/link";
import { BellRing, CheckCircle2, FolderKanban, Hourglass, Inbox, Mail, Sparkles } from "lucide-react";
import { useApi, type InquiryRow } from "@/lib/admin-api";
import { card, EmptyState, ErrorState, formatDate, LoadingState, PageHeader, StatusBadge } from "./ui";

interface StatsResponse {
  stats: {
    totalInquiries: number;
    newInquiries: number;
    inProgress: number;
    completed: number;
    byStatus: Record<string, number>;
    totalContacts: number;
    newContacts: number;
    pendingFollowUps: number;
    dueFollowUps: number;
  };
  recentInquiries: InquiryRow[];
}

export function DashboardOverview() {
  const { data, error, loading, reload } = useApi<StatsResponse>("/api/admin/stats");

  if (loading) return <LoadingState label="Loading dashboard…" />;
  if (error || !data) return <ErrorState message={error ?? "Could not load dashboard."} onRetry={reload} />;

  const { stats, recentInquiries } = data;
  const tiles = [
    { label: "Total enquiries", value: stats.totalInquiries, icon: FolderKanban, href: "/admin/inquiries" },
    { label: "New enquiries", value: stats.newInquiries, icon: Sparkles, href: "/admin/inquiries?status=new" },
    { label: "In progress", value: stats.inProgress, icon: Hourglass, href: "/admin/inquiries?status=in_progress" },
    { label: "Completed", value: stats.completed, icon: CheckCircle2, href: "/admin/inquiries?status=completed" },
  ];
  const secondary = [
    { label: "New contact messages", value: stats.newContacts, sub: `${stats.totalContacts} total`, icon: Mail, href: "/admin/contacts?status=new" },
    { label: "Pending follow-ups", value: stats.pendingFollowUps, sub: `${stats.dueFollowUps} due now`, icon: BellRing, href: "/admin/follow-ups" },
  ];
  const maxStatus = Math.max(1, ...Object.values(stats.byStatus));

  return (
    <div>
      <PageHeader title="Overview" subtitle="Live data from your Supabase database." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className={`${card} group p-5 transition hover:border-brand-blue/50`}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-brand-slate">{t.label}</span>
              <t.icon className="h-5 w-5 text-brand-blue" aria-hidden="true" />
            </div>
            <p className="mt-3 font-heading text-4xl font-bold text-brand-white">{t.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {secondary.map((t) => (
          <Link key={t.label} href={t.href} className={`${card} flex items-center justify-between p-5 transition hover:border-brand-blue/50`}>
            <div>
              <p className="text-sm text-brand-slate">{t.label}</p>
              <p className="mt-1 font-heading text-3xl font-bold text-brand-white">{t.value}</p>
              <p className="text-xs text-brand-muted">{t.sub}</p>
            </div>
            <t.icon className="h-6 w-6 text-brand-cyan" aria-hidden="true" />
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className={`${card} p-5 xl:col-span-1`} aria-labelledby="status-breakdown">
          <h2 id="status-breakdown" className="font-heading text-base font-bold text-brand-white">
            Enquiries by status
          </h2>
          <ul className="mt-4 space-y-3">
            {Object.entries(stats.byStatus).map(([status, count]) => (
              <li key={status}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <StatusBadge status={status} />
                  <span className="font-semibold text-brand-white">{count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-brand-deep">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan" style={{ width: `${(count / maxStatus) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${card} xl:col-span-2`} aria-labelledby="recent-enquiries">
          <div className="flex items-center justify-between p-5 pb-3">
            <h2 id="recent-enquiries" className="font-heading text-base font-bold text-brand-white">
              Recent enquiries
            </h2>
            <Link href="/admin/inquiries" className="text-sm font-medium text-brand-blue hover:underline">
              View all
            </Link>
          </div>
          {recentInquiries.length === 0 ? (
            <EmptyState title="No enquiries yet" hint="New submissions from the project wizard will appear here." />
          ) : (
            <ul className="divide-y divide-brand-white/10">
              {recentInquiries.map((q) => (
                <li key={q.id}>
                  <Link href={`/admin/inquiries/${q.id}`} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 transition hover:bg-brand-blue/5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-brand-white">{q.full_name}</p>
                      <p className="truncate text-xs text-brand-slate">
                        {q.reference_number} · {q.service} · {q.budget}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={q.status} />
                      <span className="text-xs text-brand-muted">{formatDate(q.created_at, false)}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <p className="mt-6 flex items-center gap-2 text-xs text-brand-muted">
        <Inbox className="h-3.5 w-3.5" aria-hidden="true" /> Statistics are computed live on every load.
      </p>
    </div>
  );
}
