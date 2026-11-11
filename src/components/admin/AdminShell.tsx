"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BellRing,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { api } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/inquiries", label: "Project Enquiries", icon: FolderKanban },
  { href: "/admin/contacts", label: "Contacts", icon: Mail },
  { href: "/admin/follow-ups", label: "Follow-ups", icon: BellRing },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({
  admin,
  children,
}: {
  admin: { name: string; email: string };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    try {
      await api("/api/admin/auth/logout", { method: "POST" });
    } catch {
      /* cookie is cleared server-side either way */
    }
    router.replace("/admin/login");
    router.refresh();
  }

  const nav = (
    <nav aria-label="Admin navigation" className="flex flex-col gap-1">
      {NAV.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue",
              active
                ? "bg-brand-blue text-white shadow-sm"
                : "text-brand-slate hover:bg-brand-blue/10 hover:text-brand-blue"
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const profile = (
    <div className="border-t border-brand-white/10 pt-4">
      <p className="truncate text-sm font-semibold text-brand-white">{admin.name}</p>
      <p className="truncate text-xs text-brand-slate">{admin.email}</p>
      <button
        type="button"
        onClick={logout}
        disabled={loggingOut}
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-white/15 bg-white px-3 py-2 text-sm font-medium text-brand-white transition hover:border-red-300 hover:text-red-700 disabled:opacity-60"
      >
        <LogOut className="h-4 w-4" aria-hidden="true" />
        {loggingOut ? "Signing out…" : "Sign out"}
      </button>
    </div>
  );

  return (
    <div className="min-h-screen lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-brand-white/10 bg-white/85 p-5 backdrop-blur-xl lg:flex lg:sticky lg:top-0 lg:h-screen">
        <div>
          <Link href="/admin" className="mb-8 block font-heading text-lg font-bold text-brand-white">
            Think<span className="text-brand-cyan">Stack</span>{" "}
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-slate">Admin</span>
          </Link>
          {nav}
        </div>
        {profile}
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-brand-white/10 bg-white/90 px-4 py-3 backdrop-blur-xl lg:hidden">
        <span className="font-heading text-base font-bold text-brand-white">
          Think<span className="text-brand-cyan">Stack</span>{" "}
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-slate">Admin</span>
        </span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="admin-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-white/15 bg-white text-brand-white"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>
      {open && (
        <div id="admin-mobile-nav" className="fixed inset-x-0 top-[57px] z-30 space-y-4 border-b border-brand-white/10 bg-white p-4 shadow-lg lg:hidden">
          {nav}
          {profile}
        </div>
      )}

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
    </div>
  );
}
