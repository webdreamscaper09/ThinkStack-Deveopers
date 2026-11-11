"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, Check, Mail, Phone, Trash2, X } from "lucide-react";
import {
  api,
  ApiError,
  INQUIRY_STATUS_OPTIONS,
  useApi,
  type ActivityRow,
  type FollowUpRow,
  type InquiryRow,
} from "@/lib/admin-api";
import {
  btnDanger,
  btnGhost,
  btnPrimary,
  card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  formatDate,
  inputCls,
  LoadingState,
  StatusBadge,
} from "./ui";

export function InquiryDetail({ id }: { id: string }) {
  const router = useRouter();
  const inquiry = useApi<{ item: InquiryRow }>(`/api/admin/inquiries/${id}`);
  const activity = useApi<{ items: ActivityRow[] }>(`/api/admin/inquiries/${id}/activity`);
  const followUps = useApi<{ items: FollowUpRow[] }>(`/api/admin/inquiries/${id}/follow-ups`);

  const [notes, setNotes] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [fuDate, setFuDate] = useState("");
  const [fuNotes, setFuNotes] = useState("");

  if (inquiry.loading) return <LoadingState label="Loading enquiry…" />;
  if (inquiry.error || !inquiry.data) {
    return <ErrorState message={inquiry.error ?? "Enquiry not found."} onRetry={inquiry.reload} />;
  }

  const item = inquiry.data.item;
  const notesValue = notes ?? item.admin_notes ?? "";

  const refreshAll = () => {
    inquiry.reload();
    activity.reload();
    followUps.reload();
  };

  async function run(key: string, fn: () => Promise<unknown>, okText: string) {
    setBusy(key);
    setMessage(null);
    try {
      await fn();
      setMessage({ type: "ok", text: okText });
      refreshAll();
    } catch (err) {
      setMessage({ type: "err", text: err instanceof ApiError ? err.message : "Action failed." });
    } finally {
      setBusy(null);
    }
  }

  const updateStatus = (status: string) =>
    run("status", () => api(`/api/admin/inquiries/${id}`, { method: "PATCH", json: { status } }), "Status updated.");

  const saveNotes = () =>
    run(
      "notes",
      async () => {
        await api(`/api/admin/inquiries/${id}`, { method: "PATCH", json: { adminNotes: notesValue } });
        setNotes(null);
      },
      "Notes saved."
    );

  const addFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fuDate) {
      setMessage({ type: "err", text: "Choose a follow-up date and time." });
      return;
    }
    void run(
      "followup",
      async () => {
        await api(`/api/admin/inquiries/${id}/follow-ups`, {
          method: "POST",
          json: { followUpDate: new Date(fuDate).toISOString(), notes: fuNotes || undefined },
        });
        setFuDate("");
        setFuNotes("");
      },
      "Follow-up scheduled."
    );
  };

  const setFollowUpStatus = (fid: string, status: string) =>
    run(`fu-${fid}`, () => api(`/api/admin/follow-ups/${fid}`, { method: "PATCH", json: { status } }), `Follow-up marked ${status}.`);

  const removeFollowUp = (fid: string) =>
    run(`fu-${fid}`, () => api(`/api/admin/follow-ups/${fid}`, { method: "DELETE" }), "Follow-up deleted.");

  const deleteInquiry = async () => {
    setBusy("delete");
    try {
      await api(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      router.replace("/admin/inquiries");
    } catch (err) {
      setMessage({ type: "err", text: err instanceof ApiError ? err.message : "Could not delete." });
      setConfirmDelete(false);
      setBusy(null);
    }
  };

  return (
    <div>
      <Link href="/admin/inquiries" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All enquiries
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-brand-cyan">{item.reference_number}</p>
          <h1 className="font-heading text-2xl font-bold text-brand-white sm:text-3xl">{item.project_title || item.service}</h1>
          <p className="mt-1 text-sm text-brand-slate">Received {formatDate(item.created_at)}</p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={item.status} />
          <button type="button" className={btnDanger} onClick={() => setConfirmDelete(true)}>
            <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
          </button>
        </div>
      </div>

      {message && (
        <div
          role={message.type === "err" ? "alert" : "status"}
          className={`mb-4 rounded-xl border px-4 py-2.5 text-sm ${message.type === "ok" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-700"}`}
        >
          {message.text}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <section className={`${card} p-5`} aria-labelledby="client-info">
            <h2 id="client-info" className="font-heading text-base font-bold text-brand-white">Client</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase tracking-wide text-brand-slate">Name</dt>
                <dd className="mt-0.5 text-sm font-medium text-brand-white">{item.full_name}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-brand-slate">Email</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 text-sm text-brand-white">
                  <Mail className="h-3.5 w-3.5 text-brand-muted" aria-hidden="true" />
                  <a href={`mailto:${item.email}`} className="text-brand-blue hover:underline">{item.email}</a>
                </dd>
              </div>
              {item.phone && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-brand-slate">Phone</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-sm text-brand-white">
                    <Phone className="h-3.5 w-3.5 text-brand-muted" aria-hidden="true" /> {item.phone}
                  </dd>
                </div>
              )}
              {item.company_name && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-brand-slate">Company</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-sm text-brand-white">
                    <Building2 className="h-3.5 w-3.5 text-brand-muted" aria-hidden="true" /> {item.company_name}
                  </dd>
                </div>
              )}
            </dl>
          </section>

          <section className={`${card} p-5`} aria-labelledby="project-info">
            <h2 id="project-info" className="font-heading text-base font-bold text-brand-white">Project brief</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-3">
              <div><dt className="text-xs uppercase tracking-wide text-brand-slate">Service</dt><dd className="mt-0.5 text-sm text-brand-white">{item.service}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-brand-slate">Budget</dt><dd className="mt-0.5 text-sm text-brand-white">{item.budget}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-brand-slate">Timeline</dt><dd className="mt-0.5 text-sm text-brand-white">{item.timeline}</dd></div>
            </dl>
            <h3 className="mt-5 text-xs uppercase tracking-wide text-brand-slate">Details</h3>
            {/* Rendered as text (React escapes it), never as HTML. */}
            <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-brand-white">{item.project_details}</p>
            <h3 className="mt-5 text-xs uppercase tracking-wide text-brand-slate">Selected features</h3>
            {item.selected_features.length ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {item.selected_features.map((f) => (
                  <li key={f} className="rounded-lg border border-brand-blue/25 bg-brand-blue/10 px-2.5 py-1 text-xs font-medium text-brand-blue">{f}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-brand-muted">None listed.</p>
            )}
          </section>

          <section className={`${card} p-5`} aria-labelledby="notes-heading">
            <h2 id="notes-heading" className="font-heading text-base font-bold text-brand-white">Internal notes</h2>
            <p className="text-xs text-brand-slate">Visible to admins only.</p>
            <label htmlFor="admin-notes" className="sr-only">Internal notes</label>
            <textarea
              id="admin-notes"
              rows={5}
              maxLength={10000}
              value={notesValue}
              onChange={(e) => setNotes(e.target.value)}
              className={`${inputCls} mt-3`}
              placeholder="Add context, call summaries, pricing thoughts…"
            />
            <div className="mt-3 flex justify-end">
              <button type="button" className={btnPrimary} onClick={saveNotes} disabled={busy === "notes" || notes === null}>
                {busy === "notes" ? "Saving…" : "Save notes"}
              </button>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className={`${card} p-5`} aria-labelledby="status-heading">
            <h2 id="status-heading" className="font-heading text-base font-bold text-brand-white">Status</h2>
            <label htmlFor="status-select" className="sr-only">Enquiry status</label>
            <select
              id="status-select"
              value={item.status}
              disabled={busy === "status"}
              onChange={(e) => updateStatus(e.target.value)}
              className={`${inputCls} mt-3`}
            >
              {INQUIRY_STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
              ))}
            </select>
          </section>

          <section className={`${card} p-5`} aria-labelledby="fu-heading">
            <h2 id="fu-heading" className="font-heading text-base font-bold text-brand-white">Follow-ups</h2>
            <form onSubmit={addFollowUp} className="mt-3 space-y-2">
              <label htmlFor="fu-date" className="sr-only">Follow-up date and time</label>
              <input id="fu-date" type="datetime-local" value={fuDate} onChange={(e) => setFuDate(e.target.value)} className={inputCls} />
              <label htmlFor="fu-notes" className="sr-only">Follow-up notes</label>
              <input id="fu-notes" type="text" maxLength={2000} placeholder="Notes (optional)" value={fuNotes} onChange={(e) => setFuNotes(e.target.value)} className={inputCls} />
              <button type="submit" className={`${btnPrimary} w-full`} disabled={busy === "followup"}>
                {busy === "followup" ? "Scheduling…" : "Schedule follow-up"}
              </button>
            </form>

            {followUps.loading ? (
              <LoadingState label="Loading…" />
            ) : followUps.error ? (
              <ErrorState message={followUps.error} onRetry={followUps.reload} />
            ) : !followUps.data?.items.length ? (
              <p className="mt-4 text-sm text-brand-muted">No follow-ups scheduled.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {followUps.data.items.map((f) => (
                  <li key={f.id} className="rounded-xl border border-brand-white/10 bg-white p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-brand-white">{formatDate(f.follow_up_date)}</span>
                      <StatusBadge status={f.status} />
                    </div>
                    {f.notes && <p className="mt-1 text-xs text-brand-slate">{f.notes}</p>}
                    <div className="mt-2 flex flex-wrap gap-2">
                      {f.status === "pending" && (
                        <>
                          <button type="button" className={btnGhost} disabled={busy === `fu-${f.id}`} onClick={() => setFollowUpStatus(f.id, "completed")}>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" /> Complete
                          </button>
                          <button type="button" className={btnGhost} disabled={busy === `fu-${f.id}`} onClick={() => setFollowUpStatus(f.id, "cancelled")}>
                            <X className="h-3.5 w-3.5" aria-hidden="true" /> Cancel
                          </button>
                        </>
                      )}
                      <button type="button" className={btnDanger} disabled={busy === `fu-${f.id}`} onClick={() => removeFollowUp(f.id)} aria-label="Delete follow-up">
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={`${card} p-5`} aria-labelledby="activity-heading">
            <h2 id="activity-heading" className="font-heading text-base font-bold text-brand-white">Activity</h2>
            {activity.loading ? (
              <LoadingState label="Loading…" />
            ) : activity.error ? (
              <ErrorState message={activity.error} onRetry={activity.reload} />
            ) : !activity.data?.items.length ? (
              <EmptyState title="No activity yet" />
            ) : (
              <ol className="mt-4 space-y-4 border-l border-brand-white/15 pl-4">
                {activity.data.items.map((a) => (
                  <li key={a.id} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-brand-blue" aria-hidden="true" />
                    <p className="text-sm text-brand-white">{a.description}</p>
                    <p className="text-xs text-brand-muted">{formatDate(a.created_at)}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete this enquiry?"
        description={`This permanently deletes ${item.reference_number}, including its activity history and follow-ups. This cannot be undone.`}
        busy={busy === "delete"}
        onConfirm={deleteInquiry}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}
