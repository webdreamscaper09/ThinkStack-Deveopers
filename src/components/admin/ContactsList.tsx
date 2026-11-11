"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, Search, Trash2, X } from "lucide-react";
import {
  api,
  ApiError,
  CONTACT_STATUS_OPTIONS,
  useApi,
  useDebounced,
  type ContactRow,
  type Paginated,
} from "@/lib/admin-api";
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

const SORTS = [
  { value: "created_at:desc", label: "Newest first" },
  { value: "created_at:asc", label: "Oldest first" },
  { value: "full_name:asc", label: "Name A–Z" },
  { value: "status:asc", label: "Status" },
];

export function ContactsList() {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [status, setStatus] = useState(sp.get("status") ?? "");
  const [sort, setSort] = useState("created_at:desc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ContactRow | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<ContactRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const debouncedQ = useDebounced(q);

  const [sortKey, dir] = sort.split(":");
  const params = new URLSearchParams({ page: String(page), pageSize: "15", sort: sortKey, dir });
  if (debouncedQ) params.set("q", debouncedQ);
  if (status) params.set("status", status);

  const { data, error, loading, reload } = useApi<Paginated<ContactRow>>(`/api/admin/contacts?${params}`);

  const reset = () => setPage(1);

  async function openContact(row: ContactRow) {
    setSelected(row);
    setFeedback(null);
    if (row.status === "new") {
      try {
        const res = await api<{ item: ContactRow }>(`/api/admin/contacts/${row.id}`, {
          method: "PATCH",
          json: { status: "read" },
        });
        setSelected(res.item);
        reload();
      } catch {
        /* non-blocking */
      }
    }
  }

  async function updateStatus(id: string, nextStatus: string) {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await api<{ item: ContactRow }>(`/api/admin/contacts/${id}`, {
        method: "PATCH",
        json: { status: nextStatus },
      });
      setSelected(res.item);
      setFeedback({ type: "ok", text: "Contact status updated." });
      reload();
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof ApiError ? err.message : "Could not update status." });
    } finally {
      setBusy(false);
    }
  }

  async function deleteContact() {
    if (!confirmDelete) return;
    setBusy(true);
    setFeedback(null);
    try {
      await api(`/api/admin/contacts/${confirmDelete.id}`, { method: "DELETE" });
      if (selected?.id === confirmDelete.id) setSelected(null);
      setConfirmDelete(null);
      setFeedback({ type: "ok", text: "Contact message deleted." });
      reload();
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof ApiError ? err.message : "Could not delete contact." });
      setConfirmDelete(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PageHeader title="Contacts" subtitle="General enquiries and messages submitted from the website contact form." />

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

      <div className={`${card} mb-4 grid gap-3 p-4 md:grid-cols-3`}>
        <div className="relative">
          <label htmlFor="contact-search" className="sr-only">Search contacts</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
          <input
            id="contact-search"
            type="search"
            placeholder="Search name, email, subject…"
            value={q}
            onChange={(e) => { setQ(e.target.value); reset(); }}
            className={`${inputCls} pl-9`}
          />
        </div>
        <div>
          <label htmlFor="contact-status" className="sr-only">Filter by status</label>
          <select id="contact-status" value={status} onChange={(e) => { setStatus(e.target.value); reset(); }} className={inputCls}>
            <option value="">All statuses</option>
            {CONTACT_STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="contact-sort" className="sr-only">Sort contacts</label>
          <select id="contact-sort" value={sort} onChange={(e) => { setSort(e.target.value); reset(); }} className={inputCls}>
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className={`${card} ${selected ? "lg:col-span-7" : "lg:col-span-12"}`}>
          {loading ? (
            <LoadingState label="Loading contacts…" />
          ) : error || !data ? (
            <ErrorState message={error ?? "Could not load contacts."} onRetry={reload} />
          ) : data.items.length === 0 ? (
            <EmptyState
              title={debouncedQ || status ? "No contact messages match your filters" : "No contact messages yet"}
              hint={debouncedQ || status ? "Try clearing the search or status filter." : "Messages from /contact will appear here."}
            />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="border-b border-brand-white/10 text-xs uppercase tracking-wide text-brand-slate">
                    <tr>
                      <th scope="col" className="px-4 py-3">Sender</th>
                      <th scope="col" className="px-4 py-3">Subject</th>
                      <th scope="col" className="px-4 py-3">Status</th>
                      <th scope="col" className="px-4 py-3">Received</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-white/10">
                    {data.items.map((row) => (
                      <tr
                        key={row.id}
                        onClick={() => openContact(row)}
                        className={`cursor-pointer transition hover:bg-brand-blue/5 ${
                          selected?.id === row.id ? "bg-brand-blue/10" : ""
                        }`}
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-brand-white">{row.full_name}</p>
                          <p className="text-xs text-brand-slate">{row.email}</p>
                        </td>
                        <td className="px-4 py-3 text-brand-white">{row.subject}</td>
                        <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
                        <td className="px-4 py-3 text-xs text-brand-slate">{formatDate(row.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination page={data.page} totalPages={data.totalPages} total={data.total} onPage={setPage} />
            </>
          )}
        </div>

        {selected && (
          <aside className={`${card} p-5 lg:col-span-5`} aria-label="Contact message details">
            <div className="flex items-start justify-between gap-3 border-b border-brand-white/10 pb-4">
              <div className="min-w-0">
                <StatusBadge status={selected.status} />
                <h2 className="mt-2 font-heading text-lg font-bold text-brand-white">{selected.subject}</h2>
                <p className="mt-0.5 text-xs text-brand-slate">Received {formatDate(selected.created_at)}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close message details"
                className={btnGhost}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wide text-brand-slate">From</dt>
                <dd className="font-medium text-brand-white">{selected.full_name}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-brand-slate">Email</dt>
                <dd className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-brand-muted" aria-hidden="true" />
                  <a href={`mailto:${selected.email}`} className="text-brand-blue hover:underline">{selected.email}</a>
                </dd>
              </div>
              {selected.phone && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-brand-slate">Phone</dt>
                  <dd className="flex items-center gap-1.5 text-brand-white">
                    <Phone className="h-3.5 w-3.5 text-brand-muted" aria-hidden="true" />
                    {selected.phone}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-4 rounded-xl border border-brand-white/10 bg-brand-navy/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-slate">Message</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-brand-white">{selected.message}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-white/10 pt-4">
              <div className="flex items-center gap-2">
                <label htmlFor="detail-contact-status" className="text-xs font-medium text-brand-slate">Status</label>
                <select
                  id="detail-contact-status"
                  value={selected.status}
                  disabled={busy}
                  onChange={(e) => updateStatus(selected.id, e.target.value)}
                  className={inputCls}
                >
                  {CONTACT_STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmDelete(selected)}
                className={btnDanger}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Delete
              </button>
            </div>
          </aside>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete this contact message?"
        description={
          confirmDelete
            ? `This permanently deletes the message "${confirmDelete.subject}" from ${confirmDelete.full_name}.`
            : ""
        }
        busy={busy}
        onConfirm={deleteContact}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}
