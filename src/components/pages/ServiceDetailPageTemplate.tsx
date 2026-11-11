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
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  PackageCheck,
  Layers,
  Sparkles,
  Building2,
} from "lucide-react";
import { type ServiceItem } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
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

interface ServiceDetailPageTemplateProps {
  service: ServiceItem;
  relatedServices: ServiceItem[];
}

export function ServiceDetailPageTemplate({
  service,
  relatedServices,
}: ServiceDetailPageTemplateProps) {
  const Icon = SERVICE_ICONS[service.iconName];
  const isCyan = service.accent === "cyan";

  return (
    <div className="relative overflow-hidden">
      {/* 1. BREADCRUMB + UNIQUE SEO-OPTIMIZED HERO */}
      <section
        aria-labelledby="service-hero-heading"
        className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-brand-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-brand-blue/12 blur-[145px]"
        />

        <div className="container-shell">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-brand-slate"
          >
            <Link
              href="/"
              className="hover:text-brand-cyan transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-brand-slate/50" />
            <Link
              href="/services"
              className="hover:text-brand-cyan transition-colors"
            >
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-brand-slate/50" />
            <span aria-current="page" className="text-brand-cyan font-semibold">
              {service.shortTitle}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Hero Left Column */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-brand-blue/35 bg-brand-deep/80 px-4 py-1.5 backdrop-blur-md"
              >
                <span className="font-mono text-xs font-bold text-brand-cyan">
                  SERVICE {service.number}
                </span>
                <span className="h-1 w-1 rounded-full bg-brand-slate" />
                <span className="font-heading text-xs font-semibold tracking-[0.18em] uppercase text-brand-cyan">
                  {service.category}
                </span>
              </motion.div>

              <motion.h1
                id="service-hero-heading"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="font-heading text-3xl font-bold tracking-tight text-brand-white sm:text-5xl lg:text-[3.35rem] leading-[1.1]"
              >
                {service.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-slate"
              >
                {service.heroTagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/contact#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue via-brand-blue to-brand-cyan px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_-5px_rgba(59,130,246,0.7)] hover:scale-[1.02] transition-all"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-deep/70 px-6 py-3.5 text-sm sm:text-base font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
                >
                  <span>All 8 Services</span>
                </Link>
              </motion.div>
            </div>

            {/* Hero Right Column: Architectural Summary Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="lg:col-span-4"
            >
              <div className="rounded-3xl border border-brand-cyan/35 bg-gradient-to-b from-[#E8F1FE]/95 to-[#FFFFFF]/95 p-6 sm:p-7 shadow-[0_20px_55px_-15px_rgba(30,58,138,0.14)] backdrop-blur-2xl">
                <div className="flex items-center justify-between gap-3 border-b border-brand-white/[0.08] pb-4">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-2xl border",
                      isCyan
                        ? "border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan"
                        : "border-brand-blue/40 bg-brand-blue/20 text-brand-blue"
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                    Core Highlights
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-white/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. DETAILED SERVICE INTRODUCTION & 3. BUSINESS PROBLEMS WE SOLVE */}
      <section
        aria-labelledby="service-intro-heading"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Detailed Service Introduction */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-cyan">
                Service Overview
              </span>

              <h2
                id="service-intro-heading"
                className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-brand-white leading-[1.2]"
              >
                Engineered Around Your{" "}
                <span className="text-gradient-brand">
                  Operational Workflows.
                </span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-brand-white/90">
                {service.detailedDescription}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-brand-slate">
                {service.extendedIntroduction}
              </p>
            </div>

            {/* Business Problems We Solve */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-brand-white/10 bg-[#FFFFFF]/85 p-6 sm:p-8 backdrop-blur-xl">
                <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-5">
                  <AlertTriangle className="h-4 w-4 text-brand-cyan" />
                  <span>Business Problems We Solve</span>
                </div>

                <ul className="space-y-3.5">
                  {service.problemsSolved.map((problem, idx) => (
                    <li
                      key={problem}
                      className="flex items-start gap-3.5 rounded-2xl border border-brand-white/[0.07] bg-[#FFFFFF]/90 p-4 text-xs sm:text-sm text-brand-slate"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand-cyan/35 bg-brand-cyan/10 font-mono text-[11px] font-bold text-brand-cyan">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed text-brand-white/90">
                        {problem}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SOLUTIONS & KEY CAPABILITIES */}
      <section
        aria-labelledby="service-capabilities-heading"
        className="section-spacing relative border-y border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/85 via-[#FFFFFF]/95 to-[#FFFFFF]"
      >
        <div className="container-shell">
          <SectionHeader
            id="service-capabilities-heading"
            eyebrow="SOLUTIONS & KEY CAPABILITIES"
            title={
              <>
                What We Architect in{" "}
                <span className="text-gradient-brand">
                  {service.shortTitle}.
                </span>
              </>
            }
            description="Every module is custom-engineered for reliability, security, and seamless integration with your broader software ecosystem."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.capabilityDetails.map((cap, idx) => (
              <motion.article
                key={cap.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#E8F1FE]/85 p-6 sm:p-8 backdrop-blur-xl hover:border-brand-cyan/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 font-mono text-xs font-bold text-brand-cyan">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-brand-slate">
                      Capability Module
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-brand-slate">
                    {cap.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEVELOPMENT APPROACH & 6. DELIVERABLES + TECHNOLOGIES */}
      <section
        aria-labelledby="service-approach-heading"
        className="section-spacing relative"
      >
        <div className="container-shell">
          <SectionHeader
            id="service-approach-heading"
            eyebrow="DEVELOPMENT APPROACH & DELIVERABLES"
            title={
              <>
                Structured Execution From{" "}
                <span className="text-gradient-brand">
                  Blueprint to Handover.
                </span>
              </>
            }
            description="Our four-phase execution model ensures predictable milestones, clean code quality, and complete technical ownership."
          />

          {/* 4-Step Development Approach */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.developmentApproach.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 backdrop-blur-xl"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/35 bg-brand-cyan/10 px-3 py-1 font-mono text-xs font-bold text-brand-cyan">
                    PHASE {step.step}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Deliverables & Technologies Used Split Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Deliverables Card */}
            <div className="lg:col-span-7 rounded-3xl border border-brand-cyan/30 bg-[#E8F1FE]/90 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-5">
                <PackageCheck className="h-4 w-4" />
                <span>Concrete Project Deliverables</span>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.deliverables.map((deliv) => (
                  <li
                    key={deliv}
                    className="flex items-start gap-2.5 rounded-2xl border border-brand-white/[0.07] bg-brand-navy/75 p-4 text-xs sm:text-sm text-brand-white/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies Used Card */}
            <div className="lg:col-span-5 rounded-3xl border border-brand-white/10 bg-[#FFFFFF]/85 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-4">
                  <Layers className="h-4 w-4" />
                  <span>Technologies &amp; Stack Used</span>
                </div>
                <p className="text-xs sm:text-sm text-brand-slate mb-5">
                  We select modern, maintainable tools tailored to your performance, security, and integration requirements:
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-brand-blue/35 bg-brand-navy/90 px-3.5 py-2 font-mono text-xs font-semibold text-brand-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRY APPLICATIONS & 8. RELATED SERVICES */}
      <section
        aria-labelledby="service-industries-heading"
        className="section-spacing relative border-t border-brand-white/[0.07] bg-gradient-to-b from-[#FFFFFF]/85 to-[#FFFFFF]"
      >
        <div className="container-shell">
          <SectionHeader
            id="service-industries-heading"
            eyebrow="SECTOR APPLICATIONS"
            title={
              <>
                Industry Applications for{" "}
                <span className="text-gradient-brand">
                  {service.shortTitle}.
                </span>
              </>
            }
            description="Explore how this capability is applied across key business sectors we serve."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.industryApplications.map((app) => (
              <Link
                key={app.industrySlug}
                href={`/industries/${app.industrySlug}`}
                className="group flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/85 p-6 transition-all hover:border-brand-cyan/45 hover:bg-[#E8F1FE]/90"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                      <Building2 className="h-3.5 w-3.5" />
                      Industry Application
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-brand-slate group-hover:text-brand-cyan transition-colors" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-white group-hover:text-brand-cyan transition-colors">
                    {app.industryName}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate">
                    {app.useCase}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-brand-white/[0.06] text-xs font-semibold text-brand-cyan">
                  Explore {app.industryName} Solutions &rarr;
                </div>
              </Link>
            ))}
          </div>

          {/* Related Services */}
          <div className="mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                  Complementary Capabilities
                </span>
                <h3 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-brand-white">
                  Related Engineering Services
                </h3>
              </div>
              <Link
                href="/services"
                className="text-xs sm:text-sm font-semibold text-brand-cyan hover:text-brand-white transition-colors"
              >
                View All 8 Services &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedServices.map((rel) => {
                const RelIcon = SERVICE_ICONS[rel.iconName];
                return (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="group flex flex-col justify-between rounded-3xl border border-brand-white/[0.08] bg-[#FFFFFF]/80 p-6 transition-all hover:border-brand-blue/45 hover:bg-[#E8F1FE]/90"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/35 bg-brand-cyan/12 text-brand-cyan">
                          <RelIcon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs text-brand-slate">
                          /{rel.number}
                        </span>
                      </div>
                      <h4 className="mt-5 font-heading text-lg font-bold text-brand-white group-hover:text-brand-cyan transition-colors">
                        {rel.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-brand-slate line-clamp-3">
                        {rel.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-brand-white/[0.06] inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan">
                      <span>Explore {rel.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Final Project Enquiry CTA */}
          <div className="mt-16 rounded-3xl border border-brand-cyan/35 bg-gradient-to-r from-[#E8F1FE]/95 via-[#FFFFFF]/95 to-[#E8F1FE]/95 p-8 sm:p-12 text-center shadow-[0_25px_70px_-15px_rgba(30,58,138,0.14)]">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              <Sparkles className="h-4 w-4" />
              Start Your {service.shortTitle} Project
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-brand-white">
              Ready to Architect Your Custom Solution?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-brand-slate">
              Configure your service scope, budget range, and target timeline in our interactive 5-step Project Enquiry Wizard.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#contact"
                className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/45 bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_-5px_rgba(59,130,246,0.65)] hover:scale-[1.02] transition-all"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-brand-white/15 bg-brand-navy/80 px-6 py-3.5 text-sm font-semibold text-brand-white hover:border-brand-cyan/45 hover:text-brand-cyan transition-colors"
              >
                <span>View Portfolio &amp; Case Studies</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
