"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Trash2, X } from "lucide-react";
import { api, ApiError, useApi, type FollowUpRow, type Paginated } from "@/lib/admin-api";
import {
  btnDanger,
  btnGhost,
  card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  formatDate,
  inputCls,
  LoadingState,
  PageHeader,
  Pagination,
  StatusBadge,
} from "./ui";

export function FollowUpsList() {
  const [status, setStatus] = useState("pending");
  const [dueOnly, setDueOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<FollowUpRow | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const params = new URLSearchParams({ page: String(page), pageSize: "20" });
  if (dueOnly) {
    params.set("due", "1");
  } else if (status) {
    params.set("status", status);
  }

  const { data, error, fetchedAt, loading, reload } = useApi<Paginated<FollowUpRow>>(`/api/admin/follow-ups?${params}`);

  async function updateStatus(id: string, nextStatus: string) {
    setBusyId(id);
    setFeedback(null);
    try {
      await api(`/api/admin/follow-ups/${id}`, { method: "PATCH", json: { status: nextStatus } });
      setFeedback({ type: "ok", text: `Follow-up marked ${nextStatus}.` });
      reload();
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof ApiError ? err.message : "Could not update follow-up." });
    } finally {
      setBusyId(null);
    }
  }

  async function deleteFollowUp() {
    if (!confirmDelete) return;
    setBusyId(confirmDelete.id);
    setFeedback(null);
    try {
      await api(`/api/admin/follow-ups/${confirmDelete.id}`, { method: "DELETE" });
      setConfirmDelete(null);
      setFeedback({ type: "ok", text: "Follow-up deleted." });
      reload();
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof ApiError ? err.message : "Could not delete follow-up." });
      setConfirmDelete(null);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <PageHeader title="Follow-ups" subtitle="Scheduled reminders and next actions tied to project enquiries." />

      {feedback && (
        <div
          role={feedback.type === "err" ? "alert" : "status"}
          className={`mb-4 rounded-xl border px-4 py-2.5 text-sm ${
            feedback.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className={`${card} mb-4 flex flex-wrap items-center justify-between gap-3 p-4`}>
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label htmlFor="fu-filter-status" className="sr-only">Filter by status</label>
            <select
              id="fu-filter-status"
              value={dueOnly ? "pending" : status}
              disabled={dueOnly}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className={inputCls}
            >
              <option value="">All statuses</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-brand-white cursor-pointer">
            <input
              type="checkbox"
              checked={dueOnly}
              onChange={(e) => { setDueOnly(e.target.checked); setPage(1); }}
              className="h-4 w-4 rounded border-brand-white/25 text-brand-blue"
            />
            <span>Due now only</span>
          </label>
        </div>
        <Link href="/admin/inquiries" className="text-sm font-medium text-brand-blue hover:underline">
          Schedule from an enquiry →
        </Link>
      </div>

      <div className={card}>
        {loading ? (
          <LoadingState label="Loading follow-ups…" />
        ) : error || !data ? (
          <ErrorState message={error ?? "Could not load follow-ups."} onRetry={reload} />
        ) : data.items.length === 0 ? (
          <EmptyState
            title="No follow-ups found"
            hint="Open any project enquiry to schedule a new follow-up reminder."
          />
        ) : (
          <>
            <ul className="divide-y divide-brand-white/10">
              {data.items.map((item) => {
                const isDue = item.status === "pending" && fetchedAt > 0 && new Date(item.follow_up_date).getTime() <= fetchedAt;
                return (
                  <li key={item.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-brand-white">{formatDate(item.follow_up_date)}</span>
                        <StatusBadge status={item.status} />
                        {isDue && (
                          <span className="rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                            Overdue / Due
                          </span>
                        )}
                      </div>
                      {item.project_inquiries && (
                        <p className="text-sm text-brand-slate">
                          <Link href={`/admin/inquiries/${item.inquiry_id}`} className="font-mono text-xs font-semibold text-brand-blue hover:underline">
                            {item.project_inquiries.reference_number}
                          </Link>{" "}
                          · {item.project_inquiries.full_name} ({item.project_inquiries.service})
                        </p>
                      )}
                      {item.notes && <p className="text-xs text-brand-slate">{item.notes}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.status === "pending" && (
                        <>
                          <button
                            type="button"
                            className={btnGhost}
                            disabled={busyId === item.id}
                            onClick={() => updateStatus(item.id, "completed")}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" /> Complete
                          </button>
                          <button
                            type="button"
                            className={btnGhost}
                            disabled={busyId === item.id}
                            onClick={() => updateStatus(item.id, "cancelled")}
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" /> Cancel
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        className={btnDanger}
                        disabled={busyId === item.id}
                        onClick={() => setConfirmDelete(item)}
                        aria-label="Delete follow-up"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Pagination page={data.page} totalPages={data.totalPages} total={data.total} onPage={setPage} />
          </>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete follow-up?"
        description="This permanently removes this follow-up reminder."
        busy={Boolean(busyId)}
        onConfirm={deleteFollowUp}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}
