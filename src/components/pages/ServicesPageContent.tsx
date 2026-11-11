"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  Globe,
  Workflow,
  Smartphone,
  ShoppingBag,
  Database,
  Calculator,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  PackageCheck,
  ArrowRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { SERVICES_DATA, type ServiceItem } from "@/data/services";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<ServiceItem["iconName"], React.ElementType> = {
  bot: Bot,
  globe: Globe,
  workflow: Workflow,
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  database: Database,
  calculator: Calculator,
  cpu: Cpu,
};

export function ServicesPageContent() {
  return (
    <div className="relative overflow-hidden">
      {/* 1. SERVICES HERO */}
      <section
        aria-labelledby="services-page-heading"
        className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-brand-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-brand-blue/12 blur-[150px]"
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
                SOFTWARE ENGINEERING SERVICES
              </span>
            </motion.div>

            <motion.h1
              id="services-page-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-heading text-4xl font-bold tracking-tight text-brand-white sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              Eight Specialized Pillars of{" "}
              <span className="text-gradient-brand">Custom Engineering.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-slate"
            >
              Explore our comprehensive software development capabilities—each designed to solve concrete operational problems with clean architecture, modern technology stacks, and documented deliverables.
            </motion.p>
          </div>

          {/* Quick-Jump Service Directory Pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-brand-white/10 bg-[#FFFFFF]/85 px-4 py-2 text-xs font-medium text-brand-slate transition-all hover:border-brand-cyan/45 hover:text-brand-white"
              >
                <span className="font-mono text-[10px] font-bold text-brand-cyan">
                  {service.number}
                </span>
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. DETAILED SERVICE SECTIONS (ALL 8 SERVICES) */}
      <section
        aria-label="Detailed Service Breakdowns"
        className="section-spacing relative"
      >
        <div className="container-shell space-y-12 sm:space-y-16">
          {SERVICES_DATA.map((service, idx) => (
            <ServiceDetailSection
              key={service.id}
              service={service}
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* 3. BOTTOM CONSULTATION CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="container-shell">
          <div className="rounded-3xl border border-brand-cyan/35 bg-gradient-to-r from-[#E8F1FE]/95 via-[#FFFFFF]/95 to-[#E8F1FE]/95 p-8 sm:p-12 text-center shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14)]">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              <Sparkles className="h-4 w-4" />
              Need a Multi-Service Architecture?
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-brand-white">
              Combine Web, Mobile, CRM &amp; AI Into One Unified System
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-brand-slate">
              Many of our projects combine multiple capabilities—such as an automated quotation engine connected to a custom CRM portal and mobile operator app.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#contact"
                className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:scale-[1.02] transition-all"
              >
                <span>Configure Your Project Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-6 py-3.5 text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
              >
                <span>Explore Delivered Work</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ServiceDetailSectionProps {
  service: ServiceItem;
  index: number;
}

function ServiceDetailSection({ service, index }: ServiceDetailSectionProps) {
  const Icon = SERVICE_ICONS[service.iconName];
  const isCyan = service.accent === "cyan";

  return (
    <motion.article
      id={service.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn(
        "scroll-mt-28 relative overflow-hidden rounded-3xl border p-6 sm:p-9 lg:p-11 backdrop-blur-xl transition-colors",
        index % 2 === 0
          ? "border-brand-blue/30 bg-gradient-to-br from-[#E8F1FE]/90 via-[#FFFFFF]/95 to-[#FFFFFF]/95"
          : "border-brand-white/10 bg-[#FFFFFF]/85"
      )}
    >
      {/* Top Illuminated Accent Line */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-0.5",
          isCyan
            ? "bg-gradient-to-r from-transparent via-brand-cyan/80 to-transparent"
            : "bg-gradient-to-r from-transparent via-brand-blue/80 to-transparent"
        )}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column (5 Cols): Service Identity, Detailed Description, Tech Stack & CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                    isCyan
                      ? "border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan shadow-[0_0_22px_-5px_rgba(56,189,248,0.4)]"
                      : "border-brand-blue/40 bg-brand-blue/20 text-brand-blue shadow-[0_0_22px_-5px_rgba(59,130,246,0.4)]"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                    SERVICE {service.number} • {service.category}
                  </span>
                  <span className="font-mono text-xs text-brand-slate">
                    {service.shortTitle}
                  </span>
                </div>
              </div>
            </div>

            <h2 className="mt-5 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-white hover:text-brand-cyan transition-colors">
              <Link href={service.href}>{service.title}</Link>
            </h2>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-brand-white/90">
              {service.description}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-brand-slate">
              {service.detailedDescription}
            </p>
          </div>

          {/* Technologies Used + CTA */}
          <div className="pt-5 border-t border-brand-white/[0.08] space-y-5">
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-slate mb-2.5">
                Technologies &amp; Tools Used
              </span>
              <div className="flex flex-wrap gap-1.5">
                {service.techTags.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-white/10 bg-brand-navy/85 px-3 py-1 font-mono text-xs text-brand-white"
                  >
                    <Layers className="h-3 w-3 text-brand-cyan" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={service.href}
                className="group inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.6)] hover:scale-[1.02] transition-all"
              >
                <span>Explore Full Service Page</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact#contact"
                className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-5 py-3 text-xs sm:text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
              >
                <span>{service.ctaLabel}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Problems Solved, Key Capabilities & Deliverables */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Card A: Business Problems Solved (Full Width of Right Column) */}
          <div className="sm:col-span-2 rounded-2xl border border-brand-white/[0.08] bg-[#FFFFFF]/90 p-5 sm:p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-3.5">
              <AlertTriangle className="h-4 w-4 text-brand-cyan" />
              <span>Business Problems Solved</span>
            </div>
            <ul className="grid grid-cols-1 gap-2.5">
              {service.problemsSolved.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-2.5 rounded-xl border border-brand-white/[0.06] bg-[#E8F1FE]/75 p-3 text-xs sm:text-sm text-brand-slate"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card B: Key Capabilities */}
          <div className="rounded-2xl border border-brand-white/[0.08] bg-[#FFFFFF]/90 p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-3.5">
              <CheckCircle2 className="h-4 w-4 text-brand-cyan" />
              <span>Key Capabilities</span>
            </div>
            <ul className="space-y-2.5">
              {service.highlights.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2 text-xs sm:text-[13px] text-brand-white/90"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card C: Concrete Deliverables */}
          <div className="rounded-2xl border border-brand-white/[0.08] bg-[#FFFFFF]/90 p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-3.5">
              <PackageCheck className="h-4 w-4 text-brand-cyan" />
              <span>Project Deliverables</span>
            </div>
            <ul className="space-y-2.5">
              {service.deliverables.map((deliv) => (
                <li
                  key={deliv}
                  className="flex items-start gap-2 text-xs sm:text-[13px] text-brand-white/90"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue" />
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
