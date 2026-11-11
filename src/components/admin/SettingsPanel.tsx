"use client";

import React, { useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import { api, ApiError } from "@/lib/admin-api";
import { btnPrimary, card, inputCls, PageHeader } from "./ui";

export function SettingsPanel({ admin }: { admin: { name: string; email: string; role: string } }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setMessage(null);

    if (newPassword !== confirmPassword) {
      setMessage({ type: "err", text: "New passwords do not match." });
      return;
    }

    setBusy(true);
    try {
      await api("/api/admin/auth/password", {
        method: "POST",
        json: { currentPassword, newPassword },
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage({
        type: "ok",
        text: "Password updated. All other active sessions have been signed out.",
      });
    } catch (err) {
      if (err instanceof ApiError) {
        const fieldMsg = err.fields ? Object.values(err.fields)[0] : undefined;
        setMessage({ type: "err", text: fieldMsg || err.message });
      } else {
        setMessage({ type: "err", text: "Could not update password." });
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Account details and session security." />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={`${card} p-6`} aria-labelledby="account-info-heading">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-brand-blue" aria-hidden="true" />
            <h2 id="account-info-heading" className="font-heading text-lg font-bold text-brand-white">
              Signed-in Administrator
            </h2>
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wide text-brand-slate">Name</dt>
              <dd className="mt-0.5 font-medium text-brand-white">{admin.name}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-brand-slate">Email</dt>
              <dd className="mt-0.5 font-medium text-brand-white">{admin.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-brand-slate">Role</dt>
              <dd className="mt-0.5 capitalize font-medium text-brand-white">{admin.role}</dd>
            </div>
          </dl>
          <p className="mt-5 rounded-xl border border-brand-blue/20 bg-brand-blue/5 p-3 text-xs text-brand-slate">
            Sessions are stored as SHA-256 token hashes in PostgreSQL with an 8-hour absolute limit, 2-hour idle timeout, and HttpOnly SameSite=Strict cookies.
          </p>
        </section>

        <section className={`${card} p-6`} aria-labelledby="password-heading">
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-brand-blue" aria-hidden="true" />
            <h2 id="password-heading" className="font-heading text-lg font-bold text-brand-white">
              Change Password
            </h2>
          </div>

          {message && (
            <div
              role={message.type === "err" ? "alert" : "status"}
              className={`mt-4 rounded-xl border px-4 py-2.5 text-sm ${
                message.type === "ok"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={onSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="cur-pw" className="mb-1 block text-xs font-medium text-brand-white">
                Current password
              </label>
              <input
                id="cur-pw"
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="new-pw" className="mb-1 block text-xs font-medium text-brand-white">
                New password (12+ chars, upper, lower &amp; number)
              </label>
              <input
                id="new-pw"
                type="password"
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="conf-pw" className="mb-1 block text-xs font-medium text-brand-white">
                Confirm new password
              </label>
              <input
                id="conf-pw"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={inputCls}
              />
            </div>
            <button type="submit" disabled={busy} className={btnPrimary}>
              {busy ? "Updating…" : "Update password"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
