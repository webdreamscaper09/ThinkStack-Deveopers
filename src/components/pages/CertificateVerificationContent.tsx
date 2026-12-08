"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import QRCode from "qrcode";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  Download,
  Copy,
  Check,
  Award,
  FileText,
  Calendar,
  Briefcase,
  Building2,
  AlertTriangle,
  Sparkles,
  ExternalLink,
  QrCode,
  BadgeCheck,
  User,
} from "lucide-react";
import {
  CERTIFICATES_REGISTRY,
  findCertificateById,
  getCertificateVerificationUrl,
  normalizeCertificateId,
  type CertificateRecord,
} from "@/data/certificates";
import { cn } from "@/lib/utils";

function ThinkStackLogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 29.5L5.5 23.25L9.2 21.4L18 25.8L26.8 21.4L30.5 23.25L18 29.5Z"
        fill="#3B82F6"
        fillOpacity="0.9"
      />
      <path
        d="M18 23L5.5 16.75L9.2 14.9L18 19.3L26.8 14.9L30.5 16.75L18 23Z"
        fill="#38BDF8"
      />
      <path
        d="M18 6.5L30.5 12.75L18 19L5.5 12.75L18 6.5Z"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="rgba(56, 189, 248, 0.18)"
      />
      <circle cx="18" cy="12.75" r="2.2" fill="#F8FAFC" />
    </svg>
  );
}

