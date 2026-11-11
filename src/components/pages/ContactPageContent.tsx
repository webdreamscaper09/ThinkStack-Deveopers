"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ExternalLink,
  ShieldCheck,
  FileCode2,
  Clock,
  CheckCircle2,
  ArrowDown,
  Send,
  AlertCircle,
} from "lucide-react";
import { ProjectInquiry } from "@/components/sections/ProjectInquiry";

export function ContactPageContent() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSuccess, setContactSuccess] = useState<string | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    setContactError(null);
    setContactSuccess(null);

    if (!fullName.trim() || !email.trim() || subject.trim().length < 3 || message.trim().length < 10) {
      setContactError("Please enter your name, a valid email, a subject (3+ chars), and a message (10+ chars).");
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });
      const result = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        error?: string;
        fields?: Record<string, string>;
      } | null;

      if (!res.ok || !result?.success) {
        if (res.status >= 400 && res.status < 500 && res.status !== 404) {
          const fieldMsg = result?.fields ? Object.values(result.fields)[0] : undefined;
          setContactError(fieldMsg || result?.error || "Could not send message. Please try again.");
          return;
        }
        // Frontend-only fallback when backend route is not deployed
        setContactSuccess(
          "Your message is ready! Direct form storage is currently offline—please send your message directly via our verified Fiverr profile (fiverr.com/webdreamscape)."
        );
        return;
      }

      setContactSuccess(result.message || "Thanks! Your message has been received.");
      setFullName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setContactSuccess(
        "Please send your message directly via our verified Fiverr profile (fiverr.com/webdreamscape)."
      );
    } finally {
      setIsSending(false);
    }
  };
  return (
    <div className="relative overflow-hidden">
      {/* 1. CONTACT HERO & PROJECT DISCUSSION INTRODUCTION */}
      <section
        aria-labelledby="contact-page-heading"
        className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-brand-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-brand-blue/12 blur-[145px]"
        />

        <div className="container-shell">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-blue/35 bg-brand-deep/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-brand-cyan" />
              <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-brand-cyan">
                START A PROJECT CONVERSATION
              </span>
            </motion.div>

            <motion.h1
              id="contact-page-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-heading text-4xl font-bold tracking-tight text-brand-white sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              Let&apos;s Discuss Your{" "}
              <span className="text-gradient-brand">
                Software Architecture.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-slate"
            >
              Whether you need an AI automation workflow, a custom CRM portal, a mobile app, or a dynamic quotation engine, our engineering team is ready to scope your requirements and outline a clear delivery roadmap.
            </motion.p>

            {/* Primary Jump to Enquiry Wizard & Verified Fiverr Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_0_30px_-5px_rgba(59,130,246,0.7)] hover:scale-[1.02] transition-all"
              >
                <Sparkles className="h-4 w-4" />
                <span>Launch Project Enquiry Wizard</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href="https://www.fiverr.com/webdreamscape"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-brand-white/15 bg-brand-deep/75 px-7 py-4 text-sm sm:text-base font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
              >
                <span>Connect via Verified Fiverr Profile</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* 3-Card Consultation Overview Strip */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 backdrop-blur-xl"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
                  <FileCode2 className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-brand-white">
                  1. Interactive Brief Configurator
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                  Use our 5-step wizard below to select your service category, target budget, timeline, and required features—generating a clean technical brief in seconds.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-brand-white/[0.06]">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan hover:text-brand-white transition-colors"
                >
                  <span>Jump to Wizard Below</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.26 }}
              className="flex flex-col justify-between rounded-3xl border border-brand-cyan/35 bg-gradient-to-br from-[#E8F1FE]/90 to-[#FFFFFF]/95 p-6 backdrop-blur-xl"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-brand-white">
                  2. Verified Fiverr Channel
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                  Prefer escrow-backed milestone management? Message our founder directly on Fiverr (@webdreamscape), backed by 78 verified client reviews and a 4.9/5 rating.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-brand-white/[0.06]">
                <a
                  href="https://www.fiverr.com/webdreamscape"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan hover:text-brand-white transition-colors"
                >
                  <span>fiverr.com/webdreamscape</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32 }}
              className="flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 backdrop-blur-xl"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-blue/35 bg-brand-blue/15 text-brand-blue">
                  <Clock className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-brand-white">
                  3. What Happens Next
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                  We review your structured project specification, clarify any edge-case workflows, and prepare a transparent architectural proposal and milestone roadmap.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-brand-white/[0.06] flex items-center gap-1.5 text-xs font-mono text-brand-cyan">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>International Time-Zone Friendly</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EMBEDDED SMART PROJECT ENQUIRY WIZARD */}
      <ProjectInquiry />

      {/* 3. DIRECT GENERAL CONTACT MESSAGE FORM */}
      <section
        id="direct-message"
        aria-labelledby="direct-message-heading"
        className="section-spacing relative border-t border-brand-white/[0.07]"
      >
        <div className="container-shell">
          <div className="mx-auto max-w-3xl rounded-3xl border border-brand-blue/25 bg-white/90 p-6 sm:p-10 shadow-[0_20px_55px_-15px_rgba(30,58,138,0.14)] backdrop-blur-xl">
            <div className="mb-6 text-center sm:text-left">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                GENERAL ENQUIRIES
              </span>
              <h2
                id="direct-message-heading"
                className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-brand-white"
              >
                Send a Direct Message
              </h2>
              <p className="mt-2 text-sm text-brand-slate">
                Have a quick question or partnership enquiry before configuring a full project brief? Send us a message directly below.
              </p>
            </div>

            {contactError && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{contactError}</span>
              </div>
            )}

            {contactSuccess && (
              <div
                role="status"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{contactSuccess}</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-fullName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
                    Full Name <span className="text-brand-cyan">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full rounded-xl border border-brand-white/15 bg-white px-3.5 py-2.5 text-sm text-brand-white placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
                    Email Address <span className="text-brand-cyan">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-brand-white/15 bg-white px-3.5 py-2.5 text-sm text-brand-white placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={40}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 0100"
                    className="w-full rounded-xl border border-brand-white/15 bg-white px-3.5 py-2.5 text-sm text-brand-white placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
                    Subject <span className="text-brand-cyan">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={200}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Partnership or Technical Question"
                    className="w-full rounded-xl border border-brand-white/15 bg-white px-3.5 py-2.5 text-sm text-brand-white placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
                  Message <span className="text-brand-cyan">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={5000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  className="w-full rounded-xl border border-brand-white/15 bg-white px-3.5 py-2.5 text-sm text-brand-white placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                />
              </div>

              {/* Honeypot */}
              <div aria-hidden="true" className="hidden">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSending}
                  aria-busy={isSending}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-3 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.5)] hover:scale-[1.01] transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isSending ? "Sending…" : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
