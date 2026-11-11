import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, validateSessionToken } from "@/lib/server/auth";
import { SettingsPanel } from "@/components/admin/SettingsPanel";

export default async function AdminSettingsPage() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const admin = await validateSessionToken(token);
  if (!admin) redirect("/admin/login");

  return <SettingsPanel admin={{ name: admin.name, email: admin.email, role: admin.role }} />;
}
