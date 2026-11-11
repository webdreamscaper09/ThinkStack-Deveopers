import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, validateSessionToken } from "@/lib/server/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { LoadingState } from "@/components/admin/ui";

/** Server-side gate: the session is validated against the database before any admin UI renders. */
async function AuthGate({ children }: { children: React.ReactNode }) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const admin = await validateSessionToken(token);
  if (!admin) redirect("/admin/login");

  return <AdminShell admin={{ name: admin.name, email: admin.email }}>{children}</AdminShell>;
}

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<LoadingState label="Checking session…" />}>
      <AuthGate>{children}</AuthGate>
    </Suspense>
  );
}
