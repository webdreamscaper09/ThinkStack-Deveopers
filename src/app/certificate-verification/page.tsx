import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CertificateVerificationContent } from "@/components/pages/CertificateVerificationContent";

export const metadata: Metadata = {
  title: "Certificate & Internship Verification",
  description:
    "Verify official internship certificates, paid internship experience letters, and engineering credentials issued by ThinkStack Developers.",
  openGraph: {
    title: "Certificate Verification | ThinkStack Developers",
    description:
      "Official online credential verification portal for ThinkStack Developers paid internship experience letters and certificates.",
  },
};

function VerificationFallback() {
  return (
    <div className="container-shell py-20 text-center">
      <div className="mx-auto max-w-md rounded-2xl border border-brand-blue/20 bg-white/90 p-8 shadow-sm">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-blue">
          Loading Credential Registry…
        </p>
      </div>
    </div>
  );
}

export default function CertificateVerificationPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<VerificationFallback />}>
          <CertificateVerificationContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
