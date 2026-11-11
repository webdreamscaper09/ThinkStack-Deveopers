"use client";

import { useCallback, useEffect, useState } from "react";

export class ApiError extends Error {
  status: number;
  fields?: Record<string, string>;
  constructor(message: string, status: number, fields?: Record<string, string>) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

/** JSON fetch helper for the admin API. Redirects to the login page when the session is gone. */
export async function api<T>(url: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const { json, ...rest } = init ?? {};
  const res = await fetch(url, {
    ...rest,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      ...(json !== undefined ? { "Content-Type": "application/json" } : {}),
      ...rest.headers,
    },
    body: json !== undefined ? JSON.stringify(json) : rest.body,
    cache: "no-store",
  });

  const data = (await res.json().catch(() => null)) as
    | (T & { error?: string; fields?: Record<string, string> })
    | null;

  if (res.status === 401 && !url.endsWith("/auth/login")) {
    window.location.replace(new URL("/admin/login", window.location.origin).toString());
    throw new ApiError("Your session has expired.", 401);
  }
  if (!res.ok || !data) {
    throw new ApiError(data?.error || "Request failed. Please try again.", res.status, data?.fields);
  }
  return data;
}

/** Loads JSON for a URL; `loading` is derived so no state is set synchronously in the effect. */
export function useApi<T>(url: string | null) {
  const [state, setState] = useState<{ url: string; data?: T; error?: string; fetchedAt?: number } | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    api<T>(url)
      .then((data) => {
        if (!cancelled) setState({ url, data, fetchedAt: Date.now() });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({ url, error: err instanceof Error ? err.message : "Something went wrong." });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [url, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  const current = state && state.url === url ? state : null;

  return {
    data: current?.data,
    error: current?.error,
    fetchedAt: current?.fetchedAt ?? 0,
    loading: Boolean(url) && !current,
    reload,
  };
}

export function useDebounced<T>(value: T, delay = 350): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// ----------------------------- shared types -----------------------------

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface InquiryRow {
  id: string;
  reference_number: string;
  full_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  service: string;
  budget: string;
  timeline: string;
  project_title: string | null;
  project_details: string;
  selected_features: string[];
  status: string;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactRow {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface FollowUpRow {
  id: string;
  inquiry_id: string;
  follow_up_date: string;
  notes: string | null;
  status: string;
  created_at: string;
  updated_at: string;
  project_inquiries?: {
    reference_number: string;
    full_name: string;
    email: string;
    service: string;
  } | null;
}

export interface ActivityRow {
  id: string;
  inquiry_id: string;
  activity_type: string;
  description: string;
  created_at: string;
}

export const INQUIRY_STATUS_OPTIONS = [
  "new",
  "reviewing",
  "contacted",
  "in_progress",
  "completed",
  "rejected",
] as const;
export const CONTACT_STATUS_OPTIONS = ["new", "read", "replied", "archived"] as const;

/** Mirrors the service labels offered by the public project wizard. */
export const SERVICE_FILTER_OPTIONS = [
  "AI Automation",
  "Web Application",
  "CRM / Admin Portal",
  "Mobile Application",
  "Business Website",
  "Database / API Development",
  "Quotation System",
  "Custom Software",
] as const;
