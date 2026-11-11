import { LoginForm } from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-brand-white/10 bg-white/90 p-8 shadow-xl backdrop-blur-xl">
        <p className="font-heading text-xl font-bold text-brand-white">
          Think<span className="text-brand-cyan">Stack</span>{" "}
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-slate">Admin</span>
        </p>
        <h1 className="mt-6 font-heading text-2xl font-bold text-brand-white">Sign in</h1>
        <p className="mt-1 mb-6 text-sm text-brand-slate">Authorised ThinkStack staff only.</p>
        <LoginForm />
      </div>
    </main>
  );
}