function SignatureVector({ className = "h-11 w-40" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="AR Rehman Authorized Signature"
    >
      <path
        d="M14 48 C22 22, 34 8, 42 14 C48 19, 36 44, 32 48 M20 34 C30 31, 44 29, 54 27 M58 46 C62 28, 69 13, 76 15 C83 17, 79 30, 68 33 C76 34, 83 41, 90 46 M102 45 C106 29, 114 14, 122 16 C129 18, 125 30, 113 33 C121 34, 127 42, 134 45 C140 48, 146 35, 154 34 C160 33, 158 44, 166 43 C173 42, 178 32, 185 33 C192 34, 194 42, 206 39"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 55 C68 51, 138 50, 204 53"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export function CertificateVerificationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryId = searchParams.get("id") ?? "";

  const [inputState, setInputState] = useState<{
    syncedQuery: string;
    value: string;
  }>({ syncedQuery: queryId, value: queryId });

  const inputId =
    inputState.syncedQuery === queryId ? inputState.value : queryId;

  const setInputId = (nextValue: string) => {
    setInputState({ syncedQuery: queryId, value: nextValue });
  };

  const [activeTab, setActiveTab] = useState<"certificate" | "letter">(
    "certificate"
  );
  const [qrState, setQrState] = useState<{
    url: string;
    dataUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const verifiedCert: CertificateRecord | null = findCertificateById(queryId);
  const hasSearched = queryId.trim().length > 0;
  const verificationUrl = verifiedCert
    ? getCertificateVerificationUrl(verifiedCert.id)
    : "";
  const qrDataUrl =
    verificationUrl && qrState?.url === verificationUrl ? qrState.dataUrl : "";

  useEffect(() => {
    let cancelled = false;
    if (!verificationUrl) {
      return;
    }

    QRCode.toDataURL(verificationUrl, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: "H",
      color: {
        dark: "#0B162C",
        light: "#FFFFFF",
      },
    })
      .then((dataUrl) => {
        if (!cancelled) setQrState({ url: verificationUrl, dataUrl });
      })
      .catch(() => {
        if (!cancelled) setQrState({ url: verificationUrl, dataUrl: "" });
      });

    return () => {
      cancelled = true;
    };
  }, [verificationUrl]);

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeCertificateId(inputId);
    setInputState({ syncedQuery: cleaned, value: cleaned });
    if (cleaned) {
      router.replace(
        `/certificate-verification?id=${encodeURIComponent(cleaned)}`,
        { scroll: false }
      );
    } else {
      router.replace("/certificate-verification", { scroll: false });
    }
  };

  const handleQuickLookup = (certId: string) => {
    setInputState({ syncedQuery: certId, value: certId });
    if (certId) {
      router.replace(
        `/certificate-verification?id=${encodeURIComponent(certId)}`,
        { scroll: false }
      );
    } else {
      router.replace("/certificate-verification", { scroll: false });
    }
  };

  const handleCopyLink = async () => {
    if (!verificationUrl) return;
    try {
      await navigator.clipboard.writeText(verificationUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  return (
    <div className="relative overflow-hidden pb-16 sm:pb-24">
      {/* HERO & VERIFICATION SEARCH BAR */}
      <section className="relative pt-10 pb-10 sm:pt-14 sm:pb-14 border-b border-brand-white/[0.08]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-brand-blue/15 blur-[130px]"
        />

        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-brand-blue" />
              <span className="font-heading text-[11px] font-bold tracking-[0.18em] uppercase text-brand-blue">
                Official Credential Registry • ThinkStack Developers
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-white">
              Certificate &amp; Experience Letter{" "}
              <span className="text-gradient-brand">Verification</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-brand-slate">
              Authenticate official internship certificates, paid experience
              letters, and engineering credentials issued by{" "}
              <strong className="font-semibold text-brand-white">
                ThinkStack Developers
              </strong>
              . Scan any document QR code or enter the unique Reference ID
              below.
            </p>

            {/* Verification Search Form */}
            <form
              onSubmit={handleVerifySubmit}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-2xl border border-brand-blue/25 bg-white/95 p-2.5 shadow-[0_18px_50px_-15px_rgba(30,58,138,0.16)] backdrop-blur-xl"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate" />
                <input
                  type="text"
                  value={inputId}
                  onChange={(e) => setInputId(e.target.value)}
                  placeholder="Enter Certificate ID (e.g. TSD-2026-FED-041)"
                  aria-label="Certificate Reference ID"
                  className="w-full rounded-xl bg-transparent py-3 pl-10 pr-4 font-mono text-sm font-semibold uppercase tracking-wider text-brand-white placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-brand-slate/75 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.55)] transition-all hover:scale-[1.01] cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Verify Credential</span>
              </button>
            </form>

            {/* Helpful Security Note */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-brand-slate">
              <span className="inline-flex items-center gap-1.5">
                <QrCode className="h-3.5 w-3.5 text-brand-blue" />
                QR-Verified Digital Authenticity
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                Tamper-Resistant Record Matching
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFICATION RESULT AREA */}
      <section className="pt-8 sm:pt-12">
        <div className="container-shell">
          <AnimatePresence mode="wait">
            {verifiedCert ? (
              <motion.div
                key={verifiedCert.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="mx-auto max-w-5xl space-y-8"
              >
                {/* 1. VERIFIED AUTHENTIC STATUS BANNER */}
                <div className="relative overflow-hidden rounded-3xl border border-emerald-500/35 bg-gradient-to-r from-[#0B162C] via-[#102347] to-[#0B162C] p-5 sm:p-7 text-white shadow-[0_24px_60px_-15px_rgba(11,22,44,0.45)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400"
                  />

                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.3)]">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Verified Authentic
                          </span>
                          <span className="rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-200">
                            {verifiedCert.internshipType}
                          </span>
                        </div>

                        <h2 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-white">
                          {verifiedCert.recipientName} — {verifiedCert.role}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-slate-300">
                          Reference ID:{" "}
                          <span className="font-mono font-semibold text-sky-300">
                            {verifiedCert.id}
                          </span>{" "}
                          • Issued by {verifiedCert.issuingCompany.name} on{" "}
                          {verifiedCert.issueDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={verifiedCert.pdfPath}
                        download={verifiedCert.pdfFileName}
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-amber-300/50 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-lg transition-transform hover:scale-[1.02]"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download Official PDF</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-300" />
                            <span>Link Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>Copy Verify Link</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. VERIFIED METADATA SUMMARY GRID */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <MetaCard
                    icon={User}
                    label="Candidate Name"
                    value={verifiedCert.recipientName}
                    subtext={verifiedCert.performanceGrade}
                  />
                  <MetaCard
                    icon={Briefcase}
                    label="Role & Track"
                    value={verifiedCert.role}
                    subtext={verifiedCert.workMode}
                  />
                  <MetaCard
                    icon={Calendar}
                    label="Verified Tenure"
                    value={verifiedCert.durationLabel}
                    subtext={`${verifiedCert.startDate} – ${verifiedCert.endDate}`}
                  />
                  <MetaCard
                    icon={Building2}
                    label="Issuing Authority"
                    value={verifiedCert.issuingCompany.name}
                    subtext={`Signed by ${verifiedCert.issuingCompany.signatoryName}`}
                  />
                </div>

                {/* 3. INTERACTIVE DOCUMENT PREVIEW SWITCHER */}
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Document Preview Tabs"
                      className="inline-flex rounded-2xl border border-brand-blue/20 bg-white/90 p-1.5 shadow-sm"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "certificate"}
                        onClick={() => setActiveTab("certificate")}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                          activeTab === "certificate"
                            ? "bg-gradient-to-r from-brand-blue to-brand-cyan text-white shadow-sm"
                            : "text-brand-slate hover:text-brand-white"
                        )}
                      >
                        <Award className="h-4 w-4" />
                        <span>Official Certificate</span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "letter"}
                        onClick={() => setActiveTab("letter")}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
                          activeTab === "letter"
                            ? "bg-gradient-to-r from-brand-blue to-brand-cyan text-white shadow-sm"
                            : "text-brand-slate hover:text-brand-white"
                        )}
                      >
                        <FileText className="h-4 w-4" />
                        <span>Paid Experience Letter</span>
                      </button>
                    </div>

                    <a
                      href={verifiedCert.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-blue hover:text-brand-cyan transition-colors"
                    >
                      <span>Open Print-Ready PDF in New Tab</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* TAB 1: LUXURY CERTIFICATE VIEW */}
                  {activeTab === "certificate" ? (
                    <div className="relative overflow-hidden rounded-[28px] border-2 border-[#C8A24A] bg-[#FCFDFF] p-3 sm:p-5 shadow-[0_30px_80px_-20px_rgba(11,22,44,0.28)]">
                      {/* Inner Ornate Royal Navy Frame */}
                      <div className="relative overflow-hidden rounded-[20px] border-[3px] border-[#0B162C] bg-gradient-to-b from-[#FFFFFF] via-[#F9FBFF] to-[#F2F6FE] p-6 sm:p-10 lg:p-12">
                        {/* Fine Gold Accent Inner Border */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[14px] border border-[#D4AF37]/60"
                        />

                        {/* Corner Architectural Accents */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 left-0 h-20 w-20 bg-gradient-to-br from-[#0B162C] via-[#142B59] to-transparent opacity-12"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 bg-gradient-to-tl from-[#D4AF37] to-transparent opacity-15"
                        />

                        {/* Top Company Header Bar */}
                        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#0B162C]/10 pb-6">
                          <div className="flex items-center gap-3.5">
                            <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#0B162C] via-[#132955] to-[#0B162C] shadow-md">
                              <ThinkStackLogoMark className="h-8 w-8" />
                            </div>
                            <div className="text-left">
                              <div className="font-heading text-xl font-bold tracking-tight text-[#0B162C]">
                                Think<span className="text-[#0284C7]">Stack</span>{" "}
                                <span className="text-[#0B162C]">Developers</span>
                              </div>
                              <div className="font-mono text-[10px] font-bold tracking-[0.24em] uppercase text-[#B4861C]">
                                {verifiedCert.issuingCompany.tagline}
                              </div>
                            </div>
                          </div>

                          <div className="text-center sm:text-right">
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                              Certificate Reference No.
                            </div>
                            <div className="mt-0.5 font-mono text-sm font-bold text-[#0B162C]">
                              {verifiedCert.id}
                            </div>
                            <div className="font-mono text-[11px] text-[#0284C7]">
                              thinkstackdevelopers.tech
                            </div>
                          </div>
                        </div>

                        {/* Center Certificate Proclamation */}
                        <div className="relative z-10 my-8 sm:my-10 text-center">
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#FFFBF0] px-4 py-1 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A6F10]">
                            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                            Paid Internship Experience Certificate
                          </div>

                          <h3 className="mt-4 font-heading text-2xl sm:text-4xl font-bold tracking-[0.06em] uppercase text-[#0B162C]">
                            Certificate of Completion
                          </h3>

                          <p className="mt-4 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                            This Official Credential is Proudly Presented To
                          </p>

                          <div className="mt-3 inline-block border-b-2 border-[#D4AF37] px-6 pb-2">
                            <span className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#0B162C]">
                              {verifiedCert.recipientName}
                            </span>
                          </div>

                          <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-700">
                            for successfully completing a{" "}
                            <strong className="font-bold text-[#0B162C]">
                              4-Month Paid Internship
                            </strong>{" "}
                            in{" "}
                            <strong className="font-bold text-[#0284C7]">
                              Front-End Design
                            </strong>{" "}
                            with{" "}
                            <strong className="font-bold text-[#0B162C]">
                              ThinkStack Developers
                            </strong>{" "}
                            from{" "}
                            <strong className="font-bold text-[#0B162C]">
                              {verifiedCert.startDate}
                            </strong>{" "}
                            to{" "}
                            <strong className="font-bold text-[#0B162C]">
                              {verifiedCert.endDate}
                            </strong>
                            . Throughout this paid engagement, he demonstrated
                            exceptional front-end UI craftsmanship, responsive
                            design execution, and reliable engineering
                            collaboration.
                          </p>

                          {/* Verified Skills Strip */}
                          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                            {verifiedCert.skillsVerified.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-[#0B162C]/15 bg-white px-3 py-1 text-[11px] font-semibold text-[#0B162C] shadow-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Bottom Signatory, Gold Seal, and QR Verification Box */}
                        <div className="relative z-10 mt-8 grid grid-cols-1 items-end gap-8 border-t border-[#0B162C]/10 pt-7 md:grid-cols-3">
                          {/* Left: Signatory */}
                          <div className="flex flex-col items-center md:items-start text-center md:text-left">
                            <SignatureVector className="h-12 w-44 text-[#0B162C]" />
                            <div className="mt-1 h-px w-48 bg-[#0B162C]/25" />
                            <div className="mt-2 font-heading text-sm font-bold text-[#0B162C]">
                              {verifiedCert.issuingCompany.signatoryName}
                            </div>
                            <div className="text-xs font-medium text-slate-600">
                              {verifiedCert.issuingCompany.signatoryTitle}
                            </div>
                            <div className="text-[11px] font-semibold text-[#0284C7]">
                              {verifiedCert.issuingCompany.name}
                            </div>
                          </div>

                          {/* Center: Official Seal */}
                          <div className="flex flex-col items-center justify-center">
                            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#C8A24A] bg-gradient-to-br from-[#0B162C] via-[#163166] to-[#0B162C] text-center shadow-lg">
                              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#D4AF37]/80 px-2">
                                <Award className="h-5 w-5 text-[#FACC15]" />
                                <span className="mt-0.5 font-mono text-[8px] font-bold uppercase tracking-widest text-[#FDE68A]">
                                  Official Seal
                                </span>
                                <span className="font-mono text-[7px] font-semibold uppercase tracking-wider text-sky-200">
                                  Verified 2026
                                </span>
                              </div>
                            </div>
                            <span className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                              Issued: {verifiedCert.issueDate}
                            </span>
                          </div>

                          {/* Right: Scannable QR Code */}
                          <div className="flex flex-col items-center md:items-end">
                            <div className="flex items-center gap-3 rounded-2xl border border-[#0B162C]/15 bg-white p-2.5 shadow-sm">
                              {qrDataUrl ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={qrDataUrl}
                                  alt={`QR Code to verify ${verifiedCert.id}`}
                                  width={84}
                                  height={84}
                                  className="h-[84px] w-[84px] rounded-lg border border-slate-200"
                                />
                              ) : (
                                <div className="flex h-[84px] w-[84px] items-center justify-center rounded-lg bg-slate-100">
                                  <QrCode className="h-8 w-8 text-slate-400" />
                                </div>
                              )}
                              <div className="text-left max-w-[140px]">
                                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B162C]">
                                  Scan to Verify
                                </div>
                                <p className="mt-0.5 text-[10px] leading-snug text-slate-600">
                                  Authentic credential hosted at{" "}
                                  <span className="font-semibold text-[#0284C7]">
                                    thinkstackdevelopers.tech/certificate-verification
                                  </span>
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* TAB 2: OFFICIAL PAID INTERNSHIP EXPERIENCE LETTER VIEW */
                    <div className="overflow-hidden rounded-[26px] border border-brand-blue/25 bg-white shadow-[0_28px_75px_-20px_rgba(11,22,44,0.22)]">
                      {/* Executive Navy Letterhead Banner */}
                      <div className="relative bg-gradient-to-r from-[#0B162C] via-[#132955] to-[#0B162C] px-6 py-7 sm:px-10 text-white">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#38BDF8] to-[#D4AF37]"
                        />
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/50 bg-white/5">
                              <ThinkStackLogoMark className="h-7 w-7" />
                            </div>
                            <div>
                              <div className="font-heading text-xl font-bold tracking-tight">
                                Think<span className="text-sky-400">Stack</span>{" "}
                                Developers
                              </div>
                              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300">
                                {verifiedCert.issuingCompany.tagline}
                              </div>
                            </div>
                          </div>

                          <div className="text-left sm:text-right text-xs text-slate-300 space-y-0.5">
                            <div className="font-mono font-semibold text-white">
                              thinkstackdevelopers.tech
                            </div>
                            <div>International Software Engineering Agency</div>
                            <div className="text-sky-300">
                              fiverr.com/webdreamscape
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Letter Body */}
                      <div className="p-6 sm:p-10 lg:p-12 space-y-6 text-slate-700">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 text-xs sm:text-sm">
                          <div>
                            <span className="font-semibold text-slate-500">
                              Ref No:{" "}
                            </span>
                            <span className="font-mono font-bold text-[#0B162C]">
                              {verifiedCert.id}
                            </span>
                          </div>
                          <div>
                            <span className="font-semibold text-slate-500">
                              Date of Issue:{" "}
                            </span>
                            <span className="font-semibold text-[#0B162C]">
                              {verifiedCert.issueDate}
                            </span>
                          </div>
                        </div>

                        <div className="text-center">
                          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-blue-700">
                            Official Paid Internship Experience Letter
                          </span>
                          <h3 className="mt-3 font-heading text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#0B162C]">
                            To Whom It May Concern
                          </h3>
                        </div>

                        <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed">
                          {verifiedCert.letterParagraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>

                        {/* Key Responsibilities Box */}
                        <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 sm:p-6">
                          <h4 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#0B162C]">
                            Verified Technical Contributions &amp; Responsibilities
                          </h4>
                          <ul className="mt-3.5 space-y-2.5 text-sm">
                            {verifiedCert.keyResponsibilities.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Letter Sign-off + QR */}
                        <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-slate-200 pt-6">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                              For &amp; On Behalf of ThinkStack Developers
                            </p>
                            <SignatureVector className="mt-2 h-11 w-40 text-[#0B162C]" />
                            <div className="mt-1 font-heading text-sm font-bold text-[#0B162C]">
                              {verifiedCert.issuingCompany.signatoryName}
                            </div>
                            <div className="text-xs text-slate-600">
                              {verifiedCert.issuingCompany.signatoryTitle}
                            </div>
                            <div className="text-xs font-semibold text-[#0284C7]">
                              {verifiedCert.issuingCompany.name}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                            {qrDataUrl && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={qrDataUrl}
                                alt={`QR verification for ${verifiedCert.id}`}
                                width={78}
                                height={78}
                                className="h-[78px] w-[78px] rounded-md border border-slate-200 bg-white"
                              />
                            )}
                            <div className="text-xs">
                              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B162C]">
                                Digital Verification
                              </div>
                              <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#0284C7]">
                                {verifiedCert.id}
                              </div>
                              <div className="mt-0.5 text-[11px] text-slate-500">
                                Scan to confirm authenticity
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : hasSearched ? (
              /* INVALID / NOT FOUND RECORD */
              <motion.div
                key="not-found"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mx-auto max-w-2xl rounded-3xl border border-amber-400/40 bg-white/95 p-7 sm:p-9 text-center shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-50 text-amber-600">
                  <AlertTriangle className="h-7 w-7" />
                </div>
                <h2 className="mt-4 font-heading text-xl sm:text-2xl font-bold text-brand-white">
                  No Matching Certificate Found
                </h2>
                <p className="mt-2 text-sm text-brand-slate leading-relaxed">
                  We could not locate a credential with Reference ID{" "}
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold text-brand-white">
                    {queryId}
                  </span>{" "}
                  in the ThinkStack Developers registry. Please verify the ID
                  printed on the certificate or scan the document&apos;s QR code
                  directly.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuickLookup("")}
                    className="rounded-xl border border-brand-blue/25 bg-brand-deep px-5 py-2.5 text-xs sm:text-sm font-semibold text-brand-white hover:border-brand-blue transition-colors cursor-pointer"
                  >
                    Clear Search
                  </button>
                  <Link
                    href="/contact"
                    className="rounded-xl border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 text-xs sm:text-sm font-semibold text-white"
                  >
                    Contact Verification Desk
                  </Link>
                </div>
              </motion.div>
            ) : (
              /* INITIAL LANDING STATE BEFORE SEARCH */
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mx-auto max-w-4xl space-y-6"
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <InfoStepCard
                    step="01"
                    title="Scan QR or Enter ID"
                    description="Scan the QR code printed on any ThinkStack Developers experience letter or certificate, or type the Reference ID above."
                  />
                  <InfoStepCard
                    step="02"
                    title="Instant Registry Match"
                    description="Our portal cross-checks the unique ID against ThinkStack Developers' verified internship and credential records."
                  />
                  <InfoStepCard
                    step="03"
                    title="Inspect & Download PDF"
                    description="Confirm candidate identity, paid internship tenure, technical role, and download the signed official PDF copy."
                  />
                </div>

                {/* Issued Credentials Quick Access Strip */}
                <div className="rounded-3xl border border-brand-blue/20 bg-white/90 p-5 sm:p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                        Recently Verified Registry Entry
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-brand-slate">
                        Employers or reviewers can test verification directly
                        with a valid issued certificate reference:
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {CERTIFICATES_REGISTRY.map((cert) => (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() => handleQuickLookup(cert.id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-brand-blue/30 bg-brand-deep/70 px-4 py-2 font-mono text-xs font-bold text-brand-blue hover:bg-brand-blue hover:text-white transition-colors cursor-pointer"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>{cert.id}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

function MetaCard({
  icon: Icon,
  label,
  value,
  subtext,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  subtext: string;
}) {
  return (
    <div className="rounded-2xl border border-brand-blue/15 bg-white/95 p-4 sm:p-5 shadow-xs">
      <div className="flex items-center gap-2 text-brand-blue">
        <Icon className="h-4 w-4 shrink-0" />
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-slate">
          {label}
        </span>
      </div>
      <div className="mt-2 font-heading text-sm sm:text-base font-bold text-brand-white">
        {value}
      </div>
      <div className="mt-1 text-xs text-brand-slate">{subtext}</div>
    </div>
  );
}

function InfoStepCard({
  step,
  title,
  description,
}: {
  step: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-brand-blue/15 bg-white/90 p-5 shadow-xs">
      <span className="inline-flex rounded-lg border border-brand-cyan/35 bg-brand-cyan/10 px-2.5 py-0.5 font-mono text-xs font-bold text-brand-blue">
        STEP {step}
      </span>
      <h3 className="mt-3 font-heading text-base font-bold text-brand-white">
        {title}
      </h3>
      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-brand-slate">
        {description}
      </p>
    </div>
  );
}
