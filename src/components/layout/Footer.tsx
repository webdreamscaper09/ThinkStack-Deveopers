"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const FOOTER_SERVICES = [
  {
    label: "AI Automation & Intelligent Solutions",
    href: "/services/ai-automation",
  },
  {
    label: "Custom Web Application Development",
    href: "/services/web-app-development",
  },
  {
    label: "CRM & Business Management Portals",
    href: "/services/crm-portals",
  },
  {
    label: "Mobile Application Development",
    href: "/services/mobile-app-development",
  },
  {
    label: "Business Websites & E-commerce",
    href: "/services/business-websites",
  },
  {
    label: "Database Engineering & API Development",
    href: "/services/database-api-development",
  },
  {
    label: "Custom Quotation & Estimation Systems",
    href: "/services/quotation-systems",
  },
  {
    label: "Customized Software Solutions",
    href: "/services/custom-software",
  },
];

const FOOTER_INDUSTRIES = [
  { label: "Automotive & Vehicle Services", href: "/industries/automotive" },
  { label: "E-commerce & Retail", href: "/industries/ecommerce-retail" },
  { label: "Healthcare & Clinics", href: "/industries/healthcare" },
  { label: "Education & Training", href: "/industries/education" },
  { label: "Logistics & Operations", href: "/industries/logistics" },
  { label: "Professional Services", href: "/industries/professional-services" },
  { label: "SaaS & Startups", href: "/industries/saas-startups" },
];

const FOOTER_COMPANY = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services Overview", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Core Principles", href: "/about" },
  { label: "Development Process", href: "/#process" },
  { label: "Verified Feedback", href: "/#testimonials" },
  { label: "Certificate Verification", href: "/certificate-verification" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      aria-label="Site Footer"
      className="relative overflow-hidden border-t border-brand-white/[0.08] bg-[#F1F6FE] pt-16 pb-12"
    >
      {/* Top Illuminated Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent"
      />

      {/* Ambient Footer Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-[140px]"
      />

      <div className="container-shell">
        {/* Top Footer CTA Strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-blue/30 bg-gradient-to-r from-[#E8F1FE]/90 via-[#FFFFFF]/95 to-[#E8F1FE]/90 p-7 sm:p-9 lg:flex-row lg:items-center backdrop-blur-xl">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              <Sparkles className="h-3.5 w-3.5" />
              Think Beyond. Build Beyond.
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-white">
              Ready to Engineer Your Next Digital Solution?
            </h2>
            <p className="mt-2 text-sm text-brand-slate">
              Configure your project requirements in our interactive wizard or connect via our verified Fiverr profile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] transition-all hover:scale-[1.02]"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="https://www.fiverr.com/webdreamscape"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-5 py-3.5 text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
            >
              <span>Fiverr Profile</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 gap-10 pb-12 border-b border-brand-white/[0.08] md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity & Introduction */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link
              href="/"
              className="group flex items-center gap-3.5 rounded-xl py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-brand-blue/35 bg-gradient-to-br from-[#111C35] via-[#080D19] to-[#111C35] shadow-[0_0_25px_-5px_rgba(59,130,246,0.45)]">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path
                    d="M18 29.5L5.5 23.25L9.2 21.4L18 25.8L26.8 21.4L30.5 23.25L18 29.5Z"
                    fill="#3B82F6"
                    fillOpacity="0.85"
                  />
                  <path
                    d="M18 23L5.5 16.75L9.2 14.9L18 19.3L26.8 14.9L30.5 16.75L18 23Z"
                    fill="#38BDF8"
                  />
                  <path
                    d="M18 6.5L30.5 12.75L18 19L5.5 12.75L18 6.5Z"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    fill="rgba(56, 189, 248, 0.14)"
                  />
                  <circle cx="18" cy="12.75" r="2.2" fill="#F8FAFC" />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold tracking-tight text-brand-white leading-none">
                  Think<span className="text-brand-cyan">Stack</span>
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.26em] uppercase text-brand-slate">
                  DEVELOPERS
                </span>
              </div>
            </Link>

            <p className="mt-3 font-heading text-xs font-semibold tracking-[0.2em] uppercase text-brand-cyan">
              Think Beyond. Build Beyond.
            </p>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-slate">
              ThinkStack Developers is an international software development agency engineering intelligent AI automation, custom web and mobile applications, CRM portals, and scalable database systems.
            </p>

            {/* Verified Fiverr Profile Link Badge */}
            <div className="mt-6">
              <a
                href="https://www.fiverr.com/webdreamscape"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-cyan/30 bg-brand-deep/70 px-3.5 py-2 text-xs font-medium text-brand-white hover:border-brand-cyan/60 hover:text-brand-cyan transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-brand-cyan" />
                <span>Verified Fiverr Profile (@webdreamscape)</span>
                <ExternalLink className="h-3.5 w-3.5 text-brand-slate" />
              </a>
            </div>
          </div>

          {/* Column 2: Services Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-[0.2em] uppercase text-brand-white">
              Engineering Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-slate hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Industries Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-[0.2em] uppercase text-brand-white">
              Industries We Serve
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_INDUSTRIES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-slate hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold tracking-[0.2em] uppercase text-brand-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COMPANY.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-slate hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-brand-slate text-center sm:text-left">
            &copy; 2026 ThinkStack Developers. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-brand-white/10 bg-brand-deep/60 px-4 py-2 text-xs font-semibold text-brand-white transition-all hover:border-brand-cyan/45 hover:text-brand-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
