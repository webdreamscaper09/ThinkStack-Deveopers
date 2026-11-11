"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import {
  INQUIRY_STATUS_OPTIONS,
  SERVICE_FILTER_OPTIONS,
  useApi,
  useDebounced,
  type InquiryRow,
  type Paginated,
} from "@/lib/admin-api";
import { card, EmptyState, ErrorState, formatDate, inputCls, LoadingState, PageHeader, Pagination, StatusBadge } from "./ui";

const SORTS = [
  { value: "created_at:desc", label: "Newest first" },
  { value: "created_at:asc", label: "Oldest first" },
  { value: "full_name:asc", label: "Name A–Z" },
  { value: "status:asc", label: "Status" },
  { value: "updated_at:desc", label: "Recently updated" },
];

export function InquiriesList() {
  const router = useRouter();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [status, setStatus] = useState(sp.get("status") ?? "");
  const [service, setService] = useState("");
  const [sort, setSort] = useState("created_at:desc");
  const [page, setPage] = useState(1);
  const debouncedQ = useDebounced(q);

  const [sortKey, dir] = sort.split(":");
  const params = new URLSearchParams({ page: String(page), pageSize: "15", sort: sortKey, dir });
  if (debouncedQ) params.set("q", debouncedQ);
  if (status) params.set("status", status);
  if (service) params.set("service", service);

  const { data, error, loading, reload } = useApi<Paginated<InquiryRow>>(`/api/admin/inquiries?${params}`);

  const reset = () => setPage(1);

  return (
    <div>
      <PageHeader title="Project enquiries" subtitle="Quotation requests and leads from the website project wizard." />

      <div className={`${card} mb-4 grid gap-3 p-4 md:grid-cols-2 xl:grid-cols-4`}>
        <div className="relative md:col-span-2 xl:col-span-1">
          <label htmlFor="inq-search" className="sr-only">Search enquiries</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
          <input
            id="inq-search"
            type="search"
            placeholder="Name, email, reference, company…"
            value={q}
            onChange={(e) => { setQ(e.target.value); reset(); }}
            className={`${inputCls} pl-9`}
          />
        </div>
        <div>
          <label htmlFor="inq-status" className="sr-only">Filter by status</label>
          <select id="inq-status" value={status} onChange={(e) => { setStatus(e.target.value); reset(); }} className={inputCls}>
            <option value="">All statuses</option>
            {INQUIRY_STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="inq-service" className="sr-only">Filter by service</label>
          <select id="inq-service" value={service} onChange={(e) => { setService(e.target.value); reset(); }} className={inputCls}>
            <option value="">All services</option>
            {SERVICE_FILTER_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="inq-sort" className="sr-only">Sort</label>
          <select id="inq-sort" value={sort} onChange={(e) => { setSort(e.target.value); reset(); }} className={inputCls}>
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={card}>
        {loading ? (
          <LoadingState label="Loading enquiries…" />
        ) : error || !data ? (
          <ErrorState message={error ?? "Could not load enquiries."} onRetry={reload} />
        ) : data.items.length === 0 ? (
          <EmptyState
            title={debouncedQ || status || service ? "No enquiries match your filters" : "No enquiries yet"}
            hint={debouncedQ || status || service ? "Try clearing the search or filters." : "Submissions from the website wizard will show up here."}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="border-b border-brand-white/10 text-xs uppercase tracking-wide text-brand-slate">
                  <tr>
                    <th scope="col" className="px-4 py-3">Reference</th>
                    <th scope="col" className="px-4 py-3">Client</th>
                    <th scope="col" className="px-4 py-3">Service</th>
                    <th scope="col" className="px-4 py-3">Budget</th>
                    <th scope="col" className="px-4 py-3">Status</th>
                    <th scope="col" className="px-4 py-3">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-white/10">
                  {data.items.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => router.push(`/admin/inquiries/${row.id}`)}
                      className="cursor-pointer transition hover:bg-brand-blue/5"
                    >
                      <td className="px-4 py-3 font-mono text-xs">
                        <Link href={`/admin/inquiries/${row.id}`} onClick={(e) => e.stopPropagation()} className="font-semibold text-brand-blue hover:underline">
                          {row.reference_number}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-brand-white">{row.full_name}</p>
                        <p className="text-xs text-brand-slate">{row.email}</p>
                      </td>
                      <td className="px-4 py-3 text-brand-white">{row.service}</td>
                      <td className="px-4 py-3 text-brand-slate">{row.budget}</td>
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
    </div>
  );
}
